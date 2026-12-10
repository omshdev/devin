import { PrismaClient } from "../db/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = global as unknown as { prisma : PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
  });

// async function main(){
//     await prisma.user.create({
//         data : {
//             name : "Om sharma",
//             email : "omsharma.83173@gmail.com",
//             username : "omshdev",
//             password : "Password@03"
//         }
//     })
// }

// main();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export * from "./generated/prisma/client";
