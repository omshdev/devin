import { Sandbox } from "e2b";
import type {
    SandboxAdapter,SandboxConfig,CommandResult
} from "./sandbox.types";

export class E2BSandboxAdapter implements SandboxAdapter {
    // Cache live SDK instances inside this backend process.
    private sandboxes = new Map<string,Sandbox>();

    async create(config?: SandboxConfig): Promise<string> {
        const sandbox = await Sandbox.create({
            timeoutMs : config?.timeoutMs ?? 15 * 60 * 1000,
        });

        this.sandboxes.set(sandbox.sandboxId,sandbox);
        
        console.log("E2B sandbox created:", sandbox.sandboxId);
        
        return sandbox.sandboxId;
    }

    private async getSandbox(sandboxId : string):Promise<Sandbox>{
        const existing = this.sandboxes.get(sandboxId);
        
        if(existing){
            return existing;
        }

        // Reconnect when the SDK instance isn't in this process's cache.
        const sandbox = await Sandbox.connect(sandboxId);

        this.sandboxes.set(sandboxId,sandbox);
        
        return sandbox;

    };

    async execute(sandboxId: string, command: string, timeoutMs?: 120_000): Promise<CommandResult> {
        const sandbox = await this.getSandbox(sandboxId);

        const result = await sandbox.commands.run(command,{timeoutMs});

        return {
            stdout : result.stdout,
            stderr : result.stderr,
            exitCode : result.exitCode,
        };
    };

    async readFile(sandboxId: string, path: string): Promise<string> {
        const sandbox = await this.getSandbox(sandboxId);
        
        return await sandbox.files.read(path);
    };

    async writeFile(sandboxId: string, path: string, content: string): Promise<void> {
        const sandbox = await this.getSandbox(sandboxId);

        await sandbox.files.write(path,content);
    };

    async destroy(sandboxId: string): Promise<void> {
        const sandbox = await this.getSandbox(sandboxId);

        try{
            await sandbox.kill();
        }finally{
            this.sandboxes.delete(sandboxId);
        }
        
        console.log("E2B sandbox destroyed:", sandboxId);

    }

}