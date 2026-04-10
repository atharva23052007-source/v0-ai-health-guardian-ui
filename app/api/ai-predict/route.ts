import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { sys, dia, age } = await request.json()
    
    // Simulate Logistic Regression Logic in Node.js
    // High Risk: (Sys > 140 or Dia > 90) or (Age > 50 and (Sys > 135 or Dia > 85))
    let risk = 'Normal'
    let score = 0.1 // Base probability
    
    if (sys >= 140 || dia >= 90) {
      risk = 'High'
      score = 0.85 + (Math.random() * 0.1)
    } else if (age > 50 && (sys >= 135 || dia >= 85)) {
      risk = 'High'
      score = 0.7 + (Math.random() * 0.1)
    } else if (sys >= 130 || dia >= 80) {
      score = 0.4 + (Math.random() * 0.2)
    } else {
      score = 0.1 + (Math.random() * 0.1)
    }
    
    // Artificial delay to feel like "Processing..."
    await new Promise(resolve => setTimeout(resolve, 800))

    return NextResponse.json({
      risk,
      probability: `${Math.round(score * 100)}%`,
      score,
      provider: 'Next.js AI Guardian Mock'
    })
  } catch (err) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  }
}
