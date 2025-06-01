'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { User } from '@supabase/supabase-js'

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        setUser(session?.user || null)
      } catch (error) {
        console.error('Error getting user:', error)
      } finally {
        setLoading(false)
      }
    }

    getUser()
  }, [supabase])

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  }

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">
      <div>Not authenticated. Redirecting to login...</div>
    </div>
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Welcome, {user?.email}!</h1>
      <p className="text-gray-600">
        You are now signed in to your dashboard. This is a protected route that only
        authenticated users can access.
      </p>
      <div className="mt-8 bg-indigo-50 p-6 rounded-lg">
        <h2 className="text-lg font-medium text-indigo-800 mb-2">User Information</h2>
        <pre className="bg-white p-4 rounded-md overflow-x-auto text-sm text-gray-800">
          {JSON.stringify(user, null, 2)}
        </pre>
      </div>
    </div>
  )
}
