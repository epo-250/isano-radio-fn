import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { ChevronLeft, ChevronRight, Calendar, Users } from "lucide-react";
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

const HomeHero: React.FC<HomeHeroProps> = ({ featuredPrograms }) => {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [presenterCycleIndex, setPresenterCycleIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);
  
  
  // Auto-advance carousel every 10 seconds (no pause on hover)
  useEffect(() => {
    if (featuredPrograms.length <= 1) return;
    
    const timer = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredPrograms.length);
    }, 10000); // 10 seconds per program
    
    return () => clearInterval(timer);
  }, [featuredPrograms.length]);

  // Presenter cycling for programs with more than 2 presenters
  useEffect(() => {
    const currentProgram = featuredPrograms[currentIndex];
    if (!currentProgram || !currentProgram.presenters || currentProgram.presenters.length <= 2) return;
    
    const timer = setInterval(() => {
      setPresenterCycleIndex((prevIndex) => (prevIndex + 1) % currentProgram.presenters.length);
    }, 3333); // 3.33 seconds per presenter, 10 seconds for full cycle
    
    return () => clearInterval(timer);
  }, [currentIndex, featuredPrograms]);

  // Reset presenter cycle when changing programs
  useEffect(() => {
    setPresenterCycleIndex(0);
  }, [currentIndex]);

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

  const handlePresenterClick = (presenterSlug: string) => {
    router.push(`/team/${presenterSlug}`);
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
              URBAN RADIO 106.7 FM{" "}
              <span className="text-urban-gold">Rwanda&apos;s Original Voice of Urban Culture</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Based in Kigali, we broadcast 24/7 across Rwandan territory, fusing local flavor with global energy to create a media experience that&apos;s fresh and unmistakably urban.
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

  // Helper function to get the three presenters to show
  const getDisplayPresenters = (presenters: Program['presenters']) => {
    if (presenters.length <= 2) return presenters;
    
    const mainPresenter = presenters[presenterCycleIndex];
    const nextIndex1 = (presenterCycleIndex + 1) % presenters.length;
    const nextIndex2 = (presenterCycleIndex + 2) % presenters.length;
    
    return {
      main: mainPresenter,
      top1: presenters[nextIndex1],
      top2: presenters[nextIndex2]
    };
  };

  const PresenterCard = ({ presenter, size = 'normal' }: { presenter: Program['presenters'][0], size?: 'normal' | 'large' | 'small' }) => (
    <motion.div
      className="relative overflow-visible rounded-3xl cursor-pointer"
      initial={false}
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.2, ease: "easeOut" }
      }}
      onClick={() => handlePresenterClick(presenter.slug)}
      layoutId={presenter._id}
    >
      {/* Background Image */}
      <div className={`relative w-full ${size === 'large' ? 'h-64 sm:h-72 md:h-80 lg:h-96' : size === 'small' ? 'h-16 sm:h-20 md:h-24 lg:h-28' : 'h-48 sm:h-56 md:h-64 lg:h-72'}`}>
        <Image
          src={presenter.image}
          alt={presenter.fullName}
          fill
          className="object-contain"
          onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/logo.svg'; }}
        />
        
        {/* Clear Glass Border Only */}
        <div className="absolute inset-0 border-2 border-white/30 rounded-3xl" />
        
        {/* Subtle Inner Highlight */}
        <div className="absolute inset-1 bg-gradient-to-br from-white/10 via-transparent to-transparent rounded-3xl" />
        
        {/* Radio Waves SVG - extending down from bottom */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-1/2">
          <Image
            src="/waves.svg"
            alt="Radio waves"
            width={400}
            height={60}
            className="w-full h-12 object-contain opacity-80"
          />
        </div>
        
        {/* Presenter Info with Glass Blur Effect */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <motion.div 
            className="relative overflow-hidden rounded-full px-3 py-2 backdrop-blur-md bg-black/20 border border-white/30"
            initial={false}
            animate={{ 
              background: [
                'rgba(0,0,0,0.2)',
                'rgba(59,130,246,0.3)',
                'rgba(0,0,0,0.2)'
              ]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <div className="text-center relative z-10">
              <h4 className={`font-normal text-white ${size === 'large' ? 'text-sm sm:text-base lg:text-lg' : size === 'small' ? 'text-xs' : 'text-xs sm:text-sm lg:text-base'} tracking-wide whitespace-nowrap drop-shadow-lg`}>
                {presenter.fullName}
              </h4>
            </div>
          </motion.div>
        </div>
        
      </div>
    </motion.div>
  );

  return (
    <MotionWrapper 
      direction="fade" 
      duration={2.0}
      delay={0.2}
      viewport={{ once: false, margin: "0px" }}
    >
      <section
        className="relative bg-white text-white overflow-hidden min-h-screen flex items-center py-8 md:py-16"
        aria-roledescription="carousel"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-contain bg-center bg-white opacity-30"
            style={{ backgroundImage: `url('/pattern.svg')` }}
          />
        </div>
        
        {/* Main Container */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <motion.div
            className="relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5 bg-gradient-to-br from-[#CDEBFF] via-[#E8F4FF] to-[#F0F8FF]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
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
            {/* Decorative Elements */}
            <div className="absolute left-0 top-0 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-urban-gold rounded-br-[200px] z-10" />
            <div className="absolute right-0 bottom-0 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-black rounded-tl-[200px] z-10" />
            
            {/* Floating geometric shapes */}
            <div className="absolute top-1/4 right-1/4 w-16 h-16 bg-urban-blue/20 rotate-45 rounded-lg animate-pulse" />
            <div className="absolute bottom-1/3 left-1/5 w-12 h-12 bg-urban-gold/30 rounded-full animate-bounce" style={{ animationDelay: '1s' }} />

            <AnimatePresence mode="wait">
              <motion.div 
                key={currentIndex}
                  className="relative z-30 grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8 lg:gap-12 p-4 sm:p-6 md:p-8 lg:p-12 min-h-[85vh] lg:min-h-[75vh] items-center lg:items-start"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                 {/* Content Column - 40% */}
                 <div className="lg:col-span-2 flex flex-col justify-between h-full items-center text-center lg:items-start lg:text-left space-y-4 lg:space-y-6 text-slate-900">
                  {/* Top Section - Tagline */}
                  <div className="flex flex-col items-center lg:items-start mt-6 md:mt-8">
                  {currentProgram.tagline && (
                      <motion.div 
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm text-urban-blue text-sm font-semibold shadow-sm w-fit"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <div className="w-2 h-2 bg-urban-gold rounded-full animate-pulse" />
                        {currentProgram.tagline}
                      </motion.div>
                    )}
                    </div>

                  {/* Middle Section - Title (Centered on mobile, Right on desktop) */}
                  <div className="flex-1 flex items-center justify-center lg:justify-start">
                    <motion.h1 
                      className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-urban-blue leading-tight px-4 lg:px-0 text-center lg:text-left"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                    {currentProgram.title}
                    </motion.h1>
                  </div>

                  {/* Bottom Section - Schedule */}
                  <div className="flex justify-center lg:justify-start">
                    {currentProgram.schedule && (
                      <motion.div 
                        className="flex justify-center lg:justify-start"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        <div className="flex items-center gap-3 bg-black text-white px-6 py-4 rounded-2xl shadow-xl">
                          <Calendar className="w-6 h-6 text-urban-gold flex-shrink-0" />
                          <div className="text-sm text-center lg:text-left">
                            <div className="font-bold text-lg">{formatScheduleDays(currentProgram.schedule.days)}</div>
                            <div className="opacity-80">{currentProgram.schedule.time}</div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                 </div>

                {/* Presenters Column - 60% */}
                <div className="lg:col-span-3 flex flex-col justify-center items-center lg:items-start">
                  {currentProgram.presenters && currentProgram.presenters.length > 0 && (
                    <motion.div 
                      className="space-y-6 md:space-y-8 w-full max-w-lg lg:max-w-none"
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4, duration: 0.8 }}
                    >
                      <div className="flex items-center gap-4 mb-6 md:mb-8 justify-center lg:justify-start">
                        <div className="w-8 md:w-10 h-1 bg-urban-gold rounded-full" />
                        <h3 className={`${inspiration.className} text-2xl md:text-3xl lg:text-4xl text-slate-800 font-light text-center lg:text-left`}>
                          Meet Your Hosts
                        </h3>
                      </div>
                      
                      {/* Presenter Display */}
                      <div className="relative overflow-visible">
                        {currentProgram.presenters.length > 2 ? (
                          /* Custom layout for 3+ presenters - smooth position switching */
                          <motion.div 
                            className="flex items-center justify-center gap-4"
                            layout
                          >
                             {(() => {
                               const displayPresenters = getDisplayPresenters(currentProgram.presenters);
                               // Check if displayPresenters is an object with the expected properties
                               if (!displayPresenters || typeof displayPresenters !== 'object' || Array.isArray(displayPresenters)) {
                                 return null;
                               }
                               
                               const { main, top1, top2 } = displayPresenters;
                               if (!main || !top1 || !top2) {
                                 return null;
                               }
                               
                               return (
                                 <>
                                   {/* Left small presenter */}
                                   <motion.div 
                                     key={`left-${top1._id}`}
                                     className="w-20 sm:w-24 md:w-28 lg:w-32"
                                     layout
                                     initial={false}
                                     animate={{ scale: 1, opacity: 1 }}
                                      transition={{ 
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 30,
                                        mass: 0.8,
                                        duration: 1.2
                                      }}
                                   >
                                     <PresenterCard presenter={top1} size="small" />
                                   </motion.div>
                                   
                                   {/* Middle normal-sized presenter */}
                                   <motion.div 
                                     key={`center-${main._id}`}
                                     className="flex-1 max-w-xs sm:max-w-sm"
                                     layout
                                     initial={false}
                                     animate={{ scale: 1, opacity: 1 }}
                                      transition={{ 
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 30,
                                        mass: 0.8,
                                        duration: 1.2
                                      }}
                                   >
                                     <PresenterCard presenter={main} />
                                   </motion.div>
                                   
                                   {/* Right small presenter */}
                                   <motion.div 
                                     key={`right-${top2._id}`}
                                     className="w-20 sm:w-24 md:w-28 lg:w-32"
                                     layout
                                     initial={false}
                                     animate={{ scale: 1, opacity: 1 }}
                                      transition={{ 
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 30,
                                        mass: 0.8,
                                        duration: 1.2
                                      }}
                                   >
                                     <PresenterCard presenter={top2} size="small" />
                                   </motion.div>
                                 </>
                               );
                             })()}
                          </motion.div>
                        ) : (
                          /* Static Grid for 1-2 presenters */
                          <div className={`${currentProgram.presenters.length === 1 ? 'flex justify-center' : 'grid grid-cols-2'} sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 md:gap-6`}>
                            {currentProgram.presenters.slice(0, 4).map((presenter) => (
                              <div key={presenter._id} className={currentProgram.presenters.length === 1 ? 'w-full max-w-xs' : ''}>
                                <PresenterCard 
                                  presenter={presenter}
                                />
                              </div>
                      ))}
                    </div>
                  )}
                      </div>
                      
                      {/* Show more presenters indicator */}
                      {currentProgram.presenters.length > 4 && (
                        <motion.div 
                          className="text-center"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1.2 }}
                        >
                          <span className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-urban-blue/10 text-urban-blue text-sm font-medium border border-urban-blue/20">
                            <Users className="w-5 h-5" />
                            +{currentProgram.presenters.length - 3} more presenter{currentProgram.presenters.length - 3 > 1 ? 's' : ''}
                          </span>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

             {/* Navigation Controls - Hidden on mobile */}
             {featuredPrograms.length > 1 && (
               <>
                 {/* Navigation Buttons - Hidden on mobile */}
                 <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 left-4 right-4 justify-between pointer-events-none z-40">
              <button
                onClick={prevSlide}
                     className="pointer-events-auto bg-white/90 hover:bg-white text-slate-900 p-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110 backdrop-blur-sm"
                aria-label="Previous program"
              >
                     <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                     className="pointer-events-auto bg-white/90 hover:bg-white text-slate-900 p-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110 backdrop-blur-sm"
                aria-label="Next program"
              >
                     <ChevronRight size={20} />
              </button>
            </div>

                          
                {/* Pagination Dots */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40">
                  <div className="flex items-center space-x-3 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full" role="tablist" aria-label="Featured programs">
                {featuredPrograms.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                        className={`transition-all duration-300 rounded-full ${
                      index === currentIndex
                            ? 'w-8 h-3 bg-urban-gold shadow-md'
                            : 'w-3 h-3 bg-white/50 hover:bg-white/70'
                    }`}
                    role="tab"
                    aria-selected={index === currentIndex}
                    aria-controls={`hero-slide-${index}`}
                        aria-label={`Go to program ${index + 1}: ${featuredPrograms[index].title}`}
                  />
                ))}
              </div>
            </div>

              </>
            )}
          </motion.div>
        </div>
      </section>
    </MotionWrapper>
  );
};

export default HomeHero;