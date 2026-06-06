// =============================================
// POLIS - API: GET ALL PROBLEMS / CREATE PROBLEM
// =============================================
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { classifyProblem } from '@/lib/ai'

// GET /api/problems - list all problems
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const domain   = searchParams.get('domain')
    const status   = searchParams.get('status')
    const priority = searchParams.get('priority')

    const problems = await prisma.problem.findMany({
      where: {
        ...(domain   ? { domain }   : {}),
        ...(status   ? { status }   : {}),
        ...(priority ? { priority } : {}),
      },
      include: { tickets: true },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ success: true, data: problems })
  } catch (error) {
    console.error('Get problems error:', error)
    return NextResponse.json({ error: 'Failed to fetch problems.' }, { status: 500 })
  }
}

// POST /api/problems - create a new problem
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { description, location, reporterName, reporterContact } = body

    if (!description || description.trim().length < 10) {
      return NextResponse.json(
        { error: 'Description must be at least 10 characters.' },
        { status: 400 }
      )
    }

    // AI classification
    const classified = await classifyProblem(description.trim(), location?.trim())

    // Create problem + first ticket in DB
    const problem = await prisma.problem.create({
      data: {
        title:          classified.title,
        description:    description.trim(),
        domain:         classified.domain,
        priority:       classified.priority,
        status:         'routed',
        location:       location?.trim() || null,
        aiSummary:      classified.aiSummary,
        suggestedOrg:   classified.suggestedOrg,
        reporterName:   reporterName?.trim() || 'Anonymous',
        reporterContact:reporterContact?.trim() || null,
        tickets: {
          create: {
            assignedOrg: classified.suggestedOrg,
            stage:       'pending',
            notes:       `Auto-routed by POLIS AI. ${classified.aiSummary}`,
          },
        },
      },
      include: { tickets: true },
    })

    return NextResponse.json({ success: true, data: problem }, { status: 201 })
  } catch (error) {
    console.error('Create problem error:', error)
    return NextResponse.json(
      { error: 'Failed to create problem. Make sure your ANTHROPIC_API_KEY is set in .env.local' },
      { status: 500 }
    )
  }
}
