import "dotenv/config";
import net from "node:net";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/lib/generated/prisma/client";

// Node's Happy Eyeballs aborts each address attempt after 250ms by default,
// which is too short for Neon endpoints that take ~300ms to connect.
if (typeof net.setDefaultAutoSelectFamilyAttemptTimeout === "function") {
  net.setDefaultAutoSelectFamilyAttemptTimeout(2_000);
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("Database url not found.");
}

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

const adapter = new PrismaPg({ connectionString, keepAlive: true });
const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
