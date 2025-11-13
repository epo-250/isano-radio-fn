// src/utils/seoUtils.ts
import { Program, TeamMember } from "./api";

export interface SEOData {
  title: string;
  description: string;
  url: string;
  image: string;
  type?: string;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
}

const BASE_URL = "https://isanoradio.rw";

export function generateProgramSEO(program: Program): SEOData {
  const presenterNames =
    program.presenters
      ?.map(
        (p) => p.fullName || `${p.firstName || ""} ${p.lastName || ""}`.trim()
      )
      .filter((name) => name)
      .join(", ") || "Isano Radio Team";

  const schedule = program.schedule?.time ? ` (${program.schedule.time})` : "";

  const imageUrl =
    program.bannerImage ||
    (program.highlightImages && program.highlightImages.length > 0
      ? program.highlightImages[0]
      : null) ||
    "/images/footer-logo.png";

  return {
    title: `${program.title} | Isano Radio 92.0 FM`,
    description: `${
      program.description ||
      `Tune in to ${program.title} on Isano Radio 92.0 FM.`
    } Hosted by ${presenterNames}.${schedule}`,
    url: `${BASE_URL}/programs/${program.slug}`,
    image: imageUrl,
    type: "article",
    section: "Radio Programs",
    tags: [
      "Isano Radio",
      program.title,
      program.category,
      "Radio Program",
      "Live Radio",
      "Music",
      "Entertainment",
    ].filter(Boolean),
  };
}

export function generateTeamMemberSEO(member: TeamMember): SEOData {
  const role = member.role || "Team Member";
  const bio =
    member.bio || `Meet ${member.fullName}, ${role} at Isano Radio 92.0 FM.`;

  return {
    title: `${member.fullName} | ${role} | Isano Radio`,
    description: bio,
    url: `${BASE_URL}/team/${member.slug}`,
    image: member.image || "/images/footer-logo.png",
    type: "profile",
    section: "Team",
    tags: [
      "Isano Radio",
      member.fullName,
      role,
      "Team Member",
      "Radio Host",
      "DJ",
      "Presenter",
    ].filter(Boolean),
  };
}

export function generateHomePageSEO(): SEOData {
  return {
    title: "Isano Radio 92.0 FM - Rwanda's Original Voice of Isano Culture",
    description:
      "Isano Radio 92.0 FM brings you the best in music, news, and community content. Listen live, discover new artists, and stay connected with your community through our diverse programming.",
    url: BASE_URL,
    image: "/images/footer-logo.png",
    type: "website",
    tags: [
      "Isano Radio",
      "Music",
      "Community Radio",
      "Live Streaming",
      "Local News",
      "Entertainment",
      "Radio Station",
      "Music Discovery",
      "Community Events",
      "Rwanda",
      "Kigali",
      "Gisenyi",
    ],
  };
}
