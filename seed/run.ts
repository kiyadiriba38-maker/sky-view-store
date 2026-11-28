import "dotenv/config";
import dotenv from "dotenv";
dotenv.config();
import SeedService from "./index";

// pnpm tsx  seed/run.ts
export const resetDb = async () => {
  const { execSync } = await import("node:child_process");

  execSync("yes | payload migrate:fresh", {
    stdio: "inherit",
    env: process.env,
    shell: process.platform === "win32" ? "cmd.exe" : "/bin/sh",
  });
};

async function run() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Database reset and sample seeding are disabled in production.");
  }
  if (process.env.ALLOW_DATABASE_RESET !== "true") {
    throw new Error(
      "Database reset is destructive. Set ALLOW_DATABASE_RESET=true only after confirming DATABASE_URL points to a disposable development database.",
    );
  }

  await resetDb();
  await new SeedService("seed").run();

  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
