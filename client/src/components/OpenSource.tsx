import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitFork, GitMerge, Star } from "lucide-react";
import { featuredRepos } from "@/constants/data";
import contributions from "@/constants/contributions.json";

type Repo = (typeof contributions.repos)[number];

const featured = featuredRepos.flatMap((name) => contributions.repos.filter((r) => r.name === name));
const others = contributions.repos.filter((r) => !featuredRepos.includes(r.name));

const formatDate = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(date).toLocaleDateString("en-AU", { ...options, timeZone: "UTC" });

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function RepoCard({ repo }: { repo: Repo }) {
  const stats = [
    repo.commits > 0 && plural(repo.commits, "commit"),
    repo.mergedPrs > 0 && plural(repo.mergedPrs, "merged PR"),
  ].filter(Boolean);

  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group h-full flex flex-col rounded-lg border border-border bg-card px-5 py-5 hover:border-primary/40 transition-colors duration-300"
      data-testid={`card-repo-${repo.name.toLowerCase()}`}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="min-w-0 break-words font-mono text-sm font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
          {repo.name}
        </h3>
        <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors duration-200" />
      </div>
      {repo.description && (
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4">{repo.description}</p>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
        {repo.language && <span>{repo.language}</span>}
        {stats.length > 0 && <span className="text-foreground">{stats.join(" · ")}</span>}
        {repo.fork && (
          <span className="inline-flex items-center gap-1">
            <GitFork className="h-3 w-3" aria-hidden="true" />
            Fork
          </span>
        )}
      </div>
    </a>
  );
}

export default function OpenSource() {
  const [showAll, setShowAll] = useState(false);
  const repos = showAll ? [...featured, ...others] : featured;

  return (
    <section className="py-16 md:py-20 border-t border-border/40" data-testid="section-open-source">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-10">
            <span className="font-mono text-xs text-primary">04</span>
            <span className="h-px w-6 bg-primary/50" />
            <h2 className="font-display text-sm font-semibold text-muted-foreground uppercase tracking-widest">
              Open Source
            </h2>
          </div>

          {contributions.upstream.map((pr) => (
            <a
              key={pr.url}
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-lg border border-primary/40 bg-card px-5 py-5 md:px-6 md:py-6 mb-5 hover:border-primary transition-colors duration-300"
              data-testid="card-upstream-pr"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-3 font-mono text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 text-primary">
                  <GitMerge className="h-3.5 w-3.5" aria-hidden="true" />
                  Merged {formatDate(pr.mergedAt, { month: "short", year: "numeric" })}
                </span>
                <span>{pr.repo}</span>
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3 w-3" aria-hidden="true" />
                  {pr.stars.toLocaleString("en-AU")} stars
                </span>
              </div>
              <h3 className="font-display text-lg md:text-xl font-bold text-foreground break-words group-hover:text-primary transition-colors duration-200">
                {pr.title}
              </h3>
            </a>
          ))}

          <ul id="repo-list" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {repos.map((repo) => (
              <li key={repo.name}>
                <RepoCard repo={repo} />
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              aria-expanded={showAll}
              aria-controls="repo-list"
              className="inline-flex items-center justify-center px-6 min-h-11 rounded-lg border border-border text-foreground font-semibold text-sm hover:bg-accent hover:border-primary/40 transition-all duration-200"
              data-testid="button-show-all-repos"
            >
              {showAll ? "Show fewer" : `Show all ${contributions.repos.length} repositories`}
            </button>
            <p className="font-mono text-xs text-muted-foreground">
              Updated {formatDate(contributions.updated, { day: "numeric", month: "short", year: "numeric" })}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
