import { cn } from '../../lib/cn'
import { Reveal } from './Reveal'

type SectionHeaderProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  tone = 'dark',
  className,
}: SectionHeaderProps) {
  const titleColor = tone === 'light' ? 'text-cream' : 'text-charcoal'
  const subColor = tone === 'light' ? 'text-cream/75' : 'text-charcoal-soft'
  const eyebrowColor = tone === 'light' ? 'text-gold' : 'text-terracotta'
  const lineColor = tone === 'light' ? 'bg-gold/70' : 'bg-terracotta/80'

  return (
    <Reveal
      className={cn(
        'flex flex-col gap-5',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            'inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.32em]',
            eyebrowColor,
          )}
        >
          <span className={cn('h-px w-8', lineColor)} />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'font-display text-balance text-4xl md:text-5xl lg:text-[56px] leading-[1.05]',
          titleColor,
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'max-w-2xl text-pretty text-base md:text-lg leading-relaxed',
            subColor,
            align === 'center' && 'mx-auto',
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
