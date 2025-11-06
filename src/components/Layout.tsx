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
        name="Isano Radio 92.0 FM"
        description="Rwanda's Original Voice of Isano Culture. Broadcasting 24/7 from Gisenyi across Rwandan territory, fusing local flavor with global energy for an unmistakably isano media experience."
        url="https://isanoradiofm.com"
        logo="/icons/isano-radio-logo.png"
        address={{
          streetAddress: "Radio broadcaster",
          addressLocality: "Gisenyi",
          addressRegion: "Rubavu District",
          postalCode: "",
          addressCountry: "Rwanda",
        }}
        contactPoint={{
          telephone: "+250 788 486 744",
          contactType: "Customer Service",
        }}
        sameAs={[
          "https://www.facebook.com/profile.php?id=100027588381533",
          "https://x.com/isano_radio",
          "https://www.instagram.com/isano_radio_92.0fm/",
          "https://www.youtube.com/@isanoradio92.0fm",
          "https://www.tiktok.com/@isano.radio.92.0"
        ]}
        broadcastFrequency="FM 92.0"
        broadcastChannel="92.0 FM"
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