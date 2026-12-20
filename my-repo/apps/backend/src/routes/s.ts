import { Router } from "express";
import { sandboxAdapter } from "../sandbox";

const router = Router();

router.post("/sandbox/test",async(_req,res)=>{
    let sandboxId : string | undefined;

    try{
        // create
        sandboxId = await sandboxAdapter.create();

        const result = await sandboxAdapter.execute(sandboxId,
        // execute
               `
  mkdir -p /home/user/workspace &&
  echo "Hello from E2B" > /home/user/workspace/test.txt &&
  cat /home/user/workspace/test.txt
  `,
  120000
        )

        // Read
        const content = await sandboxAdapter.readFile(
            sandboxId,"/home/user/workspace/test.txt"
        );
        
        return res.json({
            sandboxId,
            command: result,
            fileContent: content,
        });
    }catch(error){
        console.error(error);
        return res.status(500).json({ message: "Sandbox test failed" });
    }finally{
        if(sandboxId){
            await sandboxAdapter.destroy(sandboxId).catch(console.error);
        }
    }
});

export default router;