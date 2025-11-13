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
              <div className="inline-flex items-center gap-3 bg-isano-gold text-isano-blue px-6 py-3 rounded-full font-bold text-xl md:text-2xl mb-6 shadow-lg" style={{ fontFamily: 'Fredoka, Chewy, "Comic Sans MS", cursive', textShadow: '2px 2px 0px rgba(0,0,0,0.1)' }}>
                <Radio size={22} className="animate-pulse" />
                <span>92.0 FM</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight">
                ISANO
                <span className="block text-isano-gold">RADIO</span>
              </h1>

              <p className="text-xl lg:text-2xl text-blue-100 mb-8 leading-relaxed">
                Rwanda&apos;s premier radio station bringing you the best in music, news, and community content 24/7 from Gisenyi.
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
                      <div className="text-5xl lg:text-6xl font-bold text-isano-blue mb-0 leading-none" style={{ fontFamily: 'Fredoka, Chewy, "Comic Sans MS", cursive', letterSpacing: '0.02em', textShadow: '3px 3px 0px rgba(0,0,0,0.15), -2px -2px 0px rgba(255,255,255,0.4)' }}>92.0</div>
                      <div className="text-2xl lg:text-3xl font-bold text-isano-blue tracking-wide mt-1" style={{ fontFamily: 'Fredoka, Chewy, "Comic Sans MS", cursive', textShadow: '2px 2px 0px rgba(0,0,0,0.15)' }}>FM</div>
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

        {/* Animated Bottom Waves - Seamless Loop */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden h-32">
          {/* Wave 1 - Slowest - Back Layer */}
          <div className="absolute bottom-0 left-0 w-[200%] h-24">
            <svg 
              viewBox="0 0 2400 120" 
              preserveAspectRatio="none"
              className="w-full h-full fill-current text-white/10 animate-wave"
              style={{ 
                animationDuration: '20s',
              }}
            >
              <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z M1440,64L1488,69.3C1536,75,1632,85,1728,80C1824,75,1920,53,2016,48C2112,43,2208,53,2304,64C2400,75,2496,85,2592,80C2688,75,2784,53,2832,42.7L2880,32L2880,120L2832,120C2784,120,2688,120,2592,120C2496,120,2400,120,2304,120C2208,120,2112,120,2016,120C1920,120,1824,120,1728,120C1632,120,1536,120,1488,120L1440,120Z" />
            </svg>
          </div>
          
          {/* Wave 2 - Medium Speed - Middle Layer */}
          <div className="absolute bottom-0 left-0 w-[200%] h-20">
            <svg 
              viewBox="0 0 2400 120" 
              preserveAspectRatio="none"
              className="w-full h-full fill-current text-white/15 animate-wave"
              style={{ 
                animationDuration: '15s',
                animationDelay: '-5s'
              }}
            >
              <path d="M0,96L48,90.7C96,85,192,75,288,74.7C384,75,480,85,576,90.7C672,96,768,96,864,90.7C960,85,1056,75,1152,74.7C1248,75,1344,85,1392,90.7L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z M1440,96L1488,90.7C1536,85,1632,75,1728,74.7C1824,75,1920,85,2016,90.7C2112,96,2208,96,2304,90.7C2400,85,2496,75,2592,74.7C2688,75,2784,85,2832,90.7L2880,96L2880,120L2832,120C2784,120,2688,120,2592,120C2496,120,2400,120,2304,120C2208,120,2112,120,2016,120C1920,120,1824,120,1728,120C1632,120,1536,120,1488,120L1440,120Z" />
            </svg>
          </div>
          
          {/* Wave 3 - Fastest - Front Layer */}
          <div className="absolute bottom-0 left-0 w-[200%] h-16">
            <svg 
              viewBox="0 0 2400 120" 
              preserveAspectRatio="none"
              className="w-full h-full fill-current text-white/20 animate-wave"
              style={{ 
                animationDuration: '10s',
                animationDelay: '-2s'
              }}
            >
              <path d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z M1440,96L1488,112C1536,128,1632,160,1728,160C1824,160,1920,128,2016,112C2112,96,2208,96,2304,112C2400,128,2496,160,2592,160C2688,160,2784,128,2832,112L2880,96L2880,120L2832,120C2784,120,2688,120,2592,120C2496,120,2400,120,2304,120C2208,120,2112,120,2016,120C1920,120,1824,120,1728,120C1632,120,1536,120,1488,120L1440,120Z" />
          </svg>
          </div>
        </div>
      </section>
    </MotionWrapper>
  );
};

export default BrandingSection;