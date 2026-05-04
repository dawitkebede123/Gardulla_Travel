import { useEffect, useRef, useState } from 'react'
import { useInView, motion } from 'framer-motion'
import { stats, type Stat } from '../lib/data'

function CountUp({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const target = stat.value
    const duration = 1600
    const start = performance.now()
    const isFloat = !Number.isInteger(target)

    let raf = 0
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      const current = target * eased
      setValue(isFloat ? Math.round(current * 10) / 10 : Math.round(current))
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, stat.value])

  const display = Number.isInteger(stat.value)
    ? value.toString()
    : value.toFixed(1)

  const suffixIsWord = /[a-zA-Z]/.test(stat.suffix)

  return (
    <span
      ref={ref}
      className="font-display text-cream flex items-baseline gap-1.5 leading-none"
    >
      <span className="text-5xl md:text-6xl">{display}</span>
      <span
        className={
          suffixIsWord
            ? 'text-gold text-xl md:text-2xl uppercase tracking-[0.18em] font-sans font-medium'
            : 'text-gold text-5xl md:text-6xl'
        }
      >
        {stat.suffix.trim()}
      </span>
    </span>
  )
}

export function StatsRibbon() {
  return (
    <section className="bg-emerald-deep text-cream">
      <div className="container-page py-16 md:py-20">
        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-y-10 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <li
              key={stat.label}
              className="flex flex-col items-start gap-2 border-l border-cream/15 px-6 first:border-none first:pl-0 md:px-8"
            >
              <CountUp stat={stat} />
              <span className="text-xs font-medium uppercase tracking-[0.32em] text-cream/70">
                {stat.label}
              </span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
