import type { HTMLAttributes, ReactNode } from 'react'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode
}

function Badge({ children, className = '', ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={`inline-flex items-center rounded-full bg-primary-light px-3 py-1 text-sm font-medium text-primary-deep ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge
