// =============================================
// POLIS - HOME PAGE
// =============================================
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* NAV */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">P</div>
            <span className="font-semibold text-gray-900 text-lg">POLIS</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="btn-secondary text-sm">Dashboard</Link>
            <Link href="/problems/new" className="btn-primary text-sm">Report a Problem</Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <main className="max-w-6xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-700 mb-8">
          🚀 AI-Powered Problem Resolution
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Report any problem.<br />
          <span className="text-indigo-600">We route it. They fix it.</span>
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
          POLIS connects citizens, employees, and businesses to the exact person or organization 
          that can resolve their problem — with full tracking and accountability.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
          <Link href="/problems/new" className="btn-primary text-base px-8 py-3">
            Report a Problem Free →
          </Link>
          <Link href="/dashboard" className="btn-secondary text-base px-8 py-3">
            View Dashboard
          </Link>
        </div>

        {/* HOW IT WORKS */}
        <div className="grid md:grid-cols-4 gap-6 text-left mb-20">
          {[
            { step: '1', icon: '✍️', title: 'Describe your problem', desc: 'Type anything in plain language — no forms, no categories to pick.' },
            { step: '2', icon: '🤖', title: 'AI analyzes & routes', desc: 'Claude AI reads it, classifies the domain, and finds the right resolver.' },
            { step: '3', icon: '📬', title: 'Resolver is notified', desc: 'The responsible org/person gets the ticket with a clear action brief.' },
            { step: '4', icon: '✅', title: 'Track to resolution', desc: 'Follow every update in real time until your problem is closed.' },
          ].map(item => (
            <div key={item.step} className="card">
              <div className="text-3xl mb-3">{item.icon}</div>
              <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-1">Step {item.step}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* USE CASES */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Works for everyone</h2>
        <div className="grid md:grid-cols-3 gap-4 text-left mb-16">
          {[
            { icon: '🏛️', title: 'Citizens', examples: ['Broken road / pothole', 'Street light not working', 'Water supply issue', 'Noise pollution complaint'] },
            { icon: '👔', title: 'Employees', examples: ['HR complaint or grievance', 'Payroll discrepancy', 'Workplace safety issue', 'IT system not working'] },
            { icon: '🏢', title: 'Companies', examples: ['Vendor / supplier dispute', 'Customer complaint escalation', 'Regulatory compliance issue', 'Product defect report'] },
          ].map(uc => (
            <div key={uc.title} className="card">
              <div className="text-3xl mb-2">{uc.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-3">{uc.title}</h3>
              <ul className="space-y-1">
                {uc.examples.map(e => (
                  <li key={e} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="text-indigo-400">→</span> {e}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="card bg-indigo-600 text-white text-center py-12">
          <h2 className="text-3xl font-bold mb-4">Got a problem that needs solving?</h2>
          <p className="text-indigo-200 mb-8 text-lg">Takes less than 2 minutes. AI does the rest.</p>
          <Link href="/problems/new" className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3 text-base font-medium text-indigo-600 hover:bg-indigo-50 transition-colors">
            Report Now — It&apos;s Free
          </Link>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-500 mt-12">
        <p>POLIS — Universal Resolution Network · Built with Next.js + Claude AI</p>
      </footer>
    </div>
  )
}
