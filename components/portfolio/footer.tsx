'use client'

import { Mail } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './icons'

const socials = [
  { icon: GithubIcon, href: profile.github, label: 'GitHub' },
  { icon: LinkedinIcon, href: profile.linkedin, label: 'LinkedIn' },
  { icon: LeetCodeIcon, href: profile.leetcode, label: 'LeetCode' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
]

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-card/40 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-mono text-xs sm:text-sm text-foreground">
            {profile.name} · {profile.location}
          </p>
          <p className="mt-0.5 font-mono text-xs text-muted-foreground">
            {profile.email}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
