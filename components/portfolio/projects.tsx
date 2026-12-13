'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Layers, FileCode } from 'lucide-react'
import { projects, type Project } from '@/lib/portfolio-data'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'
import { ProjectModal } from './project-modal'
import { GithubIcon } from './icons'

export function Projects() {
  const [filter, setFilter] = useState<'All' | 'Full Stack' | 'Java Core'>('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const categories = ['All', 'Full Stack', 'Java Core'] as const

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.category === filter)

  return (
    <section
      id="projects"
      className="scroll-mt-20 sm:scroll-mt-24 relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <Reveal>
        <SectionHeading
          index="03 · Projects"
          title="Selected Work"
          subtitle="Production-deployed full-stack systems and Core Java utilities with real concurrency, security, and verification constraints."
        />
      </Reveal>

      {/* Filter Tabs */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const isSelected = filter === cat
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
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

      {/* Projects Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.16 }}
          className="grid gap-6 md:grid-cols-2"
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              onOpenDetails={() => setSelectedProject(project)}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}

function ProjectCard({
  project,
  onOpenDetails,
}: {
  project: Project
  onOpenDetails: () => void
}) {
  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-xs transition-colors hover:border-primary/50 ${
        project.featured ? 'md:col-span-2' : ''
      }`}
    >
      <div className="min-w-0">
        {/* Top Row: Category & Links */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
              {project.category}
            </span>
            {project.featured && (
              <span className="rounded-md border border-border bg-secondary/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
                Flagship Build
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {project.frontendRepo && project.backendRepo ? (
              <>
                <a
                  href={project.frontendRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>FE</span>
                </a>
                <a
                  href={project.backendRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>BE</span>
                </a>
              </>
            ) : (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
            {project.apiDocsUrl && (
              <a
                href={project.apiDocsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="API Documentation"
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              >
                <FileCode className="h-3.5 w-3.5" />
                <span>Docs</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-primary/40 bg-primary/10 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          {project.title}
        </h3>
        {project.domain && (
          <p className="mt-1 font-mono text-xs text-primary">
            {project.domain}
          </p>
        )}

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {/* Key Metrics Strip */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-border/70 bg-background/70 px-3 py-2"
              >
                <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {m.label}
                </span>
                <span className="mt-0.5 block font-mono text-xs font-semibold text-foreground">
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Bullet Highlights for Featured Project */}
        {project.featured && project.features && (
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {project.features.slice(0, 4).map((feat, idx) => {
              const colonIdx = feat.indexOf(':')
              const head = colonIdx > 0 ? feat.slice(0, colonIdx) : ''
              const body = colonIdx > 0 ? feat.slice(colonIdx + 1) : feat
              return (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>
                    {head && (
                      <strong className="font-semibold text-foreground">
                        {head}:
                      </strong>
                    )}
                    {body}
                  </span>
                </li>
              )
            })}
          </ul>
        )}

        {/* Tech Stack Tags */}
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border/80 bg-secondary/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground/90"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      {/* Footer Action */}
      <div className="mt-6 border-t border-border/60 pt-4">
        <button
          type="button"
          onClick={onOpenDetails}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2 font-mono text-xs font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary"
        >
          <Layers className="h-3.5 w-3.5 text-primary" />
          <span>View Architecture &amp; Implementation Notes</span>
        </button>
      </div>
    </article>
  )
}
