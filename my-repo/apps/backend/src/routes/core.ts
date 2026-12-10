import express, { type Request, type Response } from "express";
import { sendMessageToLLM } from "../llm/sendMessageToLLM";

const router = express.Router();

router.post("/ask",async(req:Request,res:Response)=>{
    try{
        const query = req.body.query;
        const response = await sendMessageToLLM(query);
        return res.status(200).json({ msg : response});
    }catch(error){
        console.error(error instanceof Error ? error.message : error);
        res.status(400).json({ msg : "Something went wrong!"});
        return;
    }
});



export default router;
