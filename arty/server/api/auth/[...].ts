import GoogleProviderImport from 'next-auth/providers/google'
import { PrismaAdapter } from '@next-auth/prisma-adapter'
import { NuxtAuthHandler } from '#auth'
import { prisma } from '../../utils/prisma'

const GoogleProvider =
  (GoogleProviderImport as any).default?.default ??
  (GoogleProviderImport as any).default ??
  GoogleProviderImport

function parseAdminEmails(raw: string | undefined) {
  return (raw ?? '')
    .split(',')
    .map(s => s.trim().toLowerCase())
    .filter(Boolean)
}

export default NuxtAuthHandler({
  secret: process.env.NEXTAUTH_SECRET,
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? ''
    })
  ],
  callbacks: {
    async signIn({ user }) {
      const adminEmails = parseAdminEmails(process.env.ADMIN_EMAILS)
      const email = (user.email ?? '').toLowerCase()

      if (email && adminEmails.includes(email)) {
        // Ensure the DB role is set for this user
        await prisma.user.updateMany({ where: { email }, data: { role: 'ADMIN' } })
      }

      return true
    },
    async session({ session, user }) {
      if (session.user) {
        ;(session.user as any).id = user.id
        ;(session.user as any).role = (user as any).role
      }
      return session
    }
  }
})
