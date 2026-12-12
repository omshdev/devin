-- CreateTable
CREATE TABLE "GithubInstallation" (
    "id" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "installationId" BIGINT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GithubInstallation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GithubOAuthState" (
    "id" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GithubOAuthState_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "GithubInstallation_userId_idx" ON "GithubInstallation"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "GithubInstallation_userId_installationId_key" ON "GithubInstallation"("userId", "installationId");

-- CreateIndex
CREATE UNIQUE INDEX "GithubOAuthState_state_key" ON "GithubOAuthState"("state");

-- CreateIndex
CREATE INDEX "GithubOAuthState_expiresAt_idx" ON "GithubOAuthState"("expiresAt");
