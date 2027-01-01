export interface ToolDefination{
    type : "function";
    function : {
        name : string;
        description : string;
        parameters : Record<string,unknown>;
    };
}

export interface AgentMessage{
    role : "system" | "user" | "assistant" | "tool";
    content : string | null;
    
    // Only assistant messages containing tool calls need this.
    tool_calls?: AgentToolCall[];
     // Required when role is "tool".
    tool_call_id?: string;
}

export interface AgentToolCall{
    id : string;
    type : "function";
    function: {
        name : string;
        arguments : string;
    }

}

export interface LLMProvider {
  generate(request: LLMRequest): Promise<LLMResponse>;
}

export interface LLMRequest{
    messages : AgentMessage[] | any;
    tools? : ToolDefination[] | any;
    temperature? : number;
    maxTokens? : number;
}
export interface LLMResponse{
    content : string | null;
    toolCalls : AgentToolCall[] | any;
    finishReason : string | null;
}