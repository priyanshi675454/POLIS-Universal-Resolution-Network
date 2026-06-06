// =============================================
// POLIS - API: SINGLE PROBLEM (GET / PATCH)
// =============================================
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/problems/[id]
export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const problem = await prisma.problem.findUnique({
      where: { id: params.id },
      include: { tickets: { orderBy: { createdAt: 'asc' } } },
    })

    if (!problem) {
      return NextResponse.json({ error: 'Problem not found.' }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: problem })
  } catch (error) {
    console.error('Get problem error:', error)
    return NextResponse.json({ error: 'Failed to fetch problem.' }, { status: 500 })
  }
}

// PATCH /api/problems/[id] — update status or ticket stage
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json()
    const { status, ticketStage, notes, resolverName } = body

    // Update problem status
    const updatedProblem = await prisma.problem.update({
      where: { id: params.id },
      data: {
        ...(status ? { status } : {}),
      },
    })

    // Update ticket if exists
    if (ticketStage || notes || resolverName) {
      const ticket = await prisma.resolutionTicket.findFirst({
        where: { problemId: params.id },
        orderBy: { createdAt: 'desc' },
      })

      if (ticket) {
        await prisma.resolutionTicket.update({
          where: { id: ticket.id },
          data: {
            ...(ticketStage   ? { stage: ticketStage } : {}),
            ...(notes         ? { notes }              : {}),
            ...(resolverName  ? { resolverName }       : {}),
            ...(ticketStage === 'done' ? { resolvedAt: new Date() } : {}),
          },
        })
      }
    }

    const result = await prisma.problem.findUnique({
      where: { id: params.id },
      include: { tickets: { orderBy: { createdAt: 'asc' } } },
    })

    return NextResponse.json({ success: true, data: result })
  } catch (error) {
    console.error('Update problem error:', error)
    return NextResponse.json({ error: 'Failed to update problem.' }, { status: 500 })
  }
}
