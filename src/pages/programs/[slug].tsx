import React, { useState, useEffect } from "react";
import { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, Play, MapPin, Radio, Pause } from "lucide-react";
import SlugHero from "../../components/SlugHero";
import { programApi, Program, TeamMember } from "../../utils/api";
import { useAudio } from "../../contexts/AudioContext";
import { getCategoryLabel } from "../../utils/programUtils";
import { generateProgramSEO } from "../../utils/seoUtils";
import MotionWrapper from "../../components/MotionWrapper";
import StaggerContainer, { StaggerItem } from "../../components/StaggerContainer";

interface ShowPageProps {
  program: Program;
  presenters: TeamMember[];
}

export default function ShowPage({ program, presenters }: ShowPageProps) {
  const [isCurrentlyLive, setIsCurrentlyLive] = useState(false);
  // const [currentLiveProgram, setCurrentLiveProgram] = useState<Program | null>(null);
  const { isPlaying, isLoading, togglePlay } = useAudio();

  // Generate SEO data for this program
  const seoData = generateProgramSEO(program);

  useEffect(() => {
    const checkLiveStatus = async () => {
      try {
        const response = await programApi.getCurrentProgram();
        if (response.success && response.data) {
          // setCurrentLiveProgram(response.data);
          setIsCurrentlyLive(response.data._id === program._id);
        }
      } catch (err) {
        console.error('Error checking live status:', err);
      }
    };

    checkLiveStatus();
    const interval = setInterval(checkLiveStatus, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [program._id]);

  const handlePlayClick = async () => {
    await togglePlay();
  };
  
  // Category helpers centralized in utils

  return (
    <>
      {/* SEO Meta Tags */}
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <link rel="canonical" href={seoData.url} />
        
        {/* Open Graph */}
        <meta property="og:type" content={seoData.type} />
        <meta property="og:url" content={seoData.url} />
        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.description} />
        <meta property="og:image" content={seoData.image.startsWith('http') ? seoData.image : `https://urbanradiofm.com${seoData.image}`} />
        <meta property="og:image:secure_url" content={seoData.image.startsWith('http') ? seoData.image : `https://urbanradiofm.com${seoData.image}`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={seoData.title} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:site_name" content="Urban Radio" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={seoData.url} />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />
        <meta name="twitter:image" content={seoData.image.startsWith('http') ? seoData.image : `https://urbanradiofm.com${seoData.image}`} />
        <meta name="twitter:image:alt" content={seoData.title} />
        <meta name="twitter:site" content="@urbanradio106_7" />
        <meta name="twitter:creator" content="@urbanradio106_7" />
        
        {/* Article specific */}
        {seoData.section && <meta property="article:section" content={seoData.section} />}
        {seoData.tags?.map((tag, index) => (
          <meta key={index} property="article:tag" content={tag} />
        ))}
        
      </Head>

      {/* Hero Section */}
      <SlugHero
        title={program.title}
        subtitle={program.category}
        description={program.description}
        tagline={program.tagline}
        image={program.bannerImage || "/images/footer-logo.png"}
        imageAlt={`${program.title} banner`}
        backLink="/programs"
        backText="Back to Shows"
        imageAspect="video"
        category={program.category}
        schedule={program.schedule}
        isLive={program.isLive}
        isCurrentlyLive={isCurrentlyLive}
      />

      {/* Show Details */}
      <MotionWrapper direction="up" duration={1.5} viewport={{ once: false, margin: "-50px" }}>
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <motion.div 
                className="lg:col-span-2"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.h2 
                  className="text-3xl font-bold text-gray-900 mb-8"
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.0, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  About This Show
                </motion.h2>
                
                <motion.div 
                  className="prose prose-lg max-w-none"
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.0, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-gray-700 leading-relaxed mb-8">
                    {program.description}
                  </p>
                </motion.div>

                {/* Highlight Images */}
                {program.highlightImages && program.highlightImages.length > 0 && (
                  <motion.div 
                    className="mb-8"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Show Highlights</h3>
                    <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4" staggerDelay={0.2} viewport={{ once: false, margin: "-50px" }}>
                      {program.highlightImages.map((image, index) => (
                        <StaggerItem key={index} direction="up">
                          <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                            <Image
                              src={image}
                              alt={`${program.title} highlight ${index + 1}`}
                              width={400}
                              height={225}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = "/images/footer-logo.png";
                              }}
                            />
                          </div>
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </motion.div>
                )}

                {/* Tags */}
                {program.tags && program.tags.length > 0 && (
                  <motion.div 
                    className="mb-8"
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.0, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Show Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {program.tags.map((tag, index) => (
                        <motion.span
                          key={index}
                          className="bg-urban-blue/10 text-urban-blue px-3 py-1 rounded-full text-sm font-medium"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.6, delay: 1.2 + (index * 0.1), ease: [0.16, 1, 0.3, 1] }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>

              {/* Sidebar */}
              <motion.div 
                className="lg:col-span-1"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <StaggerContainer className="space-y-6" staggerDelay={0.2} viewport={{ once: false, margin: "-50px" }}>
                  {/* Schedule */}
                  <StaggerItem direction="up">
                    <div className="card p-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                        <Calendar size={20} className="mr-2" />
                        Schedule
                      </h3>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <Calendar size={16} className="text-urban-blue" />
                          <span className="text-gray-700">{program.schedule.days.join(', ')}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Clock size={16} className="text-urban-blue" />
                          <span className="text-gray-700">{program.schedule.time}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <MapPin size={16} className="text-urban-blue" />
                          <span className="text-gray-700">Urban Radio</span>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>

                  {/* Listen Now */}
                  <StaggerItem direction="up">
                    <div className={`card p-6 text-white ${
                      isCurrentlyLive 
                        ? 'bg-gradient-to-br from-red-600 to-red-700' 
                        : 'bg-gradient-to-br from-urban-blue to-urban-blue-dark'
                    }`}>
                      <h3 className="text-xl font-semibold mb-4">
                        {isCurrentlyLive ? 'Live Now' : 'Listen Now'}
                      </h3>
                      <p className="text-blue-100 mb-4">
                        {isCurrentlyLive 
                          ? `${program.title} is live right now! Tune in and enjoy the show.`
                          : `Tune in to ${program.title} during its scheduled time and enjoy great content!`
                        }
                      </p>
                      {isCurrentlyLive ? (
                        <motion.button 
                          onClick={handlePlayClick}
                          disabled={isLoading}
                          className={`btn-secondary w-full bg-white text-red-600 hover:bg-gray-100 transition-colors ${
                            isLoading ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          transition={{ duration: 0.2 }}
                        >
                          {isLoading ? (
                            <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin inline mr-2"></div>
                          ) : isPlaying ? (
                            <Pause className="inline mr-2" size={16} />
                          ) : (
                            <Play className="inline mr-2" size={16} />
                          )}
                          {isPlaying ? 'Pause Live Stream' : 'Listen Live Now'}
                        </motion.button>
                      ) : (
                        <div className="space-y-3">
                          <div className="text-sm text-blue-100">
                            <div className="flex items-center space-x-2 mb-2">
                              <Calendar size={14} />
                              <span>Next on: {program.schedule.days.join(', ')}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock size={14} />
                              <span>Time: {program.schedule.time}</span>
                            </div>
                          </div>
                          <motion.button 
                            onClick={handlePlayClick}
                            disabled={isLoading}
                            className={`btn-outline w-full border-white text-white hover:bg-white hover:text-urban-blue transition-colors ${
                              isLoading ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                          >
                            {isLoading ? (
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin inline mr-2"></div>
                            ) : isPlaying ? (
                              <Pause className="inline mr-2" size={16} />
                            ) : (
                              <Radio className="inline mr-2" size={16} />
                            )}
                            {isPlaying ? 'Pause Radio' : 'Listen to Urban Radio'}
                          </motion.button>
                        </div>
                      )}
                    </div>
                  </StaggerItem>

                  {/* Presenters */}
                  {presenters.length > 0 && (
                    <StaggerItem direction="up">
                      <div className="card p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                          <Users size={20} className="mr-2" />
                          Show Hosts
                        </h3>
                        <div className="space-y-4">
                          {presenters.map((presenter, index) => (
                            <motion.div
                              key={presenter._id}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.8, delay: 0.1 * index, ease: [0.16, 1, 0.3, 1] }}
                            >
                              <Link
                                href={`/team/${presenter.slug}`}
                                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                              >
                                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden">
                                  {presenter.image ? (
                                    <Image
                                      src={presenter.image}
                                      alt={presenter.fullName}
                                      width={48}
                                      height={48}
                                      className="w-full h-full object-cover"
                                      onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = "/images/footer-logo.png";
                                      }}
                                    />
                                  ) : (
                                    <span className="text-gray-500 text-sm">Photo</span>
                                  )}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="font-medium text-gray-900 truncate">{presenter.fullName}</div>
                                  <div className="text-sm text-gray-600 truncate">{presenter.role}</div>
                                </div>
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </StaggerItem>
                  )}

                  {/* Show Info */}
                  <StaggerItem direction="up">
                    <div className="card p-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Show Info</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Category:</span>
                          <span className="font-medium">{getCategoryLabel(program.category)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Status:</span>
                          <span className="font-medium">{program.isActive ? 'Active' : 'Inactive'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Live:</span>
                          <span className="font-medium">{program.isLive ? 'Yes' : 'No'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Created:</span>
                          <span className="font-medium">{new Date(program.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                </StaggerContainer>
              </motion.div>
            </div>
          </div>
        </section>
      </MotionWrapper>

      {/* Related Shows */}
      <MotionWrapper direction="up" duration={1.4} viewport={{ once: false, margin: "-50px" }}>
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2 
              className="text-3xl font-bold text-gray-900 mb-12 text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Other Shows You Might Like
            </motion.h2>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.2} viewport={{ once: false, margin: "-50px" }}>
              {/* This section will need to be updated to fetch related programs from the API */}
              {/* For now, it will show a placeholder or no related shows */}
              <StaggerItem direction="up">
                <div className="card p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">No Related Shows Found</h3>
                  <p className="text-gray-600">
                    We couldn&apos;t find any other shows in this category. Please check back later!
                  </p>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>
      </MotionWrapper>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    // Fetch all programs to generate paths
    const response = await programApi.getAllPrograms();
    
    if (!response.success) {
      console.error('Failed to fetch programs for static paths');
      return {
        paths: [],
        fallback: 'blocking'
      };
    }

    const paths = response.data.map((program) => ({
      params: { slug: program.slug }
    }));

    return {
      paths,
      fallback: 'blocking' // Generate new pages on-demand if not pre-built
    };
  } catch (error) {
    console.error('Error generating static paths:', error);
    return {
      paths: [],
      fallback: 'blocking'
    };
  }
};

export const getStaticProps: GetStaticProps<ShowPageProps> = async ({ params }) => {
  try {
    const { slug } = params as { slug: string };
    
    // Fetch program data
    const programResponse = await programApi.getProgramBySlug(slug);
    
    if (!programResponse.success) {
      return {
        notFound: true
      };
    }

    const program = programResponse.data;
    let presenters: TeamMember[] = [];

    // Fetch presenters for this program if they exist
    if (program.presenters && program.presenters.length > 0) {
      // The presenters are already embedded in the program data
      presenters = program.presenters;
    }

    return {
      props: {
        program,
        presenters
      }
      // No revalidate - will only update when manually triggered
    };
  } catch (error) {
    console.error('Error in getStaticProps:', error);
    return {
      notFound: true
    };
  }
};
