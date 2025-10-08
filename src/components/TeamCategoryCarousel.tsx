import React, { useMemo, useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import Link from "next/link";
import { TeamMember } from "../utils/api";

type TeamCategoryCarouselProps = {
  title: string;
  members: TeamMember[];
};

const chunkMembers = (members: TeamMember[], size: number): TeamMember[][] => {
  const chunks: TeamMember[][] = [];
  for (let i = 0; i < members.length; i += size) {
    chunks.push(members.slice(i, i + size));
  }
  return chunks;
};

const TeamCard: React.FC<{ member: TeamMember }> = ({ member }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'facebook': return <Facebook size={16} />;
      case 'x': return <Image src="/icons/x.svg" alt="X" width={16} height={16} />;
      case 'instagram': return <Instagram size={16} />;
      case 'linkedin': return <Linkedin size={16} />;
      case 'youtube': return <Youtube size={16} />;
      default: return null;
    }
  };

  const socialLinks = Object.entries(member.social || {}).filter(([, url]) => url);

  return (
    <Link href={`/team/${member.slug}`}>
      <motion.div 
        className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.02, y: -5 }}
        transition={{ duration: 0.2 }}
      >
        <div className="p-4">
          <div className="relative overflow-hidden rounded-xl bg-gray-100">
            <div className="aspect-[4/3]">
              <Image
                src={member.image || "/images/footer-logo.png"}
                alt={member.fullName}
                width={300}
                height={225}
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  target.src = "/images/footer-logo.png";
                }}
              />
            </div>
            
            {/* Social Media Icons Overlay */}
            <AnimatePresence>
              {isHovered && socialLinks.length > 0 && (
                <motion.div 
                  className="absolute bottom-3 left-3 flex space-x-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.2 }}
                >
                  {socialLinks.map(([platform, url], index) => (
                    <motion.a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white text-isano-blue p-2 rounded-full hover:bg-isano-blue hover:text-white transition-colors duration-200 shadow-lg"
                      onClick={(e) => e.stopPropagation()}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, delay: index * 0.1 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {getSocialIcon(platform)}
                    </motion.a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="text-center pt-3">
            <h3 className="text-base font-semibold text-slate-900 group-hover:text-isano-blue transition-colors">
              {member.fullName}
            </h3>
            <p className="text-sm text-isano-blue font-medium">{member.role}</p>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

const TeamCategoryCarousel: React.FC<TeamCategoryCarouselProps> = ({ title, members }) => {
  const pages = useMemo(() => chunkMembers(members, 2), [members]);
  const [pageIndex, setPageIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    if (pageIndex >= pages.length) setPageIndex(0);
  }, [pages.length, pageIndex]);

  const next = () => setPageIndex((p) => (p + 1) % Math.max(pages.length, 1));
  const prev = () => setPageIndex((p) => (p - 1 + Math.max(pages.length, 1)) % Math.max(pages.length, 1));

  return (
    <motion.section 
      className="py-10"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="relative rounded-3xl bg-[#dff1fb] overflow-hidden shadow-sm ring-1 ring-black/5"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Decorative black blob */}
          <motion.div 
            className="pointer-events-none absolute -bottom-24 right-0 w-[420px] h-[240px] bg-black/80 rounded-tl-[220px]"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1fr,2fr] gap-6 p-6 md:p-10 items-center">
            {/* Left title column */}
            <motion.div 
              className="md:pl-4"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="text-isano-blue text-2xl md:text-3xl font-bold leading-tight">
                <div>{title}</div>
              </div>
              <p className="mt-2 text-slate-600 hidden md:block">Meet our {title.toLowerCase()}.</p>
            </motion.div>

            {/* Right carousel column */}
            <motion.div
              className="relative pb-12"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onTouchStart={(e) => {
                touchStartXRef.current = e.changedTouches[0].clientX;
              }}
              onTouchEnd={(e) => {
                const startX = touchStartXRef.current;
                const endX = e.changedTouches[0].clientX;
                if (startX == null) return;
                const delta = endX - startX;
                if (Math.abs(delta) > 50) {
                  if (delta < 0) next(); else prev();
                }
                touchStartXRef.current = null;
              }}
            >
              {/* Cards wrapper */}
              <AnimatePresence mode="wait">
                <motion.div 
                  key={pageIndex}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  {(pages[pageIndex] || []).map((m, index) => (
                    <motion.div
                      key={m._id || index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <TeamCard member={m} />
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* Arrows */}
              {pages.length > 1 && (
                <motion.div 
                  className="absolute bottom-3 right-3 flex items-center gap-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.button
                    onClick={prev}
                    className="bg-white text-slate-900 hover:bg-slate-50 p-2 rounded-full shadow ring-1 ring-black/5"
                    aria-label="Previous"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronLeft size={16} />
                  </motion.button>
                  <motion.button
                    onClick={next}
                    className="bg-white text-slate-900 hover:bg-slate-50 p-2 rounded-full shadow ring-1 ring-black/5"
                    aria-label="Next"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight size={16} />
                  </motion.button>
                </motion.div>
              )}

              {/* Dots */}
              {pages.length > 1 && (
                <motion.div 
                  className="mt-3 flex justify-center gap-1.5" 
                  role="tablist" 
                  aria-label={`${title} pages`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  {pages.map((_, i) => (
                    <motion.button
                      key={i}
                      onClick={() => setPageIndex(i)}
                      className={`w-2 h-2 rounded-full transition-colors ${i === pageIndex ? "bg-isano-blue" : "bg-isano-blue/50 hover:bg-isano-blue"}`}
                      role="tab"
                      aria-selected={i === pageIndex}
                      aria-label={`Go to page ${i + 1}`}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.8 }}
                      transition={{ duration: 0.2 }}
                    />
                  ))}
                </motion.div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default TeamCategoryCarousel;


