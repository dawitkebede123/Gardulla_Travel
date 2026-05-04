import { Mail, ArrowRight } from 'lucide-react'

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
  </svg>
)

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M14 9.5h2.5l.5-3H14V5c0-1 .5-1.5 1.5-1.5H17V1h-2.5C12 1 11 2.5 11 4.5v2H8.5v3H11V22h3V9.5z" />
  </svg>
)

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 8.5a3 3 0 0 0-2.1-2.1C18 6 12 6 12 6s-6 0-7.9.4A3 3 0 0 0 2 8.5 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.5a3 3 0 0 0 2.1 2.1C6 18 12 18 12 18s6 0 7.9-.4a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22.4 12 31 31 0 0 0 22 8.5z" />
    <path d="M10 9.5v5l4.5-2.5L10 9.5z" fill="currentColor" stroke="none" />
  </svg>
)

const columns = [
  {
    title: 'Explore',
    links: ['Destinations', 'Signature Journeys', 'Bespoke Travel', 'Group Departures'],
  },
  {
    title: 'Studio',
    links: ['About Gardulla', 'Our Designers', 'Press', 'Careers'],
  },
  {
    title: 'Resources',
    links: ['The Journal', 'Travel Insurance', 'FAQ', 'Privacy Policy'],
  },
]

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80">
      <div className="container-page py-20 md:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex max-w-md flex-col gap-6">
            <a
              href="#top"
              className="font-display text-3xl text-cream md:text-4xl"
            >
              Gardulla<span className="text-gold">.</span>
            </a>
            <p className="text-sm leading-relaxed text-cream/70">
              A small studio of travel designers, composing private voyages for
              the curious and the unhurried. Member of Virtuoso. ABTA bonded.
              Carbon-positive since 2022.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex w-full max-w-sm items-center gap-2 rounded-full border border-cream/15 bg-cream/[0.04] p-1.5 pl-5 transition-colors duration-300 focus-within:border-gold/60"
            >
              <Mail
                className="h-4 w-4 shrink-0 text-cream/50"
                strokeWidth={1.75}
              />
              <input
                type="email"
                placeholder="Subscribe to dispatches"
                className="min-w-0 flex-1 bg-transparent text-sm text-cream placeholder:text-cream/45 focus:outline-none"
                aria-label="Email address"
              />
              <button
                type="submit"
                className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-cream px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-emerald-deep transition-all duration-300 hover:bg-gold hover:text-charcoal"
              >
                Subscribe
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </button>
            </form>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-5">
              <h4 className="text-[11px] font-medium uppercase tracking-[0.32em] text-gold">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-cream/75 transition-colors duration-300 hover:text-cream"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-cream/10 pt-8 md:flex-row md:items-center">
          <p className="text-xs text-cream/55">
            © {new Date().getFullYear()} Gardulla Travel Studio Ltd. All rights
            reserved.
          </p>
          <div className="flex items-center gap-3">
            {[
              { Icon: InstagramIcon, label: 'Instagram' },
              { Icon: FacebookIcon, label: 'Facebook' },
              { Icon: YoutubeIcon, label: 'YouTube' },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/70 transition-all duration-300 hover:border-gold/60 hover:text-gold"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
