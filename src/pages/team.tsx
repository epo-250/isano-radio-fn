import React, { useState } from "react";
import { GetStaticProps } from "next";
import { teamApi, TeamMember, TeamGroupedResponse } from "../utils/api";
import TeamCategoryCarousel from "../components/TeamCategoryCarousel";
import PageHero from "../components/PageHero";
import MotionWrapper from "../components/MotionWrapper";
import StaggerContainer, { StaggerItem } from "../components/StaggerContainer";
import { sortTeamMembersByCategoryAndDisplayOrder } from "../utils/teamUtils";

interface TeamPageProps {
  teamData: TeamGroupedResponse;
}

export default function Team({ teamData: initialTeamData }: TeamPageProps) {
  const [teamData] = useState<TeamGroupedResponse>(initialTeamData);

  const renderTeamSection = (members: TeamMember[], title: string) => (
    <StaggerItem key={title} direction="up">
      <TeamCategoryCarousel title={title} members={members} />
    </StaggerItem>
  );

  return (
    <>
      {/* Hero Section */}
      <PageHero
        title={
          <>
            Meet Our <span className="text-urban-gold">Amazing Team</span>
          </>
        }
        description="The talented professionals behind Urban Radio who bring you the best in music, news, and community content every day."
      />

      {/* Team Categories */}
      <MotionWrapper
        direction="up"
        duration={1.5}
        viewport={{ once: false, margin: "-50px" }}
      >
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <StaggerContainer className="space-y-16" staggerDelay={0.3}>
              {/* Presenters */}
              {teamData.presenter &&
                teamData.presenter.length > 0 &&
                renderTeamSection(teamData.presenter, "Presenters")}

              {/* Management */}
              {teamData.management &&
                teamData.management.length > 0 &&
                renderTeamSection(teamData.management, "Management")}

              {/* Technical Team */}
              {teamData.technical &&
                teamData.technical.length > 0 &&
                renderTeamSection(teamData.technical, "Technical Team")}
            </StaggerContainer>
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
