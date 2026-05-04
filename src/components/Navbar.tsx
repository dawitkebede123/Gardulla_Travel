import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../lib/data'
import { Button } from './ui/Button'
import { cn } from '../lib/cn'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkColor = scrolled ? 'text-charcoal' : 'text-cream'
  const wordmarkColor = scrolled ? 'text-emerald-deep' : 'text-cream'

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-[0_4px_30px_-10px_rgba(15,61,46,0.15)] border-b border-line/60'
          : 'bg-transparent',
      )}
    >
      <div className="container-page flex items-center justify-between py-5">
        <a
          href="#top"
          className={cn(
            'font-display text-2xl tracking-tight transition-colors duration-500 md:text-[28px]',
            wordmarkColor,
          )}
        >
          Gardulla
          <span
            className={cn(
              'ml-1 inline-block transition-colors duration-500',
              scrolled ? 'text-terracotta' : 'text-gold',
            )}
          >
            .
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'group relative text-sm font-medium tracking-wide transition-colors duration-300',
                linkColor,
              )}
            >
              {link.label}
              <span
                className={cn(
                  'absolute -bottom-1 left-0 h-px w-0 transition-all duration-300 group-hover:w-full',
                  scrolled ? 'bg-terracotta' : 'bg-gold',
                )}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            as="a"
            href="#contact"
            variant={scrolled ? 'primary' : 'cream'}
            withArrow
            className="hidden md:inline-flex"
          >
            Plan Your Trip
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={cn(
              'grid h-11 w-11 place-items-center rounded-full border transition-colors duration-300 lg:hidden',
              scrolled
                ? 'border-charcoal/15 text-charcoal'
                : 'border-cream/40 text-cream',
            )}
          >
            {open ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-line/60 bg-cream">
          <div className="container-page flex flex-col gap-1 py-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-charcoal hover:bg-cream-200"
              >
                {link.label}
              </a>
            ))}
            <Button
              as="a"
              href="#contact"
              variant="primary"
              withArrow
              className="mt-3 self-start"
            >
              Plan Your Trip
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
