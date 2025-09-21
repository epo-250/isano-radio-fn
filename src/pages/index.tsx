import React from "react";
import { GetStaticProps } from "next";
import HomeHero from "../components/HomeHero";
import ProgramSlider from "../components/ProgramSlider";
import FeaturedCards from "../components/FeaturedCards";
import { programApi, Program } from "../utils/api";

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

    // Filter and limit featured programs
    const featuredPrograms = featuredResponse.data
      .filter(program => program.isActive && program.isShow)
      .slice(0, 5);

    // Filter active programs for slider
    const activePrograms = activeResponse.data
      .filter(program => program.isActive && program.isLive && program.isShow);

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