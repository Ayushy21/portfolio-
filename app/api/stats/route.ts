import { site } from "@/data/site";

async function request(url: string) {
  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw Error("Profile unavailable");
  return response;
}

async function github() {
  const handle = site.github.split("/").at(-1);
  const html = await (
    await request("https://github.com/users/" + handle + "/contributions")
  ).text();
  const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/i);
  const days = Array.from(
    html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"/g),
    (match) => ({ date: match[1], level: Number(match[2]) }),
  ).sort((a, b) => a.date.localeCompare(b.date));
  if (!total || days.length < 365 || days.length > 371) return null;
  return { count: Number(total[1].replaceAll(",", "")), days };
}

const valid = (value: unknown): value is number =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
async function leetcode() {
  const handle = new URL(site.leetcode).pathname.split("/")[2];
  const { totalSolved, easySolved, mediumSolved, hardSolved } = await (
    await request("https://leetcode-api-faisalshohag.vercel.app/" + handle)
  ).json();
  if (
    !valid(totalSolved) ||
    !valid(easySolved) ||
    !valid(mediumSolved) ||
    !valid(hardSolved) ||
    easySolved + mediumSolved + hardSolved !== totalSolved ||
    !totalSolved
  )
    return null;
  return {
    count: totalSolved,
    easy: easySolved,
    medium: mediumSolved,
    hard: hardSolved,
  };
}

async function codeforces() {
  const handle = site.codeforces.split("/").at(-1);
  const response = await (
    await request("https://codeforces.com/api/user.info?handles=" + handle)
  ).json();
  const user = response.result?.[0];
  if (
    response.status !== "OK" ||
    user?.handle !== handle ||
    !valid(user.rating) ||
    !valid(user.maxRating) ||
    typeof user.rank !== "string"
  )
    return null;
  return {
    rating: user.rating,
    peak: user.maxRating,
    rank: user.rank as string,
  };
}

async function profiles() {
  const [gh, lc, cf] = await Promise.all([
    github().catch(() => null),
    leetcode().catch(() => null),
    codeforces().catch(() => null),
  ]);
  return {
    github: gh,
    leetcode: lc,
    codeforces: cf,
    checked: new Date().toISOString(),
  };
}
export type Stats = Awaited<ReturnType<typeof profiles>>;
export async function GET() {
  const data = await profiles();
  const ttl = data.github && data.leetcode && data.codeforces ? 3600 : 300;
  return Response.json(data, {
    headers: {
      "Cache-Control":
        "public, max-age=60, s-maxage=" + ttl + ", stale-while-revalidate=3600",
    },
  });
}
