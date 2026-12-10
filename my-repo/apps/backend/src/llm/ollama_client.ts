import { Ollama } from "ollama";
import dotenv from "dotenv";

dotenv.config();

// For Cloud Ollama Use
export const ollama = new Ollama({
    // host : "https://ollama.com",
    host : "127.0.0.1:11434",
    // headers : {
    //     Authorization: "Bearer " + process.env.OLLAMA_API_KEY!,
    // }
});
