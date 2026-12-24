"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Tour } from "./Tour";
import { Scene } from "./Scene";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Mail,
  Mic,
  Play,
  X,
} from "lucide-react";
import { selectedProjects, type ProjectId } from "@/data/portfolio";
import { site } from "@/data/site";
import { Github, Linkedin } from "./BrandIcons";
import { Pixel } from "./Pixel";
import { Workbench } from "./Workbench";
import { ByteAssistant } from "./ByteAssistant";

export function Workshop() {
  const [selection, setSelection] = useState<ProjectId>("codesense");
  const [list, setList] = useState(false);
  const [tour, setTour] = useState(false);
  const tourButton = useRef<HTMLButtonElement>(null);
  const stopTour = useCallback(() => {
    setTour(false);
    tourButton.current?.focus({ preventScroll: true });
  }, []);
  const select = useCallback((id: ProjectId) => {
    setSelection(id);
    setList(false);
    const url = new URL(location.href);
    url.searchParams.set("project", id);
    url.hash = "work";
    history.replaceState(null, "", url);
  }, []);
  useEffect(() => {
    function restore() {
      const id = new URLSearchParams(location.search).get("project");
      setSelection(
        selectedProjects.find((p) => p.id === id)?.id ?? "codesense",
      );
      setList(false);
    }
    const frame = requestAnimationFrame(restore);
    window.addEventListener("popstate", restore);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", restore);
    };
  }, []);
  const [pats, setPats] = useState(0);
  const guide = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!pats) return;
    const timer = window.setTimeout(() => setPats(0), 2200);
    return () => window.clearTimeout(timer);
  }, [pats]);

  return (
    <>
      <section className="hero" id="top" aria-labelledby="intro">
        <div className="intro">
          <div className="status">
            <i />
            Available for work
          </div>
          <h1 id="intro">
            Hey, I’m <Pixel name="wave" />
            <br />
            Ayush Yadav<span>.</span>
          </h1>
          <p>
            I’m a <strong>software engineer</strong> in{" "}
            <span>{site.location}.</span> I build full-stack apps and test how
            well AI agents solve real tasks.
          </p>
          <div className="actions">
            <a
              className="button primary"
              href="#work"
              onClick={() => select("codesense")}
            >
              Explore projects <ArrowDownRight />
            </a>
            <a className="button" href={site.resume} download>
              Résumé <Download />
            </a>
          </div>
          <div className="profiles">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={23} />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={23} />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label="Email Ayush"
              title="Email Ayush"
            >
              <Mail size={23} />
            </a>
            <span className="quick-actions">
              <Link href="/recruiter">Recruiter view</Link>
              <button ref={tourButton} onClick={() => setTour(true)}>
                <Play size={15} />
                60s tour
              </button>
            </span>
          </div>
        </div>
        <div className="panorama">
          <Image
            className="landscape"
            src="/workshop-day.webp"
            alt="A pixel art workshop on a hill, with a developer, a robot and a sleeping cat."
            fill
            unoptimized
            fetchPriority="high"
            loading="eager"
          />
          <Image
            className="landscape landscape-night"
            src="/workshop-night.webp"
            alt=""
            fill
            unoptimized
            loading="eager"
            fetchPriority="low"
          />
          <Scene pats={pats} />
          <a
            href="#contact"
            className="target balloon"
            aria-label="Get in touch"
          >
            <Pixel name="balloon" />
            <span className="hint">Get in touch</span>
          </a>
          <span className="beacon" />
          <span className="monitor-glint" />
          <div className="sky-effects" aria-hidden="true">
            <div className="flock">
              <i />
              <i />
              <i />
            </div>
            <div className="meteor" />
            <div className="steam">
              <i />
              <i />
              <i />
            </div>
            <div className="meadow">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
          <a
            className="target monitor"
            href="#work"
            aria-label="Try the CodeSense demo"
            onClick={() => select("codesense")}
          >
            <span className="hint">Try CodeSense</span>
          </a>
          <a
            className="target dish"
            href="#work"
            aria-label="Visit the Sentinel network"
            onClick={() => select("sentinel")}
          >
            <span className="hint">Open Sentinel</span>
          </a>
          <button
            type="button"
            className="target robot"
            aria-label="Meet Byte, the lab guide"
            onClick={() => guide.current?.showModal()}
          >
            <span className="bubble">
              <Pixel name="heart" />
            </span>
          </button>
          <button
            type="button"
            className="target cat"
            data-sound="cat"
            aria-label="Pet the sleeping cat"
            onClick={() => setPats(pats + 1)}
          >
            {pats ? (
              <span role="status" key={pats} className="bubble purr">
                <span className="heart-burst">
                  <Pixel name="heart" />
                  <Pixel name="heart" />
                  <Pixel name="heart" />
                </span>
                {pats > 2 ? "Byte says I’m the boss!" : "Purrr"}{" "}
                <Pixel name="heart" />
              </span>
            ) : (
              <span className="sleep">
                z<sup>z</sup>
              </span>
            )}
          </button>
        </div>
        <a
          className="scroll-down square"
          href="#work"
          aria-label="Scroll to projects"
        >
          <ArrowDown />
        </a>
        <dialog
          ref={guide}
          aria-labelledby="guide-title"
          className="guide"
          onClick={(event) => {
            if (event.target === event.currentTarget) guide.current?.close();
          }}
        >
          <div>
            <button
              aria-label="Close guide"
              className="square"
              onClick={() => guide.current?.close()}
            >
              <X />
            </button>
            <Pixel name="bot" />
            <h2 id="guide-title">I’m Byte!</h2>
            <p>Welcome to Ayush’s lab. What would you like to try?</p>
            <button
              className="button primary byte-invite"
              data-mute
              onClick={() => {
                guide.current?.close();
                launcher.current?.click();
              }}
            >
              Ask me by voice or chat <Mic />
            </button>
            {selectedProjects.map(({ guide: label, id }) => (
              <a
                className="button"
                href="#work"
                key={label}
                onClick={() => {
                  select(id);
                  guide.current?.close();
                }}
              >
                {label} <ArrowUpRight />
              </a>
            ))}
          </div>
        </dialog>
      </section>
      <Workbench
        selection={selection}
        select={select}
        list={list}
        toggleList={() => setList(!list)}
      />
      {tour && <Tour select={select} close={stopTour} />}
      <ByteAssistant launcher={launcher} select={select} />
    </>
  );
}
