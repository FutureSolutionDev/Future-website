import fs from "node:fs";
import { fileURLToPath } from "node:url";

export const KEY = "7eb8d7c186c65ea4a909925cf485e063";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const BUILT = "out/sitemap.xml";
const SNAPSHOT = `${process.env.RUNNER_TEMP ?? "."}/indexnow-live-sitemap.xml`;
const WAIT_MS = 20_000;
const MAX_WAITS = 30;
const TIMEOUT_MS = 30_000;

export function ParseSitemap(Xml) {
  const Entries = new Map();
  for (const [, Block] of Xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const Loc = Block.match(/<loc>([^<]+)<\/loc>/)?.[1];
    if (Loc) Entries.set(Loc, Block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] ?? "");
  }
  return Entries;
}

export function ChangedUrls(OldXml, NewXml) {
  const Old = ParseSitemap(OldXml);
  if (Old.size === 0) return [];
  return [...ParseSitemap(NewXml)].filter(([Loc, LastMod]) => Old.get(Loc) !== LastMod).map(([Loc]) => Loc);
}

async function FetchText(Url) {
  try {
    const Response = await fetch(Url, { cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) });
    return Response.ok ? await Response.text() : "";
  } catch {
    return "";
  }
}

async function Snapshot(LiveUrl) {
  fs.writeFileSync(SNAPSHOT, await FetchText(LiveUrl));
}

async function Submit(Built, LiveUrl, Host) {
  const Urls = ChangedUrls(fs.existsSync(SNAPSHOT) ? fs.readFileSync(SNAPSHOT, "utf8") : "", Built);
  if (Urls.length === 0) return console.log("IndexNow: no changed URLs.");

  const Target = ParseSitemap(Built);
  for (let Attempt = 0; ; Attempt++) {
    const Live = ParseSitemap(await FetchText(`${LiveUrl}?t=${Date.now()}`));
    if (Urls.every((Url) => Live.get(Url) === Target.get(Url))) break;
    if (Attempt === MAX_WAITS) return console.log("IndexNow: the new build is not live yet, skipped.");
    await new Promise((Resolve) => setTimeout(Resolve, WAIT_MS));
  }

  const Response = await fetch(ENDPOINT, {
    method: "POST",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: Host, key: KEY, keyLocation: `https://${Host}/${KEY}.txt`, urlList: Urls }),
  });
  console.log(`IndexNow: submitted ${Urls.length} URLs, status ${Response.status}.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const Built = fs.readFileSync(BUILT, "utf8");
  const First = [...ParseSitemap(Built).keys()][0];
  if (!First) throw new Error(`No URLs in ${BUILT}`);
  const { host: Host, origin: Origin } = new URL(First);
  const LiveUrl = `${Origin}/sitemap.xml`;
  if (process.argv[2] === "snapshot") await Snapshot(LiveUrl);
  else await Submit(Built, LiveUrl, Host);
}
