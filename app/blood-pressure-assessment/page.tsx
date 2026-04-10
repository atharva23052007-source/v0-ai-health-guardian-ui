'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Heart, ArrowLeft, ArrowRight, CheckCircle2, 
  AlertCircle, Info, Clock, Activity, ShieldAlert,
  Zap, Pill, Database, UserCheck, Flame, Home
} from 'lucide-react'

const steps = [
  { id: '01', title: 'Readings & Context', icon: <Activity className="w-5 h-5" />, color: 'bg-primary/10 text-primary' },
  { id: '02', title: 'Symptoms & Warning Signs', icon: <ShieldAlert className="w-5 h-5" />, color: 'bg-yellow-100 text-yellow-600', emoji: '🟡' },
  { id: '03', title: 'Medical History', icon: <Database className="w-5 h-5" />, color: 'bg-blue-100 text-blue-600', emoji: '🔵' },
  { id: '04', title: 'Lifestyle Factors', icon: <Flame className="w-5 h-5" />, color: 'bg-purple-100 text-purple-600', emoji: '🟣' },
  { id: '05', title: 'Risk Assessment', icon: <UserCheck className="w-5 h-5" />, color: 'bg-red-100 text-red-600', emoji: '🔴' },
  { id: '06', title: 'Analysis Result', icon: <Zap className="w-5 h-5" />, color: 'bg-emerald-100 text-emerald-600' },
]

export default function BPAssessmentPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    gender: '',
    age: '',
    systolic: '',
    diastolic: '',
    whenTaken: 'today', // today, yesterday, earlier
    frequency: 'weekly', // daily, weekly, rarely
    condition: 'rest', // rest, activity
    timeOfDay: 'morning', // morning, afternoon, night
    symptoms: [] as string[],
    prevDiagnosis: 'no',
    medsStatus: 'no',
    medsList: '',
    otherConditions: [] as string[],
    saltDiet: 'moderate', // low, moderate, high
    alcoholSmoking: 'none', // none, occasional, regular
    activityLevel: 'moderate', // sedentary, moderate, active
    familyHistory: 'no',
  })
  const [aiResult, setAiResult] = useState<{ risk: string; probability: string } | null>(null)
  const [isAiLoading, setIsAiLoading] = useState(false)

  const handleNext = async () => {
    if (currentStep === 5) {
      setIsAiLoading(true)
      // Submit to database
      try {
        // AI Prediction Fetch (Primary: Flask, Fallback: Local API)
        let aiResponse = await fetch('http://localhost:5000/predict', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sys: parseInt(formData.systolic),
            dia: parseInt(formData.diastolic),
            age: parseInt(formData.age)
          }),
        }).catch(() => null) // Suppress catch to handle via null

        if (!aiResponse || !aiResponse.ok) {
          // Fallback to internal Node.js "AI"
          aiResponse = await fetch('/api/ai-predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              sys: parseInt(formData.systolic),
              dia: parseInt(formData.diastolic),
              age: parseInt(formData.age)
            }),
          })
        }

        if (aiResponse.ok) {
          const aiData = await aiResponse.json()
          setAiResult(aiData)
        }
      } catch (err) {
        console.error('AI Backend not reachable. Falling back to heuristic analysis.')
      } finally {
        setIsAiLoading(false)
      }

      try {
        await fetch('/api/bp-history', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systolic: parseInt(formData.systolic),
            diastolic: parseInt(formData.diastolic),
            age: parseInt(formData.age),
            gender: formData.gender,
            frequency: formData.frequency,
            condition: formData.condition,
            timeOfDay: formData.timeOfDay,
            symptoms: formData.symptoms,
            medsStatus: formData.medsStatus,
            medsList: formData.medsList,
            otherConditions: formData.otherConditions,
            saltDiet: formData.saltDiet,
            alcoholSmoking: formData.alcoholSmoking,
            activityLevel: formData.activityLevel,
            familyHistory: formData.familyHistory
          }),
        })
      } catch (err) {
        console.error('Failed to save BP entry:', err)
      }
    }
    setCurrentStep((prev) => Math.min(prev + 1, steps.length))
  }
  const handleBack = () => setCurrentStep((prev) => Math.max(prev - 1, 1))

  const toggleSymptom = (symptom: string) => {
    setFormData((prev) => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter((s) => s !== symptom)
        : [...prev.symptoms, symptom],
    }))
  }

  const toggleCondition = (condition: string) => {
    setFormData((prev) => ({
      ...prev,
      otherConditions: prev.otherConditions.includes(condition)
        ? prev.otherConditions.filter((c) => c !== condition)
        : [...prev.otherConditions, condition],
    }))
  }

  const getRiskAnalysis = () => {
    const sys = parseInt(formData.systolic)
    const dia = parseInt(formData.diastolic)
    
    let baseRisk = 'Normal'
    let score = 0

    if (sys >= 180 || dia >= 120) score = 5
    else if (sys >= 140 || dia >= 90) score = 4
    else if (sys >= 130 || dia >= 80) score = 3
    else if (sys >= 120 && dia < 80) score = 2
    else score = 1

    // Adjust for activity: if taken after activity, BP is naturally higher
    if (formData.condition === 'activity' && score > 2) {
      score -= 0.5 
    }

    // Adjust for medical history & risk
    if (formData.otherConditions.length > 0) score += 0.5
    if (formData.familyHistory === 'yes') score += 0.5
    if (formData.saltDiet === 'high') score += 0.2
    if (formData.alcoholSmoking === 'regular') score += 0.3

    if (score >= 4.5) return { 
      level: 'Critical', 
      color: 'text-red-600', 
      bg: 'bg-red-50',
      description: 'Hypertensive Crisis. This level of blood pressure requires immediate medical attention.',
      recommendation: 'Call emergency services or go to the nearest ER immediately. Do not wait.'
    }
    if (score >= 3.5) return { 
      level: 'High', 
      color: 'text-orange-600', 
      bg: 'bg-orange-50',
      description: 'Hypertension Stage 2. Your heart is working significantly harder than it should.',
      recommendation: 'Consult a doctor within 24-48 hours. Start monitoring your BP twice daily.'
    }
    if (score >= 2.5) return { 
      level: 'Moderate', 
      color: 'text-amber-600', 
      bg: 'bg-amber-50',
      description: 'Hypertension Stage 1. This is a common but manageable risk level.',
      recommendation: 'Schedule an appointment with your physician. Focus on reducing salt and increasing activity.'
    }
    if (score >= 1.5) return { 
      level: 'Elevated', 
      color: 'text-yellow-600', 
      bg: 'bg-yellow-50',
      description: 'Pre-hypertension. You are at risk of developing hypertension.',
      recommendation: 'Monitor your readings weekly. Implement lifestyle changes now to prevent progression.'
    }
    return { 
      level: 'Normal', 
      color: 'text-emerald-600', 
      bg: 'bg-emerald-50',
      description: 'Your blood pressure is within the optimal healthy range.',
      recommendation: 'Continue your current habits. Preventive care is the best medicine.'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e0f7f4] via-[#f0faf8] to-[#ffffff] p-4 md:p-8 flex items-center justify-center font-sans">
      <div className="absolute top-8 left-8">
        <Link href="/dashboard" className="flex items-center gap-2 text-[#00a99d] hover:underline font-medium">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </div>

      <div className="w-full max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-700">
        <Card className="bg-white/90 backdrop-blur-2xl border-white/40 shadow-2xl overflow-hidden relative rounded-3xl">
          {/* Progress Indicator */}
          {currentStep < 6 && (
            <div className="absolute top-6 right-8 text-neutral-200 font-black text-4xl select-none">
              {steps[currentStep - 1].id}
            </div>
          )}

          <CardHeader className="pt-10 pb-6 px-10">
            <div className="flex items-center gap-4 mb-2">
              <div className={`p-3 rounded-2xl ${steps[currentStep - 1].color} shadow-inner`}>
                {steps[currentStep - 1].icon}
              </div>
              <div>
                <CardTitle className="text-2xl font-black text-neutral-800 tracking-tight">
                  {currentStep === 6 ? 'Health Guardian Analysis' : steps[currentStep - 1].title}
                  {steps[currentStep - 1].emoji && <span className="ml-2">{steps[currentStep - 1].emoji}</span>}
                </CardTitle>
                <CardDescription className="text-neutral-500 font-medium">
                  Complete the quick assessment for medical-grade insights
                </CardDescription>
              </div>
            </div>
            {currentStep < 6 && (
               <div className="w-full bg-neutral-100 h-2 rounded-full mt-6 overflow-hidden flex gap-1 p-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <div 
                    key={s}
                    className={`h-full flex-1 rounded-full transition-all duration-700 ${
                      s <= currentStep ? 'bg-[#00a99d]' : 'bg-neutral-200'
                    }`}
                  />
                ))}
              </div>
            )}
          </CardHeader>

          <CardContent className="px-10 pb-12">
            {/* STEP 1: READINGS & BASICS */}
            {currentStep === 1 && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <Label className="text-base font-bold text-neutral-700">Gender</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {['Male', 'Female'].map((g) => (
                        <Button
                          key={g}
                          variant={formData.gender === g ? 'default' : 'outline'}
                          className={`py-6 rounded-2xl text-md transition-all ${
                            formData.gender === g 
                            ? 'bg-[#00a99d] text-white hover:bg-[#008c82] shadow-xl shadow-[#00a99d]/30 scale-[1.02]' 
                            : 'bg-white border-neutral-100 hover:border-[#00a99d]'
                          }`}
                          onClick={() => setFormData({ ...formData, gender: g })}
                        >
                          {g}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label className="text-base font-bold text-neutral-700">Age</Label>
                    <Input
                      type="number"
                      placeholder="e.g. 25"
                      className="py-6 px-4 text-lg rounded-2xl border-neutral-100 focus:ring-[#00a99d]"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-6">
                  <Label className="text-base font-bold text-neutral-700">Latest BP Reading (Systolic / Diastolic)</Label>
                  <div className="grid grid-cols-2 gap-8 p-6 bg-neutral-50/50 rounded-3xl border border-neutral-100">
                    <div className="space-y-2">
                       <Label className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Systolic</Label>
                       <Input
                        type="number"
                        placeholder="120"
                        className="py-8 text-3xl font-black text-center rounded-2xl border-none shadow-sm"
                        value={formData.systolic}
                        onChange={(e) => setFormData({ ...formData, systolic: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                       <Label className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Diastolic</Label>
                       <Input
                        type="number"
                        placeholder="80"
                        className="py-8 text-3xl font-black text-center rounded-2xl border-none shadow-sm"
                        value={formData.diastolic}
                        onChange={(e) => setFormData({ ...formData, diastolic: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <Label className="text-base font-bold text-neutral-700">When was this taken?</Label>
                    <RadioGroup 
                      value={formData.whenTaken} 
                      onValueChange={(v) => setFormData({ ...formData, whenTaken: v })}
                      className="grid grid-cols-3 gap-2"
                    >
                      {['Today', 'Yesterday', 'Earlier'].map((v) => (
                        <div key={v} className="relative">
                          <RadioGroupItem value={v.toLowerCase()} id={v} className="peer sr-only" />
                          <Label
                            htmlFor={v}
                            className="flex items-center justify-center p-3 text-sm font-bold border rounded-xl cursor-pointer transition-all peer-data-[state=checked]:bg-[#00a99d] peer-data-[state=checked]:text-white peer-data-[state=checked]:border-[#00a99d] hover:bg-[#00a99d]/5"
                          >
                            {v}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                  <div className="space-y-4">
                    <Label className="text-base font-bold text-neutral-700">State / Condition</Label>
                    <div className="flex bg-neutral-100 p-1 rounded-xl">
                      <Button
                        size="sm"
                        variant="ghost"
                        className={`flex-1 rounded-lg font-bold text-xs ${formData.condition === 'rest' ? 'bg-white shadow-sm text-[#00a99d]' : 'text-neutral-500'}`}
                        onClick={() => setFormData({ ...formData, condition: 'rest' })}
                      >
                        At Rest
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className={`flex-1 rounded-lg font-bold text-xs ${formData.condition === 'activity' ? 'bg-white shadow-sm text-[#00a99d]' : 'text-neutral-500'}`}
                        onClick={() => setFormData({ ...formData, condition: 'activity' })}
                      >
                        After Activity
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: 🟡 SYMPTOMS */}
            {currentStep === 2 && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <Label className="text-lg font-bold text-neutral-800">Are you experiencing any warning signs?</Label>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { id: 'Headache', label: 'Severe Headache', desc: 'Persistent throbbing' },
                      { id: 'Dizziness', label: 'Dizziness', desc: 'Feeling faint or lightheaded' },
                      { id: 'Vision', label: 'Blurred Vision', desc: 'Sudden loss of clarity' },
                      { id: 'ChestPain', label: 'Chest Pain', desc: 'Pressure or discomfort' },
                      { id: 'ShortnessOfBreath', label: 'Shortness of Breath', desc: 'Difficulty breathing' },
                      { id: 'Palpitations', label: 'Palpitations', desc: 'Fast or irregular heartbeat' },
                      { id: 'Fatigue', label: 'Unusual Fatigue', desc: 'Extreme tiredness' },
                      { id: 'Weakness', label: 'Sudden Weakness', desc: 'Loss of muscle strength' }
                    ].map((s) => (
                      <div 
                        key={s.id}
                        className={`group p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                          formData.symptoms.includes(s.id) 
                          ? 'border-yellow-400 bg-yellow-50/30' 
                          : 'border-neutral-50 bg-neutral-50/30 hover:border-yellow-200'
                        }`}
                        onClick={() => toggleSymptom(s.id)}
                      >
                        <div className="flex items-center gap-4">
                          <Checkbox 
                            checked={formData.symptoms.includes(s.id)} 
                            onCheckedChange={() => toggleSymptom(s.id)} 
                            className="w-5 h-5 border-yellow-300 data-[state=checked]:bg-yellow-400 data-[state=checked]:border-yellow-400"
                          />
                          <div>
                            <p className="text-sm font-bold text-neutral-800">{s.label}</p>
                            <p className="text-[10px] font-medium text-neutral-400 uppercase tracking-tighter">{s.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: 🔵 MEDICAL HISTORY */}
            {currentStep === 3 && (
              <div className="space-y-10 animate-in fade-in duration-500">
                <div className="space-y-6 p-8 bg-blue-50/20 rounded-3xl border border-blue-100">
                  <div className="space-y-4">
                    <Label className="text-base font-bold text-neutral-700">Have you been diagnosed with hypertension before?</Label>
                    <div className="flex gap-4">
                      {['Yes', 'No'].map((v) => (
                        <Button
                          key={v}
                          variant={formData.prevDiagnosis === v.toLowerCase() ? 'default' : 'outline'}
                          className={`flex-1 py-6 rounded-2xl transition-all ${
                            formData.prevDiagnosis === v.toLowerCase() 
                            ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' 
                            : 'bg-white border-blue-100 text-blue-600'
                          }`}
                          onClick={() => setFormData({ ...formData, prevDiagnosis: v.toLowerCase() })}
                        >
                          {v}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-base font-bold text-neutral-700">Are you currently taking BP medications?</Label>
                    <div className="flex gap-4">
                      {['Yes', 'No'].map((v) => (
                        <Button
                          key={v}
                          variant={formData.medsStatus === v.toLowerCase() ? 'default' : 'outline'}
                          className={`flex-1 py-6 rounded-2xl transition-all ${
                            formData.medsStatus === v.toLowerCase() 
                            ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' 
                            : 'bg-white border-blue-100 text-blue-600'
                          }`}
                          onClick={() => setFormData({ ...formData, medsStatus: v.toLowerCase() })}
                        >
                          {v}
                        </Button>
                      ))}
                    </div>
                  </div>
                  
                  {formData.medsStatus === 'yes' && (
                    <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                      <Label className="text-xs font-bold text-blue-600 uppercase">Specify Medications (Optional)</Label>
                      <Input
                        placeholder="e.g. Lisinopril, Amlodipine"
                        className="py-6 rounded-xl border-blue-100 focus:ring-blue-500"
                        value={formData.medsList}
                        onChange={(e) => setFormData({ ...formData, medsList: e.target.value })}
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <Label className="text-base font-bold text-neutral-700">Do you have other medical conditions?</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Diabetes', 'Kidney Issues', 'Heart Disease'].map((c) => (
                      <Button
                        key={c}
                        variant={formData.otherConditions.includes(c) ? 'default' : 'outline'}
                        className={`py-6 rounded-2xl text-xs sm:text-sm ${
                          formData.otherConditions.includes(c) 
                          ? 'bg-blue-600 text-white hover:bg-blue-700' 
                          : 'bg-white border-neutral-100'
                        }`}
                        onClick={() => toggleCondition(c)}
                      >
                        {c}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: 🟣 LIFESTYLE FACTORS */}
            {currentStep === 4 && (
              <div className="space-y-10 animate-in fade-in duration-500">
                <div className="grid gap-8">
                  <div className="space-y-4">
                    <Label className="text-base font-bold text-neutral-700 flex items-center gap-2">
                       <Pill className="w-4 h-4 text-purple-600" />
                       Dietary Sodium (Salt Intake)
                    </Label>
                    <div className="flex bg-neutral-50 p-1.5 rounded-2xl border border-neutral-100">
                      {['Low', 'Moderate', 'High'].map((v) => (
                        <Button
                          key={v}
                          variant="ghost"
                          className={`flex-1 rounded-xl font-bold transition-all ${
                            formData.saltDiet === v.toLowerCase() ? 'bg-white shadow-md text-purple-600 scale-[1.05]' : 'text-neutral-400'
                          }`}
                          onClick={() => setFormData({ ...formData, saltDiet: v.toLowerCase() })}
                        >
                          {v}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-base font-bold text-neutral-700">Smoking or Alcohol Consumption</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {['None', 'Occasional', 'Regular'].map((v) => (
                        <Button
                          key={v}
                          variant={formData.alcoholSmoking === v.toLowerCase() ? 'default' : 'outline'}
                          className={`py-8 rounded-2xl font-bold flex flex-col gap-1 transition-all ${
                            formData.alcoholSmoking === v.toLowerCase() 
                            ? 'bg-purple-600 text-white shadow-xl shadow-purple-200' 
                            : 'bg-white border-neutral-100 text-neutral-500'
                          }`}
                          onClick={() => setFormData({ ...formData, alcoholSmoking: v.toLowerCase() })}
                        >
                          <span className="text-xs opacity-60 font-medium">Habit</span>
                          {v}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-base font-bold text-neutral-700">Physical Activity Level</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {[
                        { id: 'sedentary', label: 'Sedentary', desc: 'Little to no exercise' },
                        { id: 'moderate', label: 'Moderate', desc: '150 mins / week' },
                        { id: 'active', label: 'Active', desc: 'Highly physically active' }
                      ].map((v) => (
                        <div
                          key={v.id}
                          className={`p-4 rounded-2xl border-2 text-center cursor-pointer transition-all ${
                            formData.activityLevel === v.id ? 'border-purple-600 bg-purple-50/50' : 'border-neutral-50 hover:border-purple-200'
                          }`}
                          onClick={() => setFormData({ ...formData, activityLevel: v.id })}
                        >
                          <p className="text-sm font-bold text-neutral-800">{v.label}</p>
                          <p className="text-[10px] text-neutral-400 font-medium">{v.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: 🔴 RISK ASSESSMENT */}
            {currentStep === 5 && (
              <div className="space-y-10 animate-in fade-in duration-500">
                <div className="p-10 bg-red-50/20 border-2 border-red-100 rounded-[40px] text-center space-y-8">
                  <div className="mx-auto w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                    <UserCheck className="w-10 h-10 text-red-600" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-black text-neutral-800 tracking-tight">Family History</h3>
                    <p className="text-neutral-500 font-medium text-sm px-10">
                      Do you have a family history of high blood pressure or heart disease? 
                      (Parents or siblings)
                    </p>
                  </div>
                  <div className="flex gap-4 max-w-sm mx-auto">
                    {['Yes', 'No'].map((v) => (
                      <Button
                        key={v}
                        variant={formData.familyHistory === v.toLowerCase() ? 'default' : 'outline'}
                        className={`flex-1 py-10 rounded-[24px] text-xl font-black transition-all ${
                          formData.familyHistory === v.toLowerCase() 
                          ? 'bg-red-600 text-white shadow-2xl shadow-red-200 scale-110' 
                          : 'bg-white border-red-100 text-red-600'
                        }`}
                        onClick={() => setFormData({ ...formData, familyHistory: v.toLowerCase() })}
                      >
                        {v}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: RESULTS */}
            {currentStep === 6 && (
              <div className="space-y-8 animate-in zoom-in duration-500">
                {(() => {
                  const analysis = getRiskAnalysis()
                  return (
                    <>
                      <div className={`p-10 rounded-[32px] ${analysis.bg} border-2 border-[#00a99d]/5 text-center space-y-4 relative overflow-hidden shadow-2xl`}>
                        <div className="absolute top-0 right-0 p-4 opacity-5">
                           <Heart className="w-32 h-32" />
                        </div>
                        <div className="flex justify-center mb-6">
                          {analysis.level === 'Normal' ? (
                            <div className="p-6 bg-emerald-100 rounded-[28px] shadow-lg shadow-emerald-200">
                              <CheckCircle2 className="w-14 h-14 text-emerald-600" />
                            </div>
                          ) : (
                            <div className={`p-6 ${analysis.level === 'Critical' ? 'bg-red-100 shadow-red-200' : 'bg-orange-100 shadow-orange-200'} rounded-[28px] shadow-lg`}>
                              <AlertCircle className={`w-14 h-14 ${analysis.level === 'Critical' ? 'text-red-600' : 'text-orange-600'}`} />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#00a99d]/50 mb-2">Health Guardian Risk Score</p>
                          <h2 className={`text-6xl font-black ${analysis.color} tracking-tighter`}>{analysis.level}</h2>
                        </div>
                        <p className="text-neutral-800 font-bold text-xl leading-snug px-4">
                          {analysis.description}
                        </p>

                        {/* AI Prediction Section */}
                        {(aiResult || isAiLoading) && (
                          <div className="mt-8 pt-8 border-t border-black/5 animate-in fade-in slide-in-from-top-4 duration-1000">
                            <div className="bg-white/40 p-4 rounded-2xl flex items-center justify-between">
                              <div className="text-left">
                                <p className="text-[10px] font-black uppercase text-[#00a99d]">AI Guardian Engine</p>
                                <p className="text-sm font-bold text-neutral-600">Logistic Regression Analysis</p>
                              </div>
                              {isAiLoading ? (
                                <div className="h-4 w-4 rounded-full border-2 border-[#00a99d] border-t-transparent animate-spin" />
                              ) : (
                                <div className="text-right">
                                  <p className={`text-lg font-black ${aiResult?.risk === 'High' ? 'text-red-600' : 'text-emerald-600'}`}>
                                    {aiResult?.risk} Risk
                                  </p>
                                  <p className="text-xs font-bold text-neutral-400">{aiResult?.probability} Confidence</p>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="space-y-4">
                        <Label className="text-lg font-black text-neutral-800 flex items-center gap-3 px-2">
                           <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center">
                            <Clock className="w-4 h-4 text-emerald-600" />
                           </div>
                           Tailored Action Plan
                        </Label>
                        <div className="bg-white/50 backdrop-blur-md rounded-3xl border border-white p-8 space-y-6 shadow-xl">
                           <div className="p-4 bg-neutral-50 rounded-2xl border-l-4 border-l-[#00a99d]">
                            <p className="text-neutral-700 font-bold italic leading-relaxed">
                              &quot;{analysis.recommendation}&quot;
                            </p>
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <Link href="/dashboard" className="w-full">
                                <Button className="w-full bg-[#00a99d] hover:bg-[#008c82] py-8 rounded-3xl font-black text-lg shadow-xl shadow-[#00a99d]/20">
                                  Sync with Dashboard
                                </Button>
                              </Link>
                              <Link href="/healthcare-services" className="w-full">
                                <Button variant="outline" className="w-full py-8 rounded-3xl font-black border-2 border-neutral-100 hover:bg-neutral-50">
                                  Find Specialist
                                </Button>
                              </Link>
                           </div>
                        </div>
                      </div>
                    </>
                  )
                })()}
              </div>
            )}

            {/* Navigation Buttons */}
            {currentStep < 6 && (
              <div className="mt-16 flex items-center justify-between gap-6">
                <Button
                  variant="ghost"
                  className="px-8 py-7 rounded-2xl text-neutral-400 font-bold hover:bg-neutral-50"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                >
                  Previous
                </Button>
                <Button
                  className="px-12 py-7 rounded-2xl bg-[#00a99d] hover:bg-[#008c82] text-white font-black text-xl min-w-[180px] shadow-2xl shadow-[#00a99d]/30 relative group overflow-hidden"
                  onClick={handleNext}
                  disabled={
                    (currentStep === 1 && (!formData.gender || !formData.age || !formData.systolic || !formData.diastolic))
                  }
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {currentStep === 5 ? 'Launch Analysis' : 'Next Step'}
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="text-center mt-12 space-y-4">
          <p className="text-neutral-400 text-[10px] font-bold uppercase tracking-widest px-16 leading-loose opacity-60">
            AI Health Guardian Assessment • Medical Information System • v1.4.0
          </p>
          <div className="flex justify-center gap-6 opacity-30">
            <Heart className="w-4 h-4 text-neutral-400" />
            <ShieldAlert className="w-4 h-4 text-neutral-400" />
            <Activity className="w-4 h-4 text-neutral-400" />
          </div>
        </div>
      </div>

      <style jsx global>{`
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        ::-webkit-scrollbar-thumb {
          background: #00a99d;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #008c82;
        }
      `}</style>
    </div>
  )
}
