// Prisma configuration for Admin Database
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/admin-schema.prisma",
  migrations: {
    path: "prisma/migrations-admin",
  },
  datasource: {
    url: env("ADMIN_DATABASE_URL"),
  },
});
