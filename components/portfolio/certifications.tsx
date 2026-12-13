'use client'

import { Award, CheckCircle2 } from 'lucide-react'
import { certifications } from '@/lib/portfolio-data'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 sm:scroll-mt-24 relative border-y border-border/70 bg-card/25 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="06 · Certifications"
            title="Certifications"
            subtitle="Verified coursework and technical credentials from NPTEL, IIT Bombay Spoken Tutorial, EY & Microsoft."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-xs transition-colors hover:border-primary/50"
            >
              <div>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                  <Award className="h-5 w-5" />
                </div>

                <h3 className="text-base font-bold leading-snug text-foreground">
                  {cert.title}
                </h3>

                <p className="mt-2 text-xs font-medium text-muted-foreground">
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-5 border-t border-border/60 pt-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {cert.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
