// =============================================
// POLIS - API: CLASSIFY PROBLEM (AI)
// =============================================
import { NextRequest, NextResponse } from 'next/server'
import { classifyProblem } from '@/lib/ai'

export async function POST(req: NextRequest) {
  try {
    const { description, location } = await req.json()

    if (!description || description.trim().length < 10) {
      return NextResponse.json(
        { error: 'Description must be at least 10 characters.' },
        { status: 400 }
      )
    }

    const result = await classifyProblem(description.trim(), location?.trim())

    return NextResponse.json({ success: true, data: result })
  } catch (error) {
    console.error('Classify error:', error)
    return NextResponse.json(
      { error: 'AI classification failed. Check your OPENROUTER_API_KEY in .env.local' },
      { status: 500 }
    )
  }
}
