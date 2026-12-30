// Refreshes client/src/constants/contributions.json from GitHub's public search API.
// Run: npm run contributions
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";

const USER = "hiten011";
const OUT = new URL("../client/src/constants/contributions.json", import.meta.url);

// The profile README and this site itself.
const SKIP = new Set(["hiten011", "portfolio-website"]);
// GitHub's commit search ignores forks, so forks with direct commits are listed by hand.
const EDITED_FORKS = new Set(["cinematch", "minesweeper2.0", "etl-arduino", "operating-systems-assignment2"]);

async function search(kind, q) {
  const items = [];
  for (let page = 1; ; page++) {
    const url = `https://api.github.com/search/${kind}?per_page=100&page=${page}&q=${encodeURIComponent(q)}`;
    const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) throw new Error(`GitHub ${res.status} for ${kind}: ${await res.text()}`);
    const body = await res.json();
    if (body.incomplete_results) throw new Error(`GitHub returned partial results for ${kind}, try again`);
    items.push(...body.items);
    // shortcut: GitHub search stops at 1000 results, split queries by year if a count passes that
    if (body.items.length < 100 || items.length >= 1000) return items;
  }
}

const countBy = (items, key) => {
  const counts = new Map();
  for (const item of items) counts.set(key(item), (counts.get(key(item)) ?? 0) + 1);
  return counts;
};
const repoOf = (pr) => pr.repository_url.split("/repos/")[1];

// Every query says is:public, so private repositories never reach the site.
const allRepos = await search("repositories", `user:${USER} is:public fork:true`);
const commits = countBy(
  await search("commits", `author:${USER} user:${USER} is:public`),
  (c) => c.repository.full_name,
);
const mergedPrs = await search("issues", `author:${USER} is:pr is:merged is:public`);
const prCounts = countBy(mergedPrs, repoOf);

const repos = allRepos
  .map((r) => ({
    name: r.name,
    url: r.html_url,
    description: r.description ?? "",
    language: r.language ?? "",
    fork: r.fork,
    commits: commits.get(r.full_name) ?? 0,
    mergedPrs: prCounts.get(r.full_name) ?? 0,
  }))
  .filter((r) => !SKIP.has(r.name) && (r.commits || r.mergedPrs || EDITED_FORKS.has(r.name)))
  .sort((a, b) => b.commits + b.mergedPrs - (a.commits + a.mergedPrs) || a.name.localeCompare(b.name));

const upstreamPrs = mergedPrs.filter((pr) => !repoOf(pr).startsWith(`${USER}/`));
const upstreamNames = [...new Set(upstreamPrs.map(repoOf))];
const stars = new Map();
if (upstreamNames.length) {
  const found = await search("repositories", upstreamNames.map((n) => `repo:${n}`).join(" "));
  for (const r of found) stars.set(r.full_name, r.stargazers_count);
}
const upstream = upstreamPrs.map((pr) => ({
  repo: repoOf(pr),
  stars: stars.get(repoOf(pr)) ?? 0,
  title: pr.title,
  url: pr.html_url,
  mergedAt: pr.pull_request.merged_at.slice(0, 10),
}));

assert(repos.length > 0, "no repositories found, keeping the old file");
assert(repos.every((r) => r.url === `https://github.com/${USER}/${r.name}`), "unexpected repository owner");
assert(upstream.every((p) => !p.repo.startsWith(`${USER}/`)), "own repository listed as upstream");

await writeFile(OUT, JSON.stringify({ updated: new Date().toISOString().slice(0, 10), upstream, repos }, null, 2) + "\n");
console.log(`Saved ${repos.length} repositories and ${upstream.length} upstream pull requests`);
