import { loadEnvConfig } from "@next/env";
import { getPayload } from "payload";

loadEnvConfig(process.cwd());

async function main() {
  if (process.env.ALLOW_ADMIN_BOOTSTRAP !== "true") {
    throw new Error("Set ALLOW_ADMIN_BOOTSTRAP=true only for the one-time first-admin setup.");
  }
  if (process.env.CONFIRM_ADMIN_BOOTSTRAP !== "CREATE_FIRST_ADMIN") {
    throw new Error("Set CONFIRM_ADMIN_BOOTSTRAP=CREATE_FIRST_ADMIN to confirm this privileged action.");
  }

  const email = process.env.BOOTSTRAP_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.BOOTSTRAP_ADMIN_PASSWORD;
  if (!email || !password || password.length < 16) {
    throw new Error("BOOTSTRAP_ADMIN_EMAIL and a BOOTSTRAP_ADMIN_PASSWORD of at least 16 characters are required.");
  }

  const { default: configPromise } = await import("@payload-config");
  const payload = await getPayload({ config: configPromise });
  try {
    const existingAdmins = await payload.find({
      collection: "users",
      where: { roles: { contains: "admin" } },
      limit: 1,
      depth: 0,
      pagination: false,
      overrideAccess: true,
    });
    if (existingAdmins.docs.length > 0) {
      throw new Error("An administrator already exists. First-admin bootstrap is permanently closed.");
    }

    const existingAccount = await payload.find({
      collection: "users",
      where: { email: { equals: email } },
      limit: 1,
      depth: 0,
      pagination: false,
      overrideAccess: true,
    });
    if (existingAccount.docs.length > 0) {
      throw new Error("That email already has an account. Use the existing account recovery process.");
    }

    await payload.create({
      collection: "users",
      overrideAccess: true,
      context: { allowInitialAdminBootstrap: true },
      data: {
        email,
        password,
        roles: ["admin"],
      },
    });

    payload.logger.info(`Initial administrator created for ${email}. Remove bootstrap environment variables now.`);
  } finally {
    await payload.destroy();
  }
}

main().catch((error) => {
  console.error("Initial administrator bootstrap failed:", error);
  process.exitCode = 1;
});
