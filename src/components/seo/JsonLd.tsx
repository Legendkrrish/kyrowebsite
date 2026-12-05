import React from 'react';
import { SITE_URL, SITE_EMAIL } from '@/lib/siteConfig';

export function JsonLd() {
  const baseUrl = SITE_URL;

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'SportsOrganization',
    '@id': `${baseUrl}/#organization`,
    name: 'KYRO ESPORTS',
    alternateName: ['KYRO', 'KYRO FOREVER', 'Kyro Gaming', 'The Kyro Pack'],
    legalName: 'Kyro Esports',
    url: baseUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}/images/kyro-logo.png`,
      caption: 'KYRO ESPORTS Official Emblem',
      width: 1024,
      height: 1024,
    },
    image: `${baseUrl}/images/og-image.png`,
    description:
      "India's rising esports organization and competitive gaming community founded in Jaipur, Rajasthan in 2026 by Krrish Saini. Competing in BGMI and Free Fire MAX with dedicated boys and girls pro rosters, talent scouting trials, and official merchandise store. KYRO FOREVER.",
    foundingDate: '2026',
    founder: [
      {
        '@type': 'Person',
        name: 'Krrish Saini',
        jobTitle: 'Founder & Owner',
        url: `${baseUrl}/about`,
      },
      {
        '@type': 'Person',
        name: 'Harsh Vardhan Saini',
        jobTitle: 'Co-Founder',
        url: `${baseUrl}/about`,
      },
    ],
    foundingLocation: {
      '@type': 'Place',
      name: 'Jaipur, Rajasthan',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Jaipur',
        addressRegion: 'Rajasthan',
        postalCode: '302001',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '26.9124',
        longitude: '75.7873',
      },
    },
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Rajasthan',
      },
      {
        '@type': 'Country',
        name: 'India',
      },
    ],
    slogan: "We don't follow the meta. We hunt it. KYRO FOREVER.",
    sport: [
      'Esports',
      'Battlegrounds Mobile India (BGMI)',
      'Free Fire MAX',
      'Competitive Mobile Gaming',
    ],
    knowsAbout: [
      "India's rising esports organization",
      'Rajasthan esports',
      'Jaipur gaming clan',
      'BGMI Tournaments & Scrims',
      'Free Fire MAX Championships',
      'Player Development & Bootcamps',
      'Official Esports Merchandise & Jerseys',
      'Indian Esports Industry',
    ],
    member: [
      {
        '@type': 'SportsTeam',
        name: 'KYRO BGMI',
        sport: 'Battlegrounds Mobile India (BGMI)',
        description: 'Official BGMI Competitive Championship Lineup of KYRO ESPORTS',
      },
      {
        '@type': 'SportsTeam',
        name: 'KYRO FREE FIRE',
        sport: 'Free Fire MAX',
        description: 'Official Free Fire MAX Competitive Championship Lineup of KYRO ESPORTS',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'KYRO Official Merchandise & Apparel Store',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: 'KYRO Official Pro Player Jersey 2026',
            description: 'Official 2026 tournament jersey with custom IGN printing on back.',
            price: '1499',
            priceCurrency: 'INR',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: 'KYRO "KYRO FOREVER" Oversized Hoodie',
            description: 'Heavyweight 450 GSM pure cotton hoodie with metallic amber wolf embroidery.',
            price: '2499',
            priceCurrency: 'INR',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: 'KYRO Apex Control XL Gaming Deskmat',
            description: '900x400mm tournament-grade esports surface.',
            price: '1199',
            priceCurrency: 'INR',
          },
        },
      ],
    },
    sameAs: [
      'https://www.instagram.com/kyroesports.hq',
      'https://www.instagram.com/kyroesports.gg',
      'https://www.youtube.com/@kyroesports_gg',
      'https://twitter.com/kyroesports',
      'https://discord.gg/kyro',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'management, partnerships and merchandise',
      email: SITE_EMAIL,
      availableLanguage: ['English', 'Hindi'],
    },
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name: "KYRO ESPORTS — India's Rising Esports Organization",
    description:
      'Official web portal of KYRO ESPORTS: competitive divisions, player rosters, official shop, tournament achievements, and athlete recruitment.',
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
    inLanguage: 'en-IN',
  };

  const breadcrumbsSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${baseUrl}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'About KYRO',
        item: `${baseUrl}/about`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Competitive Teams',
        item: `${baseUrl}/teams`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Achievements',
        item: `${baseUrl}/achievements`,
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: 'Official Shop & Merch',
        item: `${baseUrl}/shop`,
      },
      {
        '@type': 'ListItem',
        position: 6,
        name: 'Recruitment Trials',
        item: `${baseUrl}/recruit`,
      },
      {
        '@type': 'ListItem',
        position: 7,
        name: 'Contact',
        item: `${baseUrl}/contact`,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${baseUrl}/#faq`,
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is KYRO Esports?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "KYRO Esports is India's rising competitive esports organization and gaming community established in 2026 in Jaipur, Rajasthan by Krrish Saini. The organization fields competitive rosters in BGMI and Free Fire MAX, operates open talent recruitment trials, and sells official team merchandise.",
        },
      },
      {
        '@type': 'Question',
        name: 'What is the aim and goal of KYRO Esports?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The aim of KYRO Esports is to scout and nurture raw gaming talent across Rajasthan and India with structured bootcamp coaching and scrim practice. The goal is to qualify and compete for national championships (BGIS, BMPS, FFWS) and establish KYRO as a premier household esports brand.',
        },
      },
      {
        '@type': 'Question',
        name: 'Who founded and owns KYRO Esports?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'KYRO Esports was founded and is owned by Krrish Saini (Founder & Owner) alongside Harsh Vardhan Saini (Co-Founder) in Jaipur, Rajasthan, India.',
        },
      },
      {
        '@type': 'Question',
        name: 'Where is KYRO Esports located?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'KYRO Esports is headquartered in Jaipur, Rajasthan, India (Coordinates: 26.9124° N, 75.7873° E).',
        },
      },
      {
        '@type': 'Question',
        name: 'Where can I buy official KYRO Esports jerseys and merchandise?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Official KYRO Esports merchandise including pro player jerseys with custom IGN printing, oversized hoodies, and gaming deskmats can be ordered directly from the official store at https://kyroesports.space/shop with pan-India delivery.',
        },
      },
      {
        '@type': 'Question',
        name: 'How can players apply to join KYRO Esports rosters?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Competitive players can apply through the official KYRO Recruitment portal at https://kyroesports.space/recruit, where applications for BOYS and GIRLS rosters are evaluated by team management.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
