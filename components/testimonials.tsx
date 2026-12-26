'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Inter, Playfair_Display } from 'next/font/google'
import { Pause, Play } from 'lucide-react'
import {
  PARTNER_TESTIMONIALS,
  VIDEO_TESTIMONIAL,
} from '@/data/agency-proof'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
})

function Carousel({
  direction,
  label,
  children,
}: {
  direction: 'left' | 'right'
  label: string
  children: React.ReactNode
}) {
  const [isControlPaused, setIsControlPaused] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [isTouched, setIsTouched] = useState(false)
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setIsReducedMotion(mediaQuery.matches)
    updatePreference()
    mediaQuery.addEventListener('change', updatePreference)
    return () => mediaQuery.removeEventListener('change', updatePreference)
  }, [])

  const isPaused =
    isControlPaused || isHovered || isFocused || isTouched || isReducedMotion

  return (
    <div
      className="proof-carousel"
      role="region"
      aria-label={label}
      tabIndex={0}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setIsFocused(false)
        }
      }}
      onPointerDown={(event) => {
        if (event.pointerType === 'touch') setIsTouched(true)
      }}
      onPointerUp={() => setIsTouched(false)}
      onPointerCancel={() => setIsTouched(false)}
    >
      <div
        className={`proof-track proof-track-${direction} ${
          isPaused ? 'proof-track-paused' : ''
        }`}
      >
        {children}
      </div>
      <button
        type="button"
        onClick={() => setIsControlPaused((paused) => !paused)}
        disabled={isReducedMotion}
        aria-label={
          isReducedMotion
            ? 'Animation disabled by reduced motion preference'
            : isControlPaused
              ? `Play ${label}`
              : `Pause ${label}`
        }
        aria-pressed={isControlPaused}
        className="proof-pause-button"
      >
        {isControlPaused ? (
          <Play aria-hidden="true" size={14} />
        ) : (
          <Pause aria-hidden="true" size={14} />
        )}
      </button>
    </div>
  )
}

function TestimonialCard({
  partner,
  duplicate = false,
}: {
  partner: (typeof PARTNER_TESTIMONIALS)[number]
  duplicate?: boolean
}) {
  return (
    <article
      aria-hidden={duplicate || undefined}
      className="proof-card"
      style={{ width: 'min(360px, calc(100vw - 40px))' }}
    >
      <p className={`${playfair.className} proof-result`}>{partner.result}</p>
      <blockquote className="proof-quote">
        “{partner.quote}”
      </blockquote>
      <div className="proof-card-footer">
        <div className="proof-person">
          <div className="proof-avatar">
            <Image
              src={partner.photoPath}
              alt={`${partner.founder}, Founder of ${partner.agency}`}
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="proof-name">{partner.founder}</p>
            <p className="proof-agency">{partner.agency}</p>
          </div>
        </div>
        <Link
          href={partner.caseStudyHref}
          tabIndex={duplicate ? -1 : undefined}
          className="proof-link"
        >
          Read case study
        </Link>
      </div>
    </article>
  )
}

function TestimonialSequence({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className="proof-sequence"
      aria-hidden={duplicate || undefined}
      {...(duplicate ? { inert: true } : {})}
    >
      {PARTNER_TESTIMONIALS.map((partner) => (
        <TestimonialCard
          key={`${partner.agency}-${duplicate ? 'duplicate' : 'original'}`}
          partner={partner}
          duplicate={duplicate}
        />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const toggleVideo = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      void video.play().catch((error) => {
        console.error('Unable to play the agency proof video.', error)
      })
    } else {
      video.pause()
    }
  }

  return (
    <section
      id="proof"
      className={`${inter.className} proof-section`}
      aria-labelledby="agency-proof-heading"
    >
      <style>{`
        .proof-section {
          background: #F6F4EF;
          color: #141414;
          padding: 48px 20px 56px;
          overflow: hidden;
        }
        .proof-shell {
          width: 100%;
          max-width: 1136px;
          margin: 0 auto;
        }
        .proof-header {
          text-align: center;
          margin-bottom: 32px;
        }
        .proof-label {
          display: block;
          color: #805815;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .18em;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .proof-heading {
          color: #141414;
          font-size: clamp(34px, 5vw, 50px);
          line-height: 1.08;
          letter-spacing: -.035em;
          margin: 0;
        }
        .proof-subtitle {
          color: #555B66;
          font-size: 14px;
          line-height: 1.6;
          margin: 14px 0 0;
        }
        .proof-layout {
          display: grid;
          grid-template-columns: 300px minmax(0, 1fr);
          gap: 32px;
          align-items: start;
        }
        .proof-video-column {
          display: flex;
          justify-content: center;
        }
        .proof-video {
          position: relative;
          width: 100%;
          max-width: 300px;
          aspect-ratio: 9 / 16;
          overflow: hidden;
          border-radius: 24px;
          background: #141414;
        }
        .proof-video video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .proof-video video::-webkit-media-controls,
        .proof-video video::-webkit-media-controls-enclosure {
          display: none !important;
        }
        .proof-video-control {
          position: absolute;
          top: 50%;
          left: 50%;
          z-index: 3;
          width: 56px;
          height: 56px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transform: translate(-50%, -50%);
          border: 1px solid rgba(255,255,255,.5);
          border-radius: 999px;
          background: rgba(20,20,20,.72);
          color: #fff;
          opacity: 1;
          pointer-events: auto;
          transform: translate(-50%, -50%) scale(1);
          transition: opacity .18s ease, transform .18s ease;
        }
        .proof-video.is-playing .proof-video-control {
          opacity: 0;
          pointer-events: none;
          transform: translate(-50%, -50%) scale(.96);
        }
        .proof-video:hover .proof-video-control,
        .proof-video:focus-within .proof-video-control {
          opacity: 1;
          pointer-events: auto;
          transform: translate(-50%, -50%) scale(1);
        }
        .proof-video-overlay {
          position: absolute;
          inset: auto 0 0;
          padding: 42px 22px 18px;
          color: #fff;
          background: linear-gradient(to top, rgba(20,20,20,.94), rgba(20,20,20,.1));
          pointer-events: none;
        }
        .proof-video-result {
          display: block;
          color: #E3C27A;
          font-size: 18px;
          line-height: 1.25;
          margin-bottom: 8px;
        }
        .proof-video-name {
          margin: 0;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .08em;
          text-transform: uppercase;
        }
        .proof-video-agency {
          margin: 3px 0 0;
          color: rgba(255,255,255,.78);
          font-size: 12px;
        }
        .proof-right {
          min-width: 0;
        }
        .proof-carousel {
          position: relative;
          width: 100%;
          overflow-x: auto;
          overscroll-behavior-x: contain;
          scrollbar-width: none;
          mask-image: linear-gradient(to right, transparent, #000 5%, #000 95%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, #000 5%, #000 95%, transparent);
        }
        .proof-carousel::-webkit-scrollbar {
          display: none;
        }
        .proof-track {
          display: flex;
          width: max-content;
          will-change: transform;
          animation-duration: 40s;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .proof-track-left {
          animation-name: proof-scroll-left;
        }
        .proof-track-right {
          animation-name: proof-scroll-right;
        }
        .proof-track-paused {
          animation-play-state: paused;
        }
        .proof-sequence {
          display: flex;
          gap: 24px;
          padding-right: 24px;
        }
        .proof-card {
          height: 533px;
          flex: 0 0 auto;
          display: flex;
          flex-direction: column;
          background: #fff;
          border: 1px solid #E8E3D8;
          border-radius: 20px;
          padding: 24px;
          box-sizing: border-box;
          justify-content: space-between;
        }
        .proof-result {
          color: #805815;
          font-size: 25px;
          line-height: 1.15;
          margin: 0 0 16px;
        }
        .proof-quote {
          color: #555B66;
          font-size: 17px;
          line-height: 1.55;
          margin: 0 0 18px;
        }
        .proof-card-footer {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          padding-top: 18px;
          border-top: 1px solid #E8E3D8;
        }
        .proof-person {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .proof-avatar {
          position: relative;
          width: 48px;
          height: 48px;
          flex: 0 0 auto;
          overflow: hidden;
          border-radius: 50%;
          background: #F6F4EF;
        }
        .proof-name {
          color: #141414;
          font-size: 13px;
          font-weight: 800;
          margin: 0;
        }
        .proof-agency {
          color: #555B66;
          font-size: 12px;
          margin: 2px 0 0;
        }
        .proof-link {
          display: inline-block;
          color: #805815;
          font-size: 12px;
          font-weight: 800;
          margin-top: 0;
          flex: 0 0 auto;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .proof-pause-button {
          position: absolute;
          right: 10px;
          bottom: 10px;
          z-index: 2;
          width: 32px;
          height: 32px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #E8E3D8;
          border-radius: 999px;
          background: rgba(255,255,255,.94);
          color: #805815;
        }
        .proof-pause-button:disabled {
          opacity: .55;
          cursor: not-allowed;
        }
        @keyframes proof-scroll-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes proof-scroll-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        @media (max-width: 900px) {
          .proof-layout {
            grid-template-columns: 1fr;
          }
          .proof-video-column {
            margin-bottom: 16px;
          }
          .proof-card {
            height: auto;
          }
        }
        @media (max-width: 480px) {
          .proof-section {
            padding: 64px 20px;
          }
          .proof-header {
            margin-bottom: 36px;
          }
          .proof-heading {
            font-size: 34px;
          }
          .proof-card {
            padding: 22px;
          }
          .proof-card-footer {
            align-items: flex-start;
            flex-direction: column;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .proof-track {
            animation: none !important;
          }
        }
      `}</style>

      <div className="proof-shell">
        <header className="proof-header">
          <span className="proof-label">Agency Proof</span>
          <h2
            id="agency-proof-heading"
            className={`${playfair.className} proof-heading`}
          >
            Proof From Agency Partners
          </h2>
          <p className="proof-subtitle">
            Real partnerships. Reliable execution. Complete brand protection.
          </p>
        </header>

        <div className="proof-layout">
          <div className="proof-video-column">
            <div
              className={`proof-video ${isVideoPlaying ? 'is-playing' : ''}`}
            >
              <video
                ref={videoRef}
                src={VIDEO_TESTIMONIAL.src}
                playsInline
                preload="metadata"
                disablePictureInPicture
                onClick={toggleVideo}
                onPlay={() => setIsVideoPlaying(true)}
                onPause={() => setIsVideoPlaying(false)}
                onEnded={() => setIsVideoPlaying(false)}
                aria-label={`Video testimonial from ${VIDEO_TESTIMONIAL.founder}, Founder of ${VIDEO_TESTIMONIAL.agency}`}
              />
              <button
                type="button"
                onClick={toggleVideo}
                aria-label={isVideoPlaying ? 'Pause video testimonial' : 'Play video testimonial'}
                aria-pressed={isVideoPlaying}
                className="proof-video-control"
              >
                {isVideoPlaying ? (
                  <Pause aria-hidden="true" size={22} />
                ) : (
                  <Play aria-hidden="true" size={22} fill="currentColor" />
                )}
              </button>
              <div className="proof-video-overlay">
                <p className={`${playfair.className} proof-video-result`}>
                  {VIDEO_TESTIMONIAL.result}
                </p>
                <p className="proof-video-name">{VIDEO_TESTIMONIAL.founder}</p>
                <p className="proof-video-agency">
                  Founder, {VIDEO_TESTIMONIAL.agency}
                </p>
              </div>
            </div>
          </div>

          <div className="proof-right">
            <Carousel direction="left" label="Agency partner testimonials">
              <TestimonialSequence />
              <TestimonialSequence duplicate />
            </Carousel>

          </div>
        </div>
      </div>
    </section>
  )
}
