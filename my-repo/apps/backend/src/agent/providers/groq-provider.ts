import Groq from "groq-sdk";

import type { LLMRequest,LLMResponse } from "../agent-types";
import type { LLMProvider } from "./llm-provider-interface";


export class GroqProvider implements LLMProvider{
    private client : Groq;
    
    constructor(apiKey:string) {
        if(!apiKey){
            throw new Error("GROQ_API_KEY is Missing")
        }

        this.client = new Groq({apiKey : apiKey});
    }


    async generate(request: LLMRequest): Promise<LLMResponse> {
        const response = await this.client.chat.completions.create({
            model : process.env.LLM_MODEL ?? "openai/gpt-oss-120b",
// "openai/gpt-oss-120b" "qwen/qwen3.8-27b"
            messages : request.messages,
            ...(request.tools?.length?{
                tools : request.tools,
                tool_choice : "auto" as const,
            }:{}),

            temperature : request.temperature ?? 0.2,
            max_completion_tokens : request.maxTokens ?? 2048,
        });

        const message = response.choices[0]?.message;
        if(!message){
            throw new Error("Groq returned an empty response")
        }

        return {
            content : message.content ?? null,
            toolCalls : (message.tool_calls ?? []).map((call)=>({
                id : call.id,
                type : "function",
                function : {
                    name :  call.function.name,
                    arguments : call.function.arguments
                }
            })),
            finishReason : response.choices[0]?.finish_reason ?? null,
        }   
    }
}