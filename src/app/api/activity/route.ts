import { profile } from "@/data/profile";
import { graphDays, publicDays } from "@/lib/contributions";

const login = new URL(profile.github).pathname.slice(1);
const query = `query Calendar($login:String!){
 user(login:$login){ contributionsCollection{ contributionCalendar{
 weeks{contributionDays{date contributionCount contributionLevel}}
 } } }
}`;
// Static at build (required for the GitHub Pages export); `next start`
// regenerates it every eight hours.
export const dynamic = "force-static";
export const revalidate = 28800;
const ttl = 8 * 60 * 60;
async function load() {
  const token = process.env.GITHUB_TOKEN;
  const user = process.env.GITHUB_USERNAME?.trim() || login;
  if (token && user.toLowerCase() === login.toLowerCase()) {
    try {
      const response = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query, variables: { login } }),
        signal: AbortSignal.timeout(4500),
      });
      if (response.ok) {
        const result = await response.json();
        if (!result.errors)
          return {
            days: graphDays(
              result.data.user.contributionsCollection.contributionCalendar
                .weeks,
            ),
            source: "graphql",
          };
      }
    } catch {
      /* Fall through to the public calendar. */
    }
  }
  try {
    const response = await fetch(
      "https://github.com/users/" + login + "/contributions",
      {
        headers: { "Accept-Language": "en" },
        signal: AbortSignal.timeout(5500),
      },
    );
    if (response.ok)
      return { days: publicDays(await response.text()), source: "public" };
  } catch {
    /* Leave the profile link available on network and format failures. */
  }
  return null;
}
// Deduplicate concurrent requests and briefly back off on upstream failures.
let cached: ReturnType<typeof load> | undefined;
let expires = 0;
export async function GET() {
  if (!cached || Date.now() >= expires) {
    expires = Date.now() + 30000;
    cached = load().then((result) => {
      expires = Date.now() + 1000 * (result ? ttl : 300);
      return result;
    });
  }
  const data = await cached;
  return Response.json(data ?? { days: null }, {
    headers: {
      "Cache-Control": data
        ? "public, max-age=1800, s-maxage=" + ttl
        : "public, max-age=300",
    },
  });
}
