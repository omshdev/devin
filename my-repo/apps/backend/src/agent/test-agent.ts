import { sandboxAdapter } from "../sandbox";
import { Agent } from "./agent";
import {GroqProvider} from "./providers/groq-provider"
import { ToolExecutor } from "./tools/tool-executor";


// const agent = new Agent(new GroqProvider(),new ToolExecutor(sandboxAdapter))
console.log(process.env.DEVIN_AI_KEY!);


(async()=>{
const groqPro = new GroqProvider(process.env.DEVIN_AI_KEY!);
const toll  = new ToolExecutor(sandboxAdapter);

const agent = new Agent(groqPro,toll)

const context = {
      sandboxId: "iqnx7mhgiv425mqx3tuwr",
      workspacePath: "/home/user/workspace/devin/",
    };


const response = await agent.run(`Explore this repository.

1. Identify the backend and frontend entry points.
2. Find the database configuration.
3. Explain the overall architecture.

Do not modify any files.`,context);

console.log("FINAL : DD: *** ",response);

})()
