'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Heart, Brain, MessageCircle, MapPin, TrendingUp, Apple } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-primary p-2">
              <Heart className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">AI Health Guardian</span>
          </div>
          <Link href="/dashboard">
            <Button variant="default">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 md:py-32">
        <div className="container mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Predict Before It Hurts
            </span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            AI-powered early disease detection and preventive healthcare guidance. Understand your health risks before symptoms appear.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/symptom-checker">
              <Button size="lg" className="w-full sm:w-auto">
                Check Symptoms
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Get Health Score
              </Button>
            </Link>
          </div>
        </div>

        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 -bottom-32 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-muted/30 px-4 py-20">
        <div className="container mx-auto">
          <h2 className="mb-4 text-center text-3xl font-bold text-foreground">
            Comprehensive Health Features
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
            Everything you need to take control of your health
          </p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Symptom Checker */}
            <Card className="border border-border transition-all hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <Brain className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Symptom Checker</CardTitle>
                <CardDescription>
                  Describe your symptoms and get AI-powered insights
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Our intelligent system analyzes your symptoms against a comprehensive medical database to provide preliminary guidance.
                </p>
              </CardContent>
            </Card>

            {/* Health Risk Prediction */}
            <Card className="border border-border transition-all hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-secondary/10 p-3">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Risk Prediction</CardTitle>
                <CardDescription>
                  Predict health risks based on your profile
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Advanced analytics assess your individual risk factors for various conditions and provide personalized preventive strategies.
                </p>
              </CardContent>
            </Card>

            {/* AI Chatbot */}
            <Card className="border border-border transition-all hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-accent/10 p-3">
                  <MessageCircle className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>AI Health Assistant</CardTitle>
                <CardDescription>
                  Chat with our AI health advisor anytime
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Get instant answers to your health questions from our AI-powered chatbot available 24/7.
                </p>
              </CardContent>
            </Card>

            {/* Health Dashboard */}
            <Card className="border border-border transition-all hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Health Dashboard</CardTitle>
                <CardDescription>
                  Track your health metrics in one place
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Visualize your health trends with beautiful charts and real-time health score updates.
                </p>
              </CardContent>
            </Card>

            {/* Healthcare Services */}
            <Card className="border border-border transition-all hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-secondary/10 p-3">
                  <MapPin className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Nearby Services</CardTitle>
                <CardDescription>
                  Find hospitals and clinics near you
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Locate nearby healthcare providers with ratings and emergency services at your fingertips.
                </p>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="border border-border transition-all hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-accent/10 p-3">
                  <Apple className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Recommendations</CardTitle>
                <CardDescription>
                  Personalized lifestyle guidance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Receive tailored diet plans, exercise tips, and lifestyle recommendations based on your health profile.
                </p>
              </CardContent>
            </Card>

            {/* Blood Pressure Assessment */}
            <Card className="border border-border transition-all hover:shadow-lg md:col-span-2 lg:col-span-1">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-[#00a99d]/10 p-3">
                  <Heart className="h-6 w-6 text-[#00a99d]" />
                </div>
                <CardTitle>BP Assessment</CardTitle>
                <CardDescription>
                  Multi-step blood pressure analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Take a comprehensive assessment to understand your hypertension risk factors and get actionable health guidance.
                </p>
                <Link href="/blood-pressure-assessment">
                  <Button variant="ghost" className="mt-4 w-full justify-start text-[#00a99d] hover:text-[#008c82] p-0">
                    Start Assessment →
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="px-4 py-20">
        <div className="container mx-auto text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">
            Trusted by Healthcare Professionals
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-muted-foreground">
            Our platform is built on verified medical data and trusted by healthcare providers worldwide
          </p>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-2 text-3xl font-bold text-primary">50K+</div>
              <p className="text-muted-foreground">Active Users</p>
            </div>
            <div className="text-center">
              <div className="mb-2 text-3xl font-bold text-secondary">98%</div>
              <p className="text-muted-foreground">Accuracy Rate</p>
            </div>
            <div className="text-center">
              <div className="mb-2 text-3xl font-bold text-accent">24/7</div>
              <p className="text-muted-foreground">AI Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-gradient-to-r from-primary/5 to-secondary/5 px-4 py-20">
        <div className="container mx-auto text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">
            Start Your Health Journey Today
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
            Join thousands of users who are taking control of their health with AI Health Guardian
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="w-full sm:w-auto">
              Access Dashboard
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 px-4 py-12">
        <div className="container mx-auto">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="rounded-lg bg-primary p-2">
                  <Heart className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground">AI Health Guardian</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering people with AI-driven preventive healthcare
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-foreground">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link></li>
                <li><Link href="/symptom-checker" className="hover:text-primary transition-colors">Symptom Checker</Link></li>
                <li><Link href="/blood-pressure-assessment" className="hover:text-primary transition-colors">BP Assessment</Link></li>
                <li><Link href="/chatbot" className="hover:text-primary transition-colors">AI Chatbot</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-foreground">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-foreground">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Disclaimer</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 AI Health Guardian. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
