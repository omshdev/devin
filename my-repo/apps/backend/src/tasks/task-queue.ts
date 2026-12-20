import { Queue } from "bullmq";
import IORedis from "ioredis";

const connection = new IORedis({maxRetriesPerRequest : null})
export const taskQueue = new Queue('task-queue',{connection});