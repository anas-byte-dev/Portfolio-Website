'use client'

import { Calendar, MapPin } from 'lucide-react'
import { experience } from '@/lib/portfolio-data'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 sm:scroll-mt-24 relative border-y border-border/70 bg-card/25 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="04 · Training"
            title="Technical Training"
            subtitle="Structured full-stack Java and core programming tracks covering backend frameworks, SQL, and frontend engineering."
          />
        </Reveal>

        <div className="relative ml-1 sm:ml-3 border-l border-border pl-6 sm:pl-10 space-y-8">
          {experience.map((item) => (
            <div key={item.org} className="relative">
              {/* Clean Timeline Node */}
              <span className="absolute -left-[31px] sm:-left-[47px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-primary bg-background" />

              <div className="rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs transition-colors hover:border-primary/50">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-xs font-semibold text-primary">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    {item.org}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-foreground sm:text-xl">
                  {item.role}
                </h3>

                <ul className="mt-4 space-y-2">
                  {item.points.map((point, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
