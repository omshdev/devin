import { Router, type Request, type Response } from "express";
import { randomBytes } from "node:crypto";
import { App } from "octokit";
import dotenv from "dotenv";
import { prisma } from "@repo/db";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

dotenv.config();

const privateKeyPath = resolve(
  process.cwd(),
  process.env.GITHUB_PRIVATE_KEY_PATH!,
);

const privateKey = readFileSync(privateKeyPath, "utf8");

const router = Router();

const githubApp = new App({
  appId: process.env.GITHUB_APP_ID!,
  privateKey: privateKey,
});

const FRONTEND_URL = process.env.FRONTEND_URL! || "http://localhost:5173";

const APP_SLUG = process.env.GITHUB_APP_SLUG!;

// Development only. Replace with authenticated user ID later.
const getUserId = () => 5;

// 1. Start GitHub App installation.

// This endpoint requires your application's login.
router.post("/connect", async (req: Request, res: Response) => {
  try {
    const userId = getUserId();

    console.log("i am here....");

    const state = randomBytes(32).toString("hex");

    await prisma.githubOAuthState.create({
      data: {
        state,
        userId,
        expiresAt: new Date(Date.now() + 10 * 60 * 1000),
      },
    });

    const installUrl =
      `https://github.com/apps/${APP_SLUG}/installations/new` +
      `?state=${encodeURIComponent(state)}`;

    return res.json({ installUrl });
  } catch (error) {
    console.error("GitHub connect error:", error);
    return res.status(500).json({
      message: "Could not start GitHub connection",
    });
  }
});

// 2. GitHub redirects here after installation.
// This is a public callback, protected by the one-time state.
router.get("/callback", async (req: Request, res: Response) => {
  try {
    const { installation_id, state, setup_action } = req.query;
    console.log("Installation id ", req.query.installation_id);

    // Log the actual GitHub query parameters.
    console.log("GitHub callback query:", req.query);
    if (typeof installation_id !== "string" || !/^\d+$/.test(installation_id)) {
      return res.status(400).send("Invalid GitHub callback");
    }

    const installationId = BigInt(installation_id);
    const userId = getUserId();

    console.log("Installation ID:", installationId.toString());
    console.log("Setup action:", setup_action);

    // case 1 : existing installation idra - repo access was updated.
    if (setup_action === "update") {
      const existingInstallation = await prisma.githubInstallation.findFirst({
        where: { userId, installationId },
      });

      if (!existingInstallation) {
        return res
          .status(403)
          .send("This GitHub installation is not linked to your account.");
      }

      console.log("GitHub repository access updated successfully.");
      return res.redirect(`${FRONTEND_URL}/dashboard?github=updated`);
    }

    // case 2 : first time -installation - state is mandatory here..
    if (typeof state !== "string") {
      return res.status(400).send("Missing GitHub installation state");
    }

    const pendingState = await prisma.githubOAuthState.findUnique({
      where: { state },
    });

    if (!pendingState || pendingState.expiresAt.getTime() <= Date.now()) {
      return res.status(403).send("Invalid or expired state");
    }

    // Consume the state. A concurrent/replayed callback must fail.
    const consumed = await prisma.githubOAuthState.deleteMany({
      where: {
        id: pendingState.id,
        expiresAt: { gt: new Date() },
      },
    });

    if (consumed.count !== 1) {
      return res.status(403).send("State already used or expired");
    }

    await prisma.githubInstallation.upsert({
      where: {
        userId_installationId: {
          userId: pendingState.userId,
          installationId: BigInt(installationId),
        },
      },
      create: {
        userId: pendingState.userId,
        installationId: BigInt(installationId),
      },
      update: {},
    });

    return res.redirect(`${FRONTEND_URL}/dashboard?github=connected`);
  } catch (error) {
    console.error("GitHub callback error:", error);
    return res.status(500).send("GitHub installation failed");
  }
});

// 3. Fetch repositories from all installations belonging to this user.
router.get("/repositories", async (req: Request, res: Response) => {
  try {
    //   const userId = req.user!.id;

    const userId = 5;

    const installations = await prisma.githubInstallation.findMany({
      where: { userId },
    });
    console.log("Installations", installations);
    if (installations.length === 0) {
      return res.status(409).json({
        connected: false,
        repositories: [],
      });
    }

    const results = await Promise.all(
      installations.map(async (installation) => {
        const octokit = await githubApp.getInstallationOctokit(
          Number(installation.installationId),
        );

        return octokit.paginate("GET /installation/repositories", {
          per_page: 100,
        });
      }),
    );

    const repositories = results.flat().map((repo: any) => ({
      id: repo.id,
      name: repo.name,
      fullName: repo.full_name,
      private: repo.private,
      url: repo.html_url,
      description: repo.description,
      defaultBranch: repo.default_branch,
    }));

    return res.json({
      connected: true,
      repositories,
    });
  } catch (error) {
    console.error("GitHub repositories error:", error);
    return res.status(500).json({
      message: "Could not fetch GitHub repositories",
    });
  }
});

export default router;
