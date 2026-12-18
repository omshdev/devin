import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import dotenv from "dotenv";
import { App } from "octokit";

dotenv.config();
const appId = process.env.GITHUB_APP_ID;
const privateKeyPath = resolve(
  process.cwd(),
  process.env.GITHUB_PRIVATE_KEY_PATH!,
);

if (!appId || !privateKeyPath) {
  throw new Error("GitHub App configuration missing");
}

const privateKey = readFileSync(privateKeyPath, "utf8");


export const githubApp = new App({
  appId: process.env.GITHUB_APP_ID!,
  privateKey: privateKey,
});
