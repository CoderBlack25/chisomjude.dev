import "dotenv/config";

import express from "express";
import { rateLimit } from "express-rate-limit";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";
import {
  getGitHubContributions,
  getGitHubErrorResponse,
} from "../lib/githubContributions.js";

const app = express();

const PORT = Number(process.env.PORT) || 3001;
const GITHUB_USERNAME = process.env.GITHUB_USERNAME;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

app.disable("x-powered-by");
app.use(express.json({ limit: "10kb" }));

// Limit requests to prevent unnecessary API usage.
const contributionsLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Too many requests. Please try again shortly.",
  },
});

/**
 * GET /api/github/contributions
 */
app.get("/api/github/contributions", contributionsLimiter, async (req, res) => {
  try {
    if (!GITHUB_USERNAME || !GITHUB_TOKEN) {
      console.error("Missing GitHub environment variables.");

      return res.status(500).json({
        error: "GitHub integration is not configured.",
      });
    }

    const data = await getGitHubContributions({
      username: GITHUB_USERNAME,
      token: GITHUB_TOKEN,
    });

    res.set("Cache-Control", "public, max-age=300");

    return res.json(data);
  } catch (error) {
    console.error("Contribution API error:", error);

    const { status, error: message } = getGitHubErrorResponse(error);
    return res.status(status).json({ error: message });
  }
});

// Serve the React production build when available.
const distPath = path.join(projectRoot, "dist");
const indexPath = path.join(distPath, "index.html");

if (existsSync(indexPath)) {
  app.use(express.static(distPath));

  // React SPA fallback.
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api/")) {
      return next();
    }

    return res.sendFile(indexPath);
  });
}

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
