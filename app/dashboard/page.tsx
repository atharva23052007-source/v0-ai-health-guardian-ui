'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Heart, AlertTriangle, TrendingUp, Bell, Home, MessageSquare, MapPin, Apple } from 'lucide-react'

const sugarData = [
  { day: 'Mon', level: 95 },
  { day: 'Tue', level: 102 },
  { day: 'Wed', level: 98 },
  { day: 'Thu', level: 105 },
  { day: 'Fri', level: 100 },
  { day: 'Sat', level: 103 },
  { day: 'Sun', level: 99 },
]

export default function DashboardPage() {
  const [bpHistory, setBpHistory] = useState<any[]>([])

  useEffect(() => {
    async function fetchBPHistory() {
      try {
        const response = await fetch('/api/bp-history')
        const data = await response.json()
        setBpHistory(data)
      } catch (err) {
        console.error('Failed to fetch BP history:', err)
      }
    }
    fetchBPHistory()
  }, [])

  const latestBP = bpHistory.length > 0 ? bpHistory[bpHistory.length - 1] : { systolic: 120, diastolic: 80 }
  const healthScore = 78
  const riskLevel = 'medium'

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-primary p-2">
                <Heart className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">AI Health Guardian</span>
            </div>
          </Link>
          <div className="flex gap-4">
            <Link href="/">
              <Button variant="ghost">Home</Button>
            </Link>
            <Button variant="outline">Logout</Button>
          </div>
        </div>
      </nav>

      {/* Sidebar Navigation */}
      <div className="flex min-h-[calc(100vh-64px)] flex-col md:flex-row">
        <div className="w-full border-b border-border bg-card md:w-64 md:border-b-0 md:border-r">
          <div className="space-y-2 p-4 md:space-y-1">
            <Link href="/dashboard">
              <Button variant="default" className="w-full justify-start" size="sm">
                <Home className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/symptom-checker">
              <Button variant="ghost" className="w-full justify-start" size="sm">
                <TrendingUp className="mr-2 h-4 w-4" />
                Symptom Checker
              </Button>
            </Link>
            <Link href="/chatbot">
              <Button variant="ghost" className="w-full justify-start" size="sm">
                <MessageSquare className="mr-2 h-4 w-4" />
                AI Chatbot
              </Button>
            </Link>
            <Link href="/healthcare-services">
              <Button variant="ghost" className="w-full justify-start" size="sm">
                <MapPin className="mr-2 h-4 w-4" />
                Healthcare Services
              </Button>
            </Link>
            <Link href="/recommendations">
              <Button variant="ghost" className="w-full justify-start" size="sm">
                <Apple className="mr-2 h-4 w-4" />
                Recommendations
              </Button>
            </Link>
            <Link href="/blood-pressure-assessment">
              <Button variant="ghost" className="w-full justify-start text-[#00a99d] hover:text-[#008c82] hover:bg-[#00a99d]/5" size="sm">
                <Heart className="mr-2 h-4 w-4" />
                BP Assessment
              </Button>
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold text-foreground">Good Morning, User</h1>
            <p className="text-muted-foreground">Here&apos;s your health overview for today</p>
          </div>

          {/* Alerts */}
          {riskLevel === 'medium' && (
            <Alert className="mb-6 border-orange-200 bg-orange-50">
              <AlertTriangle className="h-4 w-4 text-orange-600" />
              <AlertDescription className="text-orange-800">
                Your health risk level is <strong>Medium</strong>. Consider scheduling a check-up with your healthcare provider.
              </AlertDescription>
            </Alert>
          )}

          {/* Health Score Card */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card className="md:col-span-2 lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">Health Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center">
                  <div className="relative h-32 w-32">
                    <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="54" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                      <circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="none"
                        stroke="hsl(261, 80%, 50%)"
                        strokeWidth="8"
                        strokeDasharray={`${(healthScore / 100) * 339.3} 339.3`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-bold text-foreground">{healthScore}</span>
                      <span className="text-xs text-muted-foreground">/100</span>
                    </div>
                  </div>
                  <p className="mt-4 text-center text-sm text-muted-foreground">
                    Your overall health is <strong className="text-primary">Good</strong>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Risk Level */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">Risk Level</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center">
                  <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 ${
                    riskLevel === 'low' ? 'bg-green-100' :
                    riskLevel === 'medium' ? 'bg-orange-100' :
                    'bg-red-100'
                  }`}>
                    <div className={`h-3 w-3 rounded-full ${
                      riskLevel === 'low' ? 'bg-green-600' :
                      riskLevel === 'medium' ? 'bg-orange-600' :
                      'bg-red-600'
                    }`} />
                    <span className={`font-semibold capitalize ${
                      riskLevel === 'low' ? 'text-green-700' :
                      riskLevel === 'medium' ? 'text-orange-700' :
                      'text-red-700'
                    }`}>
                      {riskLevel}
                    </span>
                  </div>
                  <p className="mt-4 text-center text-xs text-muted-foreground">
                    Based on your health metrics and family history
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* BMI */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">BMI</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-foreground">24.5</span>
                  <span className="text-xs text-muted-foreground">Normal</span>
                  <p className="mt-4 text-center text-xs text-muted-foreground">
                    Keep up the healthy habits!
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center">
                  <div className="relative">
                    <Bell className="h-10 w-10 text-primary" />
                    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                      2
                    </span>
                  </div>
                  <p className="mt-4 text-center text-xs text-muted-foreground">
                    2 health alerts pending
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid gap-6 md:grid-cols-2 mb-8">
            {/* Blood Pressure */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div>
                  <CardTitle>Blood Pressure Trend</CardTitle>
                  <CardDescription>Last 5 months</CardDescription>
                </div>
                <Link href="/blood-pressure-assessment">
                  <Button size="sm" className="bg-[#00a99d] hover:bg-[#008c82]">
                    Start New Assessment
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={bpHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(0, 0%, 100%)',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="systolic"
                      stroke="hsl(261, 80%, 50%)"
                      strokeWidth={2}
                      name="Systolic"
                    />
                    <Line
                      type="monotone"
                      dataKey="diastolic"
                      stroke="hsl(160, 84%, 39%)"
                      strokeWidth={2}
                      name="Diastolic"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Blood Sugar */}
            <Card>
              <CardHeader>
                <CardTitle>Blood Sugar Levels</CardTitle>
                <CardDescription>Last 7 days</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={sugarData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="day" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(0, 0%, 100%)',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="level" fill="hsl(181, 100%, 35%)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Health Checks</CardTitle>
              <CardDescription>Your latest health measurements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <p className="font-medium text-foreground">Blood Pressure Check</p>
                    <p className="text-sm text-muted-foreground">{latestBP.systolic}/{latestBP.diastolic} mmHg - {latestBP.systolic >= 140 ? 'High' : (latestBP.systolic >= 120 ? 'Elevated' : 'Normal')}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{latestBP.date || 'Today at 9:30 AM'}</span>
                </div>
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <p className="font-medium text-foreground">Weight Measurement</p>
                    <p className="text-sm text-muted-foreground">72 kg</p>
                  </div>
                  <span className="text-xs text-muted-foreground">Yesterday</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Symptom Check</p>
                    <p className="text-sm text-muted-foreground">General wellness assessment</p>
                  </div>
                  <span className="text-xs text-muted-foreground">2 days ago</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
