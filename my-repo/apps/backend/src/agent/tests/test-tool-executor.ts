import dotenv from "dotenv"
dotenv.config();

import {E2BSandboxAdapter } from "../../sandbox/e2b.adapter"
import { ToolExecutor } from "../tools/tool-executor";

async function main() {
  const sandbox = new E2BSandboxAdapter();
  const executor = new ToolExecutor(sandbox);

  // Replace these with an active sandbox and its workspace.
  const context = {
    sandboxId: "iqnx7mhgiv425mqx3tuwr",
    workspacePath: "/home/user/workspace/devin/",
  };

  // List files
  const result = await executor.execute(
    "list_files",
    JSON.stringify({ path: "." }),
    context
  );
  
  console.log("result :  ",result);
}

main().catch(console.error);