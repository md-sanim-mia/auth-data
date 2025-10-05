// lib/tiktok-provider.ts
import { OAuthConfig, OAuthUserConfig } from "next-auth/providers/oauth"
import crypto from "crypto"

export interface TikTokProfile {
  data: {
    user: {
      open_id: string
      union_id: string
      avatar_url: string
      avatar_url_100: string
      avatar_large_url: string
      display_name: string
    }
  }
}

// PKCE helper functions
function generateCodeVerifier(): string {
  return crypto.randomBytes(32).toString("base64url")
}

function generateCodeChallenge(verifier: string): string {
  return crypto
    .createHash("sha256")
    .update(verifier)
    .digest("base64url")
}

// Store code verifier temporarily (in production, use Redis or session)
const codeVerifiers = new Map<string, string>()

export default function TikTokProvider<P extends TikTokProfile>(
  options: OAuthUserConfig<P>
): OAuthConfig<P> {
  return {
    id: "tiktok",
    name: "TikTok",
    type: "oauth",
    authorization: {
      url: "https://www.tiktok.com/v2/auth/authorize",
      params: {
        client_key: options.clientId,
        scope: "user.info.basic",
        response_type: "code",
        // PKCE will be added dynamically
      },
      async request(context) {
        // Generate PKCE values
        const codeVerifier = generateCodeVerifier()
        const codeChallenge = generateCodeChallenge(codeVerifier)
        
        // Store code verifier with state as key
        const state = context.params.state as string
        codeVerifiers.set(state, codeVerifier)
        
        // Build authorization URL with PKCE
        const params = new URLSearchParams({
          client_key: options.clientId,
          scope: "user.info.basic",
          response_type: "code",
          redirect_uri: context.params.redirect_uri as string,
          state: state,
          code_challenge: codeChallenge,
          code_challenge_method: "S256",
        })
        
        return `https://www.tiktok.com/v2/auth/authorize?${params.toString()}`
      },
    },
    token: {
      url: "https://open.tiktokapis.com/v2/oauth/token/",
      async request(context) {
        const { client_id, client_secret, code, redirect_uri, state } = context.params
        
        // Retrieve code verifier
        const codeVerifier = codeVerifiers.get(state as string)
        if (!codeVerifier) {
          throw new Error("Code verifier not found")
        }
        
        // Clean up
        codeVerifiers.delete(state as string)

        const response = await fetch(
          "https://open.tiktokapis.com/v2/oauth/token/",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
              "Cache-Control": "no-cache",
            },
            body: new URLSearchParams({
              client_key: client_id as string,
              client_secret: client_secret as string,
              code: code as string,
              grant_type: "authorization_code",
              redirect_uri: redirect_uri as string,
              code_verifier: codeVerifier, // PKCE code verifier
            }),
          }
        )

        const tokens = await response.json()
        
        // Error handling
        if (tokens.error) {
          throw new Error(tokens.error_description || tokens.error)
        }
        
        return { tokens }
      },
    },
    userinfo: {
      url: "https://open.tiktokapis.com/v2/user/info/",
      async request(context) {
        const response = await fetch(
          "https://open.tiktokapis.com/v2/user/info/?fields=open_id,union_id,avatar_url,avatar_url_100,avatar_large_url,display_name",
          {
            headers: {
              Authorization: `Bearer ${context.tokens.access_token}`,
              "Content-Type": "application/json",
            },
          }
        )

        const data = await response.json()
        
        // Error handling
        if (data.error) {
          throw new Error(data.error.message || data.error)
        }
        
        return data
      },
    },
    profile(profile) {
      return {
        id: profile.data.user.open_id,
        name: profile.data.user.display_name,
        email: null,
        image: profile.data.user.avatar_url || profile.data.user.avatar_url_100,
      }
    },
    style: {
      logo: "/tiktok-logo.svg",
      logoDark: "/tiktok-logo.svg",
      bg: "#000",
      text: "#fff",
      bgDark: "#000",
      textDark: "#fff",
    },
    options,
  }
}