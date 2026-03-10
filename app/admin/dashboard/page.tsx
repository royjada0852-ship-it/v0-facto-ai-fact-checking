'use client'

import React, { useState, useEffect, Suspense } from 'react'
import { ArrowLeft, LogOut, Settings } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AdminDashboard } from '@/components/AdminDashboard'

function AdminDashboardContent() {
  const [adminKey, setAdminKey] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user has admin key in localStorage
    const savedKey = localStorage.getItem('facto-admin-key')
    if (savedKey) {
      setAdminKey(savedKey)
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const key = formData.get('adminKey') as string

    // Simple admin key validation (in production, verify with backend)
    if (key === 'admin-key-facto' || key === process.env.NEXT_PUBLIC_ADMIN_KEY) {
      localStorage.setItem('facto-admin-key', key)
      setAdminKey(key)
      setIsAuthenticated(true)
    } else {
      alert('Invalid admin key')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('facto-admin-key')
    setAdminKey('')
    setIsAuthenticated(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-border border-t-accent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full space-y-8">
          <Link href="/" className="flex items-center gap-2 text-accent hover:text-accent/80 transition-smooth mb-8">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>

          <div className="text-center space-y-2 mb-8">
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground">Enter your admin key to access analytics</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Admin Key
              </label>
              <input
                type="password"
                name="adminKey"
                placeholder="Enter admin key"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
              <p className="text-xs text-muted-foreground mt-1">
                Demo key: admin-key-facto
              </p>
            </div>
            <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-white">
              Access Dashboard
            </Button>
          </form>

          <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
            <p className="text-xs text-blue-700 dark:text-blue-300">
              This is a demo dashboard. In production, authentication would be handled by Auth.js or similar service.
            </p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border/50 backdrop-blur-md bg-white/80 dark:bg-black/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2 text-accent hover:text-accent/80 transition-smooth">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
                <p className="text-xs text-muted-foreground">System Analytics & Management</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <Settings className="w-4 h-4" />
                Settings
              </Button>
              <Button
                onClick={handleLogout}
                variant="destructive"
                size="sm"
                className="gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AdminDashboard />
      </div>
    </main>
  )
}

export default function AdminPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-border border-t-accent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    }>
      <AdminDashboardContent />
    </Suspense>
  )
}
