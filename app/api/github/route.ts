import { NextResponse } from "next/server";

const GITHUB_USERNAME = "sparkpzch";
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

const GRAPHQL_QUERY = `
query ($username: String!) {
  user(login: $username) {
    contributionsCollection {
      totalCommitContributions
      totalIssueContributions
      totalPullRequestContributions
      totalPullRequestReviewContributions
      restrictedContributionsCount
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

// Map GitHub's contribution level enum to 0-4
function mapLevel(level: string): number {
  switch (level) {
    case "NONE":
      return 0;
    case "FIRST_QUARTILE":
      return 1;
    case "SECOND_QUARTILE":
      return 2;
    case "THIRD_QUARTILE":
      return 3;
    case "FOURTH_QUARTILE":
      return 4;
    default:
      return 0;
  }
}

export async function GET() {
  if (!GITHUB_TOKEN) {
    return NextResponse.json(
      { error: "GITHUB_TOKEN not configured" },
      { status: 500 },
    );
  }

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `bearer ${GITHUB_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: GRAPHQL_QUERY,
        variables: { username: GITHUB_USERNAME },
      }),
      next: { revalidate: 1800 }, // Cache for 30 minutes
    });

    if (!res.ok) {
      throw new Error(`GitHub API error: ${res.status}`);
    }

    const json = await res.json();

    if (json.errors) {
      throw new Error(json.errors[0]?.message ?? "GraphQL error");
    }

    const user = json.data.user;
    const calendar = user.contributionsCollection.contributionCalendar;

    // Flatten weeks into days
    const days = calendar.weeks.flatMap(
      (week: {
        contributionDays: {
          date: string;
          contributionCount: number;
          contributionLevel: string;
        }[];
      }) =>
        week.contributionDays.map(
          (day: {
            date: string;
            contributionCount: number;
            contributionLevel: string;
          }) => ({
            date: day.date,
            count: day.contributionCount,
            level: mapLevel(day.contributionLevel),
          }),
        ),
    );

    const totalContributions = calendar.totalContributions;

    return NextResponse.json({
      user: {
        public_repos: user.repositories.totalCount,
        private_repos: user.privateRepos.totalCount,
        total_repos:
          user.repositories.totalCount + user.privateRepos.totalCount,
        followers: user.followers.totalCount,
        following: user.following.totalCount,
        created_at: user.createdAt,
      },
      contributions: {
        total: totalContributions,
        days,
      },
    });
  } catch (error) {
    console.error("GitHub API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch GitHub data" },
      { status: 500 },
    );
  }
}
