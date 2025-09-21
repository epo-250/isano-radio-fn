import type { NextApiRequest, NextApiResponse } from "next";
import { programApi } from "../../../utils/api";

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
    const { programSlug, revalidateAll } = req.body as { 
      programSlug?: string; 
      revalidateAll?: boolean 
    };

    const paths: string[] = ["/programs"]; // Always revalidate main programs page

    // If revalidateAll is true, fetch all programs and revalidate their slug pages
    if (revalidateAll) {
      try {
        const response = await programApi.getAllPrograms();
        if (response.success) {
          // Add all program slug paths
          response.data.forEach(program => {
            paths.push(`/programs/${program.slug}`);
          });
        }
      } catch (error) {
        console.error('Error fetching programs for revalidation:', error);
      }
    }
    // If specific programSlug is provided, revalidate that page
    else if (programSlug) {
      paths.push(`/programs/${programSlug}`);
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
      .json({ message: "Failed to revalidate program pages", error: (err as Error).message });
  }
}

