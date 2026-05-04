import { useScroll, useTransform, motion } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, CalendarDays, Users, Search } from 'lucide-react'
import { Button } from './ui/Button'
import { SmartImage } from './ui/SmartImage'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=2400&q=85'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 180])
  const scale = useTransform(scrollY, [0, 800], [1.05, 1.15])
  const opacity = useTransform(scrollY, [0, 600], [1, 0.4])

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden text-cream"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <SmartImage
          src={HERO_IMAGE}
          alt="A traveller walking a coastal path at golden hour"
          fallbackSeed="gardulla-hero"
          fallbackWidth={2400}
          fallbackHeight={1600}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/30 to-charcoal/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-deep/55 via-transparent to-transparent" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="container-page relative flex min-h-[100svh] flex-col justify-end pb-12 pt-40 md:pb-16 md:pt-44"
      >
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 self-start text-xs font-medium uppercase tracking-[0.34em] text-gold"
        >
          <span className="h-px w-10 bg-gold/70" />
          Crafted Journeys Since 2009
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-[18ch] font-display text-balance text-[clamp(48px,7vw,104px)] font-medium leading-[0.98] text-cream"
        >
          Travel that lingers
          <br />
          <span className="italic text-cream/95">a lifetime.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-cream/85 md:text-lg"
        >
          Gardulla is a small studio of travel designers crafting private,
          unhurried voyages — from the medinas of Marrakech to the cedar
          forests of Kyoto, each itinerary written by hand for one family at a
          time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button as="a" href="#journeys" variant="cream" withArrow>
            Explore Journeys
          </Button>
          <Button as="a" href="#how" variant="ghost" className="text-cream">
            How we work
          </Button>
        </motion.div>

        <motion.form
          onSubmit={(e) => e.preventDefault()}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid gap-3 rounded-3xl bg-cream/95 p-3 shadow-[var(--shadow-luxe)] backdrop-blur-md md:mt-16 md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-center md:gap-2 md:rounded-full md:p-2.5"
        >
          <SearchField
            icon={<MapPin className="h-4 w-4" strokeWidth={1.75} />}
            label="Destination"
            placeholder="Where to?"
          />
          <SearchField
            icon={<CalendarDays className="h-4 w-4" strokeWidth={1.75} />}
            label="When"
            placeholder="Anytime"
          />
          <SearchField
            icon={<Users className="h-4 w-4" strokeWidth={1.75} />}
            label="Travelers"
            placeholder="2 guests"
          />
          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-emerald-deep px-7 py-4 text-sm font-medium tracking-wide text-cream transition-all duration-300 hover:bg-emerald-mid"
          >
            <Search className="h-4 w-4" strokeWidth={2} />
            Begin
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.4 }}
          className="mt-12 hidden items-center gap-4 text-xs uppercase tracking-[0.34em] text-cream/70 md:flex"
        >
          <span className="h-px w-12 bg-cream/40" />
          Scroll to wander
        </motion.div>
      </motion.div>
    </section>
  )
}

function SearchField({
  icon,
  label,
  placeholder,
}: {
  icon: React.ReactNode
  label: string
  placeholder: string
}) {
  return (
    <label className="group flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors duration-300 hover:bg-cream-200 md:rounded-full md:px-5">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-deep/10 text-emerald-deep">
        {icon}
      </span>
      <span className="flex flex-col">
        <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-stone">
          {label}
        </span>
        <input
          type="text"
          placeholder={placeholder}
          className="bg-transparent text-sm text-charcoal placeholder:text-charcoal-soft/70 focus:outline-none"
        />
      </span>
    </label>
  )
}
