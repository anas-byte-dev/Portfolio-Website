'use client'

import { about } from '@/lib/portfolio-data'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'
import { Server, Database, ShieldCheck, Layers } from 'lucide-react'

const focusAreas = [
  {
    icon: Server,
    title: 'Spring Boot & REST APIs',
    desc: 'Java 25 / Spring Boot 4 services, controller design, Spring Cache, and JUnit 5 + MockMvc integration testing.',
  },
  {
    icon: ShieldCheck,
    title: 'Stateless Auth & Concurrency',
    desc: 'JWT authentication, 5-role RBAC boundaries, PII masking, and JPA PESSIMISTIC_WRITE row locking.',
  },
  {
    icon: Database,
    title: 'PostgreSQL & MySQL Tuning',
    desc: 'Schema design, SQL indexing, unique active-slot keys, and batch lookups to eliminate N+1 queries.',
  },
  {
    icon: Layers,
    title: 'React 19 & TypeScript',
    desc: 'Responsive SPAs with React Router, Axios, Tailwind CSS, Vite, and client-side PDF generation.',
  },
]

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 sm:scroll-mt-24 relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <Reveal>
        <SectionHeading
          index="01 · About"
          title="Background & Focus"
          subtitle="Computer Science (Cyber Security) graduate focused on Java backend engineering and full-stack web applications."
        />
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div>
          <div className="space-y-4">
            {about.bio.map((paragraph, i) => (
              <p
                key={i}
                className="text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
            {focusAreas.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-border/80 bg-card/75 p-4 transition-colors hover:border-primary/50"
                >
                  <div className="mb-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Snapshot Card */}
        <div className="rounded-2xl border border-border bg-card/85 p-5 sm:p-6 shadow-xs">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            Quick Profile
          </h3>
          <dl className="mt-4 divide-y divide-border/60">
            {about.highlights.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <dt className="font-mono text-xs text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="text-sm font-semibold text-foreground sm:text-right">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
