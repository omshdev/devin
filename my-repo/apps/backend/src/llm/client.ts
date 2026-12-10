import { Mistral } from "@mistralai/mistralai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.OMSHDEV_DEVIN!
console.log("apikey",apiKey)
export const llmClient = new Mistral({apiKey : apiKey});
