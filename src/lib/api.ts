// lib/api.ts
import { Session } from 'next-auth'

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'

interface ApiOptions extends RequestInit {
  body?: any
}

/**
 * Call backend API with authentication
 */
export async function callBackend(
  endpoint: string,
  session: Session | null,
  options: ApiOptions = {}
): Promise<any> {

    
  if (!session?.accessToken ) {
    throw new Error('No access token available')
  }

  const response = await fetch(`${BACKEND_URL}${endpoint}`, {
    ...options,
    headers: {
      'Authorization': `Bearer ${session.accessToken}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'API request failed' }))
    throw new Error(error.message || 'API request failed')
  }

  return response.json()
}

/**
 * GET request
 */
export async function get(endpoint: string, session: Session | null): Promise<any> {
  return callBackend(endpoint, session, { method: 'GET' })
}

/**
 * POST request
 */
export async function post(endpoint: string, session: Session | null, data: any): Promise<any> {
  return callBackend(endpoint, session, {
    method: 'POST',
    body: data,
  })
}

/**
 * PUT request
 */
export async function put(endpoint: string, session: Session | null, data: any): Promise<any> {
  return callBackend(endpoint, session, {
    method: 'PUT',
    body: data,
  })
}

/**
 * DELETE request
 */
export async function del(endpoint: string, session: Session | null): Promise<any> {
  return callBackend(endpoint, session, { method: 'DELETE' })
}