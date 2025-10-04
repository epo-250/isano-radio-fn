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
} from "lucide-react";
import Image from "next/image";
import NewsletterSignup from "./NewsletterSignup";
import PoweredByLogos from "./PoweredByLogos";
import MotionWrapper from "./MotionWrapper";
import StaggerContainer, { StaggerItem } from "./StaggerContainer";
import { Logo } from "../utils/api";

// Custom TikTok Icon Component
const TikTokIcon = ({ className, size = 24 }: { className?: string; size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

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
    { name: "X", href: "https://x.com/urbanradio106_7", icon: XIcon },
    { name: "Instagram", href: "https://www.instagram.com/urbanradio106.7", icon: Instagram },
    { name: "YouTube", href: "https://www.youtube.com/@urbanradio106.7fm", icon: Youtube },
    { name: "TikTok", href: "https://www.tiktok.com/@urbanradio106.7", icon: TikTokIcon },
  ];

  return (
    <footer className="text-urban-blue">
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" staggerDelay={0.15} viewport={{ once: false, margin: "-50px" }}>
          {/* Brand Section */}
          <StaggerItem direction="up">
            <div className="lg:col-span-1 text-left">
              <div className="mb-4">
                <Image
                  src="/footer-logo.svg"
                  alt="Urban Radio Logo"
                  width={48}
                  height={48}
                  className="h-auto w-60 mb-3"
                />
                <p className="text-urban-blue text-sm leading-relaxed mb-4">
                  Broadcasting 24/7 from Kigali across Rwanda, fusing local flavor with global energy for an unmistakably urban media experience.
                </p>
              </div>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-urban-blue">
                  <Link href="tel:+250788609265">
                    <Phone size={16} className="text-urban-blue" />
                  </Link>
                  <Link href="tel:+250788609265">
                    <span>(+250) 788 609 265</span>
                  </Link>
                </div>
                <div className="flex items-center space-x-3 text-urban-blue">
                  <Link href="mailto:info@urbanradiofm.com">
                  <Mail size={16} className="text-urban-blue" />
                  </Link>
                  <span>info@urbanradiofm.com</span>
                </div>
                <div className="flex items-center space-x-3 text-urban-blue">
                  <Link href="https://maps.app.goo.gl/R9X2X57N32h2Wv1E7">
                  <MapPin size={16} className="text-urban-blue" />
                  </Link>
                  <Link href="https://maps.app.goo.gl/R9X2X57N32h2Wv1E7">
                  <span>KICUKIRO SONATUBE</span>
                  </Link>
                </div>
              </div>
            </div>
          </StaggerItem>

          {/* Quick Links */}
          <StaggerItem direction="up">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-urban-blue">Quick Links</h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-urban-blue hover:text-urban-blue transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>

          {/* Company Links */}
          <StaggerItem direction="up">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-urban-blue">Company</h3>
              <ul className="space-y-2">
                {companyLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-urban-blue hover:text-urban-blue transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>

          {/* Follow Us */}
          <StaggerItem direction="up">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-urban-blue">Follow Us</h3>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-urban-blue text-white p-2 rounded-full hover:bg-urban-blue-dark transition-colors"
                    aria-label={social.name}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </StaggerItem>
          </StaggerContainer>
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
        <div className="bg-gray-100 py-4 border-t border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm">
              <div className="mb-2 md:mb-0">
                <p className="text-gray-700 font-medium">
                  © {currentYear} Urban Radio 106.7 FM. All rights reserved.
                </p>
              </div>
              
              <div className="flex items-center space-x-1">
                <span className="text-gray-600">Developed by</span>
                <a 
                  href="https://agukanet.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-urban-blue hover:text-urban-blue-dark transition-colors font-semibold"
                >
                  COM ONLINE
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