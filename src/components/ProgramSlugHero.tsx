import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, Radio } from "lucide-react";
import { getCategoryColor, getCategoryLabel } from "../utils/programUtils";

interface ProgramSlugHeroProps {
  title: string;
  subtitle?: string; // category string
  description?: string;
  tagline?: string;
  image?: string;
  imageAlt?: string;
  backLink: string;
  backText: string;
  category?: 'music' | 'news' | 'talk' | 'sports' | 'entertainment' | 'community';
  schedule?: {
    days: string[];
    time: string;
    timezone?: string;
  };
  isLive?: boolean;
  isCurrentlyLive?: boolean;
}

const ProgramSlugHero: React.FC<ProgramSlugHeroProps> = ({
  title,
  subtitle,
  description,
  tagline,
  image,
  imageAlt,
  backLink,
  backText,
  category,
  schedule,
  isLive,
  isCurrentlyLive
}) => {
  return (
    <motion.section
      className="relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Category tinted backdrop */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-blue-50" />
        {category && (
          <div className="absolute -top-32 -right-32 w-[720px] h-[720px] rounded-full blur-3xl opacity-25"
               style={{ background: "radial-gradient(closest-side, var(--tw-gradient-from), transparent)", 
                        // use CSS variable via className on wrapper below
               }} />
        )}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(90deg, rgba(0,0,0,0.5) 1px, transparent 1px), linear-gradient(0deg, rgba(0,0,0,0.5) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      </div>

      <div className={`relative ${category ? getCategoryColor(category) : ''} bg-opacity-0`}> {/* hook CSS var via category class */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left - Content */}
            <div className="lg:col-span-6">
              <Link href={backLink} className="inline-flex items-center gap-2 text-isano-blue hover:text-isano-blue-dark mb-5">
                <ArrowLeft size={16} />
                <span>{backText}</span>
              </Link>

              {category && (
                <div className="mb-3">
                  <span className={`inline-flex items-center gap-2 px-4 h-9 rounded-full text-sm font-semibold text-white ${getCategoryColor(category)}`}>
                    <Radio size={14} className="opacity-90" />
                    {getCategoryLabel(category)}
                  </span>
                </div>
              )}

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-3">
                {title}
              </h1>

              {tagline && (
                <p className="text-lg text-gray-700 italic mb-2">{tagline}</p>
              )}

              {subtitle && (
                <p className="text-lg text-isano-blue font-semibold mb-4">{subtitle}</p>
              )}

              {description && (
                <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-6 max-w-2xl">
                  {description}
                </p>
              )}

              {schedule && (
                <div className="flex flex-wrap items-center gap-3 text-gray-700">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 border border-gray-200">
                    <Calendar size={14} />
                    {schedule.days.join(', ')}
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 border border-gray-200">
                    <Clock size={14} />
                    {schedule.time} {schedule.timezone}
                  </span>
                  {isCurrentlyLive && (
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500 text-white">
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse" /> LIVE NOW
                    </span>
                  )}
                  {isLive && !isCurrentlyLive && (
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-700 text-white">
                      LIVE SHOW
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Right - Banner Image */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-isano-blue/15 to-isano-gold/15 blur-xl" />
                <div className="relative aspect-video rounded-3xl overflow-hidden border border-gray-200 shadow-2xl bg-white">
                  {image && (
                    <Image
                      src={image}
                      alt={imageAlt || title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 600px"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "/images/footer-logo.png";
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default ProgramSlugHero;


