import React from "react";
import { GetStaticProps } from "next";
import HomeHero from "../components/HomeHero";
import BrandingSection from "../components/BrandingSection";
import ProgramSlider from "../components/ProgramSlider";
import FeaturedCards from "../components/FeaturedCards";
import { programApi, Program } from "../utils/api";
import { sortProgramsByDisplayOrder } from "../utils/programUtils";

interface HomePageProps {
  featuredPrograms: Program[];
  activePrograms: Program[];
  currentLiveProgram: Program | null;
}

export default function Home({ 
  featuredPrograms, 
  activePrograms, 
  currentLiveProgram 
}: HomePageProps) {
  return (
    <>
      {/* Home Hero Carousel */}
      <HomeHero 
        featuredPrograms={featuredPrograms}
        currentLiveProgram={currentLiveProgram}
      />

      {/* Always Visible Branding Section */}
      <BrandingSection />
   
      {/* Featured Programs Slider */}
      <ProgramSlider 
        activePrograms={activePrograms}
        currentLiveProgram={currentLiveProgram}
      />

      {/* Featured Cards Section */}
      <FeaturedCards />
    </>
  );
}

export const getStaticProps: GetStaticProps<HomePageProps> = async () => {
  try {
    // Fetch featured programs for hero (active shows)
    const featuredResponse = await programApi.getShowPrograms();
    
    // Fetch active programs for slider
    const activeResponse = await programApi.getActivePrograms();
    
    // Fetch current live program
    const currentResponse = await programApi.getCurrentProgram();
    
    if (!featuredResponse.success || !activeResponse.success) {
      console.error('Failed to fetch programs data for static props');
      return {
        notFound: true
      };
    }

    // Filter and limit featured programs, then sort by displayOrder
    const featuredPrograms = sortProgramsByDisplayOrder(
      featuredResponse.data
        .filter(program => program.isActive && program.isShow)
        .slice(0, 5)
    );

    // Filter active programs for slider, then sort by displayOrder
    const activePrograms = sortProgramsByDisplayOrder(
      activeResponse.data
        .filter(program => program.isActive && program.isLive && program.isShow)
    );

    return {
      props: {
        featuredPrograms,
        activePrograms,
        currentLiveProgram: currentResponse.success ? currentResponse.data : null
      }
      // No revalidate - will only update when manually triggered from admin
    };
  } catch (error) {
    console.error('Error in getStaticProps:', error);
    return {
      notFound: true
    };
  }
}; 