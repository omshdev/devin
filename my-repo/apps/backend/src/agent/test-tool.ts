import "dotenv/config";

import {GroqProvider} from "./providers/groq-provider"
import { agentTools } from "./tools/tool-definations";


const provider = new GroqProvider(
  process.env.DEVIN_AI_KEY!
);

async function main() {
  const response = await provider.generate({
    messages: [
      {
        role: "system",
        content: `
You are an autonomous software engineering agent.

You have access to tools that help you explore repositories.

When you need to inspect repository files, use the available tools.
Do not pretend you have inspected files when you haven't.
        `,
      },
      {
        role: "user",
        content:
          "Explore the repository structure. Start by listing the root directory.",
      },
    ],
    tools: agentTools,
  });

  console.dir(response, { depth: null });
}

main().catch(console.error);
