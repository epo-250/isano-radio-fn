import React from "react";
import { Radio, Play, Volume2 } from "lucide-react";
import MotionWrapper from "./MotionWrapper";

const BrandingSection: React.FC = () => {
  return (
    <MotionWrapper direction="up" duration={1.2} viewport={{ once: false, margin: "-100px" }}>
      <section className="py-20 sm:py-24 bg-gradient-to-br from-isano-blue to-isano-blue-dark relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-32 h-32 bg-isano-gold rounded-full blur-2xl" />
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-full blur-2xl" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-isano-gold rounded-full blur-3xl opacity-20" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left Side - Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-isano-gold text-isano-blue px-4 py-2 rounded-full font-bold text-sm mb-6">
                <Radio size={16} />
                <span>92.0 FM</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight">
                ISANO
                <span className="block text-isano-gold">RADIO</span>
              </h1>

              <p className="text-xl lg:text-2xl text-blue-100 mb-8 leading-relaxed">
                Rwanda&apos;s premier radio station bringing you the best in music, news, and community content 24/7 from Kigali.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="inline-flex items-center gap-2 bg-isano-gold hover:bg-isano-gold-dark text-isano-blue font-bold px-8 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105">
                  <Play size={20} />
                  Listen Live
                </button>
                <button className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white hover:bg-white hover:text-isano-blue font-bold px-8 py-4 rounded-2xl transition-all duration-300">
                  <Volume2 size={20} />
                  Our Shows
                </button>
              </div>
            </div>

            {/* Right Side - Visual */}
            <div className="relative">
              <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-white/20">
                {/* Radio Visual */}
                <div className="relative mx-auto w-64 h-64 lg:w-80 lg:h-80">
                  {/* Outer Ring */}
                  <div className="absolute inset-0 rounded-full border-4 border-white/30 animate-spin" style={{ animationDuration: '20s' }}>
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-isano-gold rounded-full" />
                  </div>
                  
                  {/* Middle Ring */}
                  <div className="absolute inset-4 rounded-full border-2 border-white/20 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}>
                    <div className="absolute -top-1 right-0 w-2 h-2 bg-white rounded-full" />
                      </div>
                  
                  {/* Inner Circle */}
                  <div className="absolute inset-8 rounded-full bg-gradient-to-br from-isano-gold to-isano-gold-dark flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl lg:text-4xl font-bold text-isano-blue mb-2">92.0</div>
                      <div className="text-sm lg:text-base font-semibold text-isano-blue">FM</div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-isano-gold rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                <div className="absolute bottom-8 left-4 w-6 h-6 bg-white rounded-full animate-bounce" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/2 -left-4 w-4 h-4 bg-isano-gold rounded-full animate-pulse" />
                <div className="absolute top-1/4 -right-4 w-3 h-3 bg-white rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-white">500K+</div>
                  <div className="text-sm text-blue-100">Listeners</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-white">24/7</div>
                  <div className="text-sm text-blue-100">On Air</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-white">2024</div>
                  <div className="text-sm text-blue-100">Launch</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1200 120" className="w-full h-20 fill-current text-white/20">
            <path d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" />
          </svg>
        </div>
      </section>
    </MotionWrapper>
  );
};

export default BrandingSection;