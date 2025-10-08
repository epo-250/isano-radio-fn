import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { ChevronLeft, ChevronRight, Radio, Play, Clock, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Program } from "../utils/api";
import { formatScheduleDays } from "../utils/programUtils";
import MotionWrapper from "./MotionWrapper";

interface HomeHeroProps {
  featuredPrograms: Program[];
  currentLiveProgram: Program | null;
}

const HomeHero: React.FC<HomeHeroProps> = ({ featuredPrograms }) => {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);
  
  // Auto-advance carousel
  useEffect(() => {
    if (featuredPrograms.length <= 1) return;
    const timer = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredPrograms.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [featuredPrograms.length]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredPrograms.length);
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

  if (featuredPrograms.length === 0) {
    return (
      <section className="relative bg-black text-white h-[90vh] flex items-center justify-center">
          <div className="text-center">
          <h1 className="text-6xl font-bold mb-4">ISANO RADIO 92.0 FM</h1>
          <p className="text-2xl text-gray-400">Rwanda&apos;s Voice</p>
        </div>
      </section>
    );
  }

  const currentProgram = featuredPrograms[currentIndex];
  const presenters = currentProgram.presenters || [];

  return (
    <MotionWrapper direction="fade" duration={1}>
      <section
        className="relative bg-gradient-to-br from-blue-50 via-white to-blue-100 h-[90vh] overflow-hidden"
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
            <AnimatePresence mode="wait">
              <motion.div 
                key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="h-full relative"
          >
            {/* Background Image with Overlay */}
            {currentProgram.bannerImage && (
              <div className="absolute inset-0">
                <Image
                  src={currentProgram.bannerImage}
                  alt={currentProgram.title}
                  fill
                  className="object-cover opacity-30 blur-[2px]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-white/50 to-white/70" />
              </div>
            )}

            {/* Content Container */}
            <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                
                {/* Left Content - 7 columns */}
                <div className="lg:col-span-7 space-y-4">
                  
                  {/* Top Badge */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="inline-flex items-center gap-2 bg-isano-gold text-white px-3 py-1.5 rounded-lg font-bold text-sm shadow-lg">
                      <Radio size={16} />
                      <span>92.0 FM</span>
                    </div>
                    {currentProgram.category && (
                      <div className="px-3 py-1.5 bg-white/70 backdrop-blur-sm text-isano-blue rounded-lg text-xs font-semibold border border-isano-blue/20 shadow-lg">
                        {currentProgram.category}
                      </div>
                    )}
                  </div>

                  {/* Program Title */}
                  <div>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-isano-blue leading-tight mb-2">
                      {currentProgram.title}
                    </h1>
                  {currentProgram.tagline && (
                      <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">
                        {currentProgram.tagline}
                      </p>
                    )}
                  </div>

                  {/* Schedule Info Cards */}
                    {currentProgram.schedule && (
                    <div className="flex flex-wrap gap-3">
                      <div className="bg-white/70 backdrop-blur-md border border-isano-blue/20 rounded-lg px-4 py-2 shadow-lg">
                        <div className="flex items-center gap-2 text-isano-gold mb-0.5">
                          <Calendar size={14} />
                          <span className="text-xs font-semibold">Schedule</span>
                        </div>
                        <div className="text-isano-blue font-bold text-sm">
                          {formatScheduleDays(currentProgram.schedule.days)}
                        </div>
                      </div>
                      <div className="bg-white/70 backdrop-blur-md border border-isano-blue/20 rounded-lg px-4 py-2 shadow-lg">
                        <div className="flex items-center gap-2 text-isano-gold mb-0.5">
                          <Clock size={14} />
                          <span className="text-xs font-semibold">Time</span>
                        </div>
                        <div className="text-isano-blue font-bold">
                          {currentProgram.schedule.time}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Presenters Section */}
                  {presenters.length > 0 && (
                    <div>
                      <div className="text-gray-600 text-xs uppercase tracking-wider mb-2">
                        Hosted by
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {presenters.slice(0, 3).map((presenter) => (
                          <button
                            key={presenter._id}
                            onClick={() => handlePresenterClick(presenter.slug)}
                            className="group flex items-center gap-2 bg-white/70 backdrop-blur-md hover:bg-white/90 border border-isano-blue/20 hover:border-isano-gold rounded-lg px-3 py-1.5 transition-all shadow-lg"
                          >
                            <div className="relative w-7 h-7 rounded-full overflow-hidden ring-2 ring-isano-gold/50">
                              <Image
                                src={presenter.image}
                                alt={presenter.fullName}
                                fill
                                className="object-contain"
                              />
                            </div>
                            <span className="text-isano-blue text-sm font-semibold group-hover:text-isano-gold transition-colors">
                              {presenter.fullName}
                            </span>
                          </button>
                        ))}
                        {presenters.length > 3 && (
                          <div className="flex items-center px-3 py-1.5 text-gray-600 text-sm">
                            +{presenters.length - 3} more
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* CTA Button and Counter */}
                  <div className="flex items-center gap-4">
                    <button className="inline-flex items-center gap-2 bg-isano-gold hover:bg-isano-gold-dark text-white font-bold px-6 py-3 rounded-full transition-all duration-300 group shadow-xl shadow-isano-gold/30 hover:shadow-isano-gold/50 hover:scale-105">
                      <Play size={18} fill="currentColor" />
                      <span>Listen Live</span>
                    </button>

                    {/* Progress Counter */}
                    {featuredPrograms.length > 1 && (
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-isano-blue">{String(currentIndex + 1).padStart(2, '0')}</span>
                        <div className="h-8 w-px bg-isano-blue/30" />
                        <span className="text-lg text-gray-600">{String(featuredPrograms.length).padStart(2, '0')}</span>
                        </div>
                    )}
                  </div>
                 </div>

                {/* Right Content - Presenters Grid - 5 columns */}
                <div className="hidden lg:flex lg:col-span-5 h-full items-center justify-end py-6">
                  {presenters.length > 0 && (
                    <div className="w-full max-w-sm h-full max-h-[calc(90vh-6rem)]">
                      
                      {/* Single Presenter */}
                      {presenters.length === 1 && (
                          <motion.div 
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.6 }}
                          className="relative cursor-pointer group h-full"
                          onClick={() => handlePresenterClick(presenters[0].slug)}
                        >
                          <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-white/25 backdrop-blur-2xl border border-white/30" 
                               style={{
                                 background: 'linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.25) 100%)',
                                 boxShadow: '0 8px 32px rgba(30, 58, 138, 0.4), inset 0 1px 0 rgba(255,255,255,0.6), inset 0 -1px 0 rgba(0,0,0,0.2)'
                               }}>
                            
                            {/* Radio Broadcasting Waves */}
                            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                              {/* Outer Broadcasting Ring */}
                              <div className="absolute inset-0 rounded-2xl border-2 border-isano-gold/20 animate-pulse" style={{ animationDuration: '2s' }} />
                              <div className="absolute inset-2 rounded-2xl border border-isano-blue/15 animate-pulse" style={{ animationDuration: '3s', animationDelay: '0.5s' }} />
                              
                              {/* Radio Frequency Lines */}
                              <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-isano-gold/30 to-transparent animate-pulse" style={{ animationDuration: '4s' }} />
                              <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-isano-blue/20 to-transparent animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
                              <div className="absolute top-2/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-isano-gold/25 to-transparent animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }} />
                            </div>

                            {/* Dynamic Sound Visualization */}
                            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-2">
                              {/* Left Speaker */}
                              <div className="flex flex-col items-center gap-1">
                                <div className="w-1 bg-isano-gold rounded-full animate-bounce" style={{ height: '8px', animationDelay: '0s', animationDuration: '1.5s' }} />
                                <div className="w-1 bg-isano-gold/80 rounded-full animate-bounce" style={{ height: '12px', animationDelay: '0.2s', animationDuration: '1.3s' }} />
                                <div className="w-1 bg-isano-gold/60 rounded-full animate-bounce" style={{ height: '6px', animationDelay: '0.4s', animationDuration: '1.7s' }} />
                              </div>
                              
                              {/* Center Wave */}
                              <div className="w-8 h-8 border-2 border-isano-gold/40 rounded-full animate-spin" style={{ animationDuration: '8s' }}>
                                <div className="w-4 h-4 border border-isano-gold/60 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-ping" />
                              </div>
                              
                              {/* Right Speaker */}
                              <div className="flex flex-col items-center gap-1">
                                <div className="w-1 bg-isano-gold rounded-full animate-bounce" style={{ height: '6px', animationDelay: '0.1s', animationDuration: '1.6s' }} />
                                <div className="w-1 bg-isano-gold/80 rounded-full animate-bounce" style={{ height: '10px', animationDelay: '0.3s', animationDuration: '1.4s' }} />
                                <div className="w-1 bg-isano-gold/60 rounded-full animate-bounce" style={{ height: '8px', animationDelay: '0.5s', animationDuration: '1.8s' }} />
                              </div>
                            </div>

                            {/* Radio Dial Effect */}
                            <div className="absolute top-4 right-4 w-12 h-12 border-2 border-isano-gold/30 rounded-full flex items-center justify-center">
                              <div className="w-1 h-4 bg-isano-gold rounded-full transform rotate-45 origin-bottom animate-pulse" />
                              <div className="absolute inset-0 border border-isano-gold/20 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
                            </div>

                            <Image
                              src={presenters[0].image}
                              alt={presenters[0].fullName}
                              fill
                              className="object-contain object-bottom group-hover:scale-110 transition-transform duration-700"
                              priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent" />
                          </div>
                                   </motion.div>
                      )}
                                   
                      {/* Two Presenters */}
                      {presenters.length === 2 && (
                        <div className="grid grid-cols-2 gap-3 h-full">
                          {presenters.map((presenter, idx) => (
                                   <motion.div 
                              key={presenter._id}
                              initial={{ opacity: 0, x: idx === 0 ? -50 : 50 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.6, delay: idx * 0.15 }}
                              className="relative cursor-pointer group"
                              onClick={() => handlePresenterClick(presenter.slug)}
                            >
                              <div className="relative w-full h-full rounded-xl overflow-hidden shadow-xl bg-white/25 backdrop-blur-2xl transition-all border border-white/30" 
                                   style={{
                                     background: 'linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.25) 100%)',
                                     boxShadow: '0 6px 24px rgba(30, 58, 138, 0.4), inset 0 1px 0 rgba(255,255,255,0.6), inset 0 -1px 0 rgba(0,0,0,0.2)'
                                   }}>
                                
                                {/* Radio Station Effects */}
                                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                                  {/* Signal Strength Indicator */}
                                  <div className="absolute top-2 right-2 flex flex-col items-end gap-0.5">
                                    <div className="w-1 bg-isano-gold/60 rounded-full animate-pulse" style={{ height: '4px', animationDelay: `${idx * 0.3}s` }} />
                                    <div className="w-1 bg-isano-gold/80 rounded-full animate-pulse" style={{ height: '6px', animationDelay: `${idx * 0.3 + 0.1}s` }} />
                                    <div className="w-1 bg-isano-gold/100 rounded-full animate-pulse" style={{ height: '8px', animationDelay: `${idx * 0.3 + 0.2}s` }} />
                                  </div>

                                  {/* Radio Waves */}
                                  <div className={`absolute w-12 h-12 border border-isano-gold/20 rounded-full animate-ping ${idx % 2 === 0 ? 'top-1 right-1' : 'bottom-1 left-1'}`} 
                                       style={{ animationDuration: `${2 + idx * 0.5}s` }} />
                                  <div className={`absolute w-8 h-8 border border-isano-blue/15 rounded-full animate-ping ${idx % 2 === 0 ? 'top-2 right-2' : 'bottom-2 left-2'}`} 
                                       style={{ animationDuration: `${3 + idx * 0.3}s`, animationDelay: '0.5s' }} />
                                </div>


                                {/* Sound Level Meter */}
                                <div className="absolute bottom-2 left-2 flex items-end gap-0.5">
                                  <div className="w-0.5 bg-gradient-to-t from-red-500/60 to-red-500/100 rounded-full animate-pulse" style={{ height: '8px', animationDelay: `${idx * 0.2}s` }} />
                                  <div className="w-0.5 bg-gradient-to-t from-yellow-500/60 to-yellow-500/100 rounded-full animate-pulse" style={{ height: '12px', animationDelay: `${idx * 0.2 + 0.1}s` }} />
                                  <div className="w-0.5 bg-gradient-to-t from-isano-gold/60 to-isano-gold/100 rounded-full animate-pulse" style={{ height: '16px', animationDelay: `${idx * 0.2 + 0.2}s` }} />
                                </div>

                                <Image
                                  src={presenter.image}
                                  alt={presenter.fullName}
                                  fill
                                  className="object-contain object-bottom group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent" />
                              </div>
                            </motion.div>
                      ))}
                    </div>
                  )}

                      {/* Three or More Presenters */}
                      {presenters.length >= 3 && (
                        <div className="grid grid-cols-2 gap-3 h-full">
                          {presenters.slice(0, 4).map((presenter, idx) => (
                        <motion.div 
                              key={presenter._id}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.5, delay: idx * 0.1 }}
                              className="relative cursor-pointer group"
                              onClick={() => handlePresenterClick(presenter.slug)}
                            >
                              <div className="relative w-full h-full rounded-xl overflow-hidden shadow-xl bg-white/25 backdrop-blur-2xl transition-all border border-white/30" 
                                   style={{
                                     background: 'linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.25) 100%)',
                                     boxShadow: '0 6px 24px rgba(30, 58, 138, 0.4), inset 0 1px 0 rgba(255,255,255,0.6), inset 0 -1px 0 rgba(0,0,0,0.2)'
                                   }}>
                                <Image
                                  src={presenter.image}
                                  alt={presenter.fullName}
                                  fill
                                  className="object-contain object-bottom group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent" />
                                {idx === 3 && presenters.length > 4 && (
                                  <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center">
                                    <span className="text-white text-2xl font-black">
                                      +{presenters.length - 4}
                          </span>
                                  </div>
                                )}
                              </div>
                        </motion.div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
                </div>
              </motion.div>
            </AnimatePresence>

        {/* Navigation Controls */}
             {featuredPrograms.length > 1 && (
               <>
            {/* Arrows - Bottom Center */}
              <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-4 z-40">
              <button
                onClick={prevSlide}
                  className="bg-white/70 backdrop-blur-md hover:bg-isano-gold text-isano-blue hover:text-white border border-isano-blue/20 p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                  aria-label="Previous"
              >
                     <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                  className="bg-white/70 backdrop-blur-md hover:bg-isano-gold text-isano-blue hover:text-white border border-isano-blue/20 p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                  aria-label="Next"
              >
                     <ChevronRight size={20} />
              </button>
            </div>

            {/* Dots Navigation */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 lg:left-auto lg:right-8 lg:translate-x-0 flex gap-2 z-40">
                {featuredPrograms.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                        className={`transition-all duration-300 rounded-full ${
                      index === currentIndex
                      ? 'w-10 h-2.5 bg-isano-gold'
                      : 'w-6 h-2.5 bg-white/30 hover:bg-white/50'
                    }`}
                  aria-label={`Go to program ${index + 1}`}
                  />
                ))}
            </div>
              </>
            )}
      </section>
    </MotionWrapper>
  );
};

export default HomeHero;