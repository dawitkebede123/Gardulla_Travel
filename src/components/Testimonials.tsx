import { Quote } from 'lucide-react'
import { testimonials } from '../lib/data'
import { SectionHeader } from './ui/SectionHeader'
import { Reveal } from './ui/Reveal'
import { SmartImage } from './ui/SmartImage'

export function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          eyebrow="Letters from Guests"
          title="The compliments we keep on our wall."
          subtitle="Most of our guests come to us through other guests. Here is a small selection of why."
          align="center"
          className="mx-auto max-w-3xl"
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col gap-6 rounded-[28px] border border-line bg-cream-100 p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card)] md:p-8">
                <Quote
                  className="h-7 w-7 text-terracotta/80"
                  strokeWidth={1.5}
                />
                <blockquote className="font-display text-xl leading-snug text-charcoal text-pretty md:text-[22px]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-4 border-t border-line pt-5">
                  <SmartImage
                    src={t.avatar}
                    alt={t.name}
                    fallbackSeed={`gardulla-guest-${t.name}`}
                    fallbackWidth={200}
                    fallbackHeight={200}
                    loading="lazy"
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-sm font-medium text-charcoal">
                      {t.name}
                    </div>
                    <div className="text-xs uppercase tracking-[0.24em] text-stone">
                      {t.trip}
                    </div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
