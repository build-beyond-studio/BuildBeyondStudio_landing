export interface StoredAttribution {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
  referrer?: string
  landing_page?: string
  sessionId?: string
}

const ATTRIBUTION_KEY = 'bbs-attribution'

function readStored(): StoredAttribution {
  if (typeof window === 'undefined') return {}
  try {
    const value = window.sessionStorage.getItem(ATTRIBUTION_KEY)
    return value ? JSON.parse(value) : {}
  } catch {
    return {}
  }
}

export function initializeAttribution() {
  if (typeof window === 'undefined') return

  try {
    const existing = readStored()
    if (Object.keys(existing).length > 0) return

    const params = new URLSearchParams(window.location.search)
    const attribution: StoredAttribution = {
      utm_source: params.get('utm_source') || undefined,
      utm_medium: params.get('utm_medium') || undefined,
      utm_campaign: params.get('utm_campaign') || undefined,
      utm_term: params.get('utm_term') || undefined,
      utm_content: params.get('utm_content') || undefined,
      referrer: document.referrer || undefined,
      landing_page: window.location.pathname,
    }

    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(attribution))
  } catch {
    // Storage can be unavailable in privacy modes; analytics remains safe.
  }
}

export function getStoredAttribution(): StoredAttribution {
  return readStored()
}
