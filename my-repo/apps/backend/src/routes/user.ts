import express, { type Request, type Response } from "express"
import { signupUser,signInUser } from "../validation/user_validation";
import { prisma as prismaClient } from "@repo/db"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import bcryt from "bcrypt";

dotenv.config()

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET! 

// auth routes

router.post("/signup",async(req:Request,res:Response)=>{
    try{        
        
        const {name,email,username,password} = req.body;

        // validation
        const { success } = signupUser.safeParse(req.body);
        console.log(success);
        if(!success) { return res.status(400).json({ msg : "data is not valid"})};

        // check user exists in db!
        const isUserExist =  await prismaClient.user.findFirst({ 
            where : {
                OR:[{email,username}]
            }
        });

        if(isUserExist) { return res.status(400).json({ msg : "user already exists!"})};
        // save to db
        const saltRounds = 10;
        const hashedPassword = await bcryt.hash(password,saltRounds);

        const newUser = await prismaClient.user.create({
            data : {
                name : name,
                username : username,
                email : email,
                password : hashedPassword

            }
        });
        
        // return to user
        return res.status(200).json({ msg : "user created!",_id : newUser.id});        

    }catch(error){
        console.error(error);
        res.status(400).json({ msg : "Something Went Wrong!",error});
        return;
    }
})

router.post("/signin",async(req:Request,res:Response)=>{
    try{
        const {email,username,password} = req.body;
        
        // validate the body
        const {success} = signInUser.safeParse(req.body);
        
        if(!success) return res.status(400).json({ msg : "invalid inputs!"});

        // check user exists or not in db!
        const isUserExist = await prismaClient.user.findFirst({ 
            where : {OR:[ {email} , {username} ] }
        });
        
        if(!isUserExist) return res.status(404).json({ msg: "user not found! signup first! "});
        const hashedPassword = await bcryt.compare(password,isUserExist.password);
        
        if(!hashedPassword) return res.status(400).json({ msg : "invalid credentials!"});
        
        const token = jwt.sign({userId:isUserExist.id},JWT_SECRET)

        return res.status(200).json({ msg : "Login Successful!",token:token});
        
    }catch(error){
        console.error(error instanceof Error ? error.message : error);
        return res.status(400).json({ msg : "something went wrong!",error});
        
    }
})

export default router;
