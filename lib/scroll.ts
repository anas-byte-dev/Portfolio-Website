/**
 * Smooth scroll navigation helper with header offset calculation.
 */
export function scrollToSection(targetIdOrHref: string) {
  if (typeof window === 'undefined') return

  const id = targetIdOrHref.startsWith('#')
    ? targetIdOrHref.slice(1)
    : targetIdOrHref

  // Unlock body overflow immediately in case mobile drawer locked it
  document.body.style.overflow = ''

  if (id === 'home') {
    const lenis = (window as any).__lenis
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.15,
        immediate: false,
        force: true,
        easing: (t: number) =>
          t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
        onComplete: () => {
          try {
            history.replaceState(null, '', '#home')
          } catch {}
        },
      })
    } else {
      smoothScrollToY(0, 1000, () => {
        try {
          history.replaceState(null, '', '#home')
        } catch {}
      })
    }
    return
  }

  const element = document.getElementById(id)
  if (!element) return

  // Target the SectionHeading container (which holds the index tag, title, and subtitle)
  const h2El = element.querySelector('h2')
  const headingContainer = h2El?.parentElement || h2El || element

  // Calculate navbar height (64px) + comfortable aesthetic breathing gap (16-24px)
  const isMobile = window.innerWidth < 768
  const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024
  const navbarClearance = isMobile ? 80 : isTablet ? 84 : 88

  const containerRect = headingContainer.getBoundingClientRect()
  const targetY = Math.max(
    0,
    window.scrollY + containerRect.top - navbarClearance,
  )

  const lenis = (window as any).__lenis
  if (lenis) {
    lenis.scrollTo(targetY, {
      duration: isMobile ? 1.05 : 1.25,
      immediate: false,
      force: true,
      // Fluid easeInOutCubic: gentle acceleration, graceful deceleration
      easing: (t: number) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
      onComplete: () => {
        try {
          history.replaceState(null, '', `#${id}`)
        } catch {}
      },
    })
  } else {
    smoothScrollToY(targetY, isMobile ? 900 : 1100, () => {
      try {
        history.replaceState(null, '', `#${id}`)
      } catch {}
    })
  }
}

/**
 * Fallback requestAnimationFrame smooth scroll animator.
 */
function smoothScrollToY(
  targetY: number,
  duration = 950,
  onComplete?: () => void,
) {
  const startY = window.scrollY
  const distance = targetY - startY
  if (Math.abs(distance) < 2) {
    onComplete?.()
    return
  }

  const startTime = performance.now()

  function step(currentTime: number) {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)

    // easeInOutCubic
    const ease =
      progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2

    window.scrollTo(0, startY + distance * ease)

    if (progress < 1) {
      requestAnimationFrame(step)
    } else {
      onComplete?.()
    }
  }

  requestAnimationFrame(step)
}
