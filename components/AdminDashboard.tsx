'use client'

import React, { useState, useEffect } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts'
import { Activity, Users, CheckCircle2, Flag, TrendingUp } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface AnalyticsData {
  totalFactChecks: number
  verdictDistribution: Record<string, number>
  activeUsers: number
  reportsSubmitted: number
  commonMisinfo: string[]
  topCategories: Array<{ category: string; count: number }>
  systemHealth: {
    avgResponseTime: number
    uptime: number
    errors: number
  }
}

interface AdminDashboardProps {
  data?: AnalyticsData
}

export function AdminDashboard({ data }: AdminDashboardProps) {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(data || null)
  const [loading, setLoading] = useState(!data)

  useEffect(() => {
    if (data) return

    const fetchAnalytics = async () => {
      try {
        const response = await fetch('/api/admin/analytics', {
          headers: {
            'x-admin-key': process.env.NEXT_PUBLIC_ADMIN_KEY || 'admin-key'
          }
        })
        const result = await response.json()
        if (result.data) {
          setAnalytics(result.data)
        }
      } catch (error) {
        console.error('[AdminDashboard] Error fetching analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [data])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-border border-t-accent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading analytics...</p>
        </div>
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Failed to load analytics</p>
      </div>
    )
  }

  // Prepare chart data
  const verdictChartData = Object.entries(analytics.verdictDistribution).map(([verdict, count]) => ({
    name: verdict,
    count
  }))

  const categoryChartData = analytics.topCategories

  const systemHealthData = [
    { name: 'Response Time', value: analytics.systemHealth.avgResponseTime, unit: 'ms' },
    { name: 'Uptime', value: analytics.systemHealth.uptime, unit: '%' },
    { name: 'Errors (24h)', value: analytics.systemHealth.errors, unit: '' }
  ]

  const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#6b7280']

  return (
    <div className="space-y-8">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 space-y-2 border-l-4 border-l-blue-500">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total Fact Checks</span>
            <CheckCircle2 className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-foreground">{analytics.totalFactChecks.toLocaleString()}</p>
          <p className="text-xs text-green-600">+15% this week</p>
        </Card>

        <Card className="p-6 space-y-2 border-l-4 border-l-purple-500">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Active Users</span>
            <Users className="w-5 h-5 text-purple-500" />
          </div>
          <p className="text-3xl font-bold text-foreground">{analytics.activeUsers.toLocaleString()}</p>
          <p className="text-xs text-green-600">+8% this month</p>
        </Card>

        <Card className="p-6 space-y-2 border-l-4 border-l-red-500">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Reports Submitted</span>
            <Flag className="w-5 h-5 text-red-500" />
          </div>
          <p className="text-3xl font-bold text-foreground">{analytics.reportsSubmitted.toLocaleString()}</p>
          <p className="text-xs text-yellow-600">+12% from last week</p>
        </Card>

        <Card className="p-6 space-y-2 border-l-4 border-l-green-500">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">System Uptime</span>
            <Activity className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-foreground">{analytics.systemHealth.uptime.toFixed(2)}%</p>
          <p className="text-xs text-green-600">Excellent performance</p>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Verdict Distribution */}
        <Card className="p-6">
          <h3 className="font-semibold text-foreground mb-4">Verdict Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={verdictChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, count }) => `${name}: ${count}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="count"
              >
                {verdictChartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Top Categories */}
        <Card className="p-6">
          <h3 className="font-semibold text-foreground mb-4">Top Categories</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Common Misinformation */}
      <Card className="p-6">
        <h3 className="font-semibold text-foreground mb-4">Most Common Misinformation Claims</h3>
        <div className="space-y-2">
          {analytics.commonMisinfo.map((claim, index) => (
            <div key={index} className="p-3 rounded-lg bg-muted/50 flex items-start gap-3">
              <span className="text-sm font-bold text-muted-foreground min-w-6">#{index + 1}</span>
              <p className="text-sm text-foreground">{claim}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* System Health */}
      <Card className="p-6">
        <h3 className="font-semibold text-foreground mb-4">System Health</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {systemHealthData.map((metric) => (
            <div key={metric.name} className="p-4 rounded-lg bg-muted/50 space-y-2">
              <p className="text-sm text-muted-foreground">{metric.name}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-accent">{metric.value}</span>
                <span className="text-sm text-muted-foreground">{metric.unit}</span>
              </div>
              <div className="relative w-full h-1 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-emerald-500"
                  style={{ width: `${Math.min(metric.value / 100, 1) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
