
export interface SandboxConfig {
  timeoutMs?: number;
}

export interface CommandResult {
  stdout: string;
  stderr: string;
  exitCode: number;
}

export interface SandboxAdapter {
  create(config?: SandboxConfig): Promise<string>;

  execute(
    sandboxId: string,
    command: string,
    timeoutMs?: number
  ): Promise<CommandResult>;

  readFile(
    sandboxId: string,
    path: string
  ): Promise<string>;

  writeFile(
    sandboxId: string,
    path: string,
    content: string
  ): Promise<void>;

  destroy(sandboxId: string): Promise<void>;
}
