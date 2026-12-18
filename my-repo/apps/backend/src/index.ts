import express, { type Request, type Response } from "express";
import cors from "cors"
import userRoutes from "./routes/user";
import aiRoutes from "./routes/core"
import sandboxRoutes from "./routes/s"
import githubCallbackRoute from "./routes/github";
import taskRoutes from "./tasks/task-routes";
import dotenv from "dotenv";

const app = express();
const PORT = 3000;

dotenv.config()

console.log("E2B configured:", !!process.env.E2B_API_KEY);
app.use(cors({
    origin : "http://localhost:5173",
    credentials : true
}));
app.use(express.json());

app.use("/user",userRoutes);
app.use("/ai",aiRoutes);
app.use("/chat",taskRoutes);
app.use("/github",githubCallbackRoute);
app.use("/s",sandboxRoutes);
app.get("/",(req:Request,res:Response)=>{
    res.status(200).json({msg : "rab"});
    return;
})

app.listen(PORT,()=>console.log(`Server Started at ${PORT}`));