
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Connecting to Supabase via Prisma...')
  try {
    // Try to count users or list a few
    const count = await prisma.user_profiles.count()
    console.log(`Successfully connected! Found ${count} user profiles.`)
    
    const users = await prisma.user_profiles.findMany({ take: 5 })
    console.log('Sample users:', users)
  } catch (e) {
    console.error('Error connecting to database:', e)
  } finally {
    await prisma.$disconnect()
  }
}

main()
