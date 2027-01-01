import type { ToolDefination,AgentMessage } from "../agent-types";
import { AgentRunStateManager } from "../state/agent-run-state";
import { estimateTokens } from "../utils/token-estimator";

interface ContextManagerConfig{
    runState: AgentRunStateManager;
    tools : ToolDefination[];
    maxContextTokens : number;
    compactionThreshold? : number;
}

export class ContextManager{
    constructor(private config : ContextManagerConfig){}

    // build the current model facing context...
    getContext():AgentMessage[]{
        const messages = this.config.runState.getMessages();
        return messages;
    }
        
    estimateContextTokens():number{
        const messages = this.getContext()
        return estimateTokens({messages,tools : this.config.tools});    
    };


    shouldCompact(): boolean {
        const estimatedTokens = this.estimateContextTokens();
        const threshold = this.config.compactionThreshold ?? 0.8;
        return (estimatedTokens >= this.config.maxContextTokens * threshold)
    }
    

}