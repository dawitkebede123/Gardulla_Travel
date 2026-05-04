import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'outline' | 'ghost' | 'cream'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: Variant
  withArrow?: boolean
  as?: 'button' | 'a'
  href?: string
}

const variants: Record<Variant, string> = {
  primary:
    'bg-emerald-deep text-cream hover:bg-emerald-mid shadow-[0_10px_30px_-10px_rgba(15,61,46,0.6)]',
  outline:
    'border border-emerald-deep/80 text-emerald-deep hover:bg-emerald-deep hover:text-cream',
  ghost:
    'text-charcoal hover:text-emerald-deep underline-offset-4 hover:underline',
  cream:
    'bg-cream text-emerald-deep hover:bg-cream-200 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)]',
}

export function Button({
  children,
  variant = 'primary',
  withArrow,
  className,
  as = 'button',
  href,
  ...rest
}: ButtonProps) {
  const base =
    'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 ease-out cursor-pointer'

  const classes = cn(base, variants[variant], className)

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
          strokeWidth={1.75}
        />
      )}
    </>
  )

  if (as === 'a' && href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  )
}
