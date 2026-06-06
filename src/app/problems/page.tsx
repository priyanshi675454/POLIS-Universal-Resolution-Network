'use client'
// =============================================
// POLIS - ALL PROBLEMS PAGE
// =============================================
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { DomainBadge, PriorityBadge, StatusBadge } from '@/components/Badges'
import type { Problem } from '@/types'

export default function ProblemsPage() {
  const [problems, setProblems] = useState<Problem[]>([])
  const [loading, setLoading]   = useState(true)
  const [filter, setFilter]     = useState({ domain: '', status: '', priority: '' })

  useEffect(() => {
    const params = new URLSearchParams()
    if (filter.domain)   params.set('domain',   filter.domain)
    if (filter.status)   params.set('status',   filter.status)
    if (filter.priority) params.set('priority', filter.priority)

    fetch(`/api/problems?${params}`)
      .then(r => r.json())
      .then(d => { if (d.success) setProblems(d.data) })
      .finally(() => setLoading(false))
  }, [filter])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">All Problems</h1>
            <p className="text-gray-500 text-sm mt-1">{problems.length} problems found</p>
          </div>
          <Link href="/problems/new" className="btn-primary">+ Report Problem</Link>
        </div>

        {/* Filters */}
        <div className="card mb-6 flex flex-wrap gap-3">
          <select value={filter.domain} onChange={e => setFilter(p => ({...p, domain: e.target.value}))} className="input w-auto">
            <option value="">All Domains</option>
            {['civic','hr','legal','medical','tech','environmental','other'].map(d => (
              <option key={d} value={d}>{d.charAt(0).toUpperCase()+d.slice(1)}</option>
            ))}
          </select>
          <select value={filter.status} onChange={e => setFilter(p => ({...p, status: e.target.value}))} className="input w-auto">
            <option value="">All Statuses</option>
            {['new','routed','in_progress','resolved','closed'].map(s => (
              <option key={s} value={s}>{s.replace('_',' ')}</option>
            ))}
          </select>
          <select value={filter.priority} onChange={e => setFilter(p => ({...p, priority: e.target.value}))} className="input w-auto">
            <option value="">All Priorities</option>
            {['critical','high','medium','low'].map(p => (
              <option key={p} value={p}>{p.charAt(0).toUpperCase()+p.slice(1)}</option>
            ))}
          </select>
          {(filter.domain || filter.status || filter.priority) && (
            <button onClick={() => setFilter({domain:'',status:'',priority:''})} className="btn-secondary text-xs">Clear filters</button>
          )}
        </div>

        {/* Problems list */}
        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading problems…</div>
        ) : problems.length === 0 ? (
          <div className="card text-center py-16">
            <p className="text-4xl mb-4">📭</p>
            <p className="text-gray-600 font-medium mb-4">No problems found</p>
            <Link href="/problems/new" className="btn-primary">Report the first problem</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {problems.map(problem => (
              <Link key={problem.id} href={`/problems/${problem.id}`}
                className="card block hover:border-indigo-300 hover:shadow-md transition-all group">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap gap-2 mb-2">
                      <DomainBadge domain={problem.domain} />
                      <PriorityBadge priority={problem.priority} />
                      <StatusBadge status={problem.status} />
                    </div>
                    <h2 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors truncate">{problem.title}</h2>
                    {problem.aiSummary && (
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{problem.aiSummary}</p>
                    )}
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                      <span>👤 {problem.reporterName}</span>
                      {problem.location && <span>📍 {problem.location}</span>}
                      {problem.suggestedOrg && <span>📬 {problem.suggestedOrg}</span>}
                      <span>🕐 {new Date(problem.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <span className="text-gray-300 group-hover:text-indigo-400 text-lg flex-shrink-0 mt-1">→</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
