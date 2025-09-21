import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, Clock, Play, Radio, Pause } from 'lucide-react';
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

  // Days/category helpers centralized in utils

  // Default to showing badges in all variants unless explicitly disabled
  const shouldShowCategory = typeof showCategoryBadge === 'boolean' ? showCategoryBadge : true;
  const shouldShowLive = typeof showLiveBadge === 'boolean' ? showLiveBadge : true;

  const getCardClasses = () => {
    const baseClasses = 'bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group m-2 p-3 flex flex-col';
    if (variant === 'slider') return `${baseClasses} hover:scale-105 ${className}`;
    // Removed colored borders for a cleaner, more professional look
    return `${baseClasses} ${className}`;
  };

  const getImageHeight = () => {
    switch (variant) {
      case 'compact': return 'h-24';
      case 'slider': return 'h-36';
      case 'showcase': return 'h-48';
      default: return 'h-36';
    }
  };

  const getContentPadding = () => {
    switch (variant) {
      case 'compact': return 'pt-2';
      case 'showcase': return 'pt-6';
      default: return 'pt-2';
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
      // Smooth viewport animation like FeaturedCards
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
      // Immediate animation for pagination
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

  // If it's a showcase variant with animation, wrap in Link
  const content = (
    <CardContainer className={getCardClasses()} {...containerProps}>
      {/* Decorative corner for showcase */}
      {variant === 'showcase' && (
        <motion.div 
          className="pointer-events-none absolute -top-0.5 -right-0.5 w-8 h-8 bg-urban-gold rounded-bl-2xl"
          style={{ transformOrigin: 'top right' }}
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />
      )}

      {/* Program Banner Image */}
      <div className={`relative ${getImageHeight()} bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl overflow-hidden`}>
        <Image
          src={program.bannerImage || "/images/footer-logo.png"}
          alt={program.title}
          width={400}
          height={300}
          className="w-full h-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/images/footer-logo.png";
          }}
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors duration-300"></div>
        
        {/* Category & Live in corners on image */}
        {badgesPlacement === 'corners' && (
          <>
            {shouldShowCategory && (
              <div className="absolute top-3 left-3">
                <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-white ${getCategoryColor(program.category)}`}>
                  {getCategoryLabel(program.category)}
                </span>
              </div>
            )}
            {shouldShowLive && (
              <div className="absolute top-3 right-3">
                {isCurrentlyLive ? (
                  <span className="inline-flex items-center gap-1 bg-red-600 text-white px-2.5 py-0.5 rounded-full text-[10px]">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> LIVE
                  </span>
                ) : (
                  program.isLive && (
                    <span className="inline-flex items-center bg-gray-600 text-white px-2.5 py-0.5 rounded-full text-[10px]">LIVE SHOW</span>
                  )
                )}
              </div>
            )}
          </>
        )}

        {/* Live Play Indicator (visual) */}
        {isCurrentlyLive && (
          <button
            onClick={handlePlayClick}
            disabled={isLoading}
            className={`absolute bottom-3 right-3 w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg hover:bg-red-700 transition-colors ${
              isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : isPlaying ? (
              <Pause size={18} />
            ) : (
              <Play size={18} />
            )}
          </button>
        )}

        {/* Showcase schedule semi-circle overlay (smaller text, no white border) */}
        {variant === 'showcase' && (
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-44 h-20 bg-urban-blue rounded-t-full shadow-lg flex flex-col items-center justify-center text-center">
            <div className="text-urban-gold text-xs font-semibold leading-tight">{formatScheduleDaysCompact(program.schedule.days)}</div>
            <div className="text-white text-sm font-bold leading-tight tracking-wide">{program.schedule.time}</div>
          </div>
        )}
      </div>

      {/* Program Content */}
      <motion.div 
        className={`${getContentPadding()} flex-1 flex flex-col justify-between min-h-[80px]`}
        whileHover={variant === 'showcase' ? { scale: 1.005 } : undefined}
        transition={{ duration: 0.2 }}
      >
        <h3 
          className={`font-bold mb-1 group-hover:text-urban-blue transition-colors ${
            variant === 'compact' ? 'text-base text-gray-900' : variant === 'showcase' ? 'text-xl text-urban-blue' : 'text-lg text-gray-900'
          } line-clamp-1 leading-tight`}
          title={program.title}
        >
          {program.title}
        </h3>

        {/* Category & Live below title when requested */}
        {badgesPlacement === 'belowTitle' && (shouldShowCategory || shouldShowLive) && (
          <div className="flex items-center gap-2 mb-1">
            {shouldShowCategory && (
              <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-semibold text-white ${getCategoryColor(program.category)}`}>
                {getCategoryLabel(program.category)}
              </span>
            )}
            {shouldShowLive && (
              isCurrentlyLive ? (
                <span className="inline-flex items-center gap-1 bg-red-600 text-white px-2 py-0.5 rounded-full text-[9px]">
                  <span className="w-1 h-1 bg-white rounded-full animate-pulse" /> LIVE
                </span>
              ) : (
                program.isLive && (
                  <span className="inline-flex items-center bg-gray-600 text-white px-2 py-0.5 rounded-full text-[9px]">LIVE SHOW</span>
                )
              )
            )}
          </div>
        )}
        
        {showPresenters && presenters.length > 0 && (
          <div 
            className="text-xs text-gray-600 mb-1 line-clamp-1 leading-tight"
            title={presenters.map(p => p.fullName).join(', ')}
          >
            {presenters.map(p => p.fullName).join(', ')}
          </div>
        )}

        {variant !== 'compact' && variant !== 'showcase' && (
          <>
            <p className="text-gray-600 mb-3 line-clamp-2 text-sm">{program.description}</p>
            <div className="flex items-center space-x-2 text-xs text-gray-500 mb-2">
              <Calendar size={12} />
              <span className="line-clamp-1" title={program.schedule.days.join(', ')}>{program.schedule.days.join(', ')}</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-500 mb-3">
              <Clock size={12} />
              <span className="line-clamp-1" title={program.schedule.time}>{program.schedule.time}</span>
            </div>
          </>
        )}

        {showTags && variant !== 'showcase' && program.tags && program.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {program.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs">{tag}</span>
            ))}
          </div>
        )}

        {variant !== 'showcase' && (
          <div className="flex space-x-2 mt-auto">
            <Link href={`/programs/${program.slug}`} className="flex-1 btn-primary text-center py-1.5 text-sm">View Details</Link>
            {isCurrentlyLive ? (
              <button 
                onClick={handlePlayClick}
                disabled={isLoading}
                className={`btn-secondary px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white transition-colors ${
                  isLoading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isLoading ? (
                  <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : isPlaying ? (
                  <Pause size={14} />
                ) : (
                  <Play size={14} />
                )}
              </button>
            ) : (
              <button className="btn-outline px-3 py-1.5 border-gray-300 text-gray-600 hover:bg-gray-50">
                <Radio size={14} />
              </button>
            )}
          </div>
        )}
      </motion.div>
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