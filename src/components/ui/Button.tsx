import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react'
import { Link } from 'react-router-dom'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonStyleProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

interface NativeButtonProps
  extends ButtonStyleProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children' | 'color' | 'size'> {
  to?: undefined
}

interface RouterLinkProps
  extends ButtonStyleProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children' | 'color'> {
  to: string
}

export type ButtonProps = NativeButtonProps | RouterLinkProps

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white shadow-sm hover:bg-primary-dark focus-visible:ring-offset-white',
  secondary:
    'bg-primary-soft text-primary-deep hover:bg-sky-100 focus-visible:ring-offset-white',
  outline:
    'border border-line bg-white text-ink hover:border-primary hover:text-primary focus-visible:ring-offset-white',
  ghost:
    'bg-transparent text-ink hover:bg-surface focus-visible:ring-offset-white',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
}

function Button(props: ButtonProps) {
  const classesFor = (variant?: ButtonVariant, size?: ButtonSize, className = '') =>
    `inline-flex shrink-0 items-center justify-center gap-2 rounded-xl font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 ${variantClasses[variant ?? 'primary']} ${sizeClasses[size ?? 'md']} ${className}`

  if ('to' in props && typeof props.to === 'string') {
    const {
      to,
      variant,
      size,
      className,
      children,
      ...linkProps
    } = props
    return (
      <Link
        {...linkProps}
        to={to}
        className={classesFor(variant, size, className)}
      >
        {children}
      </Link>
    )
  }

  const {
    variant,
    size,
    className,
    children,
    ...buttonProps
  } = props
  return (
    <button
      {...buttonProps}
      type={props.type ?? 'button'}
      className={classesFor(variant, size, className)}
    >
      {children}
    </button>
  )
}

export default Button
