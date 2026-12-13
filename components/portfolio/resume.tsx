'use client'

import { Download, ExternalLink, FileText, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { profile } from '@/lib/portfolio-data'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Resume() {
  return (
    <section
      id="resume"
      className="scroll-mt-20 sm:scroll-mt-24 relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 sm:py-24"
    >
      <Reveal>
        <SectionHeading
          index="08 · Resume"
          title="Resume"
          subtitle="Download the one-page PDF resume or open it directly in a new tab."
        />
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.85fr] lg:items-start">
        {/* Main Resume Summary Card */}
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border/60 pb-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  {profile.name}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  {profile.headline} · {profile.location}
                </p>
              </div>
            </div>

            <div className="flex w-full sm:w-auto items-center gap-2.5">
              <Button
                size="lg"
                className="flex-1 sm:flex-initial justify-center gap-2"
                nativeButton={false}
                render={
                  <a
                    href={profile.resume}
                    download="Anas_Siddiqui_Resume.pdf"
                  />
                }
              >
                <Download className="h-4 w-4" />
                Download PDF
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="justify-center gap-2 border-border hover:border-primary/50"
                nativeButton={false}
                render={
                  <a
                    href={profile.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <ExternalLink className="h-4 w-4 text-primary" />
                Open
              </Button>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              2026 B.Tech CSE (Cyber Security) graduate and Diploma holder (9.02/10 Distinction)
              seeking Associate / Software Engineer, Java Developer, and Full Stack Developer roles.
              Built a live multi-hospital healthcare platform (18 passing JUnit/MockMvc tests, JPA
              locking, 5-role JWT RBAC) and an O(N) Core Java desktop utility.
            </p>

            <div className="grid gap-3 pt-1 sm:grid-cols-2">
              {[
                'Java 8/17/25 · Spring Boot 4 · Security',
                'PostgreSQL · MySQL · N+1 Optimization',
                'React 19 · TypeScript · Tailwind CSS',
                'JUnit 5 · MockMvc · Docker · Git',
              ].map((line) => (
                <div
                  key={line}
                  className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-background/60 px-3.5 py-2.5"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span className="font-mono text-xs font-medium text-foreground">
                    {line}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hiring & Contact Snapshot */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-xs">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            Candidate Details
          </h4>

          <dl className="mt-4 space-y-3 font-mono text-xs">
            <div className="flex justify-between gap-2 border-b border-border/50 pb-2.5">
              <dt className="text-muted-foreground">Target Roles</dt>
              <dd className="text-right font-semibold text-foreground">
                SDE / Java / Full Stack
              </dd>
            </div>
            <div className="flex justify-between gap-2 border-b border-border/50 pb-2.5">
              <dt className="text-muted-foreground">Joining</dt>
              <dd className="text-right font-semibold text-primary">
                Immediate Joiner
              </dd>
            </div>
            <div className="flex justify-between gap-2 border-b border-border/50 pb-2.5">
              <dt className="text-muted-foreground">Location</dt>
              <dd className="text-right font-semibold text-foreground">
                New Delhi · Open to Relocate
              </dd>
            </div>
            <div className="flex justify-between gap-2 border-b border-border/50 pb-2.5">
              <dt className="text-muted-foreground">Email</dt>
              <dd className="truncate text-right font-semibold text-foreground">
                {profile.email}
              </dd>
            </div>
            <div className="flex justify-between gap-2 pt-0.5">
              <dt className="text-muted-foreground">Phone</dt>
              <dd className="text-right font-semibold text-foreground">
                {profile.phone}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
