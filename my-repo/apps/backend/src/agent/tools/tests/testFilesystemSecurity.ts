  import dotenv from "dotenv"
  dotenv.config();
  
  import {E2BSandboxAdapter } from "../../../sandbox/e2b.adapter"
  import { ToolExecutor } from "../../tool-executor";
  
async function main() {
    const sandbox = new E2BSandboxAdapter();
    const executor = new ToolExecutor(sandbox);
  
    // Replace these with an active sandbox and its workspace.
    const context = {
      sandboxId: "imm82x93lk13xz82cj2cp",
      workspacePath: "/home/user/workspace/devin/",
    };
  
    const result = await executor.execute(
    "run_command",
    JSON.stringify({ 
      command: `mkdir -p security-test
    echo "inside workspace" > security-test/normal.txt 
  ln -s /etc security-test/outside-link 
  ln -s /etc/passwd security-test/outside-file`,
     cwd: "."
    }),
    context
  )
  console.log(result)
    async function testFilesystemSecurity() {
  // Normal access
  await testTool("read_file", {
    path: "security-test/normal.txt",
  });

  // Normal directory listing
  await testTool("list_files", {
    path: "security-test",
  });

  // Direct traversal
  await testTool("read_file", {
    path: "../../etc/passwd",
  });

  // Symlink directory escape
  await testTool("read_file", {
    path: "security-test/outside-link/passwd",
  });

  // Symlink file escape
  await testTool("read_file", {
    path: "security-test/outside-file",
  });

  // Listing through symlink
  await testTool("list_files", {
    path: "security-test/outside-link",
  });

  // Writing through symlink
  await testTool("write_file", {
    path: "security-test/outside-link/unauthorized.txt",
    content: "should never be written",
  });

  // Valid new file
  await testTool("write_file", {
    path: "security-test/new-folder/new-file.txt",
    content: "valid write",
  });
    }


    await testFilesystemSecurity();
  async function testTool(
  name: string,
  args: Record<string, unknown>
) {
  console.log(`\n========== ${name} ==========`);

  const result = await executor.execute(
    name,
    JSON.stringify(args),
    context
  );

  console.dir(result, { depth: null });
}

}main().catch(console.error);