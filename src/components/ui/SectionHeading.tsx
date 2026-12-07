import type { ReactNode } from 'react'
import Badge from './Badge'

interface SectionHeadingProps {
  title: string
  id?: string
  subtitle?: string
  badge?: string
  align?: 'center' | 'left'
  children?: ReactNode
}

function SectionHeading({
  title,
  id,
  subtitle,
  badge,
  align = 'center',
  children,
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {badge && <Badge className="mb-4">{badge}</Badge>}
      <h2 id={id} className="text-3xl font-bold md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-7 text-muted">{subtitle}</p>
      )}
      {children}
    </div>
  )
}

export default SectionHeading
