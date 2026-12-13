'use client'

import { GraduationCap, Award, Calendar, Building2 } from 'lucide-react'
import { education } from '@/lib/portfolio-data'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-20 sm:scroll-mt-24 relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 sm:py-24"
    >
      <Reveal>
        <SectionHeading
          index="05 · Education"
          title="Education"
          subtitle="Academic foundation in Computer Science, Engineering, and Cyber Security."
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {education.map((item) => (
          <div
            key={item.degree}
            className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs transition-colors hover:border-primary/50"
          >
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs font-bold text-primary">
                  <Award className="h-3.5 w-3.5" />
                  {item.score}
                </span>
              </div>

              <h3 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                {item.degree}
              </h3>

              <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                <p className="flex items-start gap-2 font-medium text-foreground/90">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{item.school}</span>
                </p>
                {item.university && (
                  <p className="pl-6 text-xs text-muted-foreground">
                    {item.university}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-border/60 pt-4 font-mono text-xs text-primary">
              <Calendar className="h-3.5 w-3.5" />
              <span>{item.period}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
