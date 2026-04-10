'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Heart, Home, Search, MessageSquare, MapPin, Apple, Utensils, Activity, Moon, AlertCircle, Droplet, Brain } from 'lucide-react'

interface Recommendation {
  id: number
  category: 'diet' | 'exercise' | 'lifestyle'
  title: string
  description: string
  icon: React.ReactNode
  tips: string[]
  priority: 'high' | 'medium' | 'low'
}

const recommendations: Recommendation[] = [
  {
    id: 1,
    category: 'diet',
    title: 'Heart-Healthy Diet',
    description: 'Reduce sodium intake and increase fiber-rich foods',
    icon: <Utensils className="h-6 w-6" />,
    tips: [
      'Include leafy greens and whole grains daily',
      'Limit saturated fats to less than 7% of daily calories',
      'Reduce salt intake to under 2,300 mg per day',
      'Eat fatty fish 2-3 times per week for omega-3s',
      'Stay hydrated with 8-10 glasses of water daily'
    ],
    priority: 'high'
  },
  {
    id: 2,
    category: 'exercise',
    title: 'Regular Physical Activity',
    description: 'Aim for 150 minutes of moderate exercise weekly',
    icon: <Activity className="h-6 w-6" />,
    tips: [
      'Brisk walking, jogging, or cycling 30 minutes, 5 days a week',
      'Include strength training 2-3 times per week',
      'Start with low-impact exercises if you&apos;re new to fitness',
      'Gradually increase intensity as your fitness improves',
      'Remember to warm up and cool down'
    ],
    priority: 'high'
  },
  {
    id: 3,
    category: 'lifestyle',
    title: 'Stress Management',
    description: 'Practice relaxation techniques and meditation',
    icon: <Brain className="h-6 w-6" />,
    tips: [
      'Practice deep breathing exercises for 10 minutes daily',
      'Try meditation or mindfulness apps',
      'Engage in hobbies and activities you enjoy',
      'Maintain work-life balance',
      'Consider yoga or tai chi'
    ],
    priority: 'medium'
  },
  {
    id: 4,
    category: 'lifestyle',
    title: 'Quality Sleep',
    description: 'Maintain consistent sleep schedule of 7-9 hours',
    icon: <Moon className="h-6 w-6" />,
    tips: [
      'Go to bed and wake up at the same time daily',
      'Keep your bedroom dark, quiet, and cool',
      'Avoid screens 1 hour before bedtime',
      'Limit caffeine intake, especially after 2 PM',
      'Establish a relaxing bedtime routine'
    ],
    priority: 'high'
  },
  {
    id: 5,
    category: 'diet',
    title: 'Weight Management',
    description: 'Maintain a healthy BMI through balanced nutrition',
    icon: <Droplet className="h-6 w-6" />,
    tips: [
      'Track your food intake and calorie consumption',
      'Eat smaller portions and avoid processed foods',
      'Include vegetables in at least 50% of your meals',
      'Eat slowly and mindfully',
      'Consult a nutritionist for personalized guidance'
    ],
    priority: 'medium'
  },
  {
    id: 6,
    category: 'lifestyle',
    title: 'Health Monitoring',
    description: 'Regular check-ups and health screenings',
    icon: <AlertCircle className="h-6 w-6" />,
    tips: [
      'Schedule annual health check-ups',
      'Monitor blood pressure at home regularly',
      'Keep track of your health metrics',
      'Update medical history and medications list',
      'Follow up on screening test results'
    ],
    priority: 'medium'
  }
]

export default function RecommendationsPage() {
  const dietRecommendations = recommendations.filter(r => r.category === 'diet')
  const exerciseRecommendations = recommendations.filter(r => r.category === 'exercise')
  const lifestyleRecommendations = recommendations.filter(r => r.category === 'lifestyle')

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-4 border-l-red-500'
      case 'medium':
        return 'border-l-4 border-l-orange-500'
      case 'low':
        return 'border-l-4 border-l-green-500'
      default:
        return 'border-l-4 border-l-gray-500'
    }
  }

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
              <Button variant="ghost" className="w-full justify-start" size="sm">
                <Home className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/symptom-checker">
              <Button variant="ghost" className="w-full justify-start" size="sm">
                <Search className="mr-2 h-4 w-4" />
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
              <Button variant="default" className="w-full justify-start" size="sm">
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
            <h1 className="mb-2 text-3xl font-bold text-foreground">Health Recommendations</h1>
            <p className="text-muted-foreground">
              Personalized lifestyle guidance based on your health profile
            </p>
          </div>

          {/* Diet Recommendations */}
          <div className="mb-12">
            <div className="mb-6">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-foreground">
                <div className="rounded-lg bg-green-100 p-2">
                  <Utensils className="h-6 w-6 text-green-700" />
                </div>
                Nutrition & Diet
              </h2>
              <p className="mt-2 text-muted-foreground">Food and nutrition guidelines for better health</p>
            </div>
            <div className="space-y-4">
              {dietRecommendations.map((rec) => (
                <Card key={rec.id} className={getPriorityColor(rec.priority)}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="mb-2">{rec.title}</CardTitle>
                        <CardDescription>{rec.description}</CardDescription>
                      </div>
                      <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                        rec.priority === 'high' ? 'bg-red-100 text-red-700' :
                        rec.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {rec.priority.charAt(0).toUpperCase() + rec.priority.slice(1)} Priority
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {rec.tips.map((tip, index) => (
                        <li key={index} className="flex gap-3 text-sm">
                          <span className="flex-shrink-0 font-bold text-primary">✓</span>
                          <span className="text-muted-foreground">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Exercise Recommendations */}
          <div className="mb-12">
            <div className="mb-6">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-foreground">
                <div className="rounded-lg bg-blue-100 p-2">
                  <Activity className="h-6 w-6 text-blue-700" />
                </div>
                Exercise & Fitness
              </h2>
              <p className="mt-2 text-muted-foreground">Physical activity guidelines for optimal health</p>
            </div>
            <div className="space-y-4">
              {exerciseRecommendations.map((rec) => (
                <Card key={rec.id} className={getPriorityColor(rec.priority)}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="mb-2">{rec.title}</CardTitle>
                        <CardDescription>{rec.description}</CardDescription>
                      </div>
                      <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                        rec.priority === 'high' ? 'bg-red-100 text-red-700' :
                        rec.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {rec.priority.charAt(0).toUpperCase() + rec.priority.slice(1)} Priority
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {rec.tips.map((tip, index) => (
                        <li key={index} className="flex gap-3 text-sm">
                          <span className="flex-shrink-0 font-bold text-primary">✓</span>
                          <span className="text-muted-foreground">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Lifestyle Recommendations */}
          <div>
            <div className="mb-6">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-foreground">
                <div className="rounded-lg bg-purple-100 p-2">
                  <Brain className="h-6 w-6 text-purple-700" />
                </div>
                Lifestyle & Wellness
              </h2>
              <p className="mt-2 text-muted-foreground">Daily habits and practices for wellness</p>
            </div>
            <div className="space-y-4">
              {lifestyleRecommendations.map((rec) => (
                <Card key={rec.id} className={getPriorityColor(rec.priority)}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="mb-2">{rec.title}</CardTitle>
                        <CardDescription>{rec.description}</CardDescription>
                      </div>
                      <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                        rec.priority === 'high' ? 'bg-red-100 text-red-700' :
                        rec.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {rec.priority.charAt(0).toUpperCase() + rec.priority.slice(1)} Priority
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {rec.tips.map((tip, index) => (
                        <li key={index} className="flex gap-3 text-sm">
                          <span className="flex-shrink-0 font-bold text-primary">✓</span>
                          <span className="text-muted-foreground">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Action Card */}
          <Card className="mt-12 border-l-4 border-l-primary bg-primary/5">
            <CardHeader>
              <CardTitle>Need More Personalized Guidance?</CardTitle>
              <CardDescription>
                Our AI health assistant is available 24/7 to answer your questions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/chatbot">
                <Button>Chat with AI Assistant</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
