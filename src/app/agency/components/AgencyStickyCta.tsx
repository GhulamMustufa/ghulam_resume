'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Mobile sticky booking bar. Hidden whenever a real booking CTA
 * (hero, pilot card, final CTA, checklist CTA) or the footer is
 * on screen, so the same button never appears twice in one viewport
 * and the bar never covers the final CTA / footer content.
 */
export function AgencyStickyCta() {
  const [visible, setVisible] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('main a[href*="cal.com"], footer')
    )
    if (targets.length === 0) return
    const onScreen = new Set<Element>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target)
          else onScreen.delete(entry.target)
        }
        setVisible(onScreen.size === 0)
      },
      { threshold: 0.1 }
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [pathname])

  return (
    <div className="sticky-cta md:hidden" data-visible={visible} aria-hidden={!visible}>
      <a
        href="https://cal.com/ghulam-mustafa-ecxxcu/15min"
        target="_blank"
        rel="noreferrer"
        className="btn-primary w-full"
        tabIndex={visible ? 0 : -1}
      >
        Book a 15-min fit call
      </a>
    </div>
  )
}
