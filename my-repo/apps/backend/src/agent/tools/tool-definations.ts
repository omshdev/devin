import { properties } from "zod";
import type { ToolDefination } from "../agent-types";

export const agentTools : ToolDefination[] = [
    {
    type: "function",
    function: {
      name: "list_files",
      description:
        "List files and directories inside the repository. Use an empty path or omit path to list the repository root.",
      parameters: {
        type: "object",
        properties: {
          path: {
            type: "string",
            description:
              "Directory path relative to repository root. Defaults to the root directory.",
          },
        },
        additionalProperties: false,
      },
    },
  },
]