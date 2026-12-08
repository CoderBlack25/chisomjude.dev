import {
  getGitHubContributions,
  getGitHubErrorResponse,
} from "../../lib/githubContributions.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  const GITHUB_USERNAME = process.env.GITHUB_USERNAME;
  const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

  if (!GITHUB_USERNAME || !GITHUB_TOKEN) {
    console.error(
      "Missing GitHub environment variables on Vercel: GITHUB_USERNAME or GITHUB_TOKEN is undefined.",
    );
    return res.status(500).json({
      error:
        "GitHub integration is not configured. Missing GITHUB_USERNAME or GITHUB_TOKEN in Vercel environment variables.",
    });
  }

  try {
    const data = await getGitHubContributions({
      username: GITHUB_USERNAME,
      token: GITHUB_TOKEN,
    });

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=300, stale-while-revalidate=60",
    );
    return res.status(200).json(data);
  } catch (error) {
    console.error("Contribution API error on Vercel:", error);

    const { status, error: message } = getGitHubErrorResponse(error);
    return res.status(status).json({ error: message });
  }
}
