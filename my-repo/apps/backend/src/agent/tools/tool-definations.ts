import { properties } from "zod";
import type { ToolDefination } from "../agent-types";

export const agentTools : ToolDefination[] = [
    {
        type : "function",
        function : {
            name : "list_files",
            description : "List files and directories inside the repository. Use this to explore the codebase.",
            parameters : {
                type : "object",
                properties : {
                    path : {
                        type : "string",
                        description: "Directory path relative to the repository root.",
                    }
                },
                required: ["path"],
                additionalProperties :false
            }

        }
    }
]