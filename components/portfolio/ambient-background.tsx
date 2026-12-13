'use client'

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Soft top radial wash */}
      <div className="absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-primary/[0.06] via-transparent to-transparent" />

      {/* Subtle architectural dot grid with soft edge fade */}
      <div className="absolute inset-0 text-foreground/[0.035] dot-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]" />
    </div>
  )
}
