import type { NextApiRequest, NextApiResponse } from "next";
import { teamApi } from "../../../utils/api";

type Result = { path: string; revalidated: boolean; error?: string };
type Payload = { success: boolean; results: Result[] };

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Payload | { message: string; error?: string }>
) {
  const secret = req.query.secret;
  if (secret !== process.env.REVALIDATE_TOKEN) {
    return res.status(401).json({ message: "Invalid token" });
  }

  try {
    const { memberSlug, revalidateAll } = req.body as { 
      memberSlug?: string; 
      revalidateAll?: boolean 
    };

    const paths: string[] = ["/team"]; // Always revalidate main team page

    // If revalidateAll is true, fetch all team members and revalidate their slug pages
    if (revalidateAll) {
      try {
        const response = await teamApi.getAllTeamMembers();
        if (response.success) {
          const { presenter, management, technical } = response.data;
          
          // Ensure all arrays exist and are arrays before spreading
          const presenterArray = Array.isArray(presenter) ? presenter : [];
          const managementArray = Array.isArray(management) ? management : [];
          const technicalArray = Array.isArray(technical) ? technical : [];
          
          const allMembers = [...presenterArray, ...managementArray, ...technicalArray];
          
          // Add all team member slug paths
          allMembers.forEach(member => {
            paths.push(`/team/${member.slug}`);
          });
        }
      } catch (error) {
        console.error('Error fetching team members for revalidation:', error);
      }
    }
    // If specific memberSlug is provided, revalidate that page
    else if (memberSlug) {
      paths.push(`/team/${memberSlug}`);
    }

    const results: Result[] = [];
    for (const path of paths) {
      try {
        await res.revalidate(path);
        results.push({ path, revalidated: true });
      } catch (err: unknown) {
        results.push({
          path,
          revalidated: false,
          error: (err as Error).message || "Unknown error",
        });
      }
    }

    return res.status(200).json({ success: true, results });
  } catch (err: unknown) {
    return res
      .status(500)
      .json({ message: "Failed to revalidate team pages", error: (err as Error).message });
  }
}

