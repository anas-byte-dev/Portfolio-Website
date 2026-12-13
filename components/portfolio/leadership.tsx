'use client'

import { Users, Calendar, Building } from 'lucide-react'
import { leadership } from '@/lib/portfolio-data'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Leadership() {
  return (
    <section
      id="leadership"
      className="scroll-mt-20 sm:scroll-mt-24 relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 sm:py-24"
    >
      <Reveal>
        <SectionHeading
          index="07 · Leadership"
          title="Leadership & Responsibilities"
          subtitle="Campus placement coordination and technical event organization at GEC Samastipur."
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {leadership.map((item) => (
          <div
            key={item.role}
            className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs transition-colors hover:border-primary/50"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                  <Users className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-xs font-semibold text-primary">
                  <Calendar className="h-3.5 w-3.5" />
                  {item.period}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-foreground sm:text-xl">
                {item.role}
              </h3>

              <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                <Building className="h-4 w-4 text-primary" />
                {item.org}
              </p>

              <ul className="mt-4 space-y-2">
                {item.points.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4 font-mono text-xs">
              <span className="text-muted-foreground">Reach</span>
              <span className="font-semibold text-primary">{item.metric}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
