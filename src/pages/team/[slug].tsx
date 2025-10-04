import React, { useState, useEffect } from "react";
import { GetStaticProps, GetStaticPaths } from "next";
import Head from "next/head";
import { motion } from "framer-motion";
import { TeamMemberSchema } from "../../components/StructuredData";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook, Youtube } from "lucide-react";
import SlugHero from "../../components/SlugHero";
import { teamApi, programApi, TeamMember, Program } from "../../utils/api";
import { generateTeamMemberSEO } from "../../utils/seoUtils";
import ProgramCard from "../../components/ProgramCard";
import MotionWrapper from "../../components/MotionWrapper";
import StaggerContainer, { StaggerItem } from "../../components/StaggerContainer";

interface TeamMemberPageProps {
  member: TeamMember;
  memberPrograms: Program[];
}

export default function TeamMemberPage({ member: initialMember, memberPrograms: initialPrograms }: TeamMemberPageProps) {
  const [member] = useState<TeamMember>(initialMember);
  const [memberPrograms] = useState<Program[]>(initialPrograms);

  // Generate SEO data for this team member
  const seoData = generateTeamMemberSEO(member);

  // No need for periodic updates - data will be updated via manual revalidation
  // The component will receive fresh data when the page is revalidated

  useEffect(() => {
    const checkLiveStatus = async () => {
      try {
        const response = await programApi.getCurrentProgram();
        if (response.success && response.data) {
          // setCurrentLiveProgram(response.data);
        }
      } catch (err) {
        console.error('Error checking live status:', err);
      }
    };

    checkLiveStatus();
    const interval = setInterval(checkLiveStatus, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  // At this point, member is guaranteed to exist and have all required properties
  // We can safely destructure the values we need (optional fields with defaults)
  const { 
    fullName, 
    role, 
    bio, 
    image, 
    slug: memberSlug, 
    experience = '', 
    education = '', 
    specialties = [], 
    email = '', 
    phone = '', 
    joinDate = '', 
    social = {}, 
    firstName 
  } = member;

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
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={seoData.title} />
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
        
        {/* Profile specific */}
        {seoData.section && <meta property="profile:first_name" content={firstName} />}
        {seoData.tags?.map((tag, index) => (
          <meta key={index} property="profile:tag" content={tag} />
        ))}
      </Head>

      {/* SEO Structured Data */}
      <TeamMemberSchema
        name={fullName}
        jobTitle={role}
        description={bio}
        image={image}
        url={`https://urbanradiofm.com/team/${memberSlug}`}
      />

      {/* Hero Section */}
      <SlugHero
        title={fullName}
        subtitle={role}
        description={bio}
        image={image || "/images/footer-logo.png"}
        imageAlt={fullName}
        backLink="/team"
        backText="Back to Team"
        imageAspect="square"
      />

      {/* Member Details */}
      <MotionWrapper direction="up" duration={1.5} viewport={{ once: false, margin: "-50px" }}>
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <motion.div 
                className="lg:col-span-2"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.h2 
                  className="text-3xl font-bold text-gray-900 mb-8"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.0, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  About {fullName}
                </motion.h2>
                
                <StaggerContainer className="space-y-8" staggerDelay={0.2} viewport={{ once: false, margin: "-50px" }}>
                  {experience && (
                    <StaggerItem direction="up">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">Experience</h3>
                        <p className="text-gray-600">{experience}</p>
                      </div>
                    </StaggerItem>
                  )}
                  
                  {education && (
                    <StaggerItem direction="up">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">Education</h3>
                        <p className="text-gray-600">{education}</p>
                      </div>
                    </StaggerItem>
                  )}
                  
                  {specialties && specialties.length > 0 && (
                    <StaggerItem direction="up">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">Specialties</h3>
                        <div className="flex flex-wrap gap-2">
                          {specialties.map((specialty, index) => (
                            <span
                              key={index}
                              className="bg-urban-gold/10 text-urban-gold px-3 py-1 rounded-full text-sm font-medium"
                            >
                              {specialty}
                            </span>
                          ))}
                        </div>
                      </div>
                    </StaggerItem>
                  )}
                </StaggerContainer>
              </motion.div>

              {/* Sidebar */}
              <motion.div 
                className="lg:col-span-1"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="bg-gray-50 rounded-2xl p-6 sticky top-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Contact Information</h3>
                  
                  <div className="space-y-4">
                    {email && (
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-urban-blue" />
                        <a 
                          href={`mailto:${email}`}
                          className="text-gray-700 hover:text-urban-blue transition-colors"
                        >
                          {email}
                        </a>
                      </div>
                    )}
                    
                    {phone && (
                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-urban-blue" />
                        <a 
                          href={`tel:${phone}`}
                          className="text-gray-700 hover:text-urban-blue transition-colors"
                        >
                          {phone}
                        </a>
                      </div>
                    )}
                    
                    {joinDate && (
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-urban-blue" />
                        <span className="text-gray-700">
                          Joined {new Date(joinDate).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long' 
                          })}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Social Media Links */}
                  {social && Object.values(social).some(link => link && link.length > 0) && (
                    <div className="mt-8">
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Follow {firstName}</h4>
                      <div className="flex gap-3">
                        {Object.entries(social).map(([platform, url], index) => {
                          if (!url) return null;
                          
                          const getIcon = (platform: string) => {
                            switch (platform) {
                              case 'facebook': return <Facebook size={16} />;
                              case 'x': return <span className="text-xs font-bold">𝕏</span>;
                              case 'instagram': return <Instagram size={16} />;
                              case 'linkedin': return <Linkedin size={16} />;
                              case 'youtube': return <Youtube size={16} />;
                              default: return null;
                            }
                          };
                          
                          return (
                            <motion.a
                              key={platform}
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-urban-blue text-white p-2 rounded-full hover:bg-urban-blue-dark transition-colors"
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.6, delay: 0.1 * index, ease: [0.16, 1, 0.3, 1] }}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              {getIcon(platform)}
                            </motion.a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </MotionWrapper>

      {/* Member's Programs */}
      {memberPrograms.length > 0 && (
        <MotionWrapper direction="up" duration={1.4} viewport={{ once: false, margin: "-50px" }}>
          <section className="py-20 bg-gray-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.h2 
                className="text-3xl font-bold text-gray-900 mb-12 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {fullName}&apos;s Shows
              </motion.h2>
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.2} viewport={{ once: false, margin: "-50px" }}>
                {memberPrograms.map((program) => (
                  <StaggerItem key={program._id} direction="up">
                    <ProgramCard
                      program={program}
                      currentLiveProgram={null}
                      variant="compact"
                      showTags={false}
                    />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </section>
        </MotionWrapper>
      )}
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    // Fetch all team members to generate paths
    const response = await teamApi.getAllTeamMembers();
    
    if (!response.success) {
      console.error('Failed to fetch team members for static paths');
      return {
        paths: [],
        fallback: 'blocking'
      };
    }

    const { presenter, management, technical } = response.data;
    
    // Ensure all arrays exist and are arrays before spreading
    const presenterArray = Array.isArray(presenter) ? presenter : [];
    const managementArray = Array.isArray(management) ? management : [];
    const technicalArray = Array.isArray(technical) ? technical : [];
    
    const allMembers = [...presenterArray, ...managementArray, ...technicalArray];
    
    const paths = allMembers.map((member) => ({
      params: { slug: member.slug }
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

export const getStaticProps: GetStaticProps<TeamMemberPageProps> = async ({ params }) => {
  try {
    const { slug } = params as { slug: string };
    
    // Fetch team member data
    const memberResponse = await teamApi.getTeamMemberBySlug(slug);
    
    if (!memberResponse.success) {
      return {
        notFound: true
      };
    }

    const member = memberResponse.data;
    let memberPrograms: Program[] = [];

    // Fetch programs for this member if they have any
    if (member.programs && member.programs.length > 0) {
      const programsResponse = await programApi.getProgramsByPresenter(member._id);
      if (programsResponse.success) {
        memberPrograms = programsResponse.data;
      }
    }

    return {
      props: {
        member,
        memberPrograms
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