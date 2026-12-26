export interface PartnerProof {
  agency: string
  founder: string
  city: string
  result: string
  quote: string
  caseStudyHref: string
  initials: string
  photoPath: string
}

export const PARTNER_TESTIMONIALS: PartnerProof[] = [
  {
    agency: 'TechTasteFood & FranFirst',
    founder: 'Sarthak',
    city: 'New Delhi',
    result: '+₹75,000/month net profit in retainer margin as reported by Sarthak.',
    quote:
      'BBS became our reliable technical partner from day one. Their team consistently delivers high-quality work on time, allowing us to focus on client acquisition and scaling our business with confidence.',
    caseStudyHref: '/case-studies/techtastefood',
    initials: 'ST',
    photoPath:
      'https://res.cloudinary.com/ds6jbzjy0/image/upload/f_auto,q_auto/v1784111689/WhatsApp_Image_2026-07-15_at_3.52.04_PM_z1hve2.jpg',
  },
  {
    agency: 'Shivora Media',
    founder: 'Mahi',
    city: 'Bhopal',
    result: '+40% agency client capacity by removing technical debugging overhead.',
    quote:
      'BBS has helped us scale without the hassle of building an in-house development team. Their consistency, communication, and technical expertise have made them a trusted long-term partner for our agency.',
    caseStudyHref: '/case-studies/shivora-media',
    initials: 'MH',
    photoPath:
      'https://res.cloudinary.com/ds6jbzjy0/image/upload/f_auto,q_auto/v1784111688/WhatsApp_Image_2026-07-15_at_3.52.05_PM_2_dakvlf.jpg',
  },
  {
    agency: 'Clocked Agency',
    founder: 'Aastha',
    city: 'Delhi',
    result: 'Expanded agency services to include full custom web development retainers.',
    quote:
      'BBS has been instrumental in helping us deliver premium websites without expanding our internal team. Their professionalism, timely communication, and consistent quality have strengthened both our operations and client trust.',
    caseStudyHref: '/case-studies/clocked-agency',
    initials: 'AS',
    photoPath:
      'https://res.cloudinary.com/ds6jbzjy0/image/upload/f_auto,q_auto/v1784111689/WhatsApp_Image_2026-07-15_at_3.52.05_PM_1_p0hpg2.jpg',
  },
]

export const VIDEO_TESTIMONIAL = {
  agency: 'BVFX Digify',
  founder: 'Aayushman',
  city: 'Bhilai, Durg',
  result: '3× faster project delivery within the first quarter without internal hiring.',
  src:
    'https://pub-1d0310287b3a439cb13c11e72a470156.r2.dev/BBS_WEBSITE/WhatsApp%20Video%202026-12-19%20at%202.53.37%20PM.mp4',
  caseStudyHref: '/case-studies/bvfx-digify',
}

