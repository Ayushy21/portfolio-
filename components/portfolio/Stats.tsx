"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Stats } from "@/app/api/stats/route";
import { contests, platforms } from "@/data/achievements";
import { site } from "@/data/site";
import { Pixel } from "./Pixel";
import { Github } from "./BrandIcons";
import { useInViewOnce } from "@/lib/hooks";

export function StatsShelf() {
  const [stats, setStats] = useState<Stats | null>();
  const [selected, setSelected] = useState<string>();
  const contest = contests.find((c) => c.id === selected);
  function toggle(id: string) {
    setSelected((current) => (current === id ? undefined : id));
  }
  const { ref, inView } = useInViewOnce<HTMLElement>({
    rootMargin: "700px",
    amount: 0,
  });
  useEffect(() => {
    if (!inView) return;
    const controller = new AbortController();
    fetch("/api/stats", { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then(setStats)
      .catch(() => {
        if (!controller.signal.aborted) setStats(null);
      });
    return () => controller.abort();
  }, [inView]);
  const { github, leetcode, codeforces } = stats ?? {};
  return (
    <section
      className="stats"
      id="stats"
      ref={ref}
      aria-labelledby="stats-title"
    >
      <div className="eyebrow">
        <Pixel name="trophy" size={25} /> Achievements
      </div>
      <h3 id="stats-title">
        Trophy shelf<span>.</span>
      </h3>
      <div className="stats-grid">
        <a
          className="github-grid"
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="stat-source">
            <Github size={19} /> GitHub <ArrowUpRight size={17} />
          </span>
          {github ? (
            <>
              <strong>
                {github.count.toLocaleString("en-US")} contributions
              </strong>
              <div
                className="heatmap"
                role="img"
                aria-label={
                  "GitHub contribution activity from " +
                  github.days[0].date +
                  " through " +
                  github.days.at(-1)?.date
                }
              >
                {github.days.map(({ date, level }) => (
                  <i
                    key={date}
                    data-level={level}
                    title={
                      date +
                      " · " +
                      (level
                        ? "Activity level " + level + "/4"
                        : "No contributions")
                    }
                  />
                ))}
              </div>
              <small>Past year · darker squares show more activity</small>
            </>
          ) : (
            <strong>
              {stats === undefined
                ? "Loading contributions…"
                : "View contributions on GitHub"}
            </strong>
          )}
        </a>
        <a href={site.leetcode} target="_blank" rel="noopener noreferrer">
          <span className="stat-source">
            LeetCode <ArrowUpRight size={17} />
          </span>
          <strong>{leetcode?.count ?? "500+"} solved</strong>
          {leetcode && (
            <small>
              <span>{leetcode.easy} easy</span> ·{" "}
              <span>{leetcode.medium} medium</span> ·{" "}
              <span>{leetcode.hard} hard</span>
            </small>
          )}
          <small>
            {platforms[1].metricValue} peak rating{!leetcode && " · Résumé"}
          </small>
        </a>
        <a href={site.codeforces} target="_blank" rel="noopener noreferrer">
          <span className="stat-source">
            Codeforces <ArrowUpRight size={17} />
          </span>
          <strong>
            {codeforces?.rating ?? platforms[0].metricValue}{" "}
            {codeforces ? "rating" : "peak"}
          </strong>
          <small className="rank">
            {codeforces?.rank ?? platforms[0].standing}
          </small>
          <small>
            {codeforces ? codeforces.peak + " peak rating" : "Résumé"}
          </small>
        </a>
      </div>
      <div className="sync-note">
        {stats && (github || leetcode || codeforces)
          ? "Profiles checked " +
            new Date(stats.checked).toLocaleString("en-GB", {
              dateStyle: "medium",
              timeStyle: "short",
            }) +
            " · Updates hourly"
          : stats === undefined
            ? "Checking coding profiles…"
            : "Live stats unavailable · Showing résumé milestones"}
      </div>
      <div className="shelf">
        {contests.map((c) => (
          <button
            key={c.id}
            aria-pressed={c.id === selected}
            aria-controls="trophy-details"
            onClick={() => toggle(c.id)}
          >
            <Pixel name="trophy" size={38} />
            <strong>#{c.rank.toLocaleString("en-US")}</strong>
            <span>{c.contest}</span>
            <small>of {c.field.toLocaleString("en-US")} participants</small>
          </button>
        ))}
        <button
          aria-pressed={selected === "ncc"}
          aria-controls="trophy-details"
          onClick={() => toggle("ncc")}
        >
          <Pixel name="star" size={38} />
          <strong>Alpha</strong>
          <span>NCC ‘C’ Certificate</span>
          <small>Lance Corporal</small>
        </button>
      </div>
      <div id="trophy-details" aria-live="polite" className="trophy-detail">
        {contest ? (
          <>
            <strong>{contest.contest}</strong> · Top{" "}
            {((contest.rank * 100) / contest.field).toFixed(2)}% of the field
          </>
        ) : selected === "ncc" ? (
          <>
            I served as a Lance Corporal in the National Cadet Corps and earned
            an Alpha grade on my NCC ‘C’ Certificate.
          </>
        ) : (
          "Select a trophy to see the result or the star for my NCC story."
        )}
      </div>
    </section>
  );
}
