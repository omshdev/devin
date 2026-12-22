import type {LLMRequest,LLMResponse} from "../agent-types"

export interface LLMProvider{
    generate(request : LLMRequest): Promise<LLMResponse>
}