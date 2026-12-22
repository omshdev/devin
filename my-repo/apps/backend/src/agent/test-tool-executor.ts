import dotenv from "dotenv"
dotenv.config();

import {E2BSandboxAdapter } from "../sandbox/e2b.adapter"
import { ToolExecutor } from "./tool-executor";

async function main() {
  const sandbox = new E2BSandboxAdapter();
  const executor = new ToolExecutor(sandbox);

  // Replace these with an active sandbox and its workspace.
  const context = {
    sandboxId: "ieyhxoj76z5ynquuadctt",
    workspacePath: "/home/user/workspace/personal-stuff",
  };

  const result = await executor.execute(
    "list_files",
    JSON.stringify({ path: "" }),
    context
  );

  console.dir(result, { depth: null });
}

main().catch(console.error);