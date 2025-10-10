#!/usr/bin/env node

// Custom build script that skips Prisma migrations on restricted CI environments.

const { execSync } = require("node:child_process");

const isVercel = process.env.VERCEL === "1";
const skipMigrate = process.env.SKIP_PRISMA_MIGRATE === "true";
const forceMigrate = process.env.FORCE_PRISMA_MIGRATE === "true";
const shouldRunMigrations = !skipMigrate && (forceMigrate || !isVercel);

try {
  if (shouldRunMigrations) {
    execSync("prisma migrate deploy", { stdio: "inherit" });
  } else {
    if (skipMigrate) {
      console.log("[build] Skipping prisma migrate deploy because SKIP_PRISMA_MIGRATE=true.");
    } else if (isVercel && !forceMigrate) {
      console.log("[build] Skipping prisma migrate deploy because running inside Vercel build environment.");
    } else {
      console.log("[build] Skipping prisma migrate deploy.");
    }
  }

  execSync("prisma generate", { stdio: "inherit" });
  execSync("next build", { stdio: "inherit" });
} catch (error) {
  process.exit(error.status ?? 1);
}
