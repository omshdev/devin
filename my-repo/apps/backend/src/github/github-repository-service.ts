import { prisma } from "@repo/db";
import { githubApp } from "./github-app";

interface ValidateRepositoryInput{
    userId : number;
    repositoryId : string;
    installationId : string;
    branch : string;
}

export async function validateRepositoryAccess({
    userId,
    repositoryId,
    installationId,
    branch,
}:ValidateRepositoryInput){
    if(!repositoryId  || !installationId || !branch.trim())
        throw new Error("Invalid Repository Selection!");

    // 1. verify installation ownership in db
    const installation = await prisma.githubInstallation.findFirst({
        where : {userId,installationId}
    });

    if(!installation){
        throw new Error("Github installation not found!");
    }
    // then access github using installation.
    const octokit = await githubApp.getInstallationOctokit(Number(installationId));

    // fetch the repo using repoId.
    const {data : repo }  = await octokit.request(
        "GET /repositories/{repository_id}",
        {
         repository_id:Number(repositoryId)
        }
    )

    if(repo.id.toString() !== repositoryId.toString()){
        throw new Error("Repository Validation Failed!.")
    }

    // verfiy that requested branch exists!.

    await octokit.request(
        "GET /repos/{owner}/{repo}/branches/{branch}",
        {
            owner: repo.owner.login,
            repo : repo.name,
            branch
        }
    );
    return {
        repositoryId: repo.id,
        installationId,
        fullName: repo.full_name,
        owner: repo.owner.login,
        name: repo.name,
        branch,
        private: repo.private,
    }
}