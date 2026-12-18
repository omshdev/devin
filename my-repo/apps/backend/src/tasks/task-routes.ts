import express, { type Request, type Response } from "express";
import { sendMessageToLLM } from "../llm/sendMessageToLLM";
import { prisma } from "@repo/db";
import { validateRepositoryAccess } from "../github/github-repository-service";

const router = express.Router();

router.post("/tasks",async(req:Request,res:Response)=>{
    try{
        console.log("i am heere");
        const {prompt,repositoryId,installationId,branch} = req.body;
        console.log(prompt,repositoryId,installationId,branch)
         if (
      typeof prompt !== "string" ||
      !prompt.trim() ||
      !repositoryId ||
      !installationId ||
      typeof branch !== "string"
    ) {
      return res.status(400).json({
        message: "Invalid task request",
      });
    }

    const userId = 5

    // validate repo access through github.
    const repository = await validateRepositoryAccess({
        userId,
        repositoryId,
        installationId,
        branch,
    });
    

    // create initial task record..
    const task = await prisma.task.create({
        data : {
            userId,
            repositoryId : repository.repositoryId,
            prompt : prompt.trim(),
            installation_id : repository.installationId,
            repositoryFullName : repository.fullName,
            branch : repository.branch,
            status : "PENDING"
        },
    });

    
        return res.status(201).json({ msg : "Task Created!.",task});
    }catch(error){
        console.error(error instanceof Error ? error.message : error);
        res.status(400).json({ msg : "Something went wrong!"});
        return;
    }
});



export default router;
