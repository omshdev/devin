import type { AgentRunState } from "./agent-run-state-types";
import type { AgentMessage } from "../agent-types";

interface AgentRunStateConfig{
    initialMessages : AgentMessage[];
    maxIterations : number;
    maxTokens : number;
};

export class AgentRunStateManager{
    private state : AgentRunState;
    constructor(config : AgentRunStateConfig){
        this.state = {
            iteration : 0,
            maxIterations : config.maxIterations,
            messages :[...config.initialMessages],
            tokenUsage : {estimatedTokens : 0,maxTokens : config.maxTokens},
            status : "running"
        };
    }

    // conversation History.
    getMessages():AgentMessage[]{
        return [...this.state.messages];
    };

    addMessage(message : AgentMessage):void{
        this.state.messages.push(message);
    }

    // Iteration Management.
    startIteration():boolean{
        if(this.state.status !== "running") return false;

        if(this.state.iteration >= this.state.maxIterations){
            return false;
        }

        this.state.iteration++;
        return true;
    };


    // Token Management.
    updateTokenUsage(estimatedTokens : number):void{
        this.state.tokenUsage.estimatedTokens = estimatedTokens;
    }

    isTokenBudgetExceeded():boolean{
        return (this.state.tokenUsage.estimatedTokens >= this.state.tokenUsage.maxTokens)        
    }

    // lifecycle management.
    complete():void{
        this.state.status = "completed";
    }

    fail():void{
        this.state.status = "failed";
    }

    getSnapShot():AgentRunState{
        return {...this.state,messages : [...this.state.messages],tokenUsage : {...this.state.tokenUsage},maxIterations : this.state.maxIterations}
    }

    
}