import { NextResponse } from "next/server";

const GITHUB_USERNAME = "sparkpzch";
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const REVALIDATE_SECONDS = 1800;

const GRAPHQL_QUERY = `
query ($username: String!) {
  user(login: $username) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
            contributionLevel
          }
        }
      }
    }
    repositories(privacy: PUBLIC) {
      totalCount
    }
    privateRepos: repositories(privacy: PRIVATE) {
      totalCount
    }
    followers {
      totalCount
    }
    following {
      totalCount
    }
    createdAt
  }
}
`;

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface GitHubPayload {
  user: {
    public_repos: number;
    private_repos: number;
    total_repos: number;
    followers: number;
    following: number;
    created_at: string;
  };
  contributions: {
    total: number;
    days: ContributionDay[];
  };
}

/** GitHub refused the token (expired, revoked, or missing scopes). */
class GitHubAccessError extends Error {}

const LEVELS: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fetchViaGraphQL(token: string): Promise<GitHubPayload> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: GRAPHQL_QUERY,
      variables: { username: GITHUB_USERNAME },
    }),
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (res.status === 401 || res.status === 403) {
    throw new GitHubAccessError(`GitHub rejected GITHUB_TOKEN (${res.status})`);
  }
  if (!res.ok) throw new Error(`GitHub GraphQL error: ${res.status}`);

  const json = await res.json();
  if (json.errors) throw new Error(json.errors[0]?.message ?? "GraphQL error");

  const user = json.data.user;
  const calendar = user.contributionsCollection.contributionCalendar;
  const days: ContributionDay[] = calendar.weeks.flatMap(
    (week: {
      contributionDays: {
        date: string;
        contributionCount: number;
        contributionLevel: string;
      }[];
    }) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: LEVELS[day.contributionLevel] ?? 0,
      })),
  );

  return {
    user: {
      public_repos: user.repositories.totalCount,
      private_repos: user.privateRepos.totalCount,
      total_repos: user.repositories.totalCount + user.privateRepos.totalCount,
      followers: user.followers.totalCount,
      following: user.following.totalCount,
      created_at: user.createdAt,
    },
    contributions: { total: calendar.totalContributions, days },
  };
}

const PUBLIC_HEADERS = { "User-Agent": `${GITHUB_USERNAME}-portfolio` };

async function fetchPublicProfile() {
  const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
    headers: { ...PUBLIC_HEADERS, Accept: "application/vnd.github+json" },
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) throw new Error(`GitHub REST error: ${res.status}`);
  return (await res.json()) as {
    public_repos: number;
    followers: number;
    following: number;
    created_at: string;
  };
}

async function fetchPublicContributions() {
  const res = await fetch(
    `https://github.com/users/${GITHUB_USERNAME}/contributions`,
    {
      headers: { ...PUBLIC_HEADERS, Accept: "text/html" },
      next: { revalidate: REVALIDATE_SECONDS },
    },
  );
  if (!res.ok) throw new Error(`GitHub contributions page error: ${res.status}`);
  return parseContributionCalendar(await res.text());
}

/** Parses the public calendar fragment GitHub serves for profile pages; day counts live in sibling tooltips. */
function parseContributionCalendar(html: string): GitHubPayload["contributions"] {
  const toNumber = (value: string) => Number(value.replace(/,/g, ""));

  const countsByCell = new Map<string, number>();
  for (const [, cellId, label] of html.matchAll(
    /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g,
  )) {
    const match = label.match(/^([\d,]+) contributions?/);
    countsByCell.set(cellId, match ? toNumber(match[1]) : 0);
  }

  const days: ContributionDay[] = [];
  for (const [tag] of html.matchAll(
    /<td\b[^>]*\bContributionCalendar-day\b[^>]*>/g,
  )) {
    const date = tag.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    const level = tag.match(/\bdata-level="(\d)"/)?.[1];
    const cellId = tag.match(/\bid="([^"]+)"/)?.[1];
    if (!date || level === undefined) continue;
    days.push({
      date,
      level: Number(level),
      count: cellId ? (countsByCell.get(cellId) ?? 0) : 0,
    });
  }

  if (days.length === 0) {
    throw new Error("Could not parse the GitHub contribution calendar");
  }
  days.sort((a, b) => a.date.localeCompare(b.date));

  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
  const total = totalMatch
    ? toNumber(totalMatch[1])
    : days.reduce((sum, day) => sum + day.count, 0);

  return { total, days };
}

async function fetchPublicData(): Promise<GitHubPayload> {
  const [profile, contributions] = await Promise.all([
    fetchPublicProfile(),
    fetchPublicContributions(),
  ]);
  return {
    user: {
      public_repos: profile.public_repos,
      private_repos: 0,
      total_repos: profile.public_repos,
      followers: profile.followers,
      following: profile.following,
      created_at: profile.created_at,
    },
    contributions,
  };
}

export async function GET() {
  if (GITHUB_TOKEN) {
    try {
      return NextResponse.json(await fetchViaGraphQL(GITHUB_TOKEN));
    } catch (error) {
      if (error instanceof GitHubAccessError) {
        console.warn(
          `${error.message}; serving public GitHub data instead. Regenerate the token to restore private repo counts.`,
        );
      } else {
        console.error("GitHub GraphQL request failed; using public data:", error);
      }
    }
  }

  try {
    return NextResponse.json(await fetchPublicData());
  } catch (error) {
    console.error("GitHub public data request failed:", error);
    return NextResponse.json(
      { error: "Failed to fetch GitHub data" },
      { status: 502 },
    );
  }
}
