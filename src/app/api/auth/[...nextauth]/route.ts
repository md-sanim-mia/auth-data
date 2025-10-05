import NextAuth from "next-auth"

const TikTokProvider = {
  id: "tiktok",
  name: "TikTok",
  type: "oauth",
  
  clientId: process.env.TIKTOK_CLIENT_KEY,
  clientSecret: process.env.TIKTOK_CLIENT_SECRET,
  
  authorization: {
    url: "https://www.tiktok.com/v2/auth/authorize",
    params: {
      scope: "user.info.basic",
      response_type: "code",
      client_key: process.env.TIKTOK_CLIENT_KEY,
    },
  },
  
  token: {
    url: "https://open.tiktokapis.com/v2/oauth/token/",
    async request({ provider, params }: any) {
      const response = await fetch(provider.token.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          client_key: process.env.TIKTOK_CLIENT_KEY!,
          client_secret: process.env.TIKTOK_CLIENT_SECRET!,
          code: params.code,
          grant_type: "authorization_code",
          redirect_uri: params.redirect_uri,
        }),
      })

      const tokens = await response.json()
      
      if (tokens.error) {
        throw new Error(tokens.error_description || tokens.error)
      }

      return { tokens }
    },
  },
  
  userinfo: {
    url: "https://open.tiktokapis.com/v2/user/info/",
    async request({ tokens }: any) {
      const response = await fetch(
        "https://open.tiktokapis.com/v2/user/info/?fields=open_id,display_name,avatar_url",
        {
          headers: {
            Authorization: `Bearer ${tokens.access_token}`,
          },
        }
      )

      const data = await response.json()
      
      if (data.error) {
        throw new Error(data.error.message)
      }

      return data.data.user
    },
  },
  
  profile(profile: any) {
    return {
      id: profile.open_id,
      name: profile.display_name,
      email: null,
      image: profile.avatar_url,
    }
  },
}

const handler = NextAuth({
  providers: [TikTokProvider as any],
  
  pages: {
    signIn: "/",
    error: "/",
  },
  
  callbacks: {
    async jwt({ token, user, account }: any) {
      if (user) {
        token.id = user.id
        token.name = user.name
        token.picture = user.image
      }
      if (account) {
        token.accessToken = account.access_token
      }
      return token
    },
    
    async session({ session, token }: any) {
      if (session.user) {
        session.user.id = token.id
        session.user.name = token.name
        session.user.image = token.picture
      }
      return session
    },
  },
  
  debug: true,
  secret: process.env.NEXTAUTH_SECRET,
})

export { handler as GET, handler as POST }