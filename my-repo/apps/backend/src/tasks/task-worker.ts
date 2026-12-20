import { prisma } from "@repo/db";
import { taskQueue } from "./task-queue"

const sleep = (ms: number) =>
new Promise(resolve => setTimeout(resolve, ms));
(async function publishOutboxEvents(){
    while(true){

        const events = await prisma.outboxEvent.findMany({
        where : {
            status : "PENDING"
        },
        orderBy : {
            createdAt : "asc"
        },
        take : 20,
    });


    for(const event of events){
        try{
            if(event.eventType === "TASK_INITIALIZATION_REQUESTED"){
            const payload = event.payload as {taskId : string};
            console.log("event : ",event );
            console.log("payload : ",payload);
            await taskQueue.add('process-tasks',payload,{
                jobId : `initialize-${payload.taskId}`,
                attempts : 3, 
                backoff : {
                    type : "exponential",
                    delay : 2000
                }
            })
        }
        await prisma.outboxEvent.update({
            where : {id : event.id},
            data : {
                status : "PUBLISHED",
                publishedAt : new Date()
            }

        });

        
        await sleep(2000);
        }catch(error){
            console.error("Outbox publishing failed:", event.id, error);
            await prisma.outboxEvent.update({
                where : {id : event.id},
                data : {
                    attempts : {increment : 1},
                }
            })
        }
        
    }
    }
})()