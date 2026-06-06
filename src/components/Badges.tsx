// =============================================
// POLIS - BADGE COMPONENT
// =============================================
import { DOMAIN_CONFIG, PRIORITY_CONFIG, STATUS_CONFIG, STAGE_CONFIG } from '@/types'

export function DomainBadge({ domain }: { domain: string }) {
  const cfg = DOMAIN_CONFIG[domain] ?? DOMAIN_CONFIG.other
  return (
    <span className={`badge ${cfg.bg} ${cfg.color}`}>
      {cfg.label}
    </span>
  )
}

export function PriorityBadge({ priority }: { priority: string }) {
  const cfg = PRIORITY_CONFIG[priority] ?? PRIORITY_CONFIG.medium
  return (
    <span className={`badge ${cfg.bg} ${cfg.color}`}>
      {cfg.label}
    </span>
  )
}

export function StatusBadge({ status }: { status: string }) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.new
  return (
    <span className={`badge ${cfg.bg} ${cfg.color}`}>
      {cfg.label}
    </span>
  )
}

export function StageBadge({ stage }: { stage: string }) {
  const cfg = STAGE_CONFIG[stage] ?? STAGE_CONFIG.pending
  return (
    <span className={`badge ${cfg.bg} ${cfg.color}`}>
      {cfg.label}
    </span>
  )
}
