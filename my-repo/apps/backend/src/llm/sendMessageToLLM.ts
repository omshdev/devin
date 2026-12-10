import { ollama } from "./ollama_client"

const SYSTEM_PROMPT = "your're an intellignet model"
const DEFAULT_SYSTEM_PROMPT = ""
export async function sendMessageToLLM(prompt: any){
    console.log("i am here")
    const response:any = await ollama.chat({ 
        model : "qwen3:latest",
        messages : [
            {role : "system" , content: SYSTEM_PROMPT || DEFAULT_SYSTEM_PROMPT},
            { role : "user",content : prompt}
        ]
    });
    
    const responseContent =  response.message.content;
    return responseContent;
}







    