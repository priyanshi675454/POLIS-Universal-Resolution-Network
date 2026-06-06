'use client'
// =============================================
// POLIS - REPORT NEW PROBLEM PAGE
// =============================================
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { DomainBadge, PriorityBadge } from '@/components/Badges'

interface AIPreview {
  domain: string
  priority: string
  aiSummary: string
  suggestedOrg: string
  title: string
}

export default function NewProblemPage() {
  const router = useRouter()

  const [form, setForm] = useState({
    description: '',
    location: '',
    reporterName: '',
    reporterContact: '',
  })

  const [preview, setPreview]   = useState<AIPreview | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError]       = useState('')

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setPreview(null)
    setError('')
  }

  // Step 1: AI preview
  async function handleAnalyze() {
    if (form.description.trim().length < 10) {
      setError('Please describe your problem in at least 10 characters.')
      return
    }
    setAnalyzing(true)
    setError('')
    try {
      const res = await fetch('/api/classify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: form.description, location: form.location }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setPreview(data.data)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'AI analysis failed. Check your API key.')
    } finally {
      setAnalyzing(false)
    }
  }

  // Step 2: Submit
  async function handleSubmit() {
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/problems', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      router.push(`/problems/${data.data.id}?created=1`)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Submission failed.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Report a Problem</h1>
          <p className="text-gray-600">Describe your problem in plain language. AI will classify it and route it to the right resolver.</p>
        </div>

        <div className="card space-y-6">
          {/* Description */}
          <div>
            <label className="label">
              Describe your problem <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              className="input"
              placeholder="e.g. The road near sector 4 market has a large pothole that is causing accidents and vehicle damage. It has been there for 3 months..."
            />
            <p className="text-xs text-gray-400 mt-1">Be as detailed as possible. No need to select a category — AI handles that.</p>
          </div>

          {/* Location */}
          <div>
            <label className="label">Location (optional but helps routing)</label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              className="input"
              placeholder="e.g. Sector 4 Market, MG Road, Surat"
            />
          </div>

          {/* Reporter */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Your name (optional)</label>
              <input
                type="text"
                name="reporterName"
                value={form.reporterName}
                onChange={handleChange}
                className="input"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="label">Email / phone (optional)</label>
              <input
                type="text"
                name="reporterContact"
                value={form.reporterContact}
                onChange={handleChange}
                className="input"
                placeholder="For updates"
              />
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700">
              ⚠️ {error}
            </div>
          )}

          {/* Analyze button */}
          {!preview && (
            <button
              onClick={handleAnalyze}
              disabled={analyzing || form.description.trim().length < 10}
              className="btn-primary w-full justify-center py-3"
            >
              {analyzing ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Analyzing with AI...
                </>
              ) : '🤖 Analyze & Preview with AI →'}
            </button>
          )}

          {/* AI Preview */}
          {preview && (
            <div className="rounded-xl border-2 border-indigo-200 bg-indigo-50 p-5 space-y-4">
              <div className="flex items-center gap-2 text-indigo-700 font-semibold text-sm">
                <span>✨</span> AI Analysis Complete
              </div>

              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Problem Title</p>
                <p className="font-semibold text-gray-900">{preview.title}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <DomainBadge domain={preview.domain} />
                <PriorityBadge priority={preview.priority} />
              </div>

              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">AI Summary</p>
                <p className="text-sm text-gray-700">{preview.aiSummary}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Will be routed to</p>
                <p className="font-medium text-indigo-700">📬 {preview.suggestedOrg}</p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="btn-primary flex-1 justify-center py-2.5"
                >
                  {submitting ? 'Submitting...' : '✅ Submit Problem'}
                </button>
                <button
                  onClick={() => setPreview(null)}
                  className="btn-secondary"
                >
                  Edit
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
