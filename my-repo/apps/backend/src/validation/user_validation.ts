import { z } from "zod";

export const signupUser = z.object({
    name : z.string(),
    username : z.string(),
    email : z.email.toString(),
    password : z.string().min(8),
});

export const signInUser = z.object({
    username : z.string().optional(),
    email : z.string().optional(),
    password : z.string().min(8)
}).refine((data)=>{
    Boolean(data.username || data.email),{
        message : "Either username or email is required",
        path : ["username"] // Attaches the error message to the 'username' field
    }
})







