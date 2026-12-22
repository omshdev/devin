import {resolve,relative,isAbsolute,sep} from "path";
import type { SandboxAdapter } from "../sandbox/sandbox.types";

interface ToolExecutionContext {
  sandboxId: string;
  workspacePath: string;
}

interface ToolResult {
  success: boolean;
  output?: string;
  error?: string;
}

export class ToolExecutor {
  constructor(
    private readonly sandbox: SandboxAdapter
  ) {}

  async execute(
    toolName: string,
    rawArguments: string,
    context: ToolExecutionContext
  ): Promise<ToolResult> {
    let args: unknown;

    // 1. Parse model-generated JSON.
    try {
      args = JSON.parse(rawArguments);
    } catch {
      return {
        success: false,
        error: "Tool arguments must be valid JSON.",
      };
    }

    // 2. Dispatch only registered tools.
    switch (toolName) {
      case "list_files":
        return this.listFiles(args, context);

      default:
        return {
          success: false,
          error: `Unknown tool: ${toolName}`,
        };
    }
  }

  private async listFiles(
    args: unknown,
    context: ToolExecutionContext
  ): Promise<ToolResult> {
    // 3. Validate arguments.
    if (
      typeof args !== "object" ||
      args === null ||
      Array.isArray(args)
    ) {
      return {
        success: false,
        error: "Arguments must be a JSON object.",
      };
    }

    const input = args as Record<string, unknown>;

    if (
      Object.keys(input).some((key) => key !== "path") ||
      (input.path !== undefined && typeof input.path !== "string")
    ) {
      return {
        success: false,
        error: "Expected an optional string property named 'path'.",
      };
    }

    const requestedPath = (
      typeof input.path === "string" ? input.path : "."
    ).trim() || ".";

    // 4. Validate workspace.
    if (!isAbsolute(context.workspacePath)) {
      return {
        success: false,
        error: "Workspace path must be absolute.",
      };
    }

    const workspaceRoot = resolve(context.workspacePath);
    const targetPath = resolve(workspaceRoot, requestedPath);

    // 5. Prevent lexical path traversal.
    const pathFromRoot = relative(workspaceRoot, targetPath);

    if (
      isAbsolute(pathFromRoot) ||
      pathFromRoot === ".." ||
      pathFromRoot.startsWith(`..${sep}`)
    ) {
      return {
        success: false,
        error: "Path is outside the repository workspace.",
      };
    }

    // 6. Quote the path before passing it to the shell.
    const safePath = this.shellQuote(targetPath);

    try {
      const result = await this.sandbox.execute(
        context.sandboxId,
        `find ${safePath} -maxdepth 2 -mindepth 1 -print`,
        15_000
      );

      if (result.exitCode !== 0) {
        return {
          success: false,
          error: result.stderr || "Failed to list repository files.",
        };
      }

      return {
        success: true,
        output: result.stdout.slice(0, 20_000),
      };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Sandbox execution failed.",
      };
    }
  }

  private shellQuote(value: string): string {
    return `'${value.replace(/'/g, "'\\''")}'`;
  }
}
