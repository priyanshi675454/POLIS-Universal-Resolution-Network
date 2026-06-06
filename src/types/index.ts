// =============================================
// POLIS - SHARED TYPES
// =============================================

export type Domain = 'civic' | 'hr' | 'legal' | 'medical' | 'tech' | 'environmental' | 'other'
export type Priority = 'critical' | 'high' | 'medium' | 'low'
export type Status = 'new' | 'routed' | 'in_progress' | 'resolved' | 'closed'
export type TicketStage = 'pending' | 'acknowledged' | 'working' | 'escalated' | 'done'

export interface Problem {
  id: string
  title: string
  description: string
  domain: Domain
  priority: Priority
  status: Status
  location?: string | null
  aiSummary?: string | null
  suggestedOrg?: string | null
  reporterName: string
  reporterContact?: string | null
  createdAt: string
  updatedAt: string
  tickets: ResolutionTicket[]
}

export interface ResolutionTicket {
  id: string
  problemId: string
  assignedOrg: string
  stage: TicketStage
  notes?: string | null
  resolverName?: string | null
  resolvedAt?: string | null
  createdAt: string
  updatedAt: string
}

export interface CreateProblemInput {
  title: string
  description: string
  location?: string
  reporterName?: string
  reporterContact?: string
}

export interface UpdateProblemInput {
  status?: Status
  ticketStage?: TicketStage
  notes?: string
  resolverName?: string
}

// Domain labels and colors for UI
export const DOMAIN_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  civic:          { label: 'Civic',          color: 'text-blue-700',   bg: 'bg-blue-100'   },
  hr:             { label: 'HR',             color: 'text-purple-700', bg: 'bg-purple-100' },
  legal:          { label: 'Legal',          color: 'text-red-700',    bg: 'bg-red-100'    },
  medical:        { label: 'Medical',        color: 'text-pink-700',   bg: 'bg-pink-100'   },
  tech:           { label: 'Tech',           color: 'text-teal-700',   bg: 'bg-teal-100'   },
  environmental:  { label: 'Environmental',  color: 'text-green-700',  bg: 'bg-green-100'  },
  other:          { label: 'Other',          color: 'text-gray-700',   bg: 'bg-gray-100'   },
}

export const PRIORITY_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  critical: { label: 'Critical', color: 'text-red-700',    bg: 'bg-red-100'    },
  high:     { label: 'High',     color: 'text-orange-700', bg: 'bg-orange-100' },
  medium:   { label: 'Medium',   color: 'text-yellow-700', bg: 'bg-yellow-100' },
  low:      { label: 'Low',      color: 'text-gray-700',   bg: 'bg-gray-100'   },
}

export const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  new:         { label: 'New',         color: 'text-blue-700',   bg: 'bg-blue-100'   },
  routed:      { label: 'Routed',      color: 'text-purple-700', bg: 'bg-purple-100' },
  in_progress: { label: 'In Progress', color: 'text-yellow-700', bg: 'bg-yellow-100' },
  resolved:    { label: 'Resolved',    color: 'text-green-700',  bg: 'bg-green-100'  },
  closed:      { label: 'Closed',      color: 'text-gray-700',   bg: 'bg-gray-100'   },
}

export const STAGE_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  pending:      { label: 'Pending',      color: 'text-gray-700',   bg: 'bg-gray-100'   },
  acknowledged: { label: 'Acknowledged', color: 'text-blue-700',   bg: 'bg-blue-100'   },
  working:      { label: 'Working',      color: 'text-yellow-700', bg: 'bg-yellow-100' },
  escalated:    { label: 'Escalated',    color: 'text-red-700',    bg: 'bg-red-100'    },
  done:         { label: 'Done',         color: 'text-green-700',  bg: 'bg-green-100'  },
}
