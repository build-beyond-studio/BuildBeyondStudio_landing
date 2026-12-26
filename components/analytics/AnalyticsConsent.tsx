'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'

type ConsentChoice = 'accepted' | 'rejected'

const CONSENT_KEY = 'bbs-analytics-consent'

function isValidMeasurementId(value?: string) {
  return Boolean(value && /^G-[A-Z0-9]{6,}$/i.test(value) && !/X{4}/i.test(value))
}

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState<ConsentChoice | null>(null)
  const [ready, setReady] = useState(false)

  const measurementId =
    process.env.NEXT_PUBLIC_GA_ID ||
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ||
    ''

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const stored = window.localStorage.getItem(CONSENT_KEY)
        if (stored === 'accepted' || stored === 'rejected') {
          setChoice(stored)
          window.gtag?.('consent', 'update', {
            analytics_storage: stored === 'accepted' ? 'granted' : 'denied',
          })
        }
      } catch {
        // Storage can be unavailable in privacy modes.
      }
      setReady(true)
    }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  const saveChoice = (nextChoice: ConsentChoice) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, nextChoice)
    } catch {
      // The in-memory choice still applies for this page.
    }
    setChoice(nextChoice)
    window.gtag?.('consent', 'update', {
      analytics_storage: nextChoice === 'accepted' ? 'granted' : 'denied',
    })
    window.dispatchEvent(new Event('bbs-consent-choice'))
  }

  const applyConsentDefault = () => {
    const regions = [
      'GB', 'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE',
      'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO',
      'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'CH',
    ]
    const language =
      (navigator.languages && navigator.languages[0]) || navigator.language || ''
    let region = ''
    try {
      region = new Intl.Locale(language).region || ''
    } catch {
      region = ''
    }

    let stored = ''
    try {
      stored = window.localStorage.getItem(CONSENT_KEY) || ''
    } catch {
      stored = ''
    }

    const analyticsStorage =
      stored === 'accepted'
        ? 'granted'
        : stored === 'rejected'
          ? 'denied'
          : regions.includes(region)
            ? 'denied'
            : 'granted'

    window.dataLayer = window.dataLayer || []
    window.gtag =
      window.gtag ||
      function gtag(...args: unknown[]) {
        window.dataLayer?.push(args)
      }
    window.gtag('consent', 'default', {
      analytics_storage: analyticsStorage,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    })
    window.gtag('js', new Date())
    window.gtag('config', measurementId)
  }

  return (
    <>
      {isValidMeasurementId(measurementId) ? (
        <Script
          id="ga-loader"
          src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
          strategy="afterInteractive"
          onLoad={applyConsentDefault}
        />
      ) : null}

      {ready && choice === null ? (
        <div
          role="dialog"
          aria-label="Analytics consent"
          className="fixed inset-x-0 bottom-0 z-[10001] border-t border-white/10 bg-[#141414] px-4 py-3 text-white"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-white/80">
              We use analytics cookies to understand site performance.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => saveChoice('rejected')}
                className="rounded-lg border border-white/30 px-4 py-2 text-sm font-semibold"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => saveChoice('accepted')}
                className="rounded-lg bg-[#C8860A] px-4 py-2 text-sm font-semibold text-white"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
