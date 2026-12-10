import { SITE } from '../data/site';

const abs = (path: string) => new URL(path, SITE.url).href;

export const personId = `${SITE.url}/#person`;
export const businessId = `${SITE.url}/#business`;
export const websiteId = `${SITE.url}/#website`;

export const person = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': personId,
  name: SITE.person,
  url: `${SITE.url}/`,
  email: `mailto:${SITE.email}`,
  jobTitle: 'Softwareudvikler',
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Københavns Universitet' },
  knowsAbout: ['Agentic engineering', 'AI-kodeagenter', '.NET', 'C#', 'ASP.NET', 'Angular', 'React', 'WooCommerce', 'WordPress', 'Procesautomatisering'],
  worksFor: { '@id': businessId },
  sameAs: [SITE.linkedin, SITE.instagram],
});

export const business = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': businessId,
  name: SITE.name,
  url: `${SITE.url}/`,
  email: SITE.email,
  vatID: `DK${SITE.cvr}`,
  founder: { '@id': personId },
  areaServed: 'DK',
  address: { '@type': 'PostalAddress', addressCountry: 'DK', addressRegion: 'Region Hovedstaden' },
  sameAs: [SITE.linkedin],
});

export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': websiteId,
  url: `${SITE.url}/`,
  name: SITE.name,
  inLanguage: ['da-DK', 'en'],
  publisher: { '@id': businessId },
});

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: abs(item.path) })),
});

export const service = (s: { name: string; description: string; path: string; serviceType: string; audience: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${abs(s.path)}#service`,
  name: s.name,
  description: s.description,
  url: abs(s.path),
  serviceType: s.serviceType,
  provider: { '@id': businessId },
  areaServed: { '@type': 'Country', name: 'Danmark' },
  audience: { '@type': 'BusinessAudience', name: s.audience },
  inLanguage: 'da-DK',
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
});
