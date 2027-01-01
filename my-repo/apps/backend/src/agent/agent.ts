import { AgentTool } from "./tools/tool-definations";
import { ToolExecutor } from "./tools/tool-executor";
import {estimateTokens } from "./utils/token-estimator"
import type { ToolExecutionContext } from "./tools/tool-executor";
import type {LLMProvider,LLMRequest,LLMResponse,AgentMessage} from "./agent-types"
import { AgentRunStateManager } from "./state/agent-run-state"
import { ContextManager } from "./context/context-manager";

const SYSTEM_PROMPT = `
You are a software engineering agent.

Your task is to explore the repository and answer the user's question.

Rules:
- Start by inspecting the repository root.
- Explore only files and directories relevant to the task.
- Read a file only when its contents are needed.
- Do not read the same file repeatedly unless necessary.
- Do not repeat an already successful tool call with identical arguments.
- Once you have enough information, stop calling tools and provide your final answer.
- Never modify files unless explicitly requested.
- Be concise but technically accurate.`

export class Agent {
    constructor(private llmProvider : LLMProvider,private toolExecutor : ToolExecutor){}

    async run(prompt : string,context : ToolExecutionContext){
        const runState = new AgentRunStateManager({
            maxIterations : 15,
            maxTokens : 6500,
            initialMessages : [{role : "system",content : SYSTEM_PROMPT},{role : "user",content : prompt}],
        });
        // const messages : AgentMessage[] | any = [{role : "system",content : SYSTEM_PROMPT},{role : "user",content : prompt}]
        // const MAX_ITERATIONS = 15;
        const contextManager = new ContextManager({
            runState : runState,
            tools : AgentTool,
            maxContextTokens : 8000,
            compactionThreshold : 0.8
        });

        while(runState.startIteration()){
            const messages = runState.getMessages();

            const estimatedTokens = contextManager.estimateContextTokens();
            // const estimatedTokens = estimateTokens({messages,tools : AgentTool});
            console.log("Estimated request tokens:", estimatedTokens);

            runState.updateTokenUsage(estimatedTokens);
            if(runState.isTokenBudgetExceeded()){
                break;
            }

            const response = await this.llmProvider.generate({messages,tools:AgentTool});
            if(response.toolCalls.length > 0){
                runState.addMessage({
                    role :"assistant",
                    content : response.content,
                    tool_calls : response.toolCalls
                });

                for(const toolCall of response.toolCalls){
                    const result = await this.toolExecutor.execute(
                        toolCall.function.name,
                        toolCall.function.arguments,
                        context
                    );

                    runState.addMessage({
                        role : "tool",
                        tool_call_id : toolCall.id,
                        content : JSON.stringify(result)
                    });
                }
                continue;
            }
            if(response.finishReason === "stop"){
                runState.complete()
                return {success : true,output : response.content,state : runState.getSnapShot()};
            }
            runState.fail();
            return { success : false,error : `Unexpected finish reason: ${response.finishReason}`}
        }

//         for(let iteration = 0 ; iteration<MAX_ITERATIONS;iteration++){
//             // ask the llm what to do next
//         const estimatedTokens = estimateTokens({
//             messages,
//         tools: AgentTool,
//         });

// console.log("Estimated request tokens:", estimatedTokens);
//             const response = await this.llmProvider.generate({
//                 messages , tools : AgentTool,
//             });
// // console.log(
// //   "MESSAGE HISTORY:",
// //   JSON.stringify(messages, null, 2)
// // );
// //             console.log("ITERATION:", iteration);
// // console.log("FINISH REASON:", response.finishReason);
// // console.log("ASSISTANT CONTENT:", response.content);
// // console.log("TOOL CALLS:", JSON.stringify(response.toolCalls, null, 2));

//             // 2. handle tools calls..
//             if(response.toolCalls.length > 0){
//                 const assistantMessage : AgentMessage = {
//                     role : "assistant",
//                     content : response.content,
//                     tool_calls : response.toolCalls,
//                 }

//                 messages.push(assistantMessage);
            

//             // 3. execute each tool call sequentially...
//             for(const toolCall of response.toolCalls){
//                 const result = await this.toolExecutor.execute(
//                     toolCall.function.name,
//                     toolCall.function.arguments,
//                     context
//                 )

//                 // send this result back to convo..
//                 messages.push({
//                     role : "tool",
//                     tool_call_id : toolCall.id,
//                     content : JSON.stringify(result)
//                 });

                
//             };
//             continue;

//             }

//             if(response.finishReason === "stop"){
//                 return {
//                     success : true,
//                     output: response.content,
//                     iterations: iteration + 1,
//                 }
//             };
        
//             return {
//             success: false,
//             error: `Unexpected LLM finish reason: ${response.finishReason}`,
//             };
//         }
        const messages =  runState.getMessages()
        console.log("BEFORE : ",messages);
        const finalResponse = await this.llmProvider.generate({
  messages: [
    ...messages,
    {
      role: "user",
      content: `
        Your tool execution budget has been exhausted.
        Provide your best final answer using the information
        already collected.

        Do not request or execute more tools.
        Clearly mention anything you could not verify.
      `,
    },
  ],
});

const output = finalResponse.content?.trim() ?? "";
console.log("output ::",output)
if (!output || output.includes("<tool_call>")) {
  return {
    success: false,
    error: "Agent could not produce a valid final answer.",
    iterations: runState.getSnapShot().iteration + 1,
  };
}

return {
  success: true,
  output,
  iterations: runState.getSnapShot().iteration + 1,
};

    //      return {
    //   success: true,
    //   output : finalResponse.content,
    //   iterations : MAX_ITERATIONS+1
    // };
        
    }
}