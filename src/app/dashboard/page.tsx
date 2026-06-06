'use client'
// =============================================
// POLIS - DASHBOARD PAGE
// =============================================
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { DomainBadge, PriorityBadge, StatusBadge } from '@/components/Badges'
import type { Problem } from '@/types'

interface Stats {
  total: number
  byStatus: Record<string, number>
  byDomain: Record<string, number>
  byPriority: Record<string, number>
  resolvedToday: number
  critical: number
}

function computeStats(problems: Problem[]): Stats {
  const stats: Stats = {
    total: problems.length,
    byStatus: {},
    byDomain: {},
    byPriority: {},
    resolvedToday: 0,
    critical: 0,
  }
  const todayStart = new Date()
  todayStart.setHours(0, 0, 0, 0)

  for (const p of problems) {
    stats.byStatus[p.status]     = (stats.byStatus[p.status] || 0) + 1
    stats.byDomain[p.domain]     = (stats.byDomain[p.domain] || 0) + 1
    stats.byPriority[p.priority] = (stats.byPriority[p.priority] || 0) + 1
    if (p.priority === 'critical') stats.critical++
    if (p.status === 'resolved' && new Date(p.updatedAt) >= todayStart) stats.resolvedToday++
  }
  return stats
}

export default function DashboardPage() {
  const [problems, setProblems] = useState<Problem[]>([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    fetch('/api/problems')
      .then(r => r.json())
      .then(d => { if (d.success) setProblems(d.data) })
      .finally(() => setLoading(false))
  }, [])

  const stats = computeStats(problems)
  const recent = problems.slice(0, 8)

  const statCards = [
    { label: 'Total Problems',    value: stats.total,                   color: 'bg-indigo-50  border-indigo-200  text-indigo-700',  icon: '📋' },
    { label: 'Critical / High',   value: stats.critical,                color: 'bg-red-50     border-red-200     text-red-700',     icon: '🚨' },
    { label: 'In Progress',       value: stats.byStatus.in_progress||0, color: 'bg-yellow-50  border-yellow-200  text-yellow-700',  icon: '⚙️' },
    { label: 'Resolved Today',    value: stats.resolvedToday,            color: 'bg-green-50   border-green-200   text-green-700',   icon: '✅' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Overview of all reported problems</p>
          </div>
          <Link href="/problems/new" className="btn-primary">+ Report Problem</Link>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading dashboard…</div>
        ) : (
          <>
            {/* Stat cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {statCards.map(s => (
                <div key={s.label} className={`rounded-xl border p-5 ${s.color}`}>
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <div className="text-3xl font-bold mb-1">{s.value}</div>
                  <div className="text-sm font-medium opacity-80">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Charts row */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {/* By Status */}
              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-4">By Status</h3>
                <div className="space-y-2">
                  {Object.entries(stats.byStatus).map(([s, count]) => (
                    <div key={s} className="flex items-center justify-between text-sm">
                      <StatusBadge status={s} />
                      <span className="font-semibold text-gray-700">{count}</span>
                    </div>
                  ))}
                  {Object.keys(stats.byStatus).length === 0 && <p className="text-gray-400 text-sm">No data yet</p>}
                </div>
              </div>

              {/* By Domain */}
              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-4">By Domain</h3>
                <div className="space-y-2">
                  {Object.entries(stats.byDomain).sort((a,b)=>b[1]-a[1]).map(([d, count]) => (
                    <div key={d} className="flex items-center justify-between text-sm">
                      <DomainBadge domain={d} />
                      <span className="font-semibold text-gray-700">{count}</span>
                    </div>
                  ))}
                  {Object.keys(stats.byDomain).length === 0 && <p className="text-gray-400 text-sm">No data yet</p>}
                </div>
              </div>

              {/* By Priority */}
              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-4">By Priority</h3>
                <div className="space-y-2">
                  {['critical','high','medium','low'].map(p => stats.byPriority[p] ? (
                    <div key={p} className="flex items-center justify-between text-sm">
                      <PriorityBadge priority={p} />
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 rounded-full bg-gray-200 w-20 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${p==='critical'?'bg-red-500':p==='high'?'bg-orange-500':p==='medium'?'bg-yellow-500':'bg-gray-400'}`}
                            style={{ width: `${Math.round((stats.byPriority[p]/stats.total)*100)}%` }}
                          />
                        </div>
                        <span className="font-semibold text-gray-700 w-5 text-right">{stats.byPriority[p]}</span>
                      </div>
                    </div>
                  ) : null)}
                  {Object.keys(stats.byPriority).length === 0 && <p className="text-gray-400 text-sm">No data yet</p>}
                </div>
              </div>
            </div>

            {/* Recent problems */}
            <div className="card">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-gray-900">Recent Problems</h3>
                <Link href="/problems" className="text-sm text-indigo-600 hover:underline">View all →</Link>
              </div>
              {recent.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-gray-400 mb-4">No problems reported yet.</p>
                  <Link href="/problems/new" className="btn-primary">Report the first one</Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {recent.map(p => (
                    <Link key={p.id} href={`/problems/${p.id}`}
                      className="flex items-center gap-4 py-3 hover:bg-gray-50 -mx-2 px-2 rounded-lg transition-colors group">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 group-hover:text-indigo-600 transition-colors truncate text-sm">{p.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <DomainBadge domain={p.domain} />
                          <PriorityBadge priority={p.priority} />
                          <span className="text-xs text-gray-400">{p.reporterName}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <StatusBadge status={p.status} />
                        <span className="text-xs text-gray-400">{new Date(p.createdAt).toLocaleDateString()}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
