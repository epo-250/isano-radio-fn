import React from "react";
import { motion } from "framer-motion";

interface PageHeroProps {
  title: string | React.ReactNode;
  subtitle?: string;
  description?: string;
  background?: "blue" | "gradient" | "white";
  children?: React.ReactNode;
  eyebrow?: string;
  align?: "center" | "left";
  bgImage?: string; // optional background image URL
  showWave?: boolean; // optional bottom wave divider
}

const PageHero: React.FC<PageHeroProps> = ({
  title,
  subtitle,
  description,
  background = "gradient",
  children,
  eyebrow,
  align = "center",
  bgImage,
  showWave = true
}) => {
  const getBackgroundClasses = () => {
    switch (background) {
      case "blue":
        return "bg-isano-blue text-white";
      case "white":
        return "bg-white text-gray-900";
      case "gradient":
      default:
        return "bg-gradient-to-br from-isano-blue via-isano-blue-dark to-isano-blue text-white";
    }
  };

  const getSubtitleColor = () => {
    if (background === "white") return "text-isano-blue";
    return "text-isano-gold";
  };

  const getDescriptionColor = () => {
    if (background === "white") return "text-gray-600";
    return "text-blue-100";
  };

  const alignmentClass = align === "left" ? "text-left md:text-left" : "text-center";
  const containerClass = align === "left" ? "max-w-6xl" : "max-w-4xl";

  return (
    <motion.section
      className={`relative overflow-hidden min-h-[36vh] sm:min-h-[44vh] ${getBackgroundClasses()}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      style={bgImage ? { backgroundImage: `url(${bgImage})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
    >
      {/* Overlay for gradient or bg image */}
      {(background !== "white" || bgImage) && (
        <motion.div
          className="absolute inset-0 bg-black/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        />
      )}

      {/* Decorative accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-isano-gold/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-isano-blue-light/20 blur-3xl" />
        {/* subtle grid pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
      </div>

      <div className="relative mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-24">
        <motion.div
          className={`${alignmentClass} ${containerClass} mx-auto`}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          {eyebrow && (
            <motion.div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-3 ${background === "white" ? "bg-isano-blue/10 text-isano-blue" : "bg-white/15 text-white"}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="w-2 h-2 rounded-full bg-isano-gold" />
              {eyebrow}
            </motion.div>
          )}

          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-3 sm:mb-4 leading-tight tracking-tight"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {title}
          </motion.h1>

          {subtitle && (
            <motion.p
              className={`text-lg sm:text-xl md:text-2xl font-semibold mb-3 sm:mb-4 ${getSubtitleColor()}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {subtitle}
            </motion.p>
          )}

          {description && (
            <motion.p
              className={`text-base sm:text-lg md:text-xl leading-relaxed ${getDescriptionColor()} ${align === "left" ? "max-w-3xl" : "max-w-2xl mx-auto"}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              {description}
            </motion.p>
          )}

          {children && (
            <motion.div
              className={`${align === "left" ? "mt-6" : "mt-8"}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {children}
            </motion.div>
          )}
        </motion.div>
      </div>

      {showWave && (
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg
            className="relative block w-[calc(100%+1.3px)] h-[50px] text-white"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            fill="currentColor"
          >
            <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.24c-82.26-17.11-168.06-15.94-250.45.65-57.84,11.73-114,31.07-172,41.86C199.13,74.05,99.51,69.52,0,48.35V120H1200V95.8C1132.19,118.92,1058.06,110.5,985.66,92.83Z" />
          </svg>
        </div>
      )}
    </motion.section>
  );
};

export default PageHero;
