const rawDomain =
  import.meta.env.MICROCMS_SERVICE_DOMAIN ??
  process.env.MICROCMS_SERVICE_DOMAIN ??
  "";

const rawApiKey =
  import.meta.env.MICROCMS_API_KEY ??
  process.env.MICROCMS_API_KEY ??
  "";

const serviceDomain = rawDomain
  .trim()
  .replace(/^https?:\/\//, "")
  .replace(/\.microcms\.io.*$/, "")
  .replace(/\/+$/, "");

const apiKey = rawApiKey.trim();

export type Tournament = {
  id: string;
  title: string;
  tour_name?: string;
  lake?: string;
  event_date?: string;
  winner?: string;
  winning_lure?: string;
  pattern_summary?: string;
  body?: string;
};

export async function fetchTournaments(limit = 100): Promise<Tournament[]> {
  if (!serviceDomain || !apiKey) {
    throw new Error(
      `Missing env vars (domain=${Boolean(serviceDomain)}, key=${Boolean(apiKey)})`
    );
  }

  const url = `https://${serviceDomain}.microcms.io/api/v1/tournaments?limit=${limit}`;

  const res = await fetch(url, {
    headers: {
      "X-MICROCMS-API-KEY": apiKey,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`microCMS API error: ${res.status} ${res.statusText} - ${text}`);
  }

  const data = (await res.json()) as { contents: Tournament[] };
  return data.contents ?? [];
}