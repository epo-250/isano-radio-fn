// src/components/Layout.tsx
import React from "react";
import { motion } from "framer-motion";
import SEO from "./SEO";
import Header from "./Header";
import Footer from "./Footer";
import { Logo } from "../utils/api";
import { RadioStationSchema, WebsiteSchema } from "./StructuredData";
import { ToastProvider } from "./ToastContext";
import ToastContainer from "./ToastContainer";

type Props = {
  children: React.ReactNode;
  title?: string;
  description?: string;
  url?: string;
  image?: string;
  logos?: Logo[];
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
  logos,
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
        name="Urban Radio 106.7 FM"
        description="Rwanda's Original Voice of Urban Culture. Broadcasting 24/7 from Kigali across Rwandan territory, fusing local flavor with global energy for an unmistakably urban media experience."
        url="https://urbanradiofm.com"
        logo="/icons/urban-radio-logo.png"
        address={{
          streetAddress: "KICUKIRO SONATUBE",
          addressLocality: "Kigali",
          addressRegion: "Kigali City",
          postalCode: "",
          addressCountry: "Rwanda",
        }}
        contactPoint={{
          telephone: "+250 788 609 265",
          contactType: "Customer Service",
        }}
        sameAs={[
          "https://www.facebook.com/profile.php?id=61577873453646",
          "https://x.com/urbanradio106_7",
          "https://www.instagram.com/urbanradio106.7",
          "https://www.youtube.com/@urbanradio106.7fm",
          "https://www.tiktok.com/@urbanradio106.7"
        ]}
        broadcastFrequency="FM 106.7"
        broadcastChannel="106.7 FM"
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
        
        <Footer logos={logos} />
      </div>
      
      <ToastContainer />
    </ToastProvider>
  );
} 