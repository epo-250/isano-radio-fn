import type { NextApiRequest, NextApiResponse } from "next";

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
    const paths: string[] = [
      "/", // Home page
      "/team", // Team page (since hero shows current programs)
      "/programs" // Programs page (since slider shows programs)
    ];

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
      .json({ message: "Failed to revalidate home page", error: (err as Error).message });
  }
}
