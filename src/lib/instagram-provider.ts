// app/api/auth/[...nextauth]/route.ts
// Debug version with full logging

import NextAuth from "next-auth"

// Validate environment variables at startup
console.log("=== TikTok OAuth Configuration ===")
console.log("TIKTOK_CLIENT_KEY:", process.env.TIKTOK_CLIENT_KEY ? "✓ Set" : "✗ Missing")
console.log("TIKTOK_CLIENT_SECRET:", process.env.TIKTOK_CLIENT_SECRET ? "✓ Set" : "✗ Missing")
console.log("NEXTAUTH_URL:", process.env.NEXTAUTH_URL)
console.log("NEXTAUTH_SECRET:", process.env.NEXTAUTH_SECRET ? "✓ Set" : "✗ Missing")
console.log("===================================")

// Validate critical values
if (!process.env.TIKTOK_CLIENT_KEY) {
  console.error("❌ TIKTOK_CLIENT_KEY is missing!")
}
if (!process.env.TIKTOK_CLIENT_SECRET) {
  console.error("❌ TIKTOK_CLIENT_SECRET is missing!")
}
if (!process.env.NEXTAUTH_URL) {
  console.error("❌ NEXTAUTH_URL is missing!")
}
if (!process.env.NEXTAUTH_SECRET) {
  console.error("❌ NEXTAUTH_SECRET is missing!")
}

const handler = NextAuth({
  providers: [
    {
      id: "tiktok",
      name: "TikTok",
      type: "oauth",
      
      // Disable automatic well-known endpoint
      wellKnown: undefined,
      
      authorization: {
        url: "https://www.tiktok.com/v2/auth/authorize",
        params: {
          scope: "user.info.basic",
          response_type: "code",
          client_key: process.env.TIKTOK_CLIENT_KEY!,
        },
      },
      
      token: {
        url: "https://open.tiktokapis.com/v2/oauth/token/",
        
        async request({ params, provider }: any) {
          console.log("\n=== TOKEN REQUEST START ===")
          console.log("Code received:", params.code ? "✓" : "✗")
          console.log("Redirect URI:", params.redirect_uri)
          console.log("State:", params.state)
          
          const tokenRequestBody = {
            client_key: process.env.TIKTOK_CLIENT_KEY!,
            client_secret: process.env.TIKTOK_CLIENT_SECRET!,
            code: params.code,
            grant_type: "authorization_code",
            redirect_uri: params.redirect_uri,
          }
          
          console.log("Token Request Body (without secrets):", {
            client_key: tokenRequestBody.client_key,
            code: tokenRequestBody.code ? "present" : "missing",
            grant_type: tokenRequestBody.grant_type,
            redirect_uri: tokenRequestBody.redirect_uri,
          })
          
          try {
            const response = await fetch(provider.token.url, {
              method: "POST",
              headers: {
                "Content-Type": "application/x-www-form-urlencoded",
              },
              body: new URLSearchParams(tokenRequestBody),
            })
            
            const tokens = await response.json()
            
            console.log("Token Response Status:", response.status)
            
            if (tokens.error) {
              console.error("❌ Token Error:", {
                error: tokens.error,
                description: tokens.error_description,
                full_response: tokens,
              })
              throw new Error(`TikTok Token Error: ${tokens.error_description || tokens.error}`)
            }
            
            console.log("✓ Token received successfully")
            console.log("Access Token:", tokens.access_token ? "present" : "missing")
            console.log("=== TOKEN REQUEST END ===\n")
            
            return { tokens }
            
          } catch (error: any) {
            console.error("❌ Token Request Failed:", error.message)
            throw error
          }
        },
      },
      
      userinfo: {
        url: "https://open.tiktokapis.com/v2/user/info/",
        
        async request({ tokens, provider }: any) {
          console.log("\n=== USERINFO REQUEST START ===")
          console.log("Access Token:", tokens.access_token ? "present" : "missing")
          
          try {
            const response = await fetch(
              `${provider.userinfo.url}?fields=open_id,union_id,avatar_url,avatar_url_100,display_name`,
              {
                headers: {
                  Authorization: `Bearer ${tokens.access_token}`,
                  "Content-Type": "application/json",
                },
              }
            )
            
            const data = await response.json()
            
            console.log("UserInfo Response Status:", response.status)
            
            if (data.error) {
              console.error("❌ UserInfo Error:", {
                error: data.error,
                message: data.error.message,
                code: data.error.code,
              })
              throw new Error(`TikTok UserInfo Error: ${data.error.message}`)
            }
            
            console.log("✓ User info received successfully")
            console.log("User Data:", {
              open_id: data.data?.user?.open_id,
              display_name: data.data?.user?.display_name,
              has_avatar: !!data.data?.user?.avatar_url,
            })
            console.log("=== USERINFO REQUEST END ===\n")
            
            return data.data.user
            
          } catch (error: any) {
            console.error("❌ UserInfo Request Failed:", error.message)
            throw error
          }
        },
      },
      
      profile(profile: any) {
        console.log("\n=== PROFILE MAPPING ===")
        console.log("Profile received:", profile)
        
        const mappedProfile = {
          id: profile.open_id,
          name: profile.display_name,
          email: null,
          image: profile.avatar_url || profile.avatar_url_100,
        }
        
        console.log("Mapped profile:", mappedProfile)
        console.log("=== PROFILE MAPPING END ===\n")
        
        return mappedProfile
      },
      
      clientId: process.env.TIKTOK_CLIENT_KEY,
      clientSecret: process.env.TIKTOK_CLIENT_SECRET,
      
    } as any,
  ],
  
  pages: {
    signIn: "/",
    error: "/",
  },
  
  callbacks: {
    async signIn({ user, account, profile }) {
      console.log("\n=== SIGNIN CALLBACK ===")
      console.log("User:", user)
      console.log("Account:", account)
      console.log("Profile:", profile)
      console.log("=== SIGNIN CALLBACK END ===\n")
      return true
    },
    
    async jwt({ token, user, account, trigger }) {
      console.log("\n=== JWT CALLBACK ===")
      console.log("Trigger:", trigger)
      
      if (account) {
        console.log("Account data present, adding to token")
        token.accessToken = account.access_token
        token.provider = account.provider
      }
      
      if (user) {
        console.log("User data present, adding to token")
        token.id = user.id
        token.name = user.name
        token.picture = user.image
      }
      
      console.log("Final token (without sensitive data):", {
        id: token.id,
        name: token.name,
        has_picture: !!token.picture,
        has_accessToken: !!token.accessToken,
        provider: token.provider,
      })
      console.log("=== JWT CALLBACK END ===\n")
      
      return token
    },
    
    async session({ session, token }) {
      console.log("\n=== SESSION CALLBACK ===")
      
      if (session.user) {
        session.user.id = token.id as string
        session.user.name = token.name as string
        session.user.image = token.picture as string | null
      }
      
      (session as any).accessToken = token.accessToken
      
      console.log("Final session (without sensitive data):", {
        user: {
          id: session.user?.id,
          name: session.user?.name,
          has_image: !!session.user?.image,
        },
        has_accessToken: !!(session as any).accessToken,
      })
      console.log("=== SESSION CALLBACK END ===\n")
      
      return session
    },
    
    async redirect({ url, baseUrl }) {
      console.log("\n=== REDIRECT CALLBACK ===")
      console.log("URL:", url)
      console.log("Base URL:", baseUrl)
      
      // Allows relative callback URLs
      if (url.startsWith("/")) {
        const redirectUrl = `${baseUrl}${url}`
        console.log("Redirecting to:", redirectUrl)
        return redirectUrl
      }
      // Allows callback URLs on the same origin
      else if (new URL(url).origin === baseUrl) {
        console.log("Redirecting to:", url)
        return url
      }
      
      console.log("Redirecting to base URL:", baseUrl)
      console.log("=== REDIRECT CALLBACK END ===\n")
      return baseUrl
    },
  },
  
  debug: true,
  
  secret: process.env.NEXTAUTH_SECRET,
  
  events: {
    async signIn(message) {
      console.log("\n🎉 SIGNIN EVENT - User signed in successfully!")
      console.log("User:", message.user)
    },
    async signOut(message) {
      console.log("\n👋 SIGNOUT EVENT - User signed out")
    },
    async createUser(message) {
      console.log("\n✨ CREATE USER EVENT - New user created")
      console.log("User:", message.user)
    },
    async session(message) {
      console.log("\n📋 SESSION EVENT - Session accessed")
    },
  },
})

export { handler as GET, handler as POST }

// Log when the handler is created
console.log("\n✓ NextAuth handler initialized successfully\n")