import type { AgentMessage } from "../agent-types";

export interface AgentRunState{
    iteration : number;
    maxIterations : number;

    messages : AgentMessage[],

    tokenUsage : {
        estimatedTokens : number;
        maxTokens : number;
    };

    status : "running" | "completed" | "failed";
}