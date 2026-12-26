import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { buildMetadata, buildBreadcrumbSchema } from '@/lib/metadata'
import { CASE_STUDIES } from '@/app/case-studies/data'

export const metadata: Metadata = buildMetadata(
  '/white-label-web-development',
  'White-Label Web Development for Agencies',
  'White-label web development for agencies in India and the UK. Next.js sites, stores and apps under your brand. NDA first, full IP handover.'
)

const LAST_UPDATED = '2026-12-25'

const faqs = [
  {
    question: 'What is white-label web development?',
    answer:
      'White-label web development is a B2B agency-partner model. BBS provides the technical delivery while your agency keeps its brand and margin. The work can cover a website, an e-commerce store, or a custom app, with the stack selected for the project. Your agency receives the IP transfer and passes it to the client.',
  },
  {
    question: 'How does it work with my clients?',
    answer:
      'Your agency stays in the client-facing role and keeps its brand and margin. BBS works as the technical partner behind the agency. The agency receives the IP transfer and passes it to the client. The exact project scope, integrations, and timeline are quoted per project, so your agency can set its own client-facing commercial terms.',
  },
  {
    question: 'Will clients know BBS built it?',
    answer:
      'The agency keeps its brand and margin, and BBS operates as its agency-partner. Client-facing work is presented through the agency. The IP transfers to the agency, which passes it to the client. This is the working model for the agency-partner relationship.',
  },
  {
    question: 'Who owns the code?',
    answer:
      'IP transfers to the agency, who passes it to the client. That is the handover model for the engagement. The agency receives the project IP and then passes it to its client. The transfer is not a separate license or a retained ownership model.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'Timing depends on the project type and scope. A 5-page website takes 3-7 days. An e-commerce store takes 7-10 days. A custom app takes 15-20 days. Scope, pages or features, integrations, and timeline are the project-specific drivers that determine the final quoted schedule.',
  },
  {
    question: 'How does pricing work?',
    answer:
      'Pricing is quoted per project. BBS uses an agency-partner B2B pricing model so the agency keeps its margin. There are no published prices or price ranges. The quote is shaped by scope, pages or features, integrations, and timeline. For the model, see the Pricing Model page and request the partner rate card.',
  },
  {
    question: 'What support is available after launch?',
    answer:
      'After launch, the engagement includes 1 month of free maintenance and full support. Support requests are answered within 24 hours. This post-launch support applies to the agreed project handover and gives the agency a defined period for launch-stage assistance. This period follows launch.',
  },
  {
    question: 'Do you work UK hours?',
    answer:
      'The team works 11:00-19:00 IST. The UK live window is 14:30-19:00 IST, which is 9:00-13:30 GMT or 10:00-14:30 BST. Mornings are used for build and QA before the UK wakes. A daily status update or Loom is sent before 9:00 UK.',
  },
] as const

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': 'https://buildbeyondstudio.com/white-label-web-development#service',
  name: 'White-Label Web Development',
  serviceType: 'White-Label Web Development',
  provider: {
    '@id': 'https://buildbeyondstudio.com/#organization',
  },
  areaServed: 'IN',
  description:
    'B2B agency-partner web development for marketing agencies, with quoted per-project pricing and IP transfer to the agency.',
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
  { name: 'White-Label Web Development', path: '/white-label-web-development' },
])

const services = [
  {
    title: 'Website development',
    href: '/services/website-development',
    desc: 'Custom marketing sites, landing pages, portals, and web applications built from approved designs or briefs.',
  },
  {
    title: 'Online store development',
    href: '/services/online-store-development',
    desc: 'Shopify, WooCommerce, and headless commerce builds with catalog, checkout, payments, and integrations.',
  },
  {
    title: 'Tracking and conversion setup',
    href: '/services/tracking-conversion-setup',
    desc: 'GA4, Tag Manager, Meta Conversions API, ecommerce events, and server-side tracking setup.',
  },
  {
    title: 'Dedicated development pod',
    href: '/services/dedicated-development-pod',
    desc: 'A managed engineering pod for ongoing agency backlog, sprint cycles, demos, and QA.',
  },
  {
    title: 'Website and app maintenance',
    href: '/services/website-app-maintenance',
    desc: 'Monitoring, patches, updates, bug fixes, deployment checks, and technical care under an agreed scope.',
  },
] as const

const deliverySteps = [
  {
    number: '01',
    title: 'Agency brief',
    text: 'The agency brings the project brief to BBS.',
  },
  {
    number: '02',
    title: 'Project quote',
    text: 'BBS quotes per project, based on scope, pages or features, integrations, and timeline.',
  },
  {
    number: '03',
    title: 'Build',
    text: 'The team builds with Next.js + MERN.',
  },
  {
    number: '04',
    title: 'Timeline',
    text: 'The delivery schedule follows the project type and quoted timeline.',
  },
  {
    number: '05',
    title: 'Handover',
    text: 'IP transfers to the agency, who passes it to the client.',
  },
] as const

const timelines = [
  { project: '5-page website', timeline: '3-7 days' },
  { project: 'E-commerce store', timeline: '7-10 days' },
  { project: 'Custom app', timeline: '15-20 days' },
] as const

const comparisonRows = [
  ['Cost structure', 'Agency-partner quote', 'Project-by-project fee', 'Payroll and overhead'],
  ['Speed', 'Project timeline quoted', 'Availability-dependent', 'Hiring and ramp-up'],
  ['Capacity', 'Project or pod capacity', 'One-person capacity', 'Internal team capacity'],
  ['Risk', 'Partner-led delivery', 'Individual dependency', 'Hiring and retention'],
  ['Brand control', 'Agency keeps the brand', 'Agency controls the brief', 'Agency controls the team'],
  ['Handover', 'IP to agency, then client', 'Code and access handover', 'Internal repository handover'],
] as const

const proofStudies = [
  CASE_STUDIES.find((study) => study.slug === 'techtastefood')!,
  CASE_STUDIES.find((study) => study.slug === 'shivora-media')!,
  CASE_STUDIES.find((study) => study.slug === 'bvfx-digify')!,
]

export default function WhiteLabelWebDevelopmentPage() {
  return (
    <main className="min-h-screen bg-[#F5F2EC] text-black">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />

      <article className="max-w-5xl mx-auto px-4 sm:px-6 pt-24 pb-20">
        <div className="mb-5 text-xs text-gray-500">
          <Link href="/" className="hover:text-black">Home</Link>
          <span aria-hidden="true"> / </span>
          <span className="text-[#C8860A]">White-Label Web Development</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.08] mb-6">
          White-Label Web Development for Marketing Agencies in India
        </h1>

        <p className="text-lg sm:text-xl leading-relaxed text-gray-700 max-w-4xl">
          Build Beyond Studio is a direct B2B agency-partner for marketing agencies in India. We provide white-label web development behind your brand, so your agency keeps the client relationship, brand, and margin. The engagement is quoted per project, with scope, pages or features, integrations, and timeline driving the quote. Your agency receives the IP transfer and passes it to the client.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/contact?subject=Partner%20rate%20card&intent=rate-card"
            className="inline-flex items-center justify-center rounded-xl bg-[#C8860A] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#A06A00]"
          >
            Request our partner rate card
          </Link>
          <span className="text-sm text-gray-500">Last updated: {LAST_UPDATED}</span>
        </div>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            What white-label web development means
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700">
            White-label web development means your agency contracts BBS as its technical partner while the agency keeps its brand and margin. BBS builds the project, and the agency controls the client-facing relationship. The commercial model is B2B and agency-partner based: the agency keeps its margin because BBS pricing is quoted for the agency partner.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
            The model is designed for a clear handover. IP transfers to the agency, who passes it to the client. The agency can present the work under its own brand and manage the client relationship while the technical work remains with BBS.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
            This is a B2B arrangement rather than a public catalogue. The agency-partner model lets the agency keep its brand and margin. BBS supplies the technical delivery, and the agency receives the IP transfer before passing it to the client. The commercial terms stay with the agency because the pricing is quoted per project.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            Who it is for / not for
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-black/10 bg-white p-6">
              <h3 className="text-xl font-bold mb-3">For</h3>
              <p className="leading-relaxed text-gray-700">
                Marketing agency owners who want to offer web development while keeping their brand and margin. It suits agencies that need a technical partner for a website, e-commerce store, custom app, tracking setup, ongoing pod, or maintenance.
              </p>
              <p className="mt-4 leading-relaxed text-gray-700">
                It is also for agency owners who need a clear project quote rather than a public price list. The quote is shaped by scope, pages or features, integrations, and timeline, while the agency keeps control of its own client-facing commercial terms.
              </p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white p-6">
              <h3 className="text-xl font-bold mb-3">Not for</h3>
              <p className="leading-relaxed text-gray-700">
                This is a B2B agency-partner model, not a public price-list or a fixed-price catalogue. It is not suited to a buyer looking for a published price or a price range. Every project is quoted per project after its scope, features, integrations, and timeline are known.
              </p>
              <p className="mt-4 leading-relaxed text-gray-700">
                It is not a replacement for an agency's own client relationship. The agency keeps the brand and margin, and the IP transfer goes to the agency, which passes it to the client. The model is built around agency-partner delivery, not direct public sales.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            What we build
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
            Each service page describes the exact scope and handover for that service.
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
            The stack is Next.js + MERN. The five linked services cover the project types and ongoing support an agency may need: website delivery, e-commerce, tracking and conversion setup, a dedicated development pod, and website or app maintenance.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="rounded-2xl border border-black/10 bg-white p-5 hover:border-[#C8860A]"
              >
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{service.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            How delivery works
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
            The delivery path is straightforward: brief, quote, build, timeline, handover.
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
            The agency begins with the project brief. BBS quotes per project using scope, pages or features, integrations, and timeline as the drivers. The team builds with Next.js + MERN. The quoted schedule then sets the expected delivery window, and the IP handover completes the path.
          </p>
          <ol className="grid gap-4 sm:grid-cols-5">
            {deliverySteps.map((step) => (
              <li key={step.number} className="rounded-2xl border border-black/10 bg-white p-5">
                <span className="block text-sm font-black text-[#C8860A]">{step.number}</span>
                <h3 className="mt-2 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-black/10 bg-white">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <caption className="p-5 text-left text-lg font-bold">Timeline table</caption>
              <thead>
                <tr className="border-y border-black/10 bg-[#FAF8F4]">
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
            How pricing works
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700">
            BBS uses an agency-partner B2B pricing model. The agency keeps its margin, and the project is quoted per project. There are no prices or price ranges on this page. The quote is shaped by scope, pages or features, integrations, and timeline.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
            Scope defines the work to be delivered. Pages or features define the build volume. Integrations define the connected systems and data paths. Timeline defines the schedule requested for the project. These four drivers are reviewed together because a project quote depends on the complete brief rather than a published price list.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
            Requesting the partner rate card starts the agency-partner conversation. It does not replace the project quote. BBS reviews the scope and the four price drivers, then quotes per project. The agency keeps its margin and controls its client-facing commercial terms. No prices or price ranges are published.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
            The <Link href="/pricing-model" className="font-bold text-[#A06A00] underline">Pricing Model page</Link> explains the model. Request the partner rate card to start the agency-partner conversation.
          </p>
          <Link
            href="/contact?subject=Partner%20rate%20card&intent=rate-card"
            className="mt-6 inline-flex rounded-xl border border-[#C8860A] px-6 py-3 text-sm font-bold text-[#A06A00] hover:bg-[#FDF8F0]"
          >
            Request our partner rate card
          </Link>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            Comparison table
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
            This neutral comparison shows the operating differences without assigning a price or a price range.
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
            A white-label partner is a project or pod capacity option for an agency. A freelancer is a single-person capacity option. An in-house team is an internal capacity option. The comparison focuses on cost structure, speed, capacity, risk, brand control, and handover rather than a price.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-black/10 bg-[#FAF8F4]">
                  <th scope="col" className="p-4">Dimension</th>
                  <th scope="col" className="p-4">White-label partner</th>
                  <th scope="col" className="p-4">Freelancer</th>
                  <th scope="col" className="p-4">In-house</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row[0]} className="border-b border-black/10 last:border-0">
                    <th scope="row" className="p-4 font-bold">{row[0]}</th>
                    <td className="p-4 text-gray-700">{row[1]}</td>
                    <td className="p-4 text-gray-700">{row[2]}</td>
                    <td className="p-4 text-gray-700">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            NDA, IP and handover; post-launch support
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700">
            NDA, IP, and handover are part of the agency-partner engagement. The key ownership fact is direct: IP transfers to the agency, who passes it to the client. The agency receives the project IP and then passes it to the client.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
            The NDA is part of the agency-partner workflow. The handover follows the IP transfer to the agency, and the agency passes it to the client. This keeps the ownership path clear and preserves the agency's brand and margin.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
            After launch, BBS provides 1 month of free maintenance and full support. Support requests are answered within 24 hours. This support period follows the launch and handover.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-5">
            Proof
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
            BBS works with 20+ agencies across India, including Mumbai, Bhopal, Delhi, Bhilai, Raipur, and Bangalore. The following case studies show the work and partner-reported outcomes already published on their pages.
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
            The proof below is limited to the facts shown on the linked case-study pages. It includes the agencies' reported delivery outcomes and the technical work BBS completed for them. The page does not claim UK clients.
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {proofStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className="overflow-hidden rounded-2xl border border-black/10 bg-white hover:border-[#C8860A]"
              >
                <Image
                  src={study.photoPath}
                  alt={`${study.founder}, ${study.founderRole} of ${study.client}`}
                  width={560}
                  height={320}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-48 w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="text-lg font-bold">{study.client}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{study.challenge}</p>
                  <span className="mt-4 inline-block text-sm font-bold text-[#A06A00]">Read case study →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-2xl border border-[#C8860A]/30 bg-[#FDF8F0] p-6 sm:p-8">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
            UK agencies: overlap that protects the workday
          </h2>
          <p className="text-base leading-relaxed text-gray-700">
            The team works 11:00-19:00 IST. The UK live window is 14:30-19:00 IST, equal to 9:00-13:30 GMT or 10:00-14:30 BST. Mornings are used for build and QA before the UK wakes, with a daily status update or Loom sent before 9:00 UK. <Link href="/white-label-web-development-uk" className="font-bold text-[#A06A00] underline">Read the UK agency page</Link>.
          </p>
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
            Add a technical delivery partner without adding an in-house team
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-gray-300">
            Keep your agency brand and margin. Request the partner rate card for a project-specific quote based on scope, pages or features, integrations, and timeline.
          </p>
          <Link
            href="/contact?subject=Partner%20rate%20card&intent=rate-card"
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
