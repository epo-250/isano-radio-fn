import React, { useState, useEffect } from "react";
import { GetStaticProps, GetStaticPaths } from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { TeamMemberSchema } from "../../components/StructuredData";
import { Mail, Phone, Calendar } from "lucide-react";
import TeamSlugHero from "../../components/TeamSlugHero";
import { teamApi, programApi, TeamMember, Program } from "../../utils/api";
import { generateTeamMemberSEO } from "../../utils/seoUtils";

interface TeamMemberPageProps {
  member: TeamMember;
  memberPrograms: Program[];
}

export default function TeamMemberPage({ member: initialMember, memberPrograms: initialPrograms }: TeamMemberPageProps) {
  const [member] = useState<TeamMember>(initialMember);
  const [memberPrograms] = useState<Program[]>(initialPrograms);

  const seoData = generateTeamMemberSEO(member);

  useEffect(() => {
    const checkLiveStatus = async () => {
      try {
        const response = await programApi.getCurrentProgram();
        if (response.success && response.data) {
          // Handle live status
        }
      } catch (err) {
        console.error('Error checking live status:', err);
      }
    };

    checkLiveStatus();
    const interval = setInterval(checkLiveStatus, 60000);
    return () => clearInterval(interval);
  }, []);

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
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <link rel="canonical" href={seoData.url} />
        <meta property="og:type" content={seoData.type} />
        <meta property="og:url" content={seoData.url} />
        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.description} />
        <meta property="og:image" content={seoData.image.startsWith('http') ? seoData.image : `https://urbanradiofm.com${seoData.image}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />
        <meta name="twitter:image" content={seoData.image.startsWith('http') ? seoData.image : `https://urbanradiofm.com${seoData.image}`} />
        {seoData.section && <meta property="profile:first_name" content={firstName} />}
      </Head>

      <TeamMemberSchema
        name={fullName}
        jobTitle={role}
        description={bio}
        image={image}
        url={`https://urbanradiofm.com/team/${memberSlug}`}
      />

      <TeamSlugHero
        title={fullName}
        subtitle={role}
        description={bio}
        image={image || "/images/footer-logo.png"}
        imageAlt={fullName}
        backLink="/team"
        backText="Back to Team"
        social={social as Record<string, string | undefined>}
      />

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="space-y-6">
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Contact</h3>
                
                <div className="space-y-4">
                  {email && (
                    <div>
                      <div className="flex items-center text-gray-600 mb-1">
                        <Mail size={16} className="mr-2" />
                        <span className="text-xs font-medium uppercase tracking-wide">Email</span>
                      </div>
                      <a href={`mailto:${email}`} className="text-gray-900 hover:text-isano-blue transition-colors">
                        {email}
                      </a>
                    </div>
                  )}

                  {phone && (
                    <div>
                      <div className="flex items-center text-gray-600 mb-1">
                        <Phone size={16} className="mr-2" />
                        <span className="text-xs font-medium uppercase tracking-wide">Phone</span>
                      </div>
                      <a href={`tel:${phone}`} className="text-gray-900 hover:text-isano-blue transition-colors">
                        {phone}
                      </a>
                    </div>
                  )}

                  {joinDate && (
                    <div>
                      <div className="flex items-center text-gray-600 mb-1">
                        <Calendar size={16} className="mr-2" />
                        <span className="text-xs font-medium uppercase tracking-wide">Joined</span>
                      </div>
                      <p className="text-gray-900">
                        {new Date(joinDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                      </p>
                    </div>
                  )}
                </div>

                {specialties && specialties.length > 0 && (
                  <div className="pt-6 border-t border-gray-200">
                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Specialties</h3>
                    <div className="flex flex-wrap gap-2">
                      {specialties.map((specialty, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-md"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {experience && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Experience</h3>
                  <p className="text-gray-700 leading-relaxed">{experience}</p>
                </div>
              )}

              {education && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Education</h3>
                  <p className="text-gray-700 leading-relaxed">{education}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      {memberPrograms.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Shows</h2>
              <p className="text-gray-600">{memberPrograms.length} program{memberPrograms.length !== 1 ? 's' : ''}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {memberPrograms.map((program) => (
                <Link key={program._id} href={`/programs/${program.slug}`}>
                  <div className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="relative h-48">
                      <Image
                        src={program.bannerImage || "/images/footer-logo.png"}
                        alt={program.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "/images/footer-logo.png";
                        }}
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-isano-blue transition-colors">
                        {program.title}
                      </h3>
                      {program.schedule && (
                        <p className="text-sm text-gray-600">
                          {program.schedule.days.join(', ')} • {program.schedule.time}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const response = await teamApi.getAllTeamMembers();
    
    if (!response.success) {
      return { paths: [], fallback: 'blocking' };
    }

    const { presenter, management, technical } = response.data;
    const allMembers = [
      ...(Array.isArray(presenter) ? presenter : []),
      ...(Array.isArray(management) ? management : []),
      ...(Array.isArray(technical) ? technical : [])
    ];
    
    const paths = allMembers.map((member) => ({
      params: { slug: member.slug }
    }));

    return { paths, fallback: 'blocking' };
  } catch (error) {
    console.error('Error generating static paths:', error);
    return { paths: [], fallback: 'blocking' };
  }
};

export const getStaticProps: GetStaticProps<TeamMemberPageProps> = async ({ params }) => {
  try {
    const { slug } = params as { slug: string };
    const memberResponse = await teamApi.getTeamMemberBySlug(slug);
    
    if (!memberResponse.success) {
      return { notFound: true };
    }

    const member = memberResponse.data;
    let memberPrograms: Program[] = [];
    
    const programsResponse = await programApi.getProgramsByPresenter(member._id);
    if (programsResponse.success && Array.isArray(programsResponse.data)) {
      memberPrograms = programsResponse.data;
    }

    return {
      props: { member, memberPrograms }
    };
  } catch (error) {
    console.error('Error in getStaticProps:', error);
    return { notFound: true };
  }
};
