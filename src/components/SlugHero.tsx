import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { getCategoryColor, getCategoryLabel } from "../utils/programUtils";

interface SlugHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  tagline?: string;
  image?: string;
  imageAlt?: string;
  backLink: string;
  backText: string;
  imageAspect?: "video" | "square";
  category?: 'music' | 'news' | 'talk' | 'sports' | 'entertainment' | 'community';
  schedule?: {
    days: string[];
    time: string;
    timezone?: string;
  };
  isLive?: boolean;
  isCurrentlyLive?: boolean;
  children?: React.ReactNode;
}

const SlugHero: React.FC<SlugHeroProps> = ({
  title,
  subtitle,
  description,
  tagline,
  image,
  imageAlt,
  backLink,
  backText,
  imageAspect = "video",
  category,
  schedule,
  isLive,
  isCurrentlyLive,
  children
}) => {
  const getImageDimensions = () => {
    if (imageAspect === "square") {
      return { width: 320, height: 320 };
    }
    return { width: 320, height: 180 };
  };

  const { width, height } = getImageDimensions();

  return (
    <motion.section 
      className="relative bg-gradient-to-br from-urban-blue via-urban-blue-dark to-urban-blue text-white overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div 
        className="absolute inset-0 bg-black/20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.3 }}
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left Content */}
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={backLink}
                className="inline-flex items-center space-x-2 text-blue-100 hover:text-white mb-6 transition-colors"
              >
                <ArrowLeft size={16} />
                <span>{backText}</span>
              </Link>
            </motion.div>
            
            {category && (
              <motion.div 
                className="mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold text-white ${getCategoryColor(category)}`}>
                  {getCategoryLabel(category)}
                </span>
              </motion.div>
            )}
            
            <motion.h1 
              className="text-4xl md:text-6xl font-bold mb-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {title}
            </motion.h1>
            
            {tagline && (
              <motion.p 
                className="text-lg md:text-xl text-blue-100/90 italic mb-4"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              >
                {tagline}
              </motion.p>
            )}
            
            {subtitle && (
              <motion.p 
                className="text-xl md:text-2xl text-urban-gold font-semibold mb-6"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {subtitle}
              </motion.p>
            )}
            
            {description && (
              <motion.p 
                className="text-lg text-blue-100 leading-relaxed mb-6"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {description}
              </motion.p>
            )}

            {schedule && (
              <motion.div 
                className="flex flex-wrap items-center gap-6 text-blue-100 mb-6"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center space-x-2">
                  <Calendar size={16} />
                  <span>{schedule.days.join(', ')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock size={16} />
                  <span>{schedule.time} {schedule.timezone}</span>
                </div>
                {isCurrentlyLive && (
                  <motion.div 
                    className="flex items-center space-x-2 bg-red-500 text-white px-3 py-1 rounded-full"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">LIVE NOW</span>
                  </motion.div>
                )}
                {isLive && !isCurrentlyLive && (
                  <motion.div 
                    className="flex items-center space-x-2 bg-gray-500 text-white px-3 py-1 rounded-full"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="text-sm font-medium">LIVE SHOW</span>
                  </motion.div>
                )}
              </motion.div>
            )}

            {children && (
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
              >
                {children}
              </motion.div>
            )}
          </motion.div>

          {/* Right Image */}
          {image && (
            <motion.div 
              className="w-full md:w-80"
              initial={{ opacity: 0, x: 40, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={`${imageAspect === "square" ? "aspect-square" : "aspect-video"} bg-white/10 rounded-2xl overflow-hidden`}>
                <Image
                  src={image}
                  alt={imageAlt || title}
                  width={width}
                  height={height}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "/images/footer-logo.png";
                  }}
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.section>
  );
};

export default SlugHero;
