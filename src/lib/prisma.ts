import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@prisma/client";
import "dotenv/config";
const connectionString = `${process.env.DATABASE_URL}`;
console.log(connectionString);

const adapter = new PrismaBetterSqlite3({ url: connectionString });
console.log(adapter);

const prisma = new PrismaClient({ adapter });

export { prisma };
