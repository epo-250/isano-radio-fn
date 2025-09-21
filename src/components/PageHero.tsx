import React from "react";
import { motion } from "framer-motion";

interface PageHeroProps {
  title: string | React.ReactNode;
  subtitle?: string;
  description?: string;
  background?: "blue" | "gradient" | "white";
  children?: React.ReactNode;
}

const PageHero: React.FC<PageHeroProps> = ({
  title,
  subtitle,
  description,
  background = "gradient",
  children
}) => {
  const getBackgroundClasses = () => {
    switch (background) {
      case "blue":
        return "bg-urban-blue text-white";
      case "white":
        return "bg-white text-gray-900";
      case "gradient":
      default:
        return "bg-gradient-to-br from-urban-blue via-urban-blue-dark to-urban-blue text-white";
    }
  };

  const getSubtitleColor = () => {
    if (background === "white") return "text-urban-blue";
    return "text-urban-gold";
  };

  const getDescriptionColor = () => {
    if (background === "white") return "text-gray-600";
    return "text-blue-100";
  };

  return (
    <motion.section 
      className={`relative overflow-hidden min-h-[40vh] sm:min-h-[50vh] ${getBackgroundClasses()}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {background === "gradient" && (
        <motion.div 
          className="absolute inset-0 bg-black/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
        />
      )}
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-24">
        <motion.div 
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.h1 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {title}
          </motion.h1>
          
          {subtitle && (
            <motion.p 
              className={`text-lg sm:text-xl md:text-2xl font-semibold mb-4 sm:mb-6 ${getSubtitleColor()}`}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {subtitle}
            </motion.p>
          )}
          
          {description && (
            <motion.p 
              className={`text-base sm:text-lg md:text-xl leading-relaxed ${getDescriptionColor()}`}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {description}
            </motion.p>
          )}

          {children && (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            >
              {children}
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default PageHero;
