'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Heart, Home, Search, MessageSquare, MapPin, Apple, Send } from 'lucide-react'

interface Message {
  id: string
  type: 'user' | 'bot'
  content: string
}

const quickQuestions = [
  'What should I do about my fever?',
  'How can I improve my sleep?',
  'What are good foods for heart health?',
  'When should I see a doctor?'
]

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Hello! I&apos;m your AI Health Guardian assistant. I&apos;m here to help answer your health questions and provide guidance. How can I assist you today?'
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue
    }
    setMessages([...messages, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: 'Thank you for your question. Based on the information provided, I recommend consulting with a healthcare professional for a proper evaluation. In the meantime, make sure to stay hydrated, get adequate rest, and monitor your symptoms.'
      }
      setMessages(prev => [...prev, botMessage])
      setIsLoading(false)
    }, 1000)
  }

  const handleQuickQuestion = (question: string) => {
    setInputValue(question)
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
              <Button variant="default" className="w-full justify-start" size="sm">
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
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Header */}
          <div className="border-b border-border bg-card p-4 shadow-sm">
            <h1 className="text-xl font-bold text-foreground">AI Health Assistant</h1>
            <p className="text-sm text-muted-foreground">Available 24/7 to help with your health questions</p>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto space-y-4 p-4 md:p-8">
            {messages.length === 1 && (
              <div className="mb-8 text-center">
                <h2 className="mb-2 text-xl font-bold text-foreground">How can I help you?</h2>
                <p className="mb-6 text-muted-foreground">Ask any health-related questions</p>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-4 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
              >
                {message.type === 'bot' && (
                  <div className="flex-shrink-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                      <Heart className="h-4 w-4 text-primary-foreground" />
                    </div>
                  </div>
                )}
                <div
                  className={`max-w-xs rounded-lg px-4 py-2 md:max-w-md lg:max-w-lg ${
                    message.type === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                    <Heart className="h-4 w-4 text-primary-foreground" />
                  </div>
                </div>
                <div className="max-w-xs rounded-lg bg-muted px-4 py-2">
                  <div className="flex gap-1">
                    <div className="h-2 w-2 rounded-full bg-foreground/50 animate-bounce" />
                    <div className="h-2 w-2 rounded-full bg-foreground/50 animate-bounce animation-delay-100" />
                    <div className="h-2 w-2 rounded-full bg-foreground/50 animate-bounce animation-delay-200" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="border-t border-border bg-muted/30 p-4">
              <p className="mb-3 text-xs font-medium uppercase text-muted-foreground">Quick questions</p>
              <div className="grid gap-2 md:grid-cols-2">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickQuestion(question)}
                    className="rounded-lg border border-border bg-card p-3 text-left text-sm hover:bg-muted transition-colors text-foreground"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="border-t border-border bg-card p-4">
            <div className="flex gap-3">
              <Input
                placeholder="Ask a health question..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                disabled={isLoading}
                className="flex-1"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                size="icon"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Disclaimer: This is for informational purposes only. Always consult with a healthcare professional for medical advice.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { opacity: 0.5; }
          40% { opacity: 1; }
        }
        .animate-bounce {
          animation: bounce 1.4s infinite;
        }
        .animation-delay-100 {
          animation-delay: 0.2s;
        }
        .animation-delay-200 {
          animation-delay: 0.4s;
        }
      `}</style>
    </div>
  )
}
