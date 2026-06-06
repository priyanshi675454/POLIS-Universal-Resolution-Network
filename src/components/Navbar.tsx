// =============================================
// POLIS - NAVBAR COMPONENT
// =============================================
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 bg-white sticky top-0 z-10 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">P</div>
          <span className="font-semibold text-gray-900 text-lg">POLIS</span>
          <span className="hidden sm:inline text-xs text-gray-400 ml-1">Universal Resolution Network</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors hidden sm:block">
            Dashboard
          </Link>
          <Link href="/problems" className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors hidden sm:block">
            All Problems
          </Link>
          <Link href="/problems/new" className="btn-primary text-sm">
            + Report Problem
          </Link>
        </div>
      </div>
    </nav>
  )
}
