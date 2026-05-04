import { tours } from '../lib/data'
import { TourCard } from './ui/TourCard'
import { SectionHeader } from './ui/SectionHeader'

export function CuratedExperiences() {
  return (
    <section
      id="journeys"
      className="relative bg-cream-100 py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
        aria-hidden
      />
      <div className="container-page">
        <SectionHeader
          eyebrow="Signature Journeys"
          title="Three voyages, currently in season."
          subtitle="Each itinerary is a draft — yours to keep, change, lengthen, or use as a beginning. Every detail is composed for one party at a time."
          align="center"
          className="mx-auto max-w-3xl"
        />

        <div className="mt-20 flex flex-col gap-24 md:gap-28">
          {tours.map((tour, i) => (
            <TourCard key={tour.title} tour={tour} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
