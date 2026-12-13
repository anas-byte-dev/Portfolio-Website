'use client'

import { motion } from 'framer-motion'
import { marqueeTech } from '@/lib/portfolio-data'
import { TechLogo } from './tech-logos'

export function TechMarquee() {
  const items = [...marqueeTech, ...marqueeTech]

  return (
    <div className="relative w-full overflow-hidden border-y border-border/70 bg-card/40 py-3.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-background to-transparent" />

      <motion.div
        aria-hidden="true"
        className="flex w-max items-center gap-7"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: 38,
        }}
      >
        {items.map((tech, i) => (
          <div
            key={`${tech.name}-${i}`}
            className="flex items-center gap-2.5 rounded-lg border border-border/60 bg-background/70 px-3 py-1.5 font-mono text-xs text-foreground/90"
          >
            <TechLogo name={tech.logo} className="h-4 w-4 shrink-0" />
            <span className="font-medium whitespace-nowrap">{tech.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
