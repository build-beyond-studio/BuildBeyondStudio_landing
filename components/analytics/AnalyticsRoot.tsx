'use client'

import { useEffect } from 'react'
import { initializeAttribution } from '@/lib/attribution'
import { getMarket, getPagePath, trackEvent } from '@/lib/analytics'

function getLinkLocation(anchor: HTMLAnchorElement) {
  const explicit = anchor.closest('[data-link-location]')?.getAttribute('data-link-location')
  if (explicit === 'header' || explicit === 'footer' || explicit === 'body' || explicit === 'cta') {
    return explicit
  }
  if (anchor.closest('header')) return 'header'
  if (anchor.closest('footer')) return 'footer'
  if (anchor.closest('#contact')) return 'cta'
  return 'body'
}

export default function AnalyticsRoot() {
  useEffect(() => {
    initializeAttribution()

    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return
      const anchor = event.target.closest('a')
      if (!anchor) return

      const href = anchor.getAttribute('href') || ''
      const market = getMarket()
      const params = {
        page_path: getPagePath(),
        link_location: getLinkLocation(anchor),
        market,
      }

      if (/^(https?:\/\/)?(www\.)?(wa\.me|api\.whatsapp\.com)\//i.test(href)) {
        trackEvent('whatsapp_click', params)
      } else if (/^tel:/i.test(href)) {
        trackEvent('phone_click', params)
      } else if (/^mailto:/i.test(href)) {
        trackEvent('email_click', params)
      }
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return null
}
