// src/components/SEO.tsx
import Head from "next/head";

type SEOProps = {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
  type?: string;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
};

export default function SEO({
  title = "Urban Radio - Your Voice, Your Music, Your Community",
  description = "Urban Radio brings you the best in music, news, and community content. Listen live, discover new artists, and stay connected with your community through our diverse programming.",
  url = "https://urbanradiofm.com",
  image = "/images/footer-logo.png",
  type = "website",
  publishedTime,
  modifiedTime,
  section,
  tags = ["Urban Radio", "Music", "Community Radio", "Live Streaming", "Local News", "Entertainment", "Radio Station", "Music Discovery", "Community Events"]
}: SEOProps) {
  return (
    <Head>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <link rel="canonical" href={url} />
      
      {/* Enhanced SEO Meta Tags */}
      <meta name="author" content="Urban Radio" />
      <meta name="keywords" content={tags.join(", ")} />
      <meta name="language" content="en" />
      <meta name="revisit-after" content="7 days" />
      <meta name="distribution" content="global" />
      <meta name="rating" content="general" />
      <meta name="coverage" content="worldwide" />
      <meta name="target" content="all" />
      <meta name="HandheldFriendly" content="true" />
      <meta name="format-detection" content="telephone=no" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image.startsWith('http') ? image : `${url}${image}`} />
      <meta property="og:image:secure_url" content={image.startsWith('http') ? image : `${url}${image}`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title} />
      <meta property="og:site_name" content="Urban Radio" />
      <meta property="og:locale" content="en_US" />
      
      {/* Enhanced Open Graph for Articles */}
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      {section && <meta property="article:section" content={section} />}
      {tags.map((tag, index) => (
        <meta key={index} property="article:tag" content={tag} />
      ))}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image.startsWith('http') ? image : `${url}${image}`} />
      <meta name="twitter:image:alt" content={title} />
      <meta name="twitter:site" content="@urbanradio106_7" />
      <meta name="twitter:creator" content="@urbanradio106_7" />
      <meta name="twitter:label1" content="Est. reading time" />
      <meta name="twitter:data1" content="2 minutes" />

      {/* Enhanced PWA and Favicon */}
      <link rel="icon" type="image/x-icon" href="/icons/favicon.ico" />
      <link rel="icon" type="image/png" sizes="16x16" href="/icons/favicon-16x16.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32x32.png" />
      <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
      <link rel="manifest" href="/manifest.json" />
      <meta name="theme-color" content="#2A89C7" />
      <meta name="msapplication-TileColor" content="#2A89C7" />
      <meta name="msapplication-config" content="/browserconfig.xml" />
      
      {/* Apple PWA */}
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="apple-mobile-web-app-title" content="Urban Radio" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-touch-fullscreen" content="yes" />
      
      {/* Additional Social Media */}
      <meta name="application-name" content="Urban Radio" />
      <meta name="msapplication-TileImage" content="/icons/android-chrome-192x192.png" />
      <meta name="msapplication-TileImage:width" content="192" />
      <meta name="msapplication-TileImage:height" content="192" />
      
      {/* Structured Data for Organization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "RadioStation",
            "name": "Urban Radio",
            "alternateName": "Urban Radio Station",
            "description": description,
            "url": url,
            "logo": `${url}/icons/urban-radio-logo.png`,
            "image": `${url}${image}`,
            "sameAs": [
              "https://www.facebook.com/profile.php?id=61577873453646",
              "https://x.com/urbanradio106_7",
              "https://www.instagram.com/urbanradio106.7",
              "https://www.youtube.com/@urbanradio106.7fm",
              "https://www.tiktok.com/@urbanradio106.7"
            ],
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "KICUKIRO SONATUBE",
              "addressLocality": "Kigali",
              "addressRegion": "Kigali City",
              "addressCountry": "Rwanda"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "contactType": "customer service",
              "availableLanguage": "English"
            },
            "foundingDate": "2024",
            "areaServed": "Rwanda",
            "serviceType": "Radio Broadcasting",
            "keywords": tags.join(", "),
            "broadcastDisplayName": "Urban Radio 106.7 FM",
            "broadcastFrequency": "FM 106.7",
            "broadcastChannel": "106.7 FM"
          })
        }}
      />
    </Head>
  );
} 