import { Worker } from "bullmq";
import IORedis from "ioredis"
import { prisma } from "@repo/db"
import { createRepositoryWorkspace } from "./repository-workspace-service"

const connection = new IORedis({ maxRetriesPerRequest : null});

const worker = new Worker('task-queue',async(job)=>{
    console.log(job.data);
// {
//   taskId: "cmxvwp9cx0002l67yvcqf66cy",
// }

    // just find task...
    // // taskId ... 
    const task = await prisma.task.findFirst({
        where : { id : job.data.taskId }
    });


    // create a workspace...
    const createWorkspace = await createRepositoryWorkspace({userId : Number(task?.userId),repositoryId : task?.repositoryId,installationId : task?.installation_id, branch : task?.branch})
    

    console.log("Create workspace",createWorkspace);
    if(!createWorkspace) { 
        console.log("error creating workspace");
        await prisma.task.update({ 
            where : {id : job.data.taskId},
            data : {
                status : "FAILED"
            }
        });
        throw new Error("Couldn't Create Workspace");
    }

    const final = await prisma.task.update({
        where : {id : job.data.taskId},
        data : {
            sandboxId : createWorkspace.sandboxId,
            workspacePath : createWorkspace.workspacePath,
            status : "RUNNING"
        }
    });

    console.log("FInAL YY DONE ",final);

    },{connection})
