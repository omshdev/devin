import type { ToolHandler,ToolContext } from "../tools-interface"
import type { SandboxAdapter } from "../../../sandbox/sandbox.types";


export class ReadFileTool implements ToolHandler{
    constructor(private sandbox : SandboxAdapter){}

    defination = {
        type: "function" as const,
        function : {
            name : "read_file",
            description : "Read the contents of a file inside the repository. Provide a repository-relative path.",
            parameters : {
                type : "object",
                properties : {
                    path : {
                        type : "string",
                        description:"Relative path of the file inside the repository.",
                    },
                },
                required : ["path"],
                additionalProperties : false
                
            }

        }

    }

    async execute(args : Record<string,unknown>,context: ToolContext){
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

     const normalized = filePath.split("/");

    if (normalized.some((part) => part === "..")) {
      return {
        success: false,
        error: "Path traversal is not allowed.",
      };
    }

    const absolutePath = `${context.workspacePath}/${filePath}`;

    try{
        const content = await this.sandbox.readFile(context.sandboxId,absolutePath);
        const MAX_CHARS = 30;

        return {
            success : true,
            output : content.length > MAX_CHARS ? content.slice(0,MAX_CHARS) + "\n\n[File truncated: maximum output size reached]" : content,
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

}