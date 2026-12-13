'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skillGroups } from '@/lib/portfolio-data'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'
import { TechMarquee } from './tech-marquee'
import { TechLogo } from './tech-logos'

export function Skills() {
  const categories = ['All', ...skillGroups.map((g) => g.title)]
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredGroups =
    selectedCategory === 'All'
      ? skillGroups
      : skillGroups.filter((g) => g.title === selectedCategory)

  const totalSkills = skillGroups.reduce((sum, g) => sum + g.items.length, 0)

  return (
    <section
      id="skills"
      className="scroll-mt-20 sm:scroll-mt-24 relative border-y border-border/70 bg-card/25 py-16 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              index="02 · Tech Stack"
              title="Skills & Technologies"
              subtitle="Tools, frameworks, and databases I work with across Java backends, React frontends, and relational data modeling."
              className="mb-4 sm:mb-6"
            />
          </Reveal>

          <div className="mb-6 inline-flex items-center gap-2 self-start rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground sm:self-end">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span>{totalSkills} core technologies</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-primary text-primary-foreground shadow-xs'
                    : 'border border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Logo-Forward Skill Categories */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="space-y-8"
          >
            {filteredGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-border/80 bg-card/85 p-5 sm:p-6 shadow-xs"
              >
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-border/60 pb-3">
                  <div>
                    <h3 className="font-mono text-sm font-bold text-foreground sm:text-base">
                      {group.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {group.summary}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {group.items.length} items
                  </span>
                </div>

                {/* Visual Tech Logo Grid */}
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      title={item.note ? `${item.name} — ${item.note}` : item.name}
                      className="group flex flex-col items-center justify-center rounded-xl border border-border/70 bg-background/70 px-3 py-3.5 text-center transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:bg-card hover:shadow-sm"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/60 bg-card p-2 transition-transform group-hover:scale-105">
                        <TechLogo name={item.logo} className="h-7 w-7" />
                      </div>
                      <span className="mt-2.5 text-xs font-semibold text-foreground leading-tight">
                        {item.name}
                      </span>
                      {item.note && (
                        <span className="mt-0.5 font-mono text-[10px] text-muted-foreground leading-tight">
                          {item.note}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Logo Marquee */}
      <div className="mt-14">
        <TechMarquee />
      </div>
    </section>
  )
}
