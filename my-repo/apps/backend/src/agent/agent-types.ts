export interface ToolDefination{
    type : "function";
    function : {
        name : string;
        description : string;
        parameters : Record<string,unknown>;
    };
}

export interface AgentMessage{
}

export interface AgentToolCall{

}

export interface LLMRequest{
    messages : AgentMessage[] | any;
    tools? : ToolDefination[] | any;
    temperature? : number;
    maxTokens? : number;
}
export interface LLMResponse{
    content : string | null;
    toolCalls : AgentToolCall[];
    finishReason : string | null;
}