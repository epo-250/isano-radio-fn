import React from "react";
import Head from "next/head";

interface RadioStationSchemaProps {
  name: string;
  description: string;
  url: string;
  logo: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  contactPoint: {
    telephone: string;
    contactType: string;
  };
  sameAs: string[];
  broadcastFrequency: string;
  broadcastChannel: string;
}

interface EventSchemaProps {
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  location: {
    name: string;
    address: {
      streetAddress: string;
      addressLocality: string;
      addressRegion: string;
      postalCode: string;
      addressCountry: string;
    };
  };
  organizer: {
    name: string;
    url: string;
  };
}

interface BreadcrumbSchemaProps {
  items: Array<{
    name: string;
    url: string;
  }>;
}

interface TeamMemberSchemaProps {
  name: string;
  jobTitle: string;
  description: string;
  image: string;
  url: string;
}

export const RadioStationSchema: React.FC<RadioStationSchemaProps> = ({
  name,
  description,
  url,
  logo,
  address,
  contactPoint,
  sameAs,
  broadcastFrequency,
  broadcastChannel,
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "RadioStation",
    name,
    description,
    url,
    logo: `${url}${logo}`,
    address: {
      "@type": "PostalAddress",
      ...address,
    },
    contactPoint: {
      "@type": "ContactPoint",
      ...contactPoint,
    },
    sameAs,
    broadcastDisplayName: name,
    broadcastFrequency,
    broadcastChannel,
    areaServed: {
      "@type": "Place",
      name: "Local Community",
    },
    serviceType: "Radio Broadcasting",
    foundingDate: "2024",
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
};

export const EventSchema: React.FC<EventSchemaProps> = ({
  name,
  description,
  startDate,
  endDate,
  location,
  organizer,
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name,
    description,
    startDate,
    ...(endDate && { endDate }),
    location: {
      "@type": "Place",
      name: location.name,
      address: {
        "@type": "PostalAddress",
        ...location.address,
      },
    },
    organizer: {
      "@type": "Organization",
      name: organizer.name,
      url: organizer.url,
    },
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
};

export const BreadcrumbSchema: React.FC<BreadcrumbSchemaProps> = ({ items }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `https://isanoradio.com${item.url}`,
    })),
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
};

export const WebsiteSchema: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Isano Radio",
    url: "https://isanoradio.com",
    description: "Isano Radio brings you the best in music, news, and community content. Listen live and discover new artists.",
    publisher: {
      "@type": "Organization",
      name: "Isano Radio",
      url: "https://isanoradio.com",
    },
    potentialAction: {
      "@type": "SearchAction",
      target: "https://isanoradio.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
};

export const TeamMemberSchema: React.FC<TeamMemberSchemaProps> = ({
  name,
  jobTitle,
  description,
  image,
  url,
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle,
    description,
    image: `https://isanoradio.com${image}`,
    url: `https://isanoradio.com${url}`,
    worksFor: {
      "@type": "Organization",
      name: "Isano Radio",
      url: "https://isanoradio.com",
    },
    knowsAbout: ["Radio Broadcasting", "Music", "Entertainment", "Media"],
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
};

export const ContactPageSchema: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Isano Radio",
    description: "Get in touch with Isano Radio for advertising, partnerships, or general inquiries.",
    url: "https://isanoradio.com/contact",
    mainEntity: {
      "@type": "Organization",
      name: "Isano Radio",
      url: "https://isanoradio.com",
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+1-555-123-4567",
          contactType: "customer service",
          areaServed: "US",
          availableLanguage: "English",
        },
        {
          "@type": "ContactPoint",
          email: "info@isanoradio.com",
          contactType: "customer service",
          areaServed: "US",
          availableLanguage: "English",
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "123 Radio Street",
        addressLocality: "Your City",
        addressRegion: "Your State",
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "40.7128",
        longitude: "-74.0060",
      },
      openingHours: "Mo-Su 00:00-23:59",
      broadcastFrequency: "FM 98.5",
    },
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
};

export const AdvertisePageSchema: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Advertise on Isano Radio",
    description: "Reach your target audience with advertising opportunities on Isano Radio. Get your message heard by our engaged community.",
    url: "https://isanoradio.com/advertise",
    mainEntity: {
      "@type": "Service",
      name: "Radio Advertising",
      description: "Advertising services on Isano Radio",
      provider: {
        "@type": "Organization",
        name: "Isano Radio",
        url: "https://isanoradio.com",
      },
      areaServed: "Local Community",
      serviceType: "Radio Advertising",
      offers: {
        "@type": "Offer",
        description: "Radio advertising packages",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
    },
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
}; 