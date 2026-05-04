import { steps } from '../lib/data'
import { SectionHeader } from './ui/SectionHeader'
import { Reveal } from './ui/Reveal'
import { SmartImage } from './ui/SmartImage'

const PORTRAIT =
  'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1400&q=80'

export function HowItWorks() {
  return (
    <section
      id="how"
      className="relative overflow-hidden bg-emerald-deep text-cream py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-emerald-soft/40 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-[380px] w-[380px] rounded-full bg-terracotta/30 blur-3xl"
        aria-hidden
      />

      <div className="container-page relative">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
          <div>
            <SectionHeader
              eyebrow="How it works"
              title="From a quiet conversation to a journey of a lifetime."
              subtitle="Three considered steps. No call centres, no pressure, no templates."
              tone="light"
              className="max-w-xl"
            />

            <ol className="mt-14 flex flex-col gap-10">
              {steps.map((step, i) => (
                <Reveal key={step.number} delay={i * 0.1}>
                  <li className="grid grid-cols-[auto_1fr] items-start gap-6 border-t border-cream/15 pt-8 first:border-none first:pt-0">
                    <span className="font-display text-5xl text-gold/90 leading-none md:text-6xl">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl text-cream md:text-3xl">
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/75 md:text-base">
                        {step.body}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <Reveal y={32} delay={0.2}>
            <div className="relative">
              <div className="overflow-hidden rounded-[36px] shadow-[var(--shadow-luxe)]">
                <SmartImage
                  src={PORTRAIT}
                  alt="A traveller pausing at a stone overlook in golden light"
                  fallbackSeed="gardulla-founder"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -left-6 -bottom-8 max-w-[260px] rounded-2xl bg-cream p-6 text-charcoal shadow-[var(--shadow-card)]">
                <p className="font-display text-lg leading-tight text-emerald-deep">
                  “We treat your time like our own — generously.”
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.28em] text-stone">
                  Sofia Gardulla · Founder
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
