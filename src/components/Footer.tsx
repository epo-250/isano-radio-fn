// src/components/Footer.tsx
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Instagram, 
  Youtube,
  ExternalLink,
  Radio
} from "lucide-react";
import Image from "next/image";
import NewsletterSignup from "./NewsletterSignup";
import PoweredByLogos from "./PoweredByLogos";
import MotionWrapper from "./MotionWrapper";
import StaggerContainer, { StaggerItem } from "./StaggerContainer";
import { Logo } from "../utils/api";

// Custom TikTok Icon Component
// const TikTokIcon = ({ className, size = 24 }: { className?: string; size?: number }) => (
//   <svg
//     width={size}
//     height={size}
//     viewBox="0 0 24 24"
//     fill="currentColor"
//     className={className}
//     xmlns="http://www.w3.org/2000/svg"
//   >
//     <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
//   </svg>
// );

// Custom X (Twitter) Icon Component
const XIcon = ({ className, size = 24 }: { className?: string; size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

interface FooterProps {
  logos?: Logo[];
}

const Footer: React.FC<FooterProps> = ({ logos = [] }) => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Business Inquiry", href: "/contact" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Cookie Policy", href: "/cookies" },
  ];

  const companyLinks = [
    { name: "Who We Are", href: "/about" },
    { name: "Our Team", href: "/team" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
  ];

  const socialLinks = [
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61577873453646", icon: Facebook },
    { name: "X", href: "https://x.com/isanoradio106_7", icon: XIcon },
    { name: "Instagram", href: "https://www.instagram.com/isanoradio92.0", icon: Instagram },
    { name: "YouTube", href: "https://www.youtube.com/@isanoradio92.0fm", icon: Youtube },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-50 to-white text-isano-blue">
      {/* Powered By Logos */}
      <MotionWrapper direction="up" duration={1.2} delay={0.2} viewport={{ once: false, margin: "-100px" }}>
        <PoweredByLogos logos={logos} />
      </MotionWrapper>
      
      {/* Newsletter Signup */}
      <MotionWrapper direction="up" duration={1.0} delay={0.4} viewport={{ once: false, margin: "-100px" }}>
        <div className="px-4 sm:px-6 lg:px-8 py-12">
          <NewsletterSignup />
        </div>
      </MotionWrapper>

      {/* Main Footer Content */}
      <MotionWrapper direction="up" duration={1.2} delay={0.6} viewport={{ once: false, margin: "-100px" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left Column - Brand & Apps */}
            <div className="lg:col-span-5">
              <StaggerContainer staggerDelay={0.1} viewport={{ once: false, margin: "-50px" }}>
                <StaggerItem direction="up">
                  {/* Logo */}
                  <div className="mb-6">
                    <Image
                      src="/logo.svg"
                      alt="Isano Radio Logo"
                      width={180}
                      height={45}
                      className="h-auto w-48"
                    />
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    Broadcasting 24/7 from Kigali across Rwanda, fusing local flavor with global energy for an unmistakably isano media experience.
                  </p>

                  {/* Download Apps Section */}
                  <div className="mb-8">
                    <h3 className="text-sm font-bold text-isano-blue uppercase tracking-wide mb-4">
                      Download Our App
                    </h3>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href="#"
                        className="inline-flex items-center justify-center gap-2 bg-black text-white px-5 py-3 rounded-xl hover:bg-gray-800 transition-colors group"
                      >
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                        </svg>
                        <div className="text-left">
                          <div className="text-xs">Download on the</div>
                          <div className="text-sm font-semibold">App Store</div>
                        </div>
                      </a>
                      
                      <a
                        href="#"
                        className="inline-flex items-center justify-center gap-2 bg-black text-white px-5 py-3 rounded-xl hover:bg-gray-800 transition-colors group"
                      >
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/>
                        </svg>
                        <div className="text-left">
                          <div className="text-xs">GET IT ON</div>
                          <div className="text-sm font-semibold">Google Play</div>
                        </div>
                      </a>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-3 pt-6 border-t border-gray-200">
                    <Link 
                      href="tel:+250788486744"
                      className="flex items-center gap-3 text-gray-600 hover:text-isano-blue transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-isano-blue/10 flex items-center justify-center flex-shrink-0">
                        <Phone size={18} className="text-isano-blue" />
                      </div>
                      <span className="text-sm font-medium">(+250) 788 486 744</span>
                    </Link>
                    
                    <Link 
                      href="mailto:info@isanoradiofm.com"
                      className="flex items-center gap-3 text-gray-600 hover:text-isano-blue transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-isano-blue/10 flex items-center justify-center flex-shrink-0">
                        <Mail size={18} className="text-isano-blue" />
                      </div>
                      <span className="text-sm font-medium">info@isanoradiofm.com</span>
                    </Link>
                    
                    <Link 
                      href="https://maps.app.goo.gl/R9X2X57N32h2Wv1E7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-gray-600 hover:text-isano-blue transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-isano-blue/10 flex items-center justify-center flex-shrink-0">
                        <MapPin size={18} className="text-isano-blue" />
                      </div>
                      <span className="text-sm font-medium">KICUKIRO SONATUBE</span>
                    </Link>
                  </div>
                </StaggerItem>
              </StaggerContainer>
            </div>

            {/* Right Columns - Links */}
            <div className="lg:col-span-7">
              <StaggerContainer 
                className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12" 
                staggerDelay={0.15} 
                viewport={{ once: false, margin: "-50px" }}
              >
                
                {/* Quick Links */}
                <StaggerItem direction="up">
                  <div>
                    <h3 className="text-sm font-bold text-isano-blue uppercase tracking-wide mb-4">Quick Links</h3>
                    <ul className="space-y-2.5">
                      {quickLinks.map((link) => (
                        <li key={link.name}>
                          <Link
                            href={link.href}
                            className="text-sm text-gray-600 hover:text-isano-blue transition-colors flex items-center gap-2 group"
                          >
                            <span>{link.name}</span>
                            <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>

                {/* Company Links */}
                <StaggerItem direction="up">
                  <div>
                    <h3 className="text-sm font-bold text-isano-blue uppercase tracking-wide mb-4">Company</h3>
                    <ul className="space-y-2.5">
                      {companyLinks.map((link) => (
                        <li key={link.name}>
                          <Link
                            href={link.href}
                            className="text-sm text-gray-600 hover:text-isano-blue transition-colors flex items-center gap-2 group"
                          >
                            <span>{link.name}</span>
                            <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>

                {/* Social & Broadcast Info */}
                <StaggerItem direction="up">
                  <div>
                    <h3 className="text-sm font-bold text-isano-blue uppercase tracking-wide mb-4">Connect</h3>
                    
                    {/* Social Links */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {socialLinks.map((social) => (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 rounded-lg bg-isano-blue text-white flex items-center justify-center hover:bg-isano-blue-dark transition-colors"
                          aria-label={social.name}
                        >
                          <social.icon size={16} />
                        </a>
                      ))}
                    </div>

                    {/* Broadcast Info */}
                    <div className="bg-gradient-to-br from-isano-blue/10 to-isano-blue/5 rounded-xl p-4 border border-isano-blue/20">
                      <div className="flex items-center gap-2 mb-2">
                        <Radio size={16} className="text-isano-blue" />
                        <span className="text-xs font-bold text-isano-blue uppercase">On Air 24/7</span>
                      </div>
                      <div className="text-2xl font-bold text-isano-blue mb-1">92.0 FM</div>
                      <div className="text-xs text-gray-600">Kigali, Rwanda</div>
                    </div>
                  </div>
                </StaggerItem>
              </StaggerContainer>
            </div>
          </div>
        </div>
      </MotionWrapper>

      {/* Bottom Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "0px" }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
      >
        <div className="border-t border-gray-200 bg-white py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
              <p className="text-gray-600">
                © {currentYear} Isano Radio 92.0 FM. All rights reserved.
              </p>
              
              <div className="flex items-center gap-2">
                <span className="text-gray-500">Developed by</span>
                <a 
                  href="https://agukanet.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-isano-blue hover:text-isano-blue-dark transition-colors font-semibold inline-flex items-center gap-1"
                >
                  COM ONLINE
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;