import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Program } from "../utils/api";
import { formatScheduleDays } from "../utils/programUtils";
import MotionWrapper from "./MotionWrapper";
import { Inspiration as InspirationFont } from "next/font/google";

const inspiration = InspirationFont({ subsets: ["latin"], weight: "400" });

interface HomeHeroProps {
  featuredPrograms: Program[];
  currentLiveProgram: Program | null;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const HomeHero: React.FC<HomeHeroProps> = ({ featuredPrograms, currentLiveProgram: _currentLiveProgram }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  
  // Auto-advance carousel every 10 seconds (pause on hover)
  useEffect(() => {
    if (featuredPrograms.length <= 1) return;
    
    const timer = setInterval(() => {
      if (!isHovered) {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredPrograms.length);
      }
    }, 10000);
    
    return () => clearInterval(timer);
  }, [featuredPrograms.length, isHovered]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      (prevIndex + 1) % featuredPrograms.length
    );
  }, [featuredPrograms.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? featuredPrograms.length - 1 : prevIndex - 1
    );
  }, [featuredPrograms.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [nextSlide, prevSlide]);

  if (featuredPrograms.length === 0) {
    return (
      <section className="relative bg-gradient-to-br from-urban-blue via-urban-blue-dark to-urban-blue text-white overflow-hidden min-h-[70vh]">
        {/* SVG Pattern Background */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 opacity-20 bg-contain bg-center bg-repeat"
            style={{ backgroundImage: `url('/pattern.svg')` }}
          />
        </div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Your Voice, Your Music,{" "}
              <span className="text-urban-gold">Your Community</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Isano Radio brings you the best in music, news, and community content 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary text-lg px-8 py-4">
                Listen Live Now
              </button>
              <button className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-urban-blue">
                Explore Shows
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const currentProgram = featuredPrograms[currentIndex];

  return (
    <MotionWrapper 
      direction="fade" 
      duration={2.0}
      delay={0.2}
      viewport={{ once: false, margin: "0px" }}
    >
      <section
        className="relative bg-white text-white overflow-hidden min-h-[90vh]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-roledescription="carousel"
      >
        {/* SVG Pattern Background - Behind the card */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-contain bg-center bg-white"
            style={{ backgroundImage: `url('/pattern.svg')` }}
          />
        </div>
        
        {/* Card Wrapper */}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <motion.div
            className="relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5 min-h-[69vh]"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 1.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            onTouchStart={(e) => { touchStartXRef.current = e.changedTouches[0].clientX; }}
            onTouchEnd={(e) => {
              const startX = touchStartXRef.current;
              const endX = e.changedTouches[0].clientX;
              if (startX == null) return;
              const delta = endX - startX;
              if (Math.abs(delta) > 50) {
                if (delta < 0) nextSlide(); else prevSlide();
              }
              touchStartXRef.current = null;
            }}
          >
            {/* Card Background */}
            <div className="absolute inset-0 bg-[#CDEBFF]" />
            {/* Decorative shapes */}
            <div className="absolute left-0 top-0 w-56 h-56 bg-urban-gold rounded-br-[200px] z-10" />
            <div className="absolute right-0 bottom-0 w-56 h-56 bg-black rounded-tl-[200px] z-10" />

            {/* Content Overlay - responsive placement */}
            <AnimatePresence mode="wait">
              <motion.div 
                key={currentIndex}
                className="absolute inset-0 z-30 flex flex-col items-center md:items-start text-center md:text-left justify-start md:justify-end px-6 sm:px-10 py-6 md:py-10 lg:py-12 pt-24 sm:pt-28 md:pt-0"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="max-w-3xl space-y-4 md:space-y-6 text-slate-900 mt-2 md:mt-0">
                  {/* Small badge / tagline */}
                  {currentProgram.tagline && (
                    <div className="inline-flex items-center gap-2 px-3 rounded-full bg-white/60 text-urban-blue text-xs font-medium">
                      <span>{currentProgram.tagline}</span>
                    </div>
                  )}

                  {/* Title */}
                  <h1 className="text-3xl md:text-5xl font-bold text-urban-blue tracking-tight max-w-[90%] md:max-w-[60%] break-words text-center md:text-left">
                    {currentProgram.title}
                  </h1>

                  {/* Hosts */}
                  {currentProgram.presenters && currentProgram.presenters.length > 0 && (
                    <div className="flex items-center flex-wrap">
                      <span className={`${inspiration.className} text-slate-700 mr-2 text-lg`}>With</span>
                      {currentProgram.presenters.slice(0, 4).map((p, i) => (
                        <span
                          key={p._id}
                          className={`parallelogram ${i % 2 === 0 ? 'bg-urban-gold text-slate-900' : 'bg-urban-blue text-white'} px-3 py-1 text-sm font-semibold shadow-sm`}
                        >
                          <span className="parallelogram-text">{p.fullName}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Schedule Card (custom calendar icon, time below days) */}
                  {currentProgram.schedule && (
                    <div className="mt-2 inline-flex items-stretch gap-3 bg-black text-white px-4 py-3 rounded-xl shadow-md w-fit">
                      <Image src="/calender.svg" alt="Calendar" width={40} height={40} className="w-10 h-10 shrink-0" />
                      <div className="text-sm flex flex-col justify-center">
                        <div className="opacity-90 font-semibold">{formatScheduleDays(currentProgram.schedule.days)}</div>
                        <div className="opacity-80">{currentProgram.schedule.time}</div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons - bottom right */}
            <div className="hidden md:flex absolute bottom-4 right-4 z-40 items-center gap-2">
              <button
                onClick={prevSlide}
                className="bg-white/80 hover:bg-white text-slate-900 p-2 rounded-full transition-colors shadow-sm"
                aria-label="Previous program"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={nextSlide}
                className="bg-white/80 hover:bg-white text-slate-900 p-2 rounded-full transition-colors shadow-sm"
                aria-label="Next program"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Presenter images cluster near bottom-right decoration */}
            <AnimatePresence mode="wait">
              {currentProgram.presenters && currentProgram.presenters.length > 0 && (
                <motion.div 
                  key={`presenters-${currentIndex}`}
                  className="absolute bottom-0 inset-x-0 md:inset-x-auto md:right-2 lg:right-10 z-30 flex items-end justify-center md:justify-end pb-0"
                  initial={{ opacity: 0, x: 80 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -80 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                                     {currentProgram.presenters.slice(0, 4).map((p, idx) => {
                     const overlap = idx > 0 ? '-ml-16 sm:-ml-20 md:-ml-24 lg:-ml-24' : '';
                     const zIndexClass = idx === 0 ? 'z-10' : idx === 1 ? 'z-20' : 'z-30';
                     return (
                       <Image
                         key={p._id}
                         src={p.image}
                         alt={p.fullName}
                         width={200}
                         height={400}
                         className={`relative w-auto h-[28vh] sm:h-[35vh] md:h-[45vh] lg:h-[65vh] object-contain ${overlap} ${zIndexClass}`}
                         onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/logo.svg'; }}
                       />
                     );
                   })}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Pagination Dots - left on desktop, center on mobile */}
            <div className="absolute bottom-4 left-1/2 md:left-4 -translate-x-1/2 md:-translate-x-0 z-40">
              <div className="flex space-x-2" role="tablist" aria-label="Featured programs">
                {featuredPrograms.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-urban-blue scale-125'
                        : 'bg-urban-blue/50 hover:bg-urban-blue'
                    }`}
                    role="tab"
                    aria-selected={index === currentIndex}
                    aria-controls={`hero-slide-${index}`}
                    aria-label={`Go to program ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionWrapper>
  );
};

export default HomeHero;
