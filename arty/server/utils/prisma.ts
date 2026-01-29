import pkg from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pgPkg from 'pg'

const { PrismaClient } = pkg
const { Pool } = pgPkg as unknown as { Pool: typeof import('pg').Pool }

type PrismaClientInstance = InstanceType<typeof PrismaClient>

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClientInstance }

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: new PrismaPg(
      new Pool({
        connectionString: process.env.DATABASE_URL
      })
    ),
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error']
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
