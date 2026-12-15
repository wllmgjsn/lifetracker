import "dotenv/config";
import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, Role, Sex, UserStatus } from "../generated/prisma/client.js";

const scryptAsync = promisify(scrypt);

// Format: scrypt$<salt hex>$<hash hex>
async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = (await scryptAsync(password, salt, 64)) as Buffer;
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

const connectionString = process.env["DATABASE_URL"];
if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

async function main() {
  if (process.env["NODE_ENV"] === "production") {
    throw new Error("Refusing to wipe the database in production");
  }

  // Wipe everything and restart ids from 1 on every run.
  await prisma.$executeRawUnsafe('TRUNCATE TABLE "User" RESTART IDENTITY CASCADE');

  const adminPassword = process.env["SEED_ADMIN_PASSWORD"] ?? "Admin123!";
  const clientPassword = process.env["SEED_CLIENT_PASSWORD"] ?? "Client123!";

  const users = [
    {
      email: "admin@lifetracker.local",
      firstName : "Michael",
      lastName : "Scott",
      password: await hashPassword(adminPassword),
      role: Role.ADMIN,
      status: UserStatus.ACTIVE,
      sex: Sex.MALE,
      heightCm: 180,
      birthDate: new Date("1969-03-12"),
    },
    {
      email: "client@lifetracker.local",
      password: await hashPassword(clientPassword),
      firstName : "Pamela",
      lastName : "Beesley",
      role: Role.USER,
      status: UserStatus.ACTIVE,
      sex: Sex.FEMALE,
      heightCm: 168,
      birthDate: new Date("1983-06-15"),
    },
  ];

  for (const user of users) {
    await prisma.user.create({ data: user });
    console.log(`Seeded ${user.role}: ${user.email}`);
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
