import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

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

  const seedAdminEmail = process.env.SEED_ADMIN_EMAIL?.trim();
  const seedAdminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (!seedAdminEmail || !seedAdminPassword || seedAdminPassword.length < 16) {
    throw new Error(
      "Set SEED_ADMIN_EMAIL and a SEED_ADMIN_PASSWORD of at least 16 characters before resetting and seeding the development database.",
    );
  }

  const { default: SeedService } = await import("./index");
  await resetDb();
  await new SeedService("seed").run();

  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
