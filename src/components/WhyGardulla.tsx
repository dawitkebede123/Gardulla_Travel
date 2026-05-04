import { valueProps } from '../lib/data'
import { SectionHeader } from './ui/SectionHeader'
import { Reveal } from './ui/Reveal'

export function WhyGardulla() {
  return (
    <section id="why" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          eyebrow="The Gardulla Way"
          title="Quiet luxury. Loud care."
          subtitle="We are deliberately small. Fewer guests, more attention — and a standard of service that travels with you from the first call to the airport home."
          className="max-w-3xl"
        />

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((vp, i) => {
            const Icon = vp.icon
            return (
              <Reveal
                key={vp.title}
                delay={i * 0.08}
                className="bg-cream"
              >
                <div className="flex h-full flex-col gap-5 p-8 transition-colors duration-300 hover:bg-cream-100 lg:p-9">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-deep/10 text-emerald-deep">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <h3 className="font-display text-2xl">{vp.title}</h3>
                  <p className="text-sm leading-relaxed text-charcoal-soft text-pretty">
                    {vp.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
