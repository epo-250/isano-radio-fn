import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Program } from "../utils/api";
import ProgramCard from "./ProgramCard";
import MotionWrapper from "./MotionWrapper";
import StaggerContainer, { StaggerItem } from "./StaggerContainer";

interface ProgramSliderProps {
  activePrograms: Program[];
  currentLiveProgram: Program | null;
}

const ProgramSlider: React.FC<ProgramSliderProps> = ({ activePrograms, currentLiveProgram }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const itemsPerPage = 3;
  
  const totalPages = Math.ceil(activePrograms.length / itemsPerPage);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex + 1 >= totalPages ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex - 1 < 0 ? totalPages - 1 : prevIndex - 1
    );
  };

  // Pagination controls removed for now; dots are commented out

  const getCurrentPagePrograms = () => {
    const startIndex = currentIndex * itemsPerPage;
    return activePrograms.slice(startIndex, startIndex + itemsPerPage);
  };


  return (
    <MotionWrapper direction="up" duration={1.5} viewport={{ once: false, margin: "-100px" }}>
      <section className="py-20 bg-urban-gold">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
         {/* Mobile: vertical list of all shows */}
         <div className="md:hidden">
           <StaggerContainer className="grid grid-cols-1 gap-6" staggerDelay={0.25}>
             {activePrograms.map((program) => (
               <StaggerItem key={program._id}>
                 <ProgramCard
                   program={program}
                   currentLiveProgram={currentLiveProgram}
                   variant="showcase"
                 />
               </StaggerItem>
             ))}
           </StaggerContainer>
         </div>

         {/* Tablet/Desktop: paginated slider */}
         <div className="hidden md:block">
           <div className="relative">
             {/* Navigation Buttons (hidden on mobile by container) */}
             <button
               onClick={prevSlide}
               className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-200 backdrop-blur-sm"
               aria-label="Previous slide"
             >
               <ChevronLeft size={24} />
             </button>
             
             <button
               onClick={nextSlide}
               className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-200 backdrop-blur-sm"
               aria-label="Next slide"
             >
               <ChevronRight size={24} />
             </button>

             {/* Program Cards - Viewport animation on first load, pagination animation on navigation */}
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-16">
               {getCurrentPagePrograms().map((program, index) => (
                 <ProgramCard
                   key={`${currentIndex}-${program._id}`}
                   program={program}
                   currentLiveProgram={currentLiveProgram}
                   variant="showcase"
                   animationDelay={index * 0.2}
                   useViewportAnimation={!hasAnimated}
                   onAnimationComplete={index === 0 ? () => setHasAnimated(true) : undefined}
                 />
               ))}
             </div>
           </div>
         </div>
        </div>
      </section>
    </MotionWrapper>
  );
};

export default ProgramSlider;
