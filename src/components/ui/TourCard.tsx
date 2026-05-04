import { Calendar, Users, ArrowRight } from 'lucide-react'
import type { Tour } from '../../lib/data'
import { cn } from '../../lib/cn'
import { Reveal } from './Reveal'
import { SmartImage } from './SmartImage'

type TourCardProps = {
  tour: Tour
  index: number
}

export function TourCard({ tour, index }: TourCardProps) {
  const reversed = index % 2 === 1

  return (
    <article
      className={cn(
        'grid items-center gap-10 md:gap-14 lg:grid-cols-2',
        reversed && 'lg:[&>*:first-child]:order-2',
      )}
    >
      <Reveal y={32} className="relative">
        <div className="relative overflow-hidden rounded-[32px] shadow-[var(--shadow-luxe)]">
          <SmartImage
            src={tour.image}
            alt={tour.title}
            fallbackSeed={`gardulla-tour-${tour.title}`}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-[1.04]"
          />
          <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-cream/95 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.28em] text-emerald-deep">
            {tour.region}
          </div>
        </div>
        <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-cream px-6 py-5 shadow-[var(--shadow-card)] lg:block">
          <div className="text-xs uppercase tracking-[0.28em] text-stone">
            From
          </div>
          <div className="font-display text-3xl text-emerald-deep">
            {tour.priceFrom}
          </div>
          <div className="text-xs text-charcoal-soft">per guest</div>
        </div>
      </Reveal>

      <Reveal y={32} delay={0.1} className="flex flex-col gap-6">
        <div className="flex items-center gap-5 text-xs uppercase tracking-[0.28em] text-stone">
          <span className="inline-flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
            {tour.duration}
          </span>
          <span className="inline-flex items-center gap-2">
            <Users className="h-3.5 w-3.5" strokeWidth={1.75} />
            {tour.group}
          </span>
        </div>

        <h3 className="font-display text-3xl text-balance md:text-4xl lg:text-[44px]">
          {tour.title}
        </h3>
        <p className="max-w-xl text-base leading-relaxed text-charcoal-soft text-pretty">
          {tour.description}
        </p>

        <ul className="flex flex-col gap-2.5 text-sm text-charcoal-soft">
          {tour.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3">
              <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-2 flex items-center gap-6">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.24em] text-emerald-deep"
          >
            View itinerary
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.75}
            />
          </a>
          <span className="text-xs uppercase tracking-[0.28em] text-stone lg:hidden">
            From{' '}
            <span className="font-display text-base text-emerald-deep normal-case">
              {tour.priceFrom}
            </span>
          </span>
        </div>
      </Reveal>
    </article>
  )
}
