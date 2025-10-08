import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, Clock, Play, Radio, Pause, Volume2, Mic } from 'lucide-react';
import { Program } from '../utils/api';
import { useAudio } from '../contexts/AudioContext';
import { getCategoryColor, getCategoryLabel, formatScheduleDaysCompact } from '../utils/programUtils';

interface ProgramCardProps {
  program: Program;
  currentLiveProgram?: Program | null;
  variant?: 'default' | 'slider' | 'compact' | 'showcase';
  showTags?: boolean;
  showPresenters?: boolean;
  className?: string;
  showCategoryBadge?: boolean;
  showLiveBadge?: boolean;
  badgesPlacement?: 'corners' | 'belowTitle';
  animationDelay?: number;
  useViewportAnimation?: boolean;
  onAnimationComplete?: () => void;
}

const ProgramCard: React.FC<ProgramCardProps> = ({
  program,
  currentLiveProgram,
  variant = 'default',
  showTags = true,
  showPresenters = true,
  className = '',
  showCategoryBadge,
  showLiveBadge,
  badgesPlacement = 'corners',
  animationDelay = 0,
  useViewportAnimation = false,
  onAnimationComplete,
}) => {
  const presenters = program.presenters || [];
  const isCurrentlyLive = currentLiveProgram?._id === program._id;
  const { isPlaying, isLoading, togglePlay } = useAudio();

  // Default to showing badges in all variants unless explicitly disabled
  const shouldShowCategory = typeof showCategoryBadge === 'boolean' ? showCategoryBadge : true;
  const shouldShowLive = typeof showLiveBadge === 'boolean' ? showLiveBadge : true;

  const getCardClasses = () => {
    const baseClasses = 'relative rounded-3xl overflow-hidden transition-all duration-500 group cursor-pointer h-full flex flex-col';
    
    if (variant === 'showcase') {
      return `${baseClasses} bg-white/20 backdrop-blur-2xl border border-white/30 shadow-2xl hover:shadow-3xl hover:scale-[1.02] ${className}`;
    }
    
    return `${baseClasses} bg-white/15 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl hover:scale-[1.01] ${className}`;
  };

  const getImageHeight = () => {
    switch (variant) {
      case 'compact': return 'h-32';
      case 'slider': return 'h-48';
      case 'showcase': return 'h-64';
      default: return 'h-48';
    }
  };

  const getContentPadding = () => {
    switch (variant) {
      case 'compact': return 'p-4';
      case 'showcase': return 'p-6';
      default: return 'p-5';
    }
  };

  const handlePlayClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isCurrentlyLive) {
      await togglePlay();
    }
  };

  // Determine if we should animate this card
  const shouldAnimate = (animationDelay !== undefined && animationDelay >= 0) || useViewportAnimation;
  
  // Create animated or static container based on need
  const CardContainer: React.ElementType = shouldAnimate 
    ? motion.div 
    : (variant === 'showcase' ? Link : 'div');
    
  // Configure animation properties based on type
  const getAnimationProps = () => {
    if (!shouldAnimate) return {};
    
    if (useViewportAnimation) {
      return {
        initial: { opacity: 0, y: 50 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-100px" },
        whileHover: variant === 'showcase' ? { scale: 1.02 } : undefined,
        transition: { 
          duration: 1.2, 
          delay: animationDelay,
          ease: [0.16, 1, 0.3, 1],
          hover: { duration: 0.2 }
        },
        onAnimationComplete: animationDelay === 0 ? onAnimationComplete : undefined
      };
    } else {
      return {
        initial: { opacity: 0, y: 40 },
        animate: { opacity: 1, y: 0 },
        whileHover: variant === 'showcase' ? { scale: 1.02 } : undefined,
        transition: { 
          duration: 0.8, 
          delay: animationDelay,
          ease: [0.16, 1, 0.3, 1],
          hover: { duration: 0.2 }
        }
      };
    }
  };
    
  const containerProps = variant === 'showcase' && !shouldAnimate 
    ? { href: `/programs/${program.slug}` } 
    : shouldAnimate 
      ? getAnimationProps()
      : {};

  const content = (
    <CardContainer className={getCardClasses()} {...containerProps}>
      {/* Radio Wave Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Subtle wave patterns */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-isano-gold/10 to-transparent rounded-full animate-pulse" 
             style={{ animationDuration: '4s' }} />
        <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-gradient-to-br from-isano-blue/10 to-transparent rounded-full animate-pulse" 
             style={{ animationDuration: '5s', animationDelay: '1s' }} />
        
        {/* Radio frequency lines */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-isano-gold/20 to-transparent animate-pulse" 
             style={{ animationDuration: '6s' }} />
      </div>

      {/* Program Banner Image */}
      <div className={`relative ${getImageHeight()} overflow-hidden bg-gradient-to-br from-isano-blue/20 to-isano-blue-dark/20`}>
        <Image
          src={program.bannerImage || "/images/footer-logo.png"}
          alt={program.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/images/footer-logo.png";
          }}
        />
        
        {/* Glass overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Radio Station Effects */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Signal strength indicator */}
          <div className="absolute top-4 right-4 flex flex-col items-end gap-0.5">
            <div className="w-1 bg-isano-gold/60 rounded-full animate-pulse" style={{ height: '6px', animationDelay: '0s' }} />
            <div className="w-1 bg-isano-gold/80 rounded-full animate-pulse" style={{ height: '8px', animationDelay: '0.2s' }} />
            <div className="w-1 bg-isano-gold/100 rounded-full animate-pulse" style={{ height: '10px', animationDelay: '0.4s' }} />
          </div>

          {/* Radio dial */}
          <div className="absolute bottom-4 right-4 w-10 h-10 border-2 border-white/30 rounded-full flex items-center justify-center">
            <div className="w-1 h-3 bg-white rounded-full transform rotate-12 animate-pulse" />
            <div className="absolute inset-0 border border-white/20 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
          </div>
        </div>
        
        {/* Category & Live badges */}
        {badgesPlacement === 'corners' && (
          <>
            {shouldShowCategory && (
              <div className="absolute top-4 left-4">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white backdrop-blur-sm ${getCategoryColor(program.category)}`}>
                  {getCategoryLabel(program.category)}
                </span>
              </div>
            )}
            {shouldShowLive && (
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
                {isCurrentlyLive ? (
                  <span className="inline-flex items-center gap-2 bg-red-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold">
                    <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    LIVE NOW
                  </span>
                ) : (
                  program.isLive && (
                    <span className="inline-flex items-center bg-gray-600/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold">
                      LIVE SHOW
                    </span>
                  )
                )}
              </div>
            )}
          </>
        )}

        {/* Live Play Button */}
        {isCurrentlyLive && (
          <button
            onClick={handlePlayClick}
            disabled={isLoading}
            className={`absolute bottom-4 left-4 w-12 h-12 rounded-full bg-red-500/90 backdrop-blur-sm text-white flex items-center justify-center shadow-2xl hover:bg-red-600 transition-all duration-300 hover:scale-110 ${
              isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : isPlaying ? (
              <Pause size={20} />
            ) : (
              <Play size={20} fill="currentColor" />
            )}
          </button>
        )}
      </div>

      {/* Program Content */}
      <div className={`${getContentPadding()} relative z-10 flex-1 flex flex-col`}>
        {/* Title */}
        <h3 
          className={`font-bold mb-3 group-hover:text-isano-blue transition-colors ${
            variant === 'compact' ? 'text-lg text-gray-800' : 
            variant === 'showcase' ? 'text-2xl text-gray-800' : 
            'text-xl text-gray-800'
          } line-clamp-2 leading-tight`}
          title={program.title}
        >
          {program.title}
        </h3>

        {/* Category & Live below title */}
        {badgesPlacement === 'belowTitle' && (shouldShowCategory || shouldShowLive) && (
          <div className="flex items-center gap-2 mb-3">
            {shouldShowCategory && (
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white ${getCategoryColor(program.category)}`}>
                {getCategoryLabel(program.category)}
              </span>
            )}
            {shouldShowLive && (
              isCurrentlyLive ? (
                <span className="inline-flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  LIVE NOW
                </span>
              ) : (
                program.isLive && (
                  <span className="inline-flex items-center bg-gray-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                    LIVE SHOW
                  </span>
                )
              )
            )}
          </div>
        )}
        
        {/* Presenters */}
        {showPresenters && presenters.length > 0 && (
          <div className="flex items-center gap-2 mb-3">
            <Mic size={16} className="text-isano-gold" />
          <div 
              className="text-sm text-gray-600 line-clamp-1 leading-tight"
            title={presenters.map(p => p.fullName).join(', ')}
          >
            {presenters.map(p => p.fullName).join(', ')}
          </div>
          </div>
        )}

        {/* Description */}
        {variant !== 'compact' && (
          <p className="text-gray-600 mb-4 line-clamp-2 text-sm leading-relaxed">
            {program.description}
          </p>
        )}

        {/* Schedule Info */}
        {variant !== 'compact' && program.schedule && (
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar size={14} className="text-isano-gold" />
              <span className="line-clamp-1" title={formatScheduleDaysCompact(program.schedule.days)}>
                {formatScheduleDaysCompact(program.schedule.days)}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock size={14} className="text-isano-gold" />
              <span className="line-clamp-1" title={program.schedule.time}>
                {program.schedule.time}
              </span>
            </div>
            </div>
        )}

        {/* Tags */}
        {showTags && variant !== 'showcase' && program.tags && program.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {program.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="bg-white/30 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        {variant !== 'showcase' && (
          <div className="flex gap-3 mt-auto pt-2">
            <Link 
              href={`/programs/${program.slug}`} 
              className="flex-1 bg-isano-blue hover:bg-isano-blue-dark text-white font-bold py-3 px-4 rounded-xl text-center transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-isano-blue focus:ring-opacity-50"
            >
              View Details
            </Link>
            {isCurrentlyLive ? (
              <button 
                onClick={handlePlayClick}
                disabled={isLoading}
                className={`bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center ${
                  isLoading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : isPlaying ? (
                  <Pause size={18} />
                ) : (
                  <Play size={18} fill="currentColor" />
                )}
              </button>
            ) : (
              <button className="bg-white/30 backdrop-blur-sm hover:bg-white/40 text-gray-700 px-4 py-3 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center">
                <Radio size={18} />
              </button>
            )}
          </div>
        )}

        {/* Showcase variant - Full card clickable */}
        {variant === 'showcase' && (
          <div className="flex items-center justify-between mt-auto pt-2">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Volume2 size={16} className="text-isano-gold" />
              <span>Click to explore</span>
            </div>
            <div className="w-8 h-8 bg-isano-gold/20 rounded-full flex items-center justify-center">
              <Play size={16} className="text-isano-gold" />
            </div>
          </div>
        )}
      </div>
    </CardContainer>
  );

  // For animated showcase variants, wrap with Link
  if (shouldAnimate && variant === 'showcase') {
    return (
      <Link href={`/programs/${program.slug}`}>
        {content}
      </Link>
    );
  }

  return content;
};

export default ProgramCard;
