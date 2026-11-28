import type { ClientEntry } from '../data/clients';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function getOrganizationSchema(siteUrl: string) {
  const base = siteUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${base}/#organization`,
    name: 'Nava Tattva',
    alternateName: ['PT Nava Tattva Teknologi', 'Nava Tattva Software Agency'],
    legalName: 'PT Nava Tattva Teknologi',
    url: base,
    logo: {
      '@type': 'ImageObject',
      url: `${base}/favicon.svg`
    },
    image: `${base}/og-image.png`,
    email: 'navatattya@gmail.com',
    description: 'Independent software agency in Jakarta, Indonesia. Nava Tattva designs and builds custom software, commerce platforms, mobile applications, and practical AI systems.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jakarta',
      addressRegion: 'DKI Jakarta',
      addressCountry: 'ID'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -6.2088,
      longitude: 106.8456
    },
    areaServed: [
      { '@type': 'Country', name: 'Indonesia' },
      { '@type': 'Country', name: 'Singapore' },
      { '@type': 'Country', name: 'Australia' },
      { '@type': 'AdministrativeArea', name: 'Worldwide' }
    ],
    priceRange: '$$$$',
    currenciesAccepted: 'IDR, USD, SGD',
    paymentAccepted: 'Bank Transfer, Wire',
    knowsAbout: [
      'Custom Software Development',
      'Headless Commerce Development',
      'Shopify Plus Development',
      'Flutter Mobile App Development',
      'Geospatial & Remote Sensing Systems',
      'GIS & Spatial Data Engineering',
      'Artificial Intelligence & Workflow Automation',
      'Next.js & Nuxt.js Engineering',
      'Python & PostgreSQL Backend Systems',
      'Product Prototyping & UX Design'
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Software Engineering Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Commerce & Flagship Development',
            url: `${base}/services/commerce/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Software & SaaS Development',
            url: `${base}/services/software/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Geospatial & Spatial Data Engineering',
            url: `${base}/services/geospatial/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'AI & Workflow Automation',
            url: `${base}/services/ai/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Product Prototyping & Labs',
            url: `${base}/services/labs/`
          }
        }
      ]
    },
    sameAs: [
      'https://github.com/danudenny'
    ]
  };
}

export function getWebSiteSchema(siteUrl: string) {
  const base = siteUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: base,
    name: 'Nava Tattva',
    description: 'Technology, built from first principles. Software development agency in Jakarta.',
    publisher: {
      '@id': `${base}/#organization`
    },
    inLanguage: 'en-US'
  };
}

export function getWebPageSchema(params: {
  url: string;
  title: string;
  description: string;
  image: string;
  siteUrl: string;
}) {
  const base = params.siteUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${params.url}#webpage`,
    url: params.url,
    name: params.title,
    description: params.description,
    isPartOf: {
      '@id': `${base}/#website`
    },
    about: {
      '@id': `${base}/#organization`
    },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: params.image
    },
    inLanguage: 'en-US'
  };
}

export function getPortfolioSchema(clients: ClientEntry[], siteUrl: string) {
  const base = siteUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Selected Client Work — Nava Tattva',
    description: 'Web platforms, commerce flagships, sustainability dashboards, and Flutter mobile applications engineered by Nava Tattva.',
    numberOfItems: clients.length,
    itemListElement: clients.map((client, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': client.url ? 'WebSite' : 'SoftwareApplication',
        name: client.name,
        description: `${client.sector} platform built with ${client.stack}`,
        ...(client.url ? { url: client.url } : { applicationCategory: 'ShoppingApplication', operatingSystem: 'iOS, Android' }),
        creator: {
          '@id': `${base}/#organization`
        }
      }
    }))
  };
}

export function getFaqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

export function getServiceSchema(
  service: {
    title: string;
    description: string;
    url: string;
    offerings: string[];
    technologies?: string[];
  },
  siteUrl: string
) {
  const base = siteUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${service.url}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.description,
    url: service.url,
    provider: {
      '@id': `${base}/#organization`
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Worldwide'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.title} Capabilities`,
      itemListElement: service.offerings.map((offering, idx) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: offering
        },
        position: idx + 1
      }))
    }
  };
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url
    }))
  };
}
