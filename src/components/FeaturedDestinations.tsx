import { destinations } from '../lib/data'
import { DestinationCard } from './ui/DestinationCard'
import { SectionHeader } from './ui/SectionHeader'
import { Reveal } from './ui/Reveal'
import { Button } from './ui/Button'
import { cn } from '../lib/cn'

const spanClass = (span?: 'wide' | 'tall' | 'normal') => {
  switch (span) {
    case 'wide':
      return 'md:col-span-2 aspect-[16/10] md:aspect-[16/9]'
    case 'tall':
      return 'md:row-span-2 aspect-[4/5] md:aspect-[3/5]'
    default:
      return 'aspect-[4/5] md:aspect-[4/5]'
  }
}

export function FeaturedDestinations() {
  return (
    <section id="destinations" className="py-24 md:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Destinations"
            title="A short list of long-loved places."
            subtitle="Six corners of the world we know intimately — every guide, every threshold, every dinner reservation."
            className="max-w-2xl"
          />
          <Reveal delay={0.1}>
            <Button as="a" href="#journeys" variant="outline" withArrow>
              View all destinations
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3 md:auto-rows-[260px] lg:auto-rows-[280px]">
          {destinations.map((destination, i) => (
            <Reveal
              key={destination.name}
              delay={i * 0.05}
              className={cn('h-full', spanClass(destination.span))}
            >
              <DestinationCard
                destination={destination}
                className="h-full w-full"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
