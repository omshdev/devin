import express, { type Request, type Response } from "express"
import { signupUser,signInUser } from "../validation/user_validation";
const router = express.Router();

// auth routes

router.post("/signup",async(req:Request,res:Response)=>{
    try{
        const {name,email,username,password} = req.body;

        // validation
        const { success } = signupUser.safeParse(req.body);
        
        if(!success) { return res.status(400).json({ msg : "data is not valid"})};

        // check user exists in db!
        
        // save to db
        
        // return to user


    }catch(error){
        res.status(400).json({ msg : "Something Went Wrong!"});
        return;
    }
})


export default router;
