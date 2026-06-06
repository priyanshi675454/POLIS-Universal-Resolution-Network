'use client'
// =============================================
// POLIS - PROBLEM DETAIL PAGE
// =============================================
import { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { DomainBadge, PriorityBadge, StatusBadge, StageBadge } from '@/components/Badges'
import type { Problem } from '@/types'

export default function ProblemDetailPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const justCreated = searchParams.get('created') === '1'

  const [problem, setProblem] = useState<Problem | null>(null)
  const [loading, setLoading]  = useState(true)
  const [updating, setUpdating] = useState(false)
  const [error, setError]      = useState('')

  const [resolverName, setResolverName] = useState('')
  const [notes, setNotes]               = useState('')
  const [ticketStage, setTicketStage]   = useState('')
  const [problemStatus, setProblemStatus] = useState('')

  useEffect(() => {
    fetch(`/api/problems/${params.id}`)
      .then(r => r.json())
      .then(d => {
        if (d.success) {
          setProblem(d.data)
          setProblemStatus(d.data.status)
          if (d.data.tickets[0]) {
            setTicketStage(d.data.tickets[0].stage)
            setNotes(d.data.tickets[0].notes || '')
            setResolverName(d.data.tickets[0].resolverName || '')
          }
        }
      })
      .catch(() => setError('Failed to load problem.'))
      .finally(() => setLoading(false))
  }, [params.id])

  async function handleUpdate() {
    setUpdating(true)
    setError('')
    try {
      const res = await fetch(`/api/problems/${params.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: problemStatus, ticketStage, notes, resolverName }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setProblem(data.data)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Update failed.')
    } finally {
      setUpdating(false)
    }
  }

  if (loading) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex items-center justify-center h-64 text-gray-400">Loading…</div>
    </div>
  )

  if (!problem) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-10 text-center text-gray-500">Problem not found. <Link href="/problems" className="text-indigo-600 hover:underline">Back to list</Link></div>
    </div>
  )

  const ticket = problem.tickets?.[0]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Success banner */}
        {justCreated && (
          <div className="mb-6 rounded-xl bg-green-50 border border-green-200 p-4 flex items-start gap-3">
            <span className="text-2xl">🎉</span>
            <div>
              <p className="font-semibold text-green-800">Problem submitted successfully!</p>
              <p className="text-sm text-green-700 mt-0.5">AI has classified and routed your problem to <strong>{problem.suggestedOrg}</strong>. Bookmark this page to track updates.</p>
            </div>
          </div>
        )}

        {/* Back */}
        <Link href="/problems" className="text-sm text-indigo-600 hover:underline mb-6 inline-block">← All Problems</Link>

        {/* Header */}
        <div className="card mb-6">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div className="flex flex-wrap gap-2">
              <DomainBadge domain={problem.domain} />
              <PriorityBadge priority={problem.priority} />
              <StatusBadge status={problem.status} />
            </div>
            <span className="text-xs text-gray-400">
              {new Date(problem.createdAt).toLocaleString()}
            </span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-3">{problem.title}</h1>

          {problem.aiSummary && (
            <div className="rounded-lg bg-indigo-50 border border-indigo-100 p-3 mb-4 text-sm text-indigo-800">
              <span className="font-semibold">🤖 AI Summary:</span> {problem.aiSummary}
            </div>
          )}

          <div className="text-sm text-gray-700 whitespace-pre-wrap mb-4">{problem.description}</div>

          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 border-t border-gray-100 pt-4 mt-4">
            <div><span className="font-medium">Reporter:</span> {problem.reporterName}</div>
            {problem.location && <div><span className="font-medium">Location:</span> {problem.location}</div>}
            {problem.suggestedOrg && <div className="col-span-2"><span className="font-medium">Assigned to:</span> <span className="text-indigo-700">{problem.suggestedOrg}</span></div>}
          </div>
        </div>

        {/* Ticket & update */}
        {ticket && (
          <div className="card mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Resolution Ticket</h2>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-xs text-gray-500 mb-1">Current Stage</p>
                <StageBadge stage={ticket.stage} />
              </div>
              {ticket.resolverName && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Resolver</p>
                  <p className="text-sm font-medium">{ticket.resolverName}</p>
                </div>
              )}
              {ticket.resolvedAt && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Resolved at</p>
                  <p className="text-sm text-green-700 font-medium">{new Date(ticket.resolvedAt).toLocaleString()}</p>
                </div>
              )}
            </div>

            {/* Update form */}
            <div className="border-t border-gray-100 pt-5 space-y-4">
              <p className="text-sm font-semibold text-gray-700">Update Resolution Status</p>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Problem Status</label>
                  <select value={problemStatus} onChange={e => setProblemStatus(e.target.value)} className="input">
                    <option value="new">New</option>
                    <option value="routed">Routed</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <div>
                  <label className="label">Ticket Stage</label>
                  <select value={ticketStage} onChange={e => setTicketStage(e.target.value)} className="input">
                    <option value="pending">Pending</option>
                    <option value="acknowledged">Acknowledged</option>
                    <option value="working">Working</option>
                    <option value="escalated">Escalated</option>
                    <option value="done">Done ✅</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="label">Resolver Name</label>
                <input type="text" value={resolverName} onChange={e => setResolverName(e.target.value)} className="input" placeholder="Name of person handling this" />
              </div>

              <div>
                <label className="label">Notes / Action Taken</label>
                <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} className="input" placeholder="What steps were taken?" />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <button onClick={handleUpdate} disabled={updating} className="btn-primary">
                {updating ? 'Saving...' : 'Save Update'}
              </button>
            </div>
          </div>
        )}

        {/* Ticket notes history */}
        {ticket?.notes && (
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Resolution Notes</h3>
            <p className="text-sm text-gray-600 whitespace-pre-wrap">{ticket.notes}</p>
          </div>
        )}
      </div>
    </div>
  )
}
