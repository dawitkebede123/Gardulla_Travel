import { pressLogos } from '../lib/data'
import { Reveal } from './ui/Reveal'

export function TrustStrip() {
  return (
    <section
      aria-label="Featured in"
      className="border-y border-line/70 bg-cream-100 py-10"
    >
      <div className="container-page flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
        <Reveal y={12}>
          <span className="text-xs font-medium uppercase tracking-[0.34em] text-stone">
            As featured in
          </span>
        </Reveal>
        <Reveal y={12} delay={0.1}>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 md:gap-x-14">
            {pressLogos.map((name) => (
              <li
                key={name}
                className="font-display text-base text-charcoal-soft/80 tracking-wide md:text-lg"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
