import React, { useState, useMemo } from "react";
import { GetStaticProps } from "next";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin, Youtube, ArrowRight } from "lucide-react";
import { teamApi, TeamMember, TeamGroupedResponse } from "../utils/api";
import PageHero from "../components/PageHero";
import MotionWrapper from "../components/MotionWrapper";
import { sortTeamMembersByCategoryAndDisplayOrder } from "../utils/teamUtils";

interface TeamPageProps {
  teamData: TeamGroupedResponse;
}

export default function Team({ teamData: initialTeamData }: TeamPageProps) {
  const [teamData] = useState<TeamGroupedResponse>(initialTeamData);
  const [hoveredMember, setHoveredMember] = useState<string | null>(null);

  // Combine all members with category labels
  const allMembers = useMemo(() => {
    const members: (TeamMember & { categoryLabel: string; categoryColor: string })[] = [];
    
    if (teamData.presenter) {
      members.push(...teamData.presenter.map(m => ({ 
        ...m, 
        categoryLabel: 'On Air',
        categoryColor: 'bg-gradient-to-br from-red-500 to-pink-600'
      })));
    }
    
    if (teamData.management) {
      members.push(...teamData.management.map(m => ({ 
        ...m, 
        categoryLabel: 'Leadership',
        categoryColor: 'bg-gradient-to-br from-isano-gold to-orange-500'
      })));
    }
    
    if (teamData.technical) {
      members.push(...teamData.technical.map(m => ({ 
        ...m, 
        categoryLabel: 'Technical',
        categoryColor: 'bg-gradient-to-br from-purple-500 to-indigo-600'
      })));
    }
    
    return members;
  }, [teamData]);

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'facebook': return <Facebook size={16} />;
      case 'x': return <Image src="/icons/x.svg" alt="X" width={16} height={16} className="social-icon-x" />;
      case 'instagram': return <Instagram size={16} />;
      case 'linkedin': return <Linkedin size={16} />;
      case 'youtube': return <Youtube size={16} />;
      default: return null;
    }
  };

  return (
    <>
      {/* Hero Section */}
      <PageHero
        title={
          <>
            Meet Our <span className="text-isano-gold">Amazing Team</span>
          </>
        }
        description="The talented professionals behind Isano Radio who bring you the best in music, news, and community content every day."
      />

      {/* Team Grid - Bento Box Style */}
      <MotionWrapper direction="up" duration={1.2} viewport={{ once: false, margin: "-100px" }}>
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Grid with varied sizes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-[200px]">
              {allMembers.map((member, index) => {
                const isHovered = hoveredMember === member._id;
                
                // Create dynamic grid patterns for variety
                let gridClass = ""; // Default
                if (index % 7 === 0) gridClass = "sm:col-span-2 sm:row-span-2"; // Large
                else if (index % 5 === 0) gridClass = "lg:col-span-2"; // Wide
                else if (index % 4 === 0) gridClass = "row-span-2"; // Tall

                return (
                  <motion.div
                    key={member._id}
                    className={`${gridClass} group`}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    onMouseEnter={() => setHoveredMember(member._id)}
                    onMouseLeave={() => setHoveredMember(null)}
                  >
                    <Link href={`/team/${member.slug}`}>
                      <motion.div
                        className="relative h-full rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 shadow-lg"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                      >
                        {/* Image */}
                        <Image
                          src={member.image || "/images/footer-logo.png"}
                          alt={member.fullName}
                          fill
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
                          sizes="(max-width: 768px) 100vw, 50vw"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = "/images/footer-logo.png";
                          }}
                        />

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        {/* Category Badge */}
                        <motion.div
                          className="absolute top-4 left-4"
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: index * 0.05 + 0.3 }}
                        >
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white ${member.categoryColor} shadow-lg`}>
                            {member.categoryLabel}
                          </span>
                        </motion.div>

                        {/* Content - Always Visible */}
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: index * 0.05 + 0.4 }}
                          >
                            <h3 className="text-lg font-bold text-white mb-1 leading-tight">
                              {member.fullName}
                            </h3>
                            <p className="text-xs text-blue-200 mb-3">{member.role}</p>

                            {/* Social Links - Shows on Hover */}
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ 
                                opacity: isHovered ? 1 : 0,
                                y: isHovered ? 0 : 10
                              }}
                              transition={{ duration: 0.3 }}
                              className="flex items-center gap-2"
                            >
                              {Object.entries(member.social || {}).map(([platform, url]) => {
                                if (!url) return null;
                                const normalizeUrl = (u: string) => (u.startsWith('http://') || u.startsWith('https://')) ? u : `https://${u}`;
                                return (
                                  <motion.a
                                    key={platform}
                                    href={normalizeUrl(url)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-white hover:text-gray-900 transition-all"
                                    onClick={(e) => e.stopPropagation()}
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    whileTap={{ scale: 0.95 }}
                                  >
                                    {getSocialIcon(platform)}
                                  </motion.a>
                                );
                              })}
                            </motion.div>

                            {/* View Profile Arrow */}
                            <motion.div
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ 
                                opacity: isHovered ? 1 : 0,
                                x: isHovered ? 0 : -10
                              }}
                              transition={{ duration: 0.3 }}
                              className="mt-3 inline-flex items-center gap-2 text-sm text-white font-medium"
                            >
                              <span>View Profile</span>
                              <ArrowRight size={16} />
                            </motion.div>
                          </motion.div>
                        </div>
                      </motion.div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </MotionWrapper>
    </>
  );
}

export const getStaticProps: GetStaticProps<TeamPageProps> = async () => {
  try {
    // Fetch team data at build time
    const response = await teamApi.getAllTeamMembers();

    if (!response.success) {
      console.error("Failed to fetch team data for static props");
      return {
        notFound: true,
      };
    }

    // Ensure all arrays exist and are arrays before returning, then sort by displayOrder
    const { presenter, management, technical } = response.data;

    const validatedData: TeamGroupedResponse = {
      presenter: Array.isArray(presenter) ? sortTeamMembersByCategoryAndDisplayOrder(presenter) : [],
      management: Array.isArray(management) ? sortTeamMembersByCategoryAndDisplayOrder(management) : [],
      technical: Array.isArray(technical) ? sortTeamMembersByCategoryAndDisplayOrder(technical) : [],
    };

    return {
      props: {
        teamData: validatedData,
      },
      // No revalidate - will only update when manually triggered from admin
    };
  } catch (err) {
    console.error("Error in getStaticProps:", err);
    return {
      notFound: true,
    };
  }
};
