// src/components/Layout.tsx
import React from "react";
import { motion } from "framer-motion";
import SEO from "./SEO";
import Header from "./Header";
import Footer from "./Footer";
import { RadioStationSchema, WebsiteSchema } from "./StructuredData";
import { ToastProvider } from "./ToastContext";
import ToastContainer from "./ToastContainer";

type Props = {
  children: React.ReactNode;
  title?: string;
  description?: string;
  url?: string;
  image?: string;
  seoOverride?: {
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
};

export default function Layout({
  children,
  title,
  description,
  url,
  image,
  seoOverride,
}: Props) {
  // Use page-specific SEO if provided, otherwise use defaults
  const seoProps = seoOverride || {
    title,
    description,
    url,
    image,
  };

  return (
    <ToastProvider>
      <SEO {...seoProps} />
      
      {/* Structured Data */}
      <RadioStationSchema
        name="Isano Radio"
        description="Isano Radio brings you the best in music, news, and community content. Listen live and discover new artists."
        url="https://isanoradio.com"
        logo="/icons/isano-radio-logo.png"
        address={{
          streetAddress: "123 Radio Street",
          addressLocality: "Your City",
          addressRegion: "Your State",
          postalCode: "12345",
          addressCountry: "US",
        }}
        contactPoint={{
          telephone: "+1-555-123-4567",
          contactType: "Customer Service",
        }}
        sameAs={[
          "https://www.facebook.com/isanoradio",
          "https://twitter.com/isanoradio",
          "https://www.instagram.com/isanoradio",
          "https://www.youtube.com/isanoradio"
        ]}
        broadcastFrequency="FM 98.5"
        broadcastChannel="98.5 FM"
      />
      <WebsiteSchema />
      
      <div className="flex flex-col min-h-screen" key={url || 'default'}>
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          key="header"
        >
          <Header />
        </motion.div>
        
        <motion.main
          className="flex-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          key="main"
        >
          {children}
        </motion.main>
        
        <Footer />
      </div>
      
      <ToastContainer />
    </ToastProvider>
  );
} 