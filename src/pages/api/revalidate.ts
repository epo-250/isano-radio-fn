import type { NextApiRequest, NextApiResponse } from "next";
import pathsToRevalidate from "../../utils/revalidationPaths";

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
    const { path: singlePath, teamSlugs } = req.body as { 
      path?: string; 
      teamSlugs?: string[] 
    };
    const only = req.query.only as string | undefined;

    let paths = pathsToRevalidate;

    if (singlePath) {
      paths = [singlePath];
    } else if (only) {
      paths = pathsToRevalidate.filter((p) => p.startsWith(`/${only}`));
    }

    // If teamSlugs are provided, add them to the paths
    if (teamSlugs && teamSlugs.length > 0) {
      const teamPaths = teamSlugs.map(slug => `/team/${slug}`);
      paths = [...paths, ...teamPaths];
    }

    const results: Result[] = [];
    for (const p of paths) {
      try {
        await res.revalidate(p);
        results.push({ path: p, revalidated: true });
      } catch (err: unknown) {
        results.push({
          path: p,
          revalidated: false,
          error: (err as Error).message || "Unknown error",
        });
      }
    }

    return res.status(200).json({ success: true, results });
  } catch (err: unknown) {
    return res
      .status(500)
      .json({ message: "Failed to revalidate", error: (err as Error).message });
  }
}
