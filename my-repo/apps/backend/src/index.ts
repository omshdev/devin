import express from "express";
import cors from "cors"
import userRoutes from "./routes/user";
import aiRoutes from "./routes/core"
import dotenv from "dotenv";

const app = express();
const PORT = 3000;

dotenv.config()

app.use(cors());
app.use(express.json());

app.use("/user",userRoutes);
app.use("/ai",aiRoutes);
app.get("/",(req,res)=>{
    res.status(200).json({msg : "rab"});
    return;
})

app.listen(PORT,()=>console.log(`Server Started at ${PORT}`));