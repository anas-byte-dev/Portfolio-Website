'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  ExternalLink,
  CheckCircle2,
  Layers,
  FileCode,
  UserCheck,
  Copy,
  Check,
} from 'lucide-react'
import type { Project } from '@/lib/portfolio-data'
import { Button } from '@/components/ui/button'
import { GithubIcon } from './icons'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const copyToClipboard = (text: string, key: string) => {
    if (typeof window !== 'undefined' && navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 2000)
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (project) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 flex w-full max-w-2xl max-h-[90dvh] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
          >
            <div className="overflow-y-auto p-5 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-primary">
                      {project.category}
                    </span>
                    {project.domain && (
                      <span className="font-mono text-xs text-muted-foreground">
                        {project.domain}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-xl font-bold text-foreground sm:text-2xl break-words">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-primary">
                    {project.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="rounded-lg border border-border bg-secondary/50 p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              {project.architecture && (
                <div className="mt-5 rounded-xl border border-border bg-background/60 p-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-primary">
                    <Layers className="h-4 w-4 shrink-0" />
                    Architecture Overview
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                    {project.architecture}
                  </p>
                </div>
              )}

              {project.demoAccounts && project.demoAccounts.length > 0 && (
                <div className="mt-5 rounded-xl border border-border bg-background/60 p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-1">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-primary">
                      <UserCheck className="h-4 w-4 shrink-0" />
                      Demo Login Credentials
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      Click to copy
                    </span>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {project.demoAccounts.map((account) => {
                      const emailKey = `${account.role}-email`
                      const passKey = `${account.role}-pass`
                      return (
                        <div
                          key={account.role}
                          className="rounded-lg border border-border bg-card p-3 space-y-2 min-w-0"
                        >
                          <span className="inline-block rounded border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary uppercase">
                            {account.role}
                          </span>
                          <div className="space-y-1.5 font-mono text-xs">
                            <button
                              type="button"
                              onClick={() => copyToClipboard(account.email, emailKey)}
                              className="flex w-full items-center justify-between gap-1.5 rounded border border-border/60 bg-secondary/40 px-2 py-1 text-left text-[11px] hover:border-primary/40"
                            >
                              <span className="truncate">{account.email}</span>
                              {copiedKey === emailKey ? (
                                <Check className="h-3 w-3 shrink-0 text-primary" />
                              ) : (
                                <Copy className="h-3 w-3 shrink-0 opacity-60" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => copyToClipboard(account.password, passKey)}
                              className="flex w-full items-center justify-between gap-1.5 rounded border border-border/60 bg-secondary/40 px-2 py-1 text-left text-[11px] hover:border-primary/40"
                            >
                              <span className="truncate font-semibold">
                                {account.password}
                              </span>
                              {copiedKey === passKey ? (
                                <Check className="h-3 w-3 shrink-0 text-primary" />
                              ) : (
                                <Copy className="h-3 w-3 shrink-0 opacity-60" />
                              )}
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {project.engineeringPatterns && project.engineeringPatterns.length > 0 && (
                <div className="mt-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Engineering Decisions
                  </h4>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {project.engineeringPatterns.map((pat, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-border/70 bg-secondary/30 p-3.5"
                      >
                        <div className="font-mono text-xs font-semibold text-primary">
                          {pat.label}
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                          {pat.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.features && project.features.length > 0 && (
                <div className="mt-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Implementation Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.features.map((feat, idx) => {
                      const colonIndex = feat.indexOf(':')
                      const hasPrefix = colonIndex > 0 && colonIndex < 60
                      const prefix = hasPrefix ? feat.slice(0, colonIndex + 1) : ''
                      const rest = hasPrefix ? feat.slice(colonIndex + 1) : feat
                      return (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90 leading-relaxed"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>
                            {hasPrefix ? (
                              <>
                                <strong className="font-semibold text-foreground">
                                  {prefix}
                                </strong>
                                {rest}
                              </>
                            ) : (
                              feat
                            )}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}

              {project.techCategories && project.techCategories.length > 0 && (
                <div className="mt-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Tech Stack Breakdown
                  </h4>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {project.techCategories.map((group, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-border/70 bg-secondary/30 p-3.5"
                      >
                        <div className="font-mono text-xs font-bold text-primary">
                          {group.category}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-foreground/90"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 border-t border-border pt-5">
                {project.frontendRepo ? (
                  <>
                    {project.demoUrl && (
                      <Button
                        nativeButton={false}
                        render={
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                        className="justify-center gap-2"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      nativeButton={false}
                      render={
                        <a
                          href={project.frontendRepo}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                      className="justify-center gap-2"
                    >
                      <GithubIcon className="h-4 w-4" />
                      Frontend Repo
                    </Button>
                    {project.backendRepo && (
                      <Button
                        variant="outline"
                        nativeButton={false}
                        render={
                          <a
                            href={project.backendRepo}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                        className="justify-center gap-2"
                      >
                        <GithubIcon className="h-4 w-4" />
                        Backend Repo
                      </Button>
                    )}
                  </>
                ) : (
                  <>
                    <Button
                      nativeButton={false}
                      render={
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                      className="justify-center gap-2"
                    >
                      <GithubIcon className="h-4 w-4" />
                      GitHub
                    </Button>
                    {project.demoUrl && (
                      <Button
                        variant="outline"
                        nativeButton={false}
                        render={
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                        className="justify-center gap-2"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </Button>
                    )}
                  </>
                )}
                {project.apiDocsUrl && (
                  <Button
                    variant="outline"
                    nativeButton={false}
                    render={
                      <a
                        href={project.apiDocsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                    className="justify-center gap-2"
                  >
                    <FileCode className="h-4 w-4 text-primary" />
                    API Docs
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
