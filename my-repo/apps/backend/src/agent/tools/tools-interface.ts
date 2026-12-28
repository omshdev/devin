export interface ToolContext {
    sandboxId : string;
    workspacePath : string;
}

export interface ToolResult {
    success : boolean;
    output? : string;
    error? : string;
}

export interface ToolHandler {
    execute(args : Record<string,unknown>,context : ToolContext):Promise<ToolResult>;
}