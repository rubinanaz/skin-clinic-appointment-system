import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  label: string
  value: number
  trend: string
  icon: LucideIcon
  iconClassName?: string
}

function StatCard({
  label,
  value,
  trend,
  icon: Icon,
  iconClassName = 'bg-primary-soft text-primary-deep',
}: StatCardProps) {
  return (
    <article className="rounded-2xl border border-line bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted">{label}</p>
          <p className="mt-3 font-display text-3xl font-bold tabular-nums text-ink">
            {value}
          </p>
        </div>
        <span
          className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${iconClassName}`}
        >
          <Icon aria-hidden="true" size={20} />
        </span>
      </div>
      <p className="mt-4 border-t border-line pt-3 text-xs leading-5 text-muted">
        {trend}
      </p>
    </article>
  )
}

export default StatCard
