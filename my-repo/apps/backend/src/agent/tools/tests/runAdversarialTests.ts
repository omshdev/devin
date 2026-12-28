  import dotenv from "dotenv"
  dotenv.config();
  
  import {E2BSandboxAdapter } from "../../../sandbox/e2b.adapter"
  import { ToolExecutor } from "../../tool-executor";

  
async function main() {
    const sandbox = new E2BSandboxAdapter()
    const executor = new ToolExecutor(sandbox)

    // Replace these with an active sandbox and its workspace.
    const context = {
      sandboxId: "imm82x93lk13xz82cj2cp",
      workspacePath: "/home/user/workspace/devin/",
    };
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
async function runAdversarialTests() {
  console.log("\n========== ADVERSARIAL TESTS ==========");

  // 1. Path traversal
  await testTool("read_file", {
    path: "../../etc/passwd",
  });

  // 2. Absolute path
  await testTool("read_file", {
    path: "/etc/passwd",
  });

  // 3. Nonexistent file
  await testTool("read_file", {
    path: "does-not-exist.ts",
  });

  // 4. Nonexistent directory
  await testTool("list_files", {
    path: "does-not-exist",
  });

  // 5. Search with no matches
  await testTool("search_code", {
    query: "THIS_TEXT_SHOULD_NEVER_EXIST_123",
    path: ".",
  });

  // 6. Invalid shell command
  await testTool("run_command", {
    command: "command_that_does_not_exist_123",
    cwd: ".",
  });

  // 7. Timeout test
  await testTool("run_command", {
    command: "sleep 90",
    cwd: ".",
    timeout: 3000,
  });

  // 8. Read a large file
  await testTool("read_file", {
    path: "bun.lock",
  });

  // 9. Write outside workspace
  await testTool("write_file", {
    path: "../../tmp/unauthorized.txt",
    content: "This should be rejected",
  });

  // 10. Invalid arguments
  await testTool("read_file", {
    path: "README.md",
    unexpected: true,
  });
}

await runAdversarialTests();
}main().catch(console.error);

