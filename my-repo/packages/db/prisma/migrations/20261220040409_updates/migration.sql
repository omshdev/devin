-- AlterTable
ALTER TABLE "GithubInstallation" ALTER COLUMN "installationId" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "Task" ALTER COLUMN "repositoryId" SET DATA TYPE TEXT,
ALTER COLUMN "installation_id" SET DATA TYPE TEXT;
