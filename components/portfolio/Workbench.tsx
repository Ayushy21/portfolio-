"use client";

import { ArrowUpRight, List, Monitor, Plus, Shuffle } from "lucide-react";
import { selectedProjects, type ProjectId } from "@/data/portfolio";
import { site } from "@/data/site";
import { Github } from "./BrandIcons";
import { Pixel } from "./Pixel";
import { CodeDemo, SentinelDemo, ChatDemo } from "./Demos";
import { ComparisonDemo, QuizDemo, TraceDemo } from "./MoreDemos";
import Link from "next/link";
import { Architecture } from "./Architecture";
import { Collection, useCollection } from "./Collection";

const demos = {
  codesense: CodeDemo,
  sentinel: SentinelDemo,
  chat: ChatDemo,
  veda: QuizDemo,
  light: ComparisonDemo,
  dpi: TraceDemo,
} satisfies Record<ProjectId, React.ComponentType<{ onComplete: () => void }>>;

function Project({
  project,
  hidden,
}: {
  project: (typeof selectedProjects)[number];
  hidden: boolean;
}) {
  return (
    <article className="project-info" hidden={hidden}>
      <header className="project-heading">
        <span className="eyebrow">
          {project.date} / {project.category}
        </span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
      </header>
      <ul className="skills" aria-label="Technologies">
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="actions">
        {project.demo && (
          <a
            className="button primary"
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live project <ArrowUpRight />
          </a>
        )}
        {"notebook" in project && (
          <a
            className="button primary"
            href={project.notebook}
            target="_blank"
            rel="noopener noreferrer"
          >
            Notebook <ArrowUpRight />
          </a>
        )}
        <a
          className="button"
          href={project.source}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github /> Source code
        </a>
      </div>
      <Link href={"/projects/" + project.id} className="case-link">
        Project page <ArrowUpRight size={17} />
      </Link>
      <details>
        <summary>
          Architecture <Plus />
        </summary>
        <Architecture id={project.id} />
      </details>
      <details>
        <summary>
          Behind the build <Plus />
        </summary>
        {project.details.map((detail) => (
          <div key={detail.title}>
            <h4>{detail.title}</h4>
            <p>{detail.text}</p>
          </div>
        ))}
      </details>
    </article>
  );
}

type Props = {
  selection: ProjectId;
  select: (id: ProjectId) => void;
  list: boolean;
  toggleList: () => void;
};

export function Workbench({ selection, select, list, toggleList }: Props) {
  const active = selectedProjects.find((project) => project.id === selection)!;
  const { earned, award } = useCollection();

  function shuffle() {
    const others = selectedProjects.filter(
      (project) => project.id !== selection,
    );
    select(others[Math.floor(Math.random() * others.length)].id);
  }

  return (
    <section id="work" className="work section" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-top">
          <div>
            <div className="eyebrow">
              <Monitor /> 01 / Projects
            </div>
            <h2 id="work-title">
              My workbench<span>.</span>
            </h2>
          </div>
          <button className="button small view-mode" onClick={toggleList}>
            {list ? (
              <>
                <Monitor /> Interactive view
              </>
            ) : (
              <>
                <List /> List view
              </>
            )}
          </button>
        </div>
        {!list && (
          <div className="switches" role="group" aria-label="Choose a project">
            {selectedProjects.map(({ id, number, label }) => (
              <button
                key={id}
                className={`cart cart-${id}`}
                aria-pressed={selection === id}
                onClick={() => select(id)}
                aria-label={label}
                aria-describedby={
                  earned.includes(id) ? "earned-star" : undefined
                }
              >
                <span className="cart-art">
                  <Pixel name={id} />
                  <span>
                    {earned.includes(id) ? <Pixel name="star" /> : number}
                  </span>
                </span>
                {label}
              </button>
            ))}
          </div>
        )}
        <div className={list ? "project-list" : "station"}>
          {!list && (
            <div className="machine">
              <span role="status" className="sr-only">
                {active.name} demo
              </span>
              <div className="case-top">
                <i key={selection} /> <span>AY–{active.number}</span>{" "}
                Interactive demo
              </div>
              <div className="screen">
                {selectedProjects.map(({ id }) => {
                  const Demo = demos[id];
                  return (
                    <div className="channel" key={id} hidden={selection !== id}>
                      <Demo onComplete={() => award(id)} />
                    </div>
                  );
                })}
              </div>
              <div className="case-bottom">
                <span>AYUSH LABS</span>
                <i />
                <button onClick={shuffle}>
                  <Shuffle size={15} />
                  Surprise me
                </button>
              </div>
            </div>
          )}
          {selectedProjects.map((project) => (
            <Project
              project={project}
              key={project.id}
              hidden={!list && selection !== project.id}
            />
          ))}
        </div>
        <span id="earned-star" hidden>
          Star collected
        </span>
        <Collection earned={earned} />
        <a
          className="text-link more-projects"
          href={site.github + "?tab=repositories"}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={20} /> More projects on GitHub{" "}
          <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}
