import Link from "next/link";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { Reading, pageMeta } from "@/components/portfolio/Reading";
import { Pixel } from "@/components/portfolio/Pixel";
import { experience } from "@/data/experience";
import { selectedProjects, toolkit } from "@/data/portfolio";
import { site } from "@/data/site";

export const metadata = pageMeta(
  "Recruiter overview",
  site.description,
  "/recruiter",
);
const highlights = [
  [
    "codesense",
    "Inspect an AI-generated fix and see how a second model and deterministic checks evaluate it.",
  ],
  [
    "sentinel",
    "See how distributed gateways share policy updates while keeping raw traffic local.",
  ],
  [
    "chat",
    "Follow message delivery and live presence across a React client and a Node.js backend.",
  ],
] as const;

export default function Recruiter() {
  return (
    <Reading>
      <div className="brief">
        <div className="status">
          <i />
          Open to AI engineering roles
        </div>
        <h1>
          Ayush Yadav<span>.</span>
        </h1>
        <p className="lead">
          {site.role} · {site.location}
        </p>
        <div className="actions">
          <a className="button primary" href={site.resume} download>
            Résumé <Download />
          </a>
          <a className="button" href={"mailto:" + site.email}>
            <Mail /> Email Ayush
          </a>
          <a href={site.github}>
            GitHub <ArrowUpRight />
          </a>
          <a href={site.linkedin}>
            LinkedIn <ArrowUpRight />
          </a>
        </div>
        <h2>Experience</h2>
        <p>
          <strong>
            {experience.company} · {experience.role}
          </strong>
          <br />
          {experience.period}
        </p>
        <p>
          I designed terminal tasks for AI coding agents, wrote 30+
          deterministic edge-case tests and analysed execution traces to
          diagnose failures.
        </p>
        <h2>Selected work</h2>
        {highlights.map(([id, summary]) => {
          const project = selectedProjects.find((p) => p.id === id)!;
          return (
            <Link className="brief-project" key={id} href={"/projects/" + id}>
              <Pixel name={id} size={32} />
              <span>
                <strong>{project.label}</strong> {summary}
              </span>
              <ArrowUpRight size={18} />
            </Link>
          );
        })}
        <h2>Technical skills</h2>
        {toolkit.map((area, i) => (
          <p key={area.number}>
            <strong>{["AI", "Web", "Systems"][i]}</strong> ·{" "}
            {area.skills.join(", ")}
          </p>
        ))}
        <h2>Education</h2>
        <p>
          B.Tech in Computer Science &amp; Engineering · MNNIT Allahabad ·
          2022–2026
        </p>
        <a className="read-more" href={"mailto:" + site.email}>
          <Mail />
          {site.email}
        </a>
      </div>
    </Reading>
  );
}
