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
      item: `https://urbanradiofm.com${item.url}`,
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
    name: "Urban Radio",
    url: "https://urbanradiofm.com",
    description: "Urban Radio brings you the best in music, news, and community content. Listen live and discover new artists.",
    publisher: {
      "@type": "Organization",
      name: "Urban Radio",
      url: "https://urbanradiofm.com",
    },
    potentialAction: {
      "@type": "SearchAction",
      target: "https://urbanradiofm.com/search?q={search_term_string}",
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
    image: `https://urbanradiofm.com${image}`,
    url: `https://urbanradiofm.com${url}`,
    worksFor: {
      "@type": "Organization",
      name: "Urban Radio",
      url: "https://urbanradiofm.com",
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
    name: "Contact Urban Radio",
    description: "Get in touch with Urban Radio for advertising, partnerships, or general inquiries.",
    url: "https://urbanradiofm.com/contact",
    mainEntity: {
      "@type": "Organization",
      name: "Urban Radio",
      url: "https://urbanradiofm.com",
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+250 788 609 265",
          contactType: "customer service",
          areaServed: "Rwanda",
          availableLanguage: "English",
        },
        {
          "@type": "ContactPoint",
          email: "info@urbanradiofm.com",
          contactType: "customer service",
          areaServed: "Rwanda",
          availableLanguage: "English",
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "KICUKIRO SONATUBE",
        addressLocality: "Kigali",
        addressRegion: "Kigali City",
        addressCountry: "Rwanda",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "-1.9441",
        longitude: "30.0619",
      },
      openingHours: "Mo-Su 00:00-23:59",
      broadcastFrequency: "FM 106.7",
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
    name: "Advertise on Urban Radio",
    description: "Reach your target audience with advertising opportunities on Urban Radio. Get your message heard by our engaged community.",
    url: "https://urbanradiofm.com/advertise",
    mainEntity: {
      "@type": "Service",
      name: "Radio Advertising",
      description: "Advertising services on Urban Radio",
      provider: {
        "@type": "Organization",
        name: "Urban Radio",
        url: "https://urbanradiofm.com",
      },
      areaServed: "Rwanda",
      serviceType: "Radio Advertising",
      offers: {
        "@type": "Offer",
        description: "Radio advertising packages",
        priceCurrency: "RWF",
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