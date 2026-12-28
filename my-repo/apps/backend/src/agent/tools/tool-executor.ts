import { resolve,relative,isAbsolute,sep } from "path";
import type { SandboxAdapter } from "../../sandbox/sandbox.types";
import {limitOutput} from "../utils/output-limiter"
export interface ToolExecutionContext {
  sandboxId: string;
  workspacePath: string;
}

interface ToolResult {
  success: boolean;
  output?: string;
  error?: string;
  exitCode? : number;
}

type ToolArgs = Record<string,unknown>;

export class ToolExecutor {
  constructor(private readonly sandbox: SandboxAdapter) {}

  async execute(
    toolName: string,
    rawArguments: string,
    context: ToolExecutionContext
  ): Promise<ToolResult> {
    let args: unknown;
    let result:ToolResult | any;
    // 1. Parse model-generated JSON.
    try {
      args = JSON.parse(rawArguments);
     
      console.log("TOOL NAME:", toolName);
  console.log("PARSED ARGS:", args);
  console.log("ARGUMENT KEYS:", Object.keys(args as object));
    } catch {
      return {
        success: false,
        error: "Tool arguments must be valid JSON.",
      };
    }

    // 2. Dispatch only registered tools.
    switch (toolName) {
      case "list_files":
        result = this.listFiles(args, context);
        break;
      
      case "read_file":
        result = this.readFile(args,context);
        break;
      
      case "write_file":
        result = this.writeFile(args,context);
        break;
      
      case "run_command":
        result = this.runCommand(args,context);
        break;
      
      case "search_code":
        result = this.searchCode(args,context);
        break;
  
      default:
        return {
          success: false,
          error: `Unknown tool: ${toolName}`,
        };
    }

      if (typeof result.output === "string") {
    const limited = limitOutput(result.output);

    result.output = limited.output;

    result.metadata = {
      ...result.metadata,
      truncated: limited.truncated,
      originalBytes: limited.originalBytes,
    };
  }
  return result;
  }

  
  // shared helpers.

  private isObject(value:unknown):value is ToolArgs{
    return (
      typeof value === "object" && value !== null && !Array.isArray(value)
    );
  }

   private hasOnlyKeys(
    args: ToolArgs,
    allowedKeys: string[]
  ): boolean {
    return Object.keys(args).every((key) =>
      allowedKeys.includes(key)
    );
  }

  private async resolveWorkspacePath(
  sandboxId: string,
  requestedPath: string,
  workspacePath: string,
  mode: "existing" | "write" = "existing"
): Promise<string | null> {

  // 1. Reject absolute paths
  if (isAbsolute(requestedPath)) {
    return null;
  }

  // 2. Resolve lexical path
  const workspaceRoot = resolve(workspacePath);
  const targetPath = resolve(workspaceRoot, requestedPath);

  // 3. Check lexical containment
  const relativePath = relative(workspaceRoot, targetPath);

  if (
    isAbsolute(relativePath) ||
    relativePath === ".." ||
    relativePath.startsWith(`..${sep}`)
  ) {
    return null;
  }

  try {
    // 4. Resolve canonical workspace root inside E2B
    const rootResult = await this.sandbox.execute(
      sandboxId,
      `realpath -e -- ${this.shellQuote(workspaceRoot)}`
    );

    if (rootResult.exitCode !== 0) {
      return null;
    }

    const canonicalRoot = rootResult.stdout.trim();

    // 5. Resolve target inside E2B
    const flag = mode === "write" ? "-m" : "-e";

    const targetResult = await this.sandbox.execute(
      sandboxId,
      `realpath ${flag} -- ${this.shellQuote(targetPath)}`
    );

    if (targetResult.exitCode !== 0) {
      return null;
    }

    const canonicalTarget = targetResult.stdout.trim();

    // 6. Check canonical containment
    const canonicalRelative = relative(
      canonicalRoot,
      canonicalTarget
    );

    if (
      isAbsolute(canonicalRelative) ||
      canonicalRelative === ".." ||
      canonicalRelative.startsWith(`..${sep}`)
    ) {
      return null;
    }

    return canonicalTarget;

  } catch {
    return null;
  }
}

  private shellQuote(value: string): string {
    return `'${value.replace(/'/g, "'\\''")}'`;
  }

  private async listFiles(
    args: unknown,
    context: ToolExecutionContext
  ): Promise<ToolResult> {
    // 3. Validate arguments.
    if(!this.isObject(args)){
      return {success : false,error : "invalid arguments."}
    }

    if(!this.hasOnlyKeys(args,["path"])){
      return {
        success : false,error : "unexpected arguments provided.."
      }
    }



    const requestedPath = args.path;

    if(typeof(requestedPath) !== "string"){
      return {
        success : false,
        error : "path must be string."
      }
    }

    const targetPath = await this.resolveWorkspacePath(context.sandboxId,requestedPath,context.workspacePath);
    if(!targetPath){
       return {
        success: false,
        error: "Path is outside the repository workspace.",
      };
    }

    // 6. Quote the path before passing it to the shell.
    const safePath = this.shellQuote(targetPath);

    try {

      const check = await this.sandbox.execute(
  context.sandboxId,
  `test -d '${safePath}'`
);

if (check.exitCode !== 0) {
  return {
    success: false,
    error: "Directory does not exist."
  };
}
      const result = await this.sandbox.execute(
        context.sandboxId,
        `find ${safePath} \
-maxdepth 2 \
-mindepth 1 \
-not -path '*/.git/*' \
-not -path '*/node_modules/*' \
-not -path '*/dist/*' \
-not -path '*/build/*' \
-print | head -200`,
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
  
  private async readFile(args : unknown,context : ToolExecutionContext):Promise<ToolResult>{
      if (!this.isObject(args)) {
      return {
        success: false,
        error: "Invalid arguments.",
      };
    } 

      if (!this.hasOnlyKeys(args, ["path"])) {
      return {
        success: false,
        error: "Unexpected arguments provided.",
      };
    }
    
     
       const filePath = args.path;
        
        // validate filePath...
        if (typeof filePath !== "string" || !filePath.trim()) {
        return { success: false, error: "A valid file path is required.",}
        }

        // verify that path is not absolute path and it is relative path instead..
        if (
      filePath.startsWith("/") ||
      filePath.includes("\\") ||
      filePath.includes("\0")
    ) {
      return {
        success: false,
        error: "Only relative paths are allowed.",
      };
    }

    const targetPath = await this.resolveWorkspacePath(context.sandboxId,filePath,context.workspacePath);
    
    if(!targetPath){
      return {
        success : false,
        error :"Path is outside the repository workspace.",
      }
    }


    try{
        const content = await this.sandbox.readFile(context.sandboxId,targetPath);
        // const MAX_CHARS = 30;

        return {
            success : true,
            // output : content.length > MAX_CHARS ? content.slice(0,MAX_CHARS) + "\n\n[File truncated: maximum output size reached]" : content,
            output : content
        };

    }catch(error){
        return {
            success : false,
            error :  error instanceof Error
            ? error.message
            : "Failed to read file.",
        }
    }
  }
  private async writeFile(args : unknown,context : ToolExecutionContext){
    if(!this.isObject(args)){
       return {
        success: false,
        error: "Invalid arguments.",
      };
    }
    
    if (!this.hasOnlyKeys(args, ["path", "content"])) {
      return {
        success: false,
        error: "Unexpected arguments provided.",
      };
    }    

    const filePath = args.path;
    const content = args.content;
      if (
      typeof filePath !== "string" ||
      !filePath.trim() ||
      filePath.includes("\\") ||
      filePath.includes("\0") ||
      isAbsolute(filePath)
    ) {
      return {
        success: false,
        error: "A valid relative file path is required.",
      };
    }

    if (typeof content !== "string") {
      return {
        success: false,
        error: "File content must be a string.",
      };
    }

    const MAX_CONTENT_SIZE = 100_000;

    if(content.length > MAX_CONTENT_SIZE){
      return {
        success : false,
        error: "File content exceeds the 100KB character limit.",
      }
    }

    const targetPath = await this.resolveWorkspacePath(context.sandboxId,filePath,context.workspacePath);
     
    if (!targetPath) {
      return {
        success: false,
        error: "Path is outside the repository workspace.",
      };
    }

    try {
      // Ensure parent directory exists.
      const parentDirectory = resolve(targetPath, "..");

      const mkdirResult = await this.sandbox.execute(
        context.sandboxId,
        `mkdir -p ${this.shellQuote(parentDirectory)}`,
        10_000
      );

      if (mkdirResult.exitCode !== 0) {
        return {
          success: false,
          error: mkdirResult.stderr || "Failed to create directory.",
        };
      }

      await this.sandbox.writeFile(
        context.sandboxId,
        targetPath,
        content
      );

      return {
        success: true,
        output: `Successfully wrote ${content.length} characters to ${filePath}.`,
      };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to write file.",
      };
    }
  }
  private async runCommand(args : unknown,context : ToolExecutionContext){
    if(!this.isObject(args)){
       return { 
        success: false,
        error: "Invalid arguments.",
      };
    }

    if (
      !this.hasOnlyKeys(args, [
        "command",
        "workingDirectory",
        "timeout",
        "cwd"
      ])
    ) {
      return {
        success: false,
        error: "Unexpected arguments provided.",
      };
    }

    const command = args.command;

    if(typeof command !== "string" || !command.trim()){
      return {
        success: false,
        error: "A valid command is required.",
      }
    }

    const workingDirectory = args.workingDirectory ?? ".";

     if (
      typeof workingDirectory !== "string" ||
      workingDirectory.includes("\0")
    ) {
      return {
        success: false,
        error: "Invalid working directory.",
      };
    }

    const targetDirectory = await this.resolveWorkspacePath(
      context.sandboxId,
      workingDirectory,
      context.workspacePath
    );

    if (!targetDirectory) {
      return {
        success: false,
        error: "Working directory is outside the repository.",
      };
    }

    const timeout =
      typeof args.timeout === "number" &&
      Number.isInteger(args.timeout)
        ? Math.min(Math.max(args.timeout, 1_000), 60_000)
        : 30_000;

    try {
      const result = await this.sandbox.execute(
        context.sandboxId,
        `cd ${this.shellQuote(targetDirectory)} && ${command}`,
        timeout
      );

      const MAX_OUTPUT = 20_000;

      const output = [
        result.stdout
          ? `STDOUT:\n${result.stdout.slice(0, MAX_OUTPUT)}`
          : "",
        result.stderr
          ? `STDERR:\n${result.stderr.slice(0, MAX_OUTPUT)}`
          : "",
      ]
        .filter(Boolean)
        .join("\n\n");

      return {
        success: result.exitCode === 0,
        output: output || "Command executed with no output.",
        exitCode: result.exitCode,
      };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Command execution failed.",
      };
    }

  }
  private async searchCode(args : unknown,context : ToolExecutionContext){
    if(!this.isObject(args)){
       return {
        success: false,
        error: "Invalid arguments.",
      };
    }

        if (
      !this.hasOnlyKeys(args, [
        "query",
        "path",
        "filePattern",
        "maxResults",
      ])
    ) {
      return {
        success: false,
        error: "Unexpected arguments provided.",
      };
    }

    const query = args.query;

    if (typeof query !== "string" || !query.trim()) {
      return {
        success: false,
        error: "A search query is required.",
      };
    }

    const requestedPath = args.path ?? ".";

    if (
      typeof requestedPath !== "string" ||
      requestedPath.includes("\0")
    ) {
      return {
        success: false,
        error: "Invalid search path.",
      };
    }

    const targetPath = await this.resolveWorkspacePath(
      context.sandboxId,
      requestedPath,
      context.workspacePath
    );

    if (!targetPath) {
      return {
        success: false,
        error: "Search path is outside the repository.",
      };
    }

    const filePattern = args.filePattern;

    if (
      filePattern !== undefined &&
      (typeof filePattern !== "string" ||
        !filePattern.trim() ||
        filePattern.startsWith("-"))
    ) {
      return {
        success: false,
        error: "Invalid file pattern.",
      };
    }

    const maxResults =
      typeof args.maxResults === "number" &&
      Number.isInteger(args.maxResults)
        ? Math.min(Math.max(args.maxResults, 1), 100)
        : 50;

    try {
      const patternArgument = filePattern
  ? `--include=${this.shellQuote(filePattern)}`
  : "";

const command = [
  "grep",
  "-rn",
  "-F",
  "--binary-files=without-match",
  "--exclude-dir=.git",
  "--exclude-dir=node_modules",
  "--exclude-dir=dist",
  "--exclude-dir=build",
  patternArgument,
  "--",
  this.shellQuote(query),
  this.shellQuote(targetPath),
  "| head -n " + maxResults,
]
  .filter(Boolean)
  .join(" ");


      const result = await this.sandbox.execute(
        context.sandboxId,
        command,
        20_000
      );

      // ripgrep returns 1 when there are no matches.
      if (result.exitCode === 1) {
        return {
          success: true,
          output: "No matching results found.",
        };
      }

      if (result.exitCode !== 0) {
        return {
          success: false,
          error: result.stderr || "Code search failed.",
        };
      }

      return {
        success: true,
        output:
          result.stdout.slice(0, 20_000) ||
          "No matching results found.",
      };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Code search failed.",
      };
    }

  }
  
}
