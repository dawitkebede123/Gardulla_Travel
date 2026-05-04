import { ArrowUpRight } from 'lucide-react'
import { journal } from '../lib/data'
import { SectionHeader } from './ui/SectionHeader'
import { Reveal } from './ui/Reveal'
import { Button } from './ui/Button'
import { SmartImage } from './ui/SmartImage'

export function JournalTeaser() {
  return (
    <section id="journal" className="bg-cream-100 py-24 md:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="The Journal"
            title="Field notes from the road."
            subtitle="Slow dispatches from our designers and the people they travel with — read at the pace of an espresso."
            className="max-w-2xl"
          />
          <Reveal delay={0.1}>
            <Button as="a" href="#journal" variant="outline" withArrow>
              Read the journal
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {journal.map((entry, i) => (
            <Reveal key={entry.title} delay={i * 0.08}>
              <a
                href="#journal"
                className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-cream transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
              >
                <div className="relative aspect-[5/4] overflow-hidden">
                  <SmartImage
                    src={entry.image}
                    alt={entry.title}
                    fallbackSeed={`gardulla-journal-${entry.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-cream/95 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.28em] text-emerald-deep">
                    {entry.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
                  <h3 className="font-display text-2xl leading-snug text-charcoal text-balance md:text-[26px]">
                    {entry.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-charcoal-soft text-pretty">
                    {entry.excerpt}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
                    <span className="text-xs uppercase tracking-[0.28em] text-stone">
                      {entry.readTime}
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-deep/8 text-emerald-deep transition-all duration-300 group-hover:bg-emerald-deep group-hover:text-cream">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
