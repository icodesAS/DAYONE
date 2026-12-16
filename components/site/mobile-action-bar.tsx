'use client'

import { Phone } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { company } from '@/lib/data'
import { cn } from '@/lib/utils'

export function MobileActionBar() {
  const pathname = usePathname()
  const hidden = pathname === '/contact' || pathname.startsWith('/contact/')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (hidden) return
    const hero = document.getElementById('hero')
    if (!hero) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [hidden, pathname])

  if (hidden) return null

  return (
    <div
      inert={!visible}
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-floor-line bg-floor px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 transition-[transform,opacity] duration-300 ease-soft md:hidden',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0',
      )}
    >
      <div className="grid grid-cols-[auto_1fr] gap-3">
        <a
          href={company.phoneHref}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-floor-line px-5 font-body text-base font-bold text-text-on-floor"
        >
          <Phone aria-hidden="true" className="size-4 text-signal" />
          Call
        </a>
        <Button
          href={company.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message us on WhatsApp"
          className="justify-between"
        >
          WhatsApp
        </Button>
      </div>
    </div>
  )
}
