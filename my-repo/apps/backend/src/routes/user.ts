import express, { type Request, type Response } from "express"
import { signupUser,signInUser } from "../validation/user_validation";
import { prisma as prismaClient } from "@repo/db"

const router = express.Router();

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
        const newUser = await prismaClient.user.create({
            data : {
                name : name,
                username : username,
                email : email,
                password : password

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


export default router;
