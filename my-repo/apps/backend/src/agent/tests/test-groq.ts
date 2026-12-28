import {GroqProvider} from "../providers/groq-provider"

const provider = new GroqProvider(process.env.DEVIN_AI_KEY!)

async function main(){

const response = await provider.generate({
    messages : [
        {
      role: "system",
      content: "You are a senior software engineer.",
    },
    {
      role: "user",
      content: "Explain how you would debug a failing Express API.",
    },
    ]
})


console.log("LLM Response:", response);

}
main()