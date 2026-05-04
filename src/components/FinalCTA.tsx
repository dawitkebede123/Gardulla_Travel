import { Reveal } from './ui/Reveal'
import { Button } from './ui/Button'
import { SmartImage } from './ui/SmartImage'

const CTA_IMAGE =
  'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2400&q=85'

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden text-cream"
    >
      <div className="absolute inset-0 -z-10">
        <SmartImage
          src={CTA_IMAGE}
          alt="An empty road winding through soft hills at dusk"
          fallbackSeed="gardulla-cta"
          fallbackWidth={2400}
          fallbackHeight={1400}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/55 via-charcoal/55 to-charcoal/85" />
        <div className="absolute inset-0 bg-emerald-deep/35" />
      </div>

      <div className="container-page py-28 md:py-36">
        <Reveal y={28} className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.34em] text-gold">
            <span className="h-px w-10 bg-gold/70" />
            One conversation away
          </span>
          <h2 className="mt-6 font-display text-balance text-5xl leading-[1.05] text-cream md:text-6xl lg:text-[72px]">
            Begin your <span className="italic">story.</span>
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-base text-cream/80 md:text-lg">
            Tell us where your imagination wanders. A travel designer will
            reply within one working day — no obligations, no templates, no
            chatbots.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button as="a" href="mailto:hello@gardulla.com" variant="cream" withArrow>
              Speak with a Travel Designer
            </Button>
            <Button as="a" href="#journeys" variant="ghost" className="text-cream">
              Browse signature journeys
            </Button>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 text-sm text-cream/70 md:grid-cols-3">
            <Detail label="Studio">London · New York · Marrakech</Detail>
            <Detail label="Email">hello@gardulla.com</Detail>
            <Detail label="Telephone">+44 (0) 20 4538 0099</Detail>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Detail({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-gold">
        {label}
      </span>
      <span className="font-display text-base text-cream md:text-lg">
        {children}
      </span>
    </div>
  )
}
