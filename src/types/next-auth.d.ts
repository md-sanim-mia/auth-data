// types/next-auth.d.ts
import { DefaultSession, DefaultUser } from "next-auth"
import { JWT, DefaultJWT } from "next-auth/jwt"

declare module "next-auth" {
  interface Session {
    accessToken?: string
    provider?: string
    user: {
      provider?: string
      providerId?: string
      instagramUsername?: string
      instagramId?: string
      tiktokUsername?: string
      tiktokId?: string
    } & DefaultSession["user"]
  }

  interface User extends DefaultUser {
    provider?: string
    providerId?: string
    instagramUsername?: string
    instagramId?: string
    tiktokUsername?: string
    tiktokId?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    accessToken?: string
    provider?: string
    providerAccountId?: string
    instagramUsername?: string
    instagramId?: string
    tiktokUsername?: string
    tiktokId?: string
  }
}