import { getStoredAttribution } from '@/lib/attribution'

export type Market = 'uk' | 'india'
export type LeadIntent = 'contact' | 'rate-card'

export function trackEvent(
  name: string,
  params: Record<string, string | number | boolean>
) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', name, params)
}

export function getMarket(): Market {
  if (typeof window === 'undefined') return 'india'
  const params = new URLSearchParams(window.location.search)
  return window.location.pathname.startsWith('/white-label-web-development-uk') ||
    params.get('source') === 'uk'
    ? 'uk'
    : 'india'
}

export function getLeadIntent(): LeadIntent {
  if (typeof window === 'undefined') return 'contact'
  return new URLSearchParams(window.location.search).get('intent') === 'rate-card'
    ? 'rate-card'
    : 'contact'
}

export function getPagePath() {
  return typeof window === 'undefined' ? '/' : window.location.pathname
}

export async function submitContactLead({
  name,
  email,
  brief,
  intent,
  market,
}: {
  name: string
  email: string
  brief: string
  intent: LeadIntent
  market: Market
}) {
  const attribution = getStoredAttribution()
  const landingPage = attribution.landing_page || getPagePath()

  const response = await fetch('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      segment: 'other',
      name,
      email,
      consent: false,
      answers: {
        otherDetails: brief.trim() || 'Project enquiry',
      },
      attribution: {
        utm_source: attribution.utm_source,
        utm_medium: attribution.utm_medium,
        utm_campaign: attribution.utm_campaign,
        utm_term: attribution.utm_term,
        utm_content: attribution.utm_content,
        landingUrl: `${window.location.origin}${landingPage}`,
        referrer: attribution.referrer,
        sessionId: attribution.sessionId,
      },
      utm_source: attribution.utm_source,
      utm_medium: attribution.utm_medium,
      utm_campaign: attribution.utm_campaign,
      referrer: attribution.referrer,
      landing_page: landingPage,
      intent,
      market,
    }),
  })

  if (!response.ok) {
    throw new Error(`Lead API returned ${response.status}`)
  }
}
