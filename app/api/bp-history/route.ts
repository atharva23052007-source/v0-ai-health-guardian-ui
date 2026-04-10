import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const dbPath = path.join(process.cwd(), 'data', 'bp_history.json')

function readDB() {
  try {
    const data = fs.readFileSync(dbPath, 'utf8')
    return JSON.parse(data)
  } catch (err) {
    console.error('Error reading DB:', err)
    return []
  }
}

function writeDB(data: any) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8')
    return true
  } catch (err) {
    console.error('Error writing DB:', err)
    return false
  }
}

export async function GET() {
  const history = readDB()
  return NextResponse.json(history)
}

export async function POST(request: Request) {
  try {
    const rawData = await request.json()
    const history = readDB()
    
    // Format date and month
    const date = new Date()
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const month = months[date.getMonth()]
    
    // Extract data with defaults
    const entryWithMeta = {
      systolic: rawData.systolic,
      diastolic: rawData.diastolic,
      age: rawData.age,
      gender: rawData.gender,
      month,
      date: date.toISOString().split('T')[0],
      // New extended fields
      frequency: rawData.frequency || 'rarely',
      condition: rawData.condition || 'rest',
      timeOfDay: rawData.timeOfDay || 'morning',
      symptoms: rawData.symptoms || [],
      medsStatus: rawData.medsStatus || 'no',
      medsList: rawData.medsList || '',
      otherConditions: rawData.otherConditions || [],
      saltDiet: rawData.saltDiet || 'moderate',
      alcoholSmoking: rawData.alcoholSmoking || 'none',
      activityLevel: rawData.activityLevel || 'moderate',
      familyHistory: rawData.familyHistory || 'no'
    }
    
    history.push(entryWithMeta)
    
    if (writeDB(history)) {
      return NextResponse.json({ success: true, entry: entryWithMeta })
    } else {
      return NextResponse.json({ success: false, error: 'Failed to write to database' }, { status: 500 })
    }
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 })
  }
}
