import { createAppAuth } from "@octokit/auth-app";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";
import dotenv from "dotenv";
dotenv.config()

const privateKeyPath = resolve(
  process.cwd(),
  process.env.GITHUB_PRIVATE_KEY_PATH!
);

const privateKey = readFileSync(privateKeyPath, "utf8");
console.log(privateKey);
const appAuth = createAppAuth({
    appId : process.env.GITHUB_APP_ID!,
    privateKey : privateKey
});

export async function generateInstallationToken(installation_id : bigint,repositoryId : bigint){
    
    if (installation_id <= 0n || repositoryId <= 0n) {
    throw new Error("Invalid installation or repository ID");
  }
    
    
    const authentication = await appAuth({
        type : "installation",
        installationId : Number(installation_id),

        // restrict the token to selected repo
        repositoryIds : [Number(repositoryId)],

        // start with read access only for as of now..
        permissions : {
            contents : "read",
        },
    });
    return { token : authentication.token, expiresAt : authentication.expiresAt,}
}

