"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, X, Check } from "lucide-react";
import type { ProjectId } from "@/data/portfolio";
import { Pixel } from "./Pixel";

const stops: {
  target: string;
  title: string;
  text: string;
  project?: ProjectId;
}[] = [
  {
    target: "work",
    project: "codesense",
    title: "CodeSense",
    text: "Run both tests. The empty list breaks the function. Apply the fix and run them again.",
  },
  {
    target: "work",
    project: "sentinel",
    title: "Sentinel",
    text: "Merge the three updates. Switch off a gateway and see how the average changes.",
  },
  {
    target: "experience",
    title: "Xelron",
    text: "Ayush built 30+ tests for coding agents. Step through the evaluation to see how a patch earns a pass.",
  },
  {
    target: "stats",
    title: "Trophy shelf",
    text: "Check Ayush’s coding activity and contest results. Your six demo stars earn a trophy of your own.",
  },
  {
    target: "contact",
    title: "Say hello",
    text: "That’s the lab! Grab Ayush’s résumé or send him a note about your team.",
  },
];
const duration = 60 / stops.length;
export function Tour({
  select,
  close,
}: {
  select: (id: ProjectId) => void;
  close: () => void;
}) {
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const index = Math.min(stops.length - 1, Math.floor(elapsed / duration));
  const stop = stops[index];

  useEffect(() => {
    bar.current?.focus({ preventScroll: true });
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [close]);
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      if (!document.hidden) setElapsed((t) => t + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [paused]);
  useEffect(() => {
    if (elapsed >= 60) close();
  }, [elapsed, close]);
  useEffect(() => {
    if (stop.project) select(stop.project);
    const target = document.getElementById(stop.target);
    const url = new URL(location.href);
    url.hash = stop.target;
    history.replaceState(null, "", url);
    const frame = requestAnimationFrame(() => {
      const focus = stop.project ? target?.querySelector(".machine") : target;
      (focus ?? target)?.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [stop, select]);

  return (
    <aside
      className="tour"
      aria-label="Byte’s guided tour"
      ref={bar}
      tabIndex={-1}
    >
      <div className="tour-track">
        <i style={{ width: (elapsed / 60) * 100 + "%" }}>
          <Pixel name="bot" size={31} />
        </i>
      </div>
      <div aria-live="polite">
        <strong>
          {index + 1} / {stops.length} · {stop.title}
        </strong>
        <p>{stop.text}</p>
      </div>
      <div className="tour-controls">
        <time>{60 - elapsed}s</time>
        <button
          aria-label="Previous stop"
          disabled={!index}
          onClick={() => setElapsed((index - 1) * duration)}
        >
          <ChevronLeft />
        </button>
        <button
          aria-label={paused ? "Resume tour" : "Pause tour"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
        <button
          aria-label={index === stops.length - 1 ? "Finish tour" : "Next stop"}
          onClick={() => setElapsed((index + 1) * duration)}
        >
          {index === stops.length - 1 ? <Check /> : <ChevronRight />}
        </button>
        <button aria-label="Close tour" onClick={close}>
          <X />
        </button>
      </div>
    </aside>
  );
}
