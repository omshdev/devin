import type { ToolDefination } from "../agent-types";

export const AgentTool: ToolDefination[] = [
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
            description: "Directory path relative to repository root.",
          },
        },
        additionalProperties: false,
      },
    },
  },

  {
    type: "function",
    function: {
      name: "read_file",
      description:
        "Read the contents of a file inside the repository.",
      parameters: {
        type: "object",
        properties: {
          path: {
            type: "string",
            description: "File path relative to repository root.",
          },
        },
        required: ["path"],
        additionalProperties: false,
      },
    },
  },

  {
    type: "function",
    function: {
      name: "write_file",
      description:
        "Create or overwrite a file inside the repository with the provided content.",
      parameters: {
        type: "object",
        properties: {
          path: {
            type: "string",
            description: "File path relative to repository root.",
          },
          content: {
            type: "string",
            description: "Complete content to write into the file.",
          },
        },
        required: ["path", "content"],
        additionalProperties: false,
      },
    },
  },

  {
    type: "function",
    function: {
      name: "run_command",
      description:
        "Execute a shell command inside the repository sandbox. Use this for installing dependencies, running tests, building projects, and inspecting command output.",
      parameters: {
        type: "object",
        properties: {
          command: {
            type: "string",
            description: "Shell command to execute.",
          },
          workingDirectory: {
            type: "string",
            description:
              "Working directory relative to repository root. Defaults to root.",
          },
          timeout: {
            type: "number",
            description:
              "Execution timeout in milliseconds. Maximum 60000.",
          },
        },
        required: ["command"],
        additionalProperties: false,
      },
    },
  },

  {
    type: "function",
    function: {
      name: "search_code",
      description:
        "Search for text or code patterns inside repository files. Returns matching file paths, line numbers, and matching lines.",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Text or regular expression to search for.",
          },
          path: {
            type: "string",
            description:
              "Directory or file path relative to repository root. Defaults to root.",
          },
          filePattern: {
            type: "string",
            description:
              "Optional file glob, for example *.ts or *.tsx.",
          },
          maxResults: {
            type: "number",
            description: "Maximum number of matching lines. Defaults to 50.",
          },
        },
        required: ["query"],
        additionalProperties: false,
      },
    },
  },
];