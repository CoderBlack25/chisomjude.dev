const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";

// Cache successful responses for five minutes.
const CACHE_TTL = 5 * 60 * 1000;
const cache = new Map();

const CONTRIBUTIONS_QUERY = `
  query (
    $login: String!
    $from: DateTime!
    $to: DateTime!
  ) {
    user(login: $login) {
      login
      name
      url

      contributionsCollection(
        from: $from
        to: $to
      ) {
        contributionCalendar {
          totalContributions

          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
              weekday
            }
          }
        }
      }
    }
  }
`;

export class GitHubApiError extends Error {
  constructor(message, status = 502) {
    super(message);
    this.name = "GitHubApiError";
    this.status = status;
  }
}

/**
 * Returns an ISO date-time range covering the last 365 days,
 * including today.
 */
export function getDateRange(referenceDate = new Date()) {
  const end = new Date(
    Date.UTC(
      referenceDate.getUTCFullYear(),
      referenceDate.getUTCMonth(),
      referenceDate.getUTCDate(),
      23,
      59,
      59,
    ),
  );

  const start = new Date(end);

  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - 364);

  return {
    from: start.toISOString(),
    to: end.toISOString(),
  };
}

/**
 * Fetches and validates contribution data from GitHub's GraphQL API.
 */
async function fetchContributions({ username, token }) {
  const { from, to } = getDateRange();

  const response = await fetch(GITHUB_GRAPHQL_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/vnd.github+json",
    },
    body: JSON.stringify({
      query: CONTRIBUTIONS_QUERY,
      variables: {
        login: username,
        from,
        to,
      },
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    console.error(
      `GitHub API HTTP error: ${response.status} ${response.statusText}`,
    );

    if (response.status === 401 || response.status === 403) {
      throw new GitHubApiError(
        "GitHub authentication failed or the API limit was reached.",
        502,
      );
    }

    throw new GitHubApiError(
      `GitHub API returned HTTP ${response.status}.`,
      response.status,
    );
  }

  const result = await response.json();

  if (result.errors?.length) {
    console.error("GitHub GraphQL errors:", result.errors);

    if (result.errors.some((error) => error.type === "NOT_FOUND")) {
      throw new GitHubApiError("GitHub user was not found.", 404);
    }

    throw new GitHubApiError("Unable to retrieve GitHub contributions.", 502);
  }

  const user = result.data?.user;

  if (!user) {
    throw new GitHubApiError("GitHub user was not found.", 404);
  }

  const calendar = user.contributionsCollection?.contributionCalendar;

  if (!calendar) {
    throw new GitHubApiError(
      "GitHub did not return contribution calendar data.",
      502,
    );
  }

  return {
    user: {
      login: user.login,
      name: user.name,
      profileUrl: user.url,
    },
    totalContributions: calendar.totalContributions,
    weeks: calendar.weeks,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Returns GitHub contribution data for a user, using an in-memory 5-minute cache.
 */
export async function getGitHubContributions({ username, token }) {
  const cacheKey = username.toLowerCase();
  const cached = cache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  const data = await fetchContributions({ username, token });

  cache.set(cacheKey, {
    data,
    timestamp: Date.now(),
  });

  return data;
}

/**
 * Maps an error thrown while fetching GitHub contributions to an HTTP status and message.
 */
export function getGitHubErrorResponse(error) {
  if (error?.name === "TimeoutError" || error?.name === "AbortError") {
    return {
      status: 504,
      error: "GitHub took too long to respond. Please try again.",
    };
  }

  if (error instanceof GitHubApiError) {
    return {
      status: error.status,
      error: error.message,
    };
  }

  return {
    status: 502,
    error: "Unable to retrieve GitHub contributions.",
  };
}
