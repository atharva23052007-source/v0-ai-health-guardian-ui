'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Activity, ArrowLeft } from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'

const SYMPTOMS = [
  'Frequent Urination',
  'Increased Thirst',
  'Fatigue',
  'Blurred Vision',
  'Unexplained Weight Loss',
  'Slow-healing Sores',
  'Tingling Hands/Feet',
  'Nausea/Vomiting'
]

type Result = {
  score: number;
  level: 'Normal' | 'Elevated' | 'High';
  message: string;
}

export default function BloodSugarAssessmentPage() {
  const [step, setStep] = useState(1)
  const [result, setResult] = useState<Result | null>(null)
  const router = useRouter()
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    gender: '',
    age: '',
    fastingSugar: '',
    randomSugar: '',
    symptoms: [] as string[],
    takingMeds: '',
    stressLevel: ''
  })

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSymptomToggle = (symptom: string) => {
    setFormData(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom]
    }))
  }

  const handleNext = () => {
    if (step < 4) setStep(prev => prev + 1)
  }

  const handlePrevious = () => {
    if (step > 1) setStep(prev => prev - 1)
  }

  const calculateAnalysis = () => {
    const fasting = parseInt(formData.fastingSugar) || 0
    const random = parseInt(formData.randomSugar) || 0
    
    let level: 'Normal' | 'Elevated' | 'High' = 'Normal'
    let message = "Your blood sugar levels appear to be within the normal range. Continue maintaining your healthy lifestyle!"
    let score = 95

    if (fasting >= 126 || random >= 200) {
      level = 'High'
      message = "Your blood sugar readings are significantly above the normal range. This may indicate hyperglycemia. Please consult your doctor for a formal evaluation."
      score = 45
    } else if (fasting >= 100 || random >= 140) {
      level = 'Elevated'
      message = "Your blood sugar levels are slightly elevated (Prediabetes range). Consider monitoring your diet and increasing physical activity."
      score = 70
    }

    setResult({ level, message, score })
    
    // Save to localStorage to update Dashboard graph
    try {
      const storedData = localStorage.getItem('sugarData')
      let currentData = storedData ? JSON.parse(storedData) : [
        { day: 'Mon', level: 95 },
        { day: 'Tue', level: 102 },
        { day: 'Wed', level: 98 },
        { day: 'Thu', level: 105 },
        { day: 'Fri', level: 100 },
        { day: 'Sat', level: 103 },
        { day: 'Sun', level: 99 },
      ]
      
      const newValue = fasting || random
      if (newValue > 0) {
        // Shift data: remove first, add new value as 'Today'
        const newData = [...currentData.slice(1), { day: 'Today', level: newValue }]
        localStorage.setItem('sugarData', JSON.stringify(newData))
      }
    } catch (e) {
      console.error("Failed to save sugar data", e)
    }

    setStep(5)
  }

  const handleAnalyze = () => {
    calculateAnalysis()
    toast({
      title: "Assessment Complete",
      description: "Analysis ready",
    })
  }

  return (
    <div className="min-h-screen bg-muted/30 p-4 md:p-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/dashboard" className="mb-6 inline-flex items-center text-sm font-medium text-teal-600 hover:text-teal-700">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>
        
        <div className="relative overflow-hidden rounded-2xl bg-card shadow-xl p-6 md:p-10">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50">
                <Activity className="h-6 w-6 text-teal-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Blood Sugar Assessment</h1>
                <p className="text-sm text-muted-foreground">
                  {step === 1 && "Basic Information"}
                  {step === 2 && "Blood Sugar Details"}
                  {step === 3 && "Symptoms"}
                  {step === 4 && "Medical History"}
                  {step === 5 && "Assessment Result"}
                </p>
              </div>
            </div>
            <div className="text-4xl font-light text-muted-foreground/30">
              0{step}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-10 h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <div 
              className="h-full bg-teal-600 transition-all duration-300 ease-in-out" 
              style={{ width: `${(Math.min(step, 4) / 4) * 100}%` }}
            />
          </div>

          {/* Step 1: Basic Information */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-8">
                <div className="space-y-4">
                  <Label className="text-base font-semibold">What is your gender?</Label>
                  <RadioGroup 
                    value={formData.gender} 
                    onValueChange={(val) => handleChange('gender', val)}
                    className="grid grid-cols-3 gap-4"
                  >
                    {['Male', 'Female', 'Other'].map((g) => (
                      <div key={g} className="relative">
                        <RadioGroupItem value={g} id={g} className="peer sr-only" />
                        <Label
                          htmlFor={g}
                          className="flex cursor-pointer items-center justify-center rounded-xl border-2 border-muted bg-transparent p-4 hover:bg-muted peer-data-[state=checked]:border-teal-600 peer-data-[state=checked]:bg-teal-50 peer-data-[state=checked]:text-teal-700 font-medium transition-all"
                        >
                          {g}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="space-y-4 pt-4 border-t border-border">
                  <Label className="text-base font-semibold">What is your age?</Label>
                  <Input 
                    type="number" 
                    placeholder="Enter age (1-120)" 
                    value={formData.age}
                    onChange={(e) => handleChange('age', e.target.value)}
                    className="max-w-md h-12 text-lg rounded-xl"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Blood Sugar Details */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-8">
                <Label className="text-lg font-semibold block mb-4">Enter your recent Blood Sugar reading</Label>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-medium text-muted-foreground">Fasting Blood Sugar</Label>
                    <div className="relative">
                      <Input 
                        type="number" 
                        placeholder="e.g. 95" 
                        value={formData.fastingSugar}
                        onChange={(e) => handleChange('fastingSugar', e.target.value)}
                        className="h-12 text-lg rounded-xl pr-16 text-center"
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 text-sm text-muted-foreground pointer-events-none">
                        mg/dL
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium text-muted-foreground">Postprandial (After meal) Sugar</Label>
                    <div className="relative">
                      <Input 
                        type="number" 
                        placeholder="e.g. 140" 
                        value={formData.randomSugar}
                        onChange={(e) => handleChange('randomSugar', e.target.value)}
                        className="h-12 text-lg rounded-xl pr-16 text-center"
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 text-sm text-muted-foreground pointer-events-none">
                        mg/dL
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-3 rounded-lg bg-teal-50 p-4 text-sm text-teal-800">
                  <Activity className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <p>Normal fasting blood sugar is generally considered to be less than 100 mg/dL.</p>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Symptoms */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold">Are you experiencing any of these?</h3>
                  <p className="text-sm text-muted-foreground mt-1">Select all that apply in the last 24 hours</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {SYMPTOMS.map((symptom) => (
                    <div key={symptom} className="relative flex items-start space-x-3 rounded-xl border border-muted p-4 hover:bg-muted/50 transition-colors">
                      <Checkbox 
                        id={symptom} 
                        checked={formData.symptoms.includes(symptom)}
                        onCheckedChange={() => handleSymptomToggle(symptom)}
                        className="mt-1 data-[state=checked]:bg-teal-600 data-[state=checked]:text-white"
                      />
                      <div className="grid gap-1.5 leading-none">
                        <label
                          htmlFor={symptom}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {symptom}
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Medical History */}
          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-8">
                <div className="space-y-4">
                  <Label className="text-base font-semibold block mb-2">Are you taking any diabetes medications?</Label>
                  <RadioGroup 
                    value={formData.takingMeds} 
                    onValueChange={(val) => handleChange('takingMeds', val)}
                    className="grid grid-cols-2 gap-4"
                  >
                    {['No', 'Yes'].map((opt) => (
                      <div key={opt} className="relative">
                        <RadioGroupItem value={opt} id={`med-${opt}`} className="peer sr-only" />
                        <Label
                          htmlFor={`med-${opt}`}
                          className="flex cursor-pointer items-center justify-center rounded-xl border-2 border-muted bg-transparent p-4 hover:bg-muted peer-data-[state=checked]:border-teal-600 peer-data-[state=checked]:bg-teal-50 peer-data-[state=checked]:text-teal-700 font-medium transition-all"
                        >
                          {opt}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="space-y-4 pt-4 border-t border-border">
                  <Label className="text-base font-semibold block mb-2">Lifestyle Factors</Label>
                  <p className="text-sm font-medium text-muted-foreground mb-3">Current stress level</p>
                  <RadioGroup 
                    value={formData.stressLevel} 
                    onValueChange={(val) => handleChange('stressLevel', val)}
                    className="grid grid-cols-3 gap-4"
                  >
                    {['Low', 'Medium', 'High'].map((opt) => (
                      <div key={opt} className="relative">
                        <RadioGroupItem value={opt} id={`stress-${opt}`} className="peer sr-only" />
                        <Label
                          htmlFor={`stress-${opt}`}
                          className="flex cursor-pointer items-center justify-center rounded-xl border-2 border-muted bg-transparent py-3 hover:bg-muted peer-data-[state=checked]:border-teal-600 peer-data-[state=checked]:bg-teal-50 peer-data-[state=checked]:text-teal-700 font-medium transition-all"
                        >
                          {opt}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Result */}
          {step === 5 && result && (
            <div className="animate-in zoom-in-95 duration-500">
              <div className="text-center space-y-6 py-4">
                <div className="flex justify-center">
                  <div className={`rounded-full h-24 w-24 flex items-center justify-center border-4 ${
                    result.level === 'Normal' ? 'border-teal-500 bg-teal-50' : 
                    result.level === 'Elevated' ? 'border-orange-500 bg-orange-50' : 
                    'border-red-500 bg-red-50'
                  }`}>
                    <span className="text-2xl font-bold">{result.score}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className={`text-2xl font-bold ${
                    result.level === 'Normal' ? 'text-teal-700' : 
                    result.level === 'Elevated' ? 'text-orange-700' : 
                    'text-red-700'
                  }`}>
                    {result.level} Result
                  </h3>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    {result.message}
                  </p>
                </div>

                <div className="pt-6">
                  <Button 
                    onClick={() => router.push('/dashboard')}
                    className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-12 h-12"
                  >
                    Finish and Back to Dashboard
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          {step < 5 && (
            <div className="mt-12 flex items-center justify-between border-t border-border pt-6">
              <Button
                variant="ghost"
                onClick={handlePrevious}
                disabled={step === 1}
                className="text-muted-foreground disabled:opacity-0"
              >
                Previous
              </Button>

              {step < 4 ? (
                <Button 
                  onClick={handleNext}
                  className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-8"
                >
                  Continue →
                </Button>
              ) : (
                <Button 
                  onClick={handleAnalyze}
                  className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-8"
                >
                  Analyze Now →
                </Button>
              )}
            </div>
          )}

          <div className="mt-6 text-center text-xs text-muted-foreground">
            Disclaimer: This AI assessment is for informational purposes only and does not constitute medical advice.
          </div>
        </div>
      </div>
    </div>
  )
}
