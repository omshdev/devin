import { sandboxAdapter } from "../sandbox";
import { generateInstallationToken } from "../github/github-token";
import { validateRepositoryAccess } from "../github/github-repository-service";

interface createWorkspaceInput {
  userId: number;
  repositoryId: string;
  installationId: string;
  branch: string;
}

const WORKSPACE_ROOT = "/home/user/workspace";
const TOKEN_PATH = "/tmp/github-token";
const HELPER_PATH = "/tmp/git-credential-helper";

function shellQuote(value: string): string {
  return `'${value.replace(/'/g, "'\\''")}'`;
}

export async function createRepositoryWorkspace({
  userId,
  repositoryId,
  installationId,
  branch,
}: createWorkspaceInput | any) {
  // 1. Verify repository access and retrieve trusted metadata.
  const repository = await validateRepositoryAccess({
    userId,
    repositoryId,
    installationId,
    branch,
  });
  console.log("validate repo success..!");

  // 2. generate a short lived token to access this repo only..
  const generateToken = await generateInstallationToken(
    repository.installationId,
    repository.repositoryId,
  );
  console.log("generated short lived token success..!");
  let sandboxId: string | undefined;

  try {
    // 3. create sandbox..
    sandboxId = await sandboxAdapter.create({
      timeoutMs: 15 * 60 * 1000,
    });
    console.log("sandbox created success..!");
    const workspacePath = `${WORKSPACE_ROOT}/${repository.name}`;
    console.log("workspace path set success..!");
    // 4. Create a temporary Git credential helper.
    // The token is never included in the clone command or Git URL.
    const credentialHelperPath = "/tmp/git-credential-helper";
    const credentialHelper = `#!/bin/sh
        if [ "$1" = "get" ]; then
        printf 'username=x-access-token\\npassword='
        cat ${TOKEN_PATH}
        printf '\\n\\n'
        fi`;

    // attach token to sandbox
    await sandboxAdapter.writeFile(sandboxId, TOKEN_PATH, generateToken.token);
    console.log("sandbox token attached success..!");
    // attach git crednitals helpers..
    await sandboxAdapter.writeFile(
      sandboxId,
      credentialHelperPath,
      credentialHelper,
    );
    console.log("sandbox git credintials attached success..!");

    await sandboxAdapter.execute(
      sandboxId,
      `chmod 700 ${credentialHelperPath}`,
      120_000,
    );
    // 5. Clone the selected branch
    const cloneCommand = [
      "set -e",
      `chmod 600 ${TOKEN_PATH}`,
      `chmod 700 ${HELPER_PATH}`,
      `mkdir -p ${WORKSPACE_ROOT}`,
      `GIT_TERMINAL_PROMPT=0 git -c ${shellQuote(
        `credential.helper=!${HELPER_PATH}`,
      )} clone --single-branch --branch ${shellQuote(repository.branch)} ${shellQuote(`https://github.com/${repository.fullName}.git`)} ${shellQuote(workspacePath)}`,
    ].join("\n");

    let result;

    try {
      result = await sandboxAdapter.execute(sandboxId, cloneCommand, 120_000);

      console.log("CLONE SUCCESS");
      console.log("STDOUT:", result.stdout);
      console.log("STDERR:", result.stderr);
      console.log("EXIT CODE:", result.exitCode);
    } catch (error: any) {
      throw error;
    }

    if (result.exitCode !== 0) {
      throw new Error(`Git clone failed: ${result.stderr || result.stdout}`);
    }

    // 6. Remove credentials before the agent executes anything.
    await sandboxAdapter.execute(
      sandboxId,
      `rm -f ${TOKEN_PATH} ${HELPER_PATH}`,
      120_000,
    );
    console.log("Repository cloned successfully:", repository.fullName);

    return {
      sandboxId,
      workspacePath,
      repository: {
        fullName: repository.fullName,
        branch: repository.branch,
        repositoryId: repository.repositoryId.toString(),
      },
    };
  } catch (error) {
    // If initialization fails, destroy the sandbox.
    // This also removes any temporary credentials left behind.
    if (sandboxId) {
      await sandboxAdapter.destroy(sandboxId).catch((cleanupError) => {
        console.error("Sandbox cleanup failed:", cleanupError);
      });
    }
    throw error;
  }
}
