// src/components/Footer.tsx
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Linkedin,
} from "lucide-react";
import Image from "next/image";
import NewsletterSignup from "./NewsletterSignup";
import PoweredByLogos from "./PoweredByLogos";
import MotionWrapper from "./MotionWrapper";
import StaggerContainer, { StaggerItem } from "./StaggerContainer";

const Footer: React.FC = () => {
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
    { name: "Facebook", href: "https://facebook.com/isanoradio", icon: Facebook },
    { name: "Twitter", href: "https://twitter.com/isanoradio", icon: Twitter },
    { name: "Instagram", href: "https://instagram.com/isanoradio", icon: Instagram },
    { name: "YouTube", href: "https://youtube.com/isanoradio", icon: Youtube },
    { name: "LinkedIn", href: "https://linkedin.com/company/isanoradio", icon: Linkedin },
  ];

  return (
    <footer className="text-urban-blue">
      {/* Powered By Logos */}
      <MotionWrapper direction="up" duration={1.2} delay={0.2} viewport={{ once: false, margin: "-100px" }}>
        <PoweredByLogos />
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
                  alt="Isano Radio Logo"
                  width={48}
                  height={48}
                  className="h-auto w-60 mb-3"
                />
              </div>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-urban-blue">
                  <Phone size={16} className="text-urban-blue" />
                  <span>(+250) 784 811 494</span>
                </div>
                <div className="flex items-center space-x-3 text-urban-blue">
                  <Mail size={16} className="text-urban-blue" />
                  <span>info@isanoradio.com</span>
                </div>
                <div className="flex items-center space-x-3 text-urban-blue">
                  <MapPin size={16} className="text-urban-blue" />
                  <span>KICUKIRO SONATUBE</span>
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
                  © {currentYear} Isano Radio 106.7 FM. All rights reserved.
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