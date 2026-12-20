import { z } from "zod";

export const taskValidation = z.object({
    prompt : z.string(),
    repositoryId : z.string(),
    installationId : z.string(),
    branch : z.string(),
})


