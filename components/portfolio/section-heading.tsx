'use client'

import { cn } from '@/lib/utils'

export function SectionHeading({
  index,
  title,
  subtitle,
  className,
}: {
  index: string
  title: string
  subtitle?: string
  className?: string
}) {
  return (
    <div className={cn('mb-8 sm:mb-11 max-w-2xl', className)}>
      <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-primary">
        {index}
      </span>
      <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2.5 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}
