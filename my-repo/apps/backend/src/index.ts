import express, { type Request, type Response } from "express";
import cors from "cors"
import userRoutes from "./routes/user";
import aiRoutes from "./routes/core"
import githubCallbackRoute from "./routes/github";
import dotenv from "dotenv";

const app = express();
const PORT = 3000;

dotenv.config()

app.use(cors({
    origin : "http://localhost:5173",
    credentials : true
}));
app.use(express.json());

app.use("/user",userRoutes);
app.use("/ai",aiRoutes);
app.use("/github",githubCallbackRoute);
app.get("/",(req:Request,res:Response)=>{
    res.status(200).json({msg : "rab"});
    return;
})

app.listen(PORT,()=>console.log(`Server Started at ${PORT}`));