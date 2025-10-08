import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, Linkedin, Instagram, Facebook } from "lucide-react";

interface TeamSlugHeroProps {
  title: string; // full name
  subtitle?: string; // role
  description?: string; // short bio
  image?: string;
  imageAlt?: string;
  backLink: string;
  backText: string;
  social?: Record<string, string | undefined>;
}

const TeamSlugHero: React.FC<TeamSlugHeroProps> = ({
  title,
  subtitle,
  description,
  image,
  imageAlt,
  backLink,
  backText,
  social
}) => {
  return (
    <motion.section
      className="relative bg-white overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Soft editorial backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1100px] h-[1100px] rounded-full bg-isano-blue-light/10 blur-3xl" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-gradient-to-tr from-isano-gold/20 to-transparent rounded-full blur-2xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          {/* Portrait Card */}
          <div className="md:col-span-5 order-1 md:order-none">
            <div className="relative">
              <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-tr from-isano-blue/15 to-isano-gold/15 blur-xl" />
              <div className="relative aspect-square rounded-[28px] overflow-hidden border border-gray-200 shadow-2xl bg-white">
                {image && (
                  <Image
                    src={image}
                    alt={imageAlt || title}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 480px"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "/images/footer-logo.png";
                    }}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="md:col-span-7">
            <Link href={backLink} className="inline-flex items-center gap-2 text-isano-blue hover:text-isano-blue-dark mb-5">
              <ArrowLeft size={16} />
              <span>{backText}</span>
            </Link>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-2">{title}</h1>
            {subtitle && (
              <p className="text-xl md:text-2xl text-isano-blue font-semibold mb-4">{subtitle}</p>
            )}

            {description && (
              <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-6 max-w-2xl">{description}</p>
            )}

            {/* Social links (compact chips) */}
            {social && Object.values(social).some(link => link && link.length > 0) && (
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                {Object.entries(social).map(([platform, url]) => {
                  if (!url) return null;
                  const normalizeUrl = (u: string) => (u.startsWith('http://') || u.startsWith('https://')) ? u : `https://${u}`;
                  const getIcon = (p: string) => {
                    switch (p) {
                      case 'facebook': return <Facebook size={14} />;
                      case 'instagram': return <Instagram size={14} />;
                      case 'linkedin': return <Linkedin size={14} />;
                      case 'x': return <Image src="/icons/x.svg" alt="X" width={14} height={14} />;
                      case 'youtube': return <span className="text-xs font-semibold">YT</span>;
                      default: return null;
                    }
                  };
                  return (
                    <a key={platform} href={normalizeUrl(url)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 border border-gray-200 hover:bg-gray-200 transition-colors">
                      {getIcon(platform)} <span className="capitalize">{platform}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default TeamSlugHero;


