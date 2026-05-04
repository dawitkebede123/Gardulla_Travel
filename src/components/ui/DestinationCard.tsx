import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../lib/cn'
import type { Destination } from '../../lib/data'
import { SmartImage } from './SmartImage'

type DestinationCardProps = {
  destination: Destination
  className?: string
}

export function DestinationCard({
  destination,
  className,
}: DestinationCardProps) {
  return (
    <a
      href="#journeys"
      className={cn(
        'group relative isolate block overflow-hidden rounded-[28px] bg-charcoal',
        className,
      )}
    >
      <div className="absolute inset-0">
        <SmartImage
          src={destination.image}
          alt={`${destination.name}, ${destination.region}`}
          fallbackSeed={`gardulla-${destination.name}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.08]"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-transparent" />

      <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-7">
        <span className="text-xs font-medium uppercase tracking-[0.3em] text-cream/80">
          {destination.region}
        </span>
        <div className="mt-2 flex items-end justify-between gap-4">
          <h3 className="font-display text-2xl text-cream md:text-3xl">
            {destination.name}
          </h3>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/40 text-cream transition-all duration-300 group-hover:bg-cream group-hover:text-emerald-deep">
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </span>
        </div>
        <p className="mt-3 max-w-[34ch] text-sm text-cream/80 opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
          {destination.blurb}
        </p>
      </div>
    </a>
  )
}
