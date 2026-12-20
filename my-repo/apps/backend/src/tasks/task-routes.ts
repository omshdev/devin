import express, { type Request, type Response } from "express";
import { prisma } from "@repo/db";
import { validateRepositoryAccess } from "../github/github-repository-service";
import { createRepositoryWorkspace } from "../workspace/repository-workspace-service";
import { taskValidation } from "../validation/task_validation";

const router = express.Router();

router.post("/tasks",async(req:Request,res:Response)=>{
    try{
        const {prompt,repositoryId,installationId,branch} = req.body;
        
    
        const {success} = taskValidation.safeParse(req.body);
        if(!success) return res.status(400).json({ msg : "Invalid task request",});
        
        const userId = 5

       // validate repo access through github.
        const repository = await validateRepositoryAccess({
            userId,
            repositoryId,
            installationId,
            branch,
        });
    
        // create initial task record..
        const task = await prisma.$transaction(async(tx)=>{
            const createdTask = await tx.task.create({
                data : {
            userId,
            repositoryId :repository.repositoryId.toString(),
            prompt : prompt.trim(),
            installation_id : repository.installationId.toString(),
            repositoryFullName : repository.fullName,
            branch : repository.branch,
            status : "PENDING"
        },
            })
            await tx.outboxEvent.create({
                data : {
                    aggregateId : createdTask.id,
                    eventType : "TASK_INITIALIZATION_REQUESTED",
                    payload : {
                        taskId : createdTask.id
                    }
                }
            });
            return createdTask;
        });
    

    return res.status(201).json({
      message: "Task accepted",
      taskId: task.id,
      status: task.status,
    });
    
}catch(error){
        console.error(error instanceof Error ? error.message : error);
         return res.status(500).json({
      message: "Unable to create task",
    });
    }
});



export default router;
