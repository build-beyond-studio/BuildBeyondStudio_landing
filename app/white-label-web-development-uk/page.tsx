import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { buildBreadcrumbSchema, buildMetadata } from '@/lib/metadata'
import { CASE_STUDIES } from '@/app/case-studies/data'

export const metadata: Metadata = buildMetadata(
  '/white-label-web-development-uk',
  'UK White-Label Web Development Partner',
  'White-label web development for UK agencies. Next.js sites, stores and apps under your brand, delivered in UK hours. NDA first, full IP handover.'
)

const LAST_UPDATED = '2026-12-26'

const faqs = [
  {
    question: 'How much time overlaps with UK hours?',
    answer:
      'The team works 11:00-19:00 IST. The live UK window is 14:30-19:00 IST, which is 9:00-13:30 GMT or 10:00-14:30 BST. That window is reserved for calls, standups, and feedback. The earlier IST periods are used for build and QA, plus a status update or Loom before the UK workday starts.',
  },
  {
    question: 'Do you sign a UK GDPR DPA?',
    answer:
      'Yes. We sign UK GDPR data-processing agreements on request. The DPA is available when the agency needs it for its project or review process. NDA protection is also part of the agency-partner workflow before project details are shared for review.',
  },
  {
    question: 'Do you sign NDAs?',
    answer:
      'Yes. NDA first is the working rule. The NDA is signed before project details are shared, keeping the agency’s brief and client context protected. The agency keeps its brand and client-facing role while BBS handles the technical delivery for the project.',
  },
  {
    question: 'Can you quote and invoice in GBP?',
    answer:
      'Yes. We quote and invoice UK agencies in GBP. The agency-partner pricing is quoted per project, with no published prices or price ranges. The quote is shaped by scope, pages or features, integrations, and timeline, so the agency keeps its own margin.',
  },
  {
    question: 'How fast can a project start and finish?',
    answer:
      'The project schedule is quoted per project. The listed finish timelines are 3-7 days for a 5-page website, 7-10 days for an e-commerce store, and 15-20 days for a custom app. Scope, pages or features, integrations, and timeline determine the project-specific quote.',
  },
  {
    question: 'Who owns the code?',
    answer:
      'IP transfers to the agency, who passes it to the client. The agency receives the project IP and then passes it to the client. This is the handover model for the engagement, with the agency keeping the brand and client-facing relationship.',
  },
  {
    question: 'What support is available after launch?',
    answer:
      'After launch, BBS provides 1 month of free maintenance and full support. Support requests are answered within 24 hours. This period follows launch and gives the agency a defined window for maintenance and support on the handed-over project after launch.',
  },
] as const

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': 'https://buildbeyondstudio.com/white-label-web-development-uk#service',
  name: 'White-Label Web Development for UK Agencies',
  serviceType: 'White-Label Web Development',
  provider: {
    '@id': 'https://buildbeyondstudio.com/#organization',
  },
  areaServed: 'United Kingdom',
  description:
    'B2B agency-partner web development for UK marketing agencies, delivered from an India studio in UK hours.',
  dateModified: LAST_UPDATED,
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: 'Home', path: '/' },
  {
    name: 'White-Label Web Development for UK Agencies',
    path: '/white-label-web-development-uk',
  },
])

const serviceLinks = [
  {
    title: 'Website development',
    href: '/services/website-development',
    description:
      'Custom marketing sites, landing pages, portals, and web applications built from approved designs or briefs.',
  },
  {
    title: 'Online store development',
    href: '/services/online-store-development',
    description:
      'Shopify, WooCommerce, and headless commerce with catalog, checkout, payments, and integrations.',
  },
  {
    title: 'Tracking and conversion setup',
    href: '/services/tracking-conversion-setup',
    description:
      'GA4, Tag Manager, Meta Conversions API, ecommerce events, and server-side tracking setup.',
  },
  {
    title: 'Dedicated development pod',
    href: '/services/dedicated-development-pod',
    description:
      'An agile engineering pod for ongoing agency backlog, sprint cycles, demos, and QA.',
  },
  {
    title: 'Website and app maintenance',
    href: '/services/website-app-maintenance',
    description:
      'Monitoring, patches, updates, bug fixes, deployment checks, and technical care under an agreed scope.',
  },
] as const

const ukHours = [
  {
    period: '11:00-13:30 IST',
    ukTime: '05:30-08:00 GMT / 06:30-09:00 BST',
    work: 'Build and QA',
  },
  {
    period: '13:30-14:30 IST',
    ukTime: '08:00-09:00 GMT / 09:00-10:00 BST',
    work: 'Status update or Loom before the UK starts',
  },
  {
    period: '14:30-19:00 IST',
    ukTime: '09:00-13:30 GMT / 10:00-14:30 BST',
    work: 'Live UK window: calls, standups, feedback',
  },
] as const

const timelines = [
  { project: '5-page website', timeline: '3-7 days' },
  { project: 'E-commerce store', timeline: '7-10 days' },
  { project: 'Custom app', timeline: '15-20 days' },
] as const

const proofStudies = [
  CASE_STUDIES.find((study) => study.slug === 'techtastefood')!,
  CASE_STUDIES.find((study) => study.slug === 'shivora-media')!,
  CASE_STUDIES.find((study) => study.slug === 'bvfx-digify')!,
]

export default function WhiteLabelWebDevelopmentUkPage() {
  return (
    <main className="min-h-screen bg-[#F5F2EC] text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Header />

      <article className="max-w-5xl mx-auto px-4 sm:px-6 pt-24 pb-20">
        <div className="mb-5 text-xs text-gray-500">
          <Link href="/" className="hover:text-black">Home</Link>
          <span aria-hidden="true"> / </span>
          <span className="text-[#C8860A]">White-Label Web Development for UK Agencies</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.08] mb-6">
          White-Label Web Development for UK Marketing Agencies
        </h1>

        <p className="text-lg sm:text-xl leading-relaxed text-gray-700 max-w-4xl">
          Build Beyond Studio is an India-based agency-partner for UK marketing agencies.
          We deliver technical work from our India studio under your agency brand, while
          your agency keeps the client relationship and margin. The stack is Next.js +
          MERN, and every project is quoted per project.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/contact?intent=rate-card&source=uk&subject=Partner%20rate%20card"
            className="inline-flex items-center justify-center rounded-xl bg-[#C8860A] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#A06A00]"
          >
            Request our partner rate card
          </Link>
          <span className="text-sm text-gray-500">Last updated: {LAST_UPDATED}</span>
        </div>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            What white-label web development for UK agencies means
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700">
            White-label web development lets a UK marketing agency offer websites,
            e-commerce stores, and custom apps without adding an internal development
            team. BBS handles the technical delivery, and the agency stays in control of
            the client-facing relationship.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
            This model is for agency owners who want to keep their brand and margin.
            The agency receives the IP transfer and passes it to the client. The project
            is quoted per project, so the agency keeps its own commercial model.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
            The arrangement is B2B and agency-partner based. It is not a public price
            catalogue. BBS supplies the technical delivery, while the agency keeps the
            brand and margin that belong to its own client-facing offer.
          </p>
          <div className="mt-6 rounded-2xl border border-[#C8860A]/30 bg-[#FDF8F0] p-6">
            <p className="text-base leading-relaxed text-gray-700">
              For the broader agency-partner model, read our{' '}
              <Link href="/white-label-web-development" className="font-bold text-[#A06A00] underline">
                white-label web development
              </Link>{' '}
              page.
            </p>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            Why UK agencies use an India-based partner
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700">
            The agency-partner model changes the cost structure from an internal payroll
            decision to a project quote. An agency can use technical capacity when a
            project needs it, without hiring an in-house team.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
            The partner model also gives an agency room to take on a website, store,
            custom app, tracking setup, or maintenance need without carrying permanent
            delivery capacity. BBS provides the technical work; the agency keeps the
            brand, client relationship, and margin.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
            Capacity can be used for a project or a dedicated development pod. The
            agency avoids hiring a permanent technical team, while the quoted scope
            continues to define the delivery work.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            UK-hours delivery
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
            The team works 11:00-19:00 IST. The schedule uses the morning for build and
            QA, sends a status update or Loom before the UK starts, and reserves the
            overlap for live UK conversations.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-black/10 bg-[#FAF8F4]">
                  <th scope="col" className="p-5">IST period</th>
                  <th scope="col" className="p-5">UK time</th>
                  <th scope="col" className="p-5">Delivery focus</th>
                </tr>
              </thead>
              <tbody>
                {ukHours.map((row) => (
                  <tr key={row.period} className="border-b border-black/10 last:border-0">
                    <th scope="row" className="p-5 font-semibold">{row.period}</th>
                    <td className="p-5 text-gray-700">{row.ukTime}</td>
                    <td className="p-5 text-gray-700">{row.work}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            What we build
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
            The five linked services describe the exact scope. The delivery stack is
            Next.js + MERN.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {serviceLinks.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="rounded-2xl border border-black/10 bg-white p-5 hover:border-[#C8860A]"
              >
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{service.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            Timelines
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
            The project type sets the listed schedule. Scope, pages or features,
            integrations, and timeline determine the project-specific quote.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b border-black/10 bg-[#FAF8F4]">
                  <th scope="col" className="p-5">Project type</th>
                  <th scope="col" className="p-5">Timeline</th>
                </tr>
              </thead>
              <tbody>
                {timelines.map((row) => (
                  <tr key={row.project} className="border-b border-black/10 last:border-0">
                    <th scope="row" className="p-5 font-semibold">{row.project}</th>
                    <td className="p-5 text-gray-700">{row.timeline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            GBP billing, NDA, UK GDPR DPA, IP and handover, and support
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700">
            BBS quotes and invoices UK agencies in GBP. Agency-partner pricing is quoted
            per project, and the agency keeps its margin. There are no published prices
            or price ranges. Scope, pages or features, integrations, and timeline are the
            project quote drivers.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
            NDA first protects the project details. We sign UK GDPR data-processing
            agreements on request. The agency keeps its brand and client-facing role
            throughout the engagement.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
            GBP billing keeps the agency-partner quote and invoice in the currency
            specified for UK agencies. The quote remains project-specific because
            scope, pages or features, integrations, and timeline are reviewed
            together.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
            IP transfers to the agency, who passes it to the client. The agency receives
            the project IP and then passes it to the client. After launch, BBS provides
            1 month of free maintenance and full support, with support requests answered
            within 24 hours.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            Agency partner projects
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
            The partner record includes 20+ agencies across India, including Mumbai,
            Bhopal, Delhi, Bhilai, Raipur, and Bangalore. These three case studies are
            agency partner projects and use the facts already published on their pages.
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {proofStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className="rounded-2xl border border-black/10 bg-white p-5 hover:border-[#C8860A]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Image
                    src={study.photoPath}
                    alt={`${study.founder}, Founder of ${study.client}`}
                    width={56}
                    height={56}
                    sizes="56px"
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-bold">{study.client}</h3>
                    <p className="text-xs text-gray-500">{study.founder}, Founder</p>
                  </div>
                </div>
                <p className="text-sm font-bold text-[#A06A00]">{study.resultStat}</p>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">“{study.quote}”</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-6">FAQ</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="rounded-2xl border border-black/10 bg-white p-5">
                <summary className="cursor-pointer text-lg font-bold">{faq.question}</summary>
                <p className="mt-4 leading-relaxed text-gray-700">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-3xl bg-black p-8 sm:p-10 text-white">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Request our partner rate card
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-gray-300">
            Keep your agency brand and margin while BBS delivers the technical work from
            our India studio. Request the partner rate card for a project-specific GBP
            quote based on scope, pages or features, integrations, and timeline.
          </p>
          <Link
            href="/contact?intent=rate-card&source=uk&subject=Partner%20rate%20card"
            className="mt-7 inline-flex rounded-xl bg-[#C8860A] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#A06A00]"
          >
            Request our partner rate card
          </Link>
        </section>
      </article>

      <Footer />
    </main>
  )
}
