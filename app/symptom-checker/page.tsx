'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Heart, Home, MessageSquare, MapPin, Apple, Search, X } from 'lucide-react'

const symptomSuggestions = [
  'Fever', 'Cough', 'Sore Throat', 'Headache', 'Fatigue',
  'Shortness of Breath', 'Chest Pain', 'Dizziness', 'Nausea', 'Abdominal Pain',
  'Joint Pain', 'Muscle Pain', 'Rash', 'Insomnia', 'Anxiety'
]

const diseaseResults = [
  {
    name: 'Common Cold',
    probability: 45,
    severity: 'mild',
    description: 'A viral infection affecting the upper respiratory tract'
  },
  {
    name: 'Influenza',
    probability: 30,
    severity: 'moderate',
    description: 'A more serious viral infection with systemic symptoms'
  },
  {
    name: 'Bronchitis',
    probability: 20,
    severity: 'moderate',
    description: 'Inflammation of the bronchial tubes carrying air to lungs'
  },
  {
    name: 'Pneumonia',
    probability: 5,
    severity: 'severe',
    description: 'A serious respiratory infection requiring medical attention'
  }
]

export default function SymptomCheckerPage() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([])
  const [searchInput, setSearchInput] = useState('')
  const [showResults, setShowResults] = useState(false)

  const filteredSuggestions = symptomSuggestions.filter(symptom =>
    symptom.toLowerCase().includes(searchInput.toLowerCase()) &&
    !selectedSymptoms.includes(symptom)
  )

  const addSymptom = (symptom: string) => {
    if (!selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms([...selectedSymptoms, symptom])
      setSearchInput('')
    }
  }

  const removeSymptom = (symptom: string) => {
    setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom))
  }

  const handleSubmit = () => {
    if (selectedSymptoms.length > 0) {
      setShowResults(true)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'mild':
        return 'bg-green-100 text-green-800'
      case 'moderate':
        return 'bg-orange-100 text-orange-800'
      case 'severe':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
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
              <Button variant="default" className="w-full justify-start" size="sm">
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
          {!showResults ? (
            <>
              {/* Header */}
              <div className="mb-8">
                <h1 className="mb-2 text-3xl font-bold text-foreground">Symptom Checker</h1>
                <p className="text-muted-foreground">
                  Tell us about your symptoms and our AI will help identify potential conditions
                </p>
              </div>

              {/* Symptom Selection */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>What symptoms are you experiencing?</CardTitle>
                  <CardDescription>Select all that apply</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Search Input */}
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search or type a symptom..."
                      className="pl-10"
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                    />
                  </div>

                  {/* Symptom Suggestions */}
                  {filteredSuggestions.length > 0 && searchInput && (
                    <div className="rounded-lg border border-border bg-muted/30 p-4">
                      <p className="mb-3 text-sm font-medium text-muted-foreground">Suggestions</p>
                      <div className="flex flex-wrap gap-2">
                        {filteredSuggestions.slice(0, 5).map((symptom) => (
                          <Button
                            key={symptom}
                            variant="outline"
                            size="sm"
                            onClick={() => addSymptom(symptom)}
                            className="cursor-pointer"
                          >
                            {symptom}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quick Add Common Symptoms */}
                  <div>
                    <p className="mb-3 text-sm font-medium text-muted-foreground">Common symptoms</p>
                    <div className="flex flex-wrap gap-2">
                      {symptomSuggestions.slice(0, 8).map((symptom) => (
                        <Button
                          key={symptom}
                          variant={selectedSymptoms.includes(symptom) ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => addSymptom(symptom)}
                        >
                          {symptom}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Selected Symptoms */}
                  {selectedSymptoms.length > 0 && (
                    <div className="space-y-3 border-t border-border pt-6">
                      <p className="text-sm font-medium text-muted-foreground">
                        Selected symptoms ({selectedSymptoms.length})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {selectedSymptoms.map((symptom) => (
                          <Badge key={symptom} variant="default" className="gap-2 py-2 pl-3">
                            {symptom}
                            <button
                              onClick={() => removeSymptom(symptom)}
                              className="hover:opacity-70"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <Button
                    onClick={handleSubmit}
                    disabled={selectedSymptoms.length === 0}
                    size="lg"
                    className="w-full"
                  >
                    Analyze Symptoms
                  </Button>
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              {/* Results Header */}
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h1 className="mb-2 text-3xl font-bold text-foreground">Analysis Results</h1>
                  <p className="text-muted-foreground">
                    Based on {selectedSymptoms.length} symptom{selectedSymptoms.length !== 1 ? 's' : ''} you reported
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowResults(false)
                    setSelectedSymptoms([])
                  }}
                >
                  New Assessment
                </Button>
              </div>

              {/* Disease Results */}
              <div className="space-y-4">
                {diseaseResults.map((disease, index) => (
                  <Card key={index} className="border-l-4 border-l-primary">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="mb-2">{disease.name}</CardTitle>
                          <CardDescription>{disease.description}</CardDescription>
                        </div>
                        <div className="text-right">
                          <div className="mb-2 text-3xl font-bold text-primary">
                            {disease.probability}%
                          </div>
                          <Badge className={getSeverityColor(disease.severity)}>
                            {disease.severity.charAt(0).toUpperCase() + disease.severity.slice(1)}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-4 overflow-hidden rounded-full bg-muted h-2">
                        <div
                          className="h-full bg-primary transition-all duration-300"
                          style={{ width: `${disease.probability}%` }}
                        />
                      </div>
                      {disease.severity === 'severe' && (
                        <p className="text-sm text-red-600 font-medium">
                          ⚠️ This condition requires immediate medical attention. Please consult a healthcare provider.
                        </p>
                      )}
                      {disease.severity === 'moderate' && (
                        <p className="text-sm text-orange-600">
                          Consider scheduling an appointment with your healthcare provider.
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Recommendation */}
              <Card className="mt-8 border-l-4 border-l-secondary bg-secondary/5">
                <CardHeader>
                  <CardTitle>Next Steps</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-secondary">
                      <span className="text-sm font-bold text-secondary-foreground">1</span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Schedule a doctor&apos;s appointment</p>
                      <p className="text-sm text-muted-foreground">Get a professional medical evaluation for accurate diagnosis</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-secondary">
                      <span className="text-sm font-bold text-secondary-foreground">2</span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Track your symptoms</p>
                      <p className="text-sm text-muted-foreground">Keep a record of when symptoms occur and their severity</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-secondary">
                      <span className="text-sm font-bold text-secondary-foreground">3</span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Chat with our AI Assistant</p>
                      <p className="text-sm text-muted-foreground">Get more information and health guidance anytime</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link href="/healthcare-services" className="flex-1">
                  <Button size="lg" className="w-full">
                    Find Healthcare Services
                  </Button>
                </Link>
                <Link href="/chatbot" className="flex-1">
                  <Button size="lg" variant="outline" className="w-full">
                    Chat with AI Assistant
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
