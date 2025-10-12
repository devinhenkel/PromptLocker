import type { NextAuthOptions } from "next-auth";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

const has = (v?: string) => typeof v === "string" && v.length > 0;

const baseProviders = [
  Credentials({
    name: "Dev Login",
    credentials: { email: { label: "Email", type: "text" } },
    async authorize(credentials) {
      const email = credentials?.email as string | undefined;
      if (!email) return null;
      const user = await prisma.user.upsert({
        where: { email },
        create: { email, name: email.split("@")[0] },
        update: {},
      });
      return { id: user.id, email: user.email ?? undefined, name: user.name ?? undefined } satisfies {
        id: string;
        email?: string;
        name?: string;
      };
    },
  }),
];

const providers = [
  ...baseProviders,
  ...(has(process.env.GITHUB_ID) && has(process.env.GITHUB_SECRET)
    ? [GitHub({ clientId: process.env.GITHUB_ID!, clientSecret: process.env.GITHUB_SECRET! })]
    : []),
  ...(has(process.env.GOOGLE_ID) && has(process.env.GOOGLE_SECRET)
    ? [Google({ clientId: process.env.GOOGLE_ID!, clientSecret: process.env.GOOGLE_SECRET! })]
    : []),
];

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
  providers,
};

export default NextAuth(authOptions);
