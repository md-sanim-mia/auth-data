// app/dashboard/page.tsx
'use client'

import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { callBackend } from '@/lib/api'

interface Post {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
}

interface BackendData {
  success: boolean
  user?: any
  [key: string]: any
}

export default function Dashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [backendData, setBackendData] = useState<BackendData | null>(null)
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/')
    }

    if (status === 'authenticated' && session) {
      fetchBackendData()
    }
  }, [status, session, router])

  async function fetchBackendData() {
    if (!session) return

    try {
      setLoading(true)
      setError(null)

      const userData = await callBackend('/api/user', session)
      setBackendData(userData)

      const postsData = await callBackend('/api/posts', session)
      setPosts(postsData.posts || [])
    } catch (err) {
      console.error('Backend fetch error:', err)
      setError(err instanceof Error ? err.message : 'Failed to connect to backend')
    } finally {
      setLoading(false)
    }
  }

  async function handleCreatePost() {
    if (!session) return

    const title = prompt('Enter post title:')
    const content = prompt('Enter post content:')

    if (!title || !content) return

    try {
      await callBackend('/api/posts', session, {
        method: 'POST',
        body: { title, content },
      })

      alert('Post created successfully!')
      fetchBackendData()
    } catch (err) {
      alert('Error: ' + (err instanceof Error ? err.message : 'Unknown error'))
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  const providerBadge =
    session?.provider === 'instagram' ? (
      <div className="flex items-center gap-2 text-sm text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
        </svg>
        Instagram
      </div>
    ) : (
      <div className="flex items-center gap-2 text-sm text-black bg-gray-100 px-3 py-1 rounded-full">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
        TikTok
      </div>
    )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* User Profile Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-200">
          <div className="flex items-start gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
              {(
                session?.user?.name?.[0] ||
                session?.user?.instagramUsername?.[0] ||
                session?.user?.tiktokUsername?.[0] ||
                'U'
              ).toUpperCase()}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-bold text-gray-900">
                  {session?.user?.name ||
                    session?.user?.instagramUsername ||
                    session?.user?.tiktokUsername ||
                    'User'}
                </h2>
                {providerBadge}
              </div>
              <p className="text-gray-600 text-sm mb-3">
                {session?.user?.email || 'No email provided'}
              </p>

              {/* Provider Specific Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {session?.provider === 'instagram' && (
                  <>
                    <div className="bg-gray-50 p-2 rounded">
                      <span className="font-semibold text-gray-700">Username:</span>
                      <p className="text-gray-600">
                        @{session?.user?.instagramUsername || 'N/A'}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded">
                      <span className="font-semibold text-gray-700">ID:</span>
                      <p className="text-gray-600 truncate">
                        {session?.user?.instagramId || 'N/A'}
                      </p>
                    </div>
                  </>
                )}

                {session?.provider === 'tiktok' && (
                  <>
                    <div className="bg-gray-50 p-2 rounded">
                      <span className="font-semibold text-gray-700">Display Name:</span>
                      <p className="text-gray-600">
                        {session?.user?.tiktokUsername || 'N/A'}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded">
                      <span className="font-semibold text-gray-700">ID:</span>
                      <p className="text-gray-600 truncate">
                        {session?.user?.tiktokId || 'N/A'}
                      </p>
                    </div>
                  </>
                )}
              </div>

              {/* Backend User Info */}
              {backendData?.user && (
                <div className="mt-4 bg-gray-50 p-3 rounded text-sm text-gray-700">
                  <p><span className="font-semibold">Backend User ID:</span> {backendData.user.id}</p>
                  <p><span className="font-semibold">Role:</span> {backendData.user.role}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* User Posts Section */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-900">Your Posts</h2>
            <button
              onClick={handleCreatePost}
              className="bg-purple-500 text-white px-3 py-1 rounded-lg text-sm font-medium hover:bg-purple-600 transition"
            >
              New Post
            </button>
          </div>

          {error && (
            <p className="text-red-500 text-sm mb-3">{error}</p>
          )}

          {posts.length > 0 ? (
            <ul className="divide-y divide-gray-200">
              {posts.map((post) => (
                <li key={post.id} className="py-3">
                  <h3 className="font-semibold text-gray-800">{post.title}</h3>
                  <p className="text-gray-600 text-sm">{post.content}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(post.createdAt).toLocaleString()}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-600 text-sm">No posts found.</p>
          )}
        </div>
      </main>
    </div>
  )
}
