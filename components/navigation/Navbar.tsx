"use client";

import { useEffect, useRef, useState } from "react";
import {
  Menu,
  Moon,
  Pause,
  Play,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useActiveSection } from "@/lib/hooks";
import { Pixel } from "@/components/portfolio/Pixel";
import { site } from "@/data/site";

const links = [
  { id: "top", label: "Home" },
  { id: "work", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "stats", label: "Stats" },
  { id: "notes", label: "Notes" },
  { id: "contact", label: "Contact" },
];
const sections = links.map((link) => link.id);

function useButtonSounds() {
  const [sound, setSound] = useState(false);
  const audio = useRef<AudioContext | null>(null);

  function chime(notes: number[]) {
    if (!window.AudioContext) return;
    const context = (audio.current ??= new AudioContext());
    if (context.state === "suspended") void context.resume();
    notes.forEach((hz, i) => {
      const start = context.currentTime + i * 0.075;
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.type = "triangle";
      osc.frequency.value = hz;
      gain.gain.setValueAtTime(0.065, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.17);
      osc.connect(gain).connect(context.destination);
      osc.start(start);
      osc.stop(start + 0.18);
    });
  }

  useEffect(() => {
    if (!sound) return;
    function play(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest("button, a, summary");
      if (!control || control.hasAttribute("data-mute")) return;
      if (control.getAttribute("data-sound") === "cat")
        chime([395, 494, 627, 492]);
      else if (control.hasAttribute("data-fanfare"))
        chime([523, 659, 784, 1047]);
      else if (control.tagName === "SUMMARY") chime([370, 494]);
      else chime([620, 835]);
    }
    document.addEventListener("click", play);
    return () => document.removeEventListener("click", play);
  }, [sound]);
  useEffect(
    () => () => {
      void audio.current?.close();
    },
    [],
  );

  return {
    sound,
    toggleSound() {
      if (!sound) chime([392, 523, 659]);
      setSound(!sound);
    },
  };
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const active = useActiveSection(sections);
  const { sound, toggleSound } = useButtonSounds();

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        menuButton.current?.focus();
      }
    };
    const media = matchMedia("(min-width: 801px)");
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", onKey);
    media.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", onKey);
      media.removeEventListener("change", close);
    };
  }, [open]);

  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "night" ? "day" : "night";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("ayush:theme", theme);
    } catch {
      /* Private storage */
    }
  }

  function toggleMotion() {
    const root = document.documentElement;
    const motion = root.dataset.motion === "off" ? "on" : "off";
    root.dataset.motion = motion;
    try {
      localStorage.setItem("ayush:motion", motion);
    } catch {
      /* Private storage */
    }
  }

  return (
    <header className="site-header" ref={header}>
      <nav aria-label="Main" className="navigation wide">
        <a
          href="#top"
          className="brand"
          onClick={() => setOpen(false)}
          aria-label="Ayush Yadav home"
        >
          <Pixel name="bot" /> Ayush’s<span>Lab</span>
        </a>
        <div className="nav-tools">
          <button
            className="square motion-toggle"
            type="button"
            onClick={toggleMotion}
          >
            <span className="pause" title="Pause animations">
              <Pause />
              <span className="sr-only">Pause animations</span>
            </span>
            <span className="play" title="Resume animations">
              <Play />
              <span className="sr-only">Resume animations</span>
            </span>
          </button>
          <button
            className="square"
            type="button"
            data-mute
            onClick={toggleSound}
            aria-label="Sound effects"
            aria-pressed={sound}
            title={sound ? "Mute sound effects" : "Enable sound effects"}
          >
            {sound ? <Volume2 /> : <VolumeX />}
          </button>
          <button className="square" type="button" onClick={toggleTheme}>
            <span className="day-only" title="Switch to night">
              <Moon />
              <span className="sr-only">Switch to night</span>
            </span>
            <span className="night-only" title="Switch to day">
              <Sun />
              <span className="sr-only">Switch to day</span>
            </span>
          </button>
          <button
            className="square menu-toggle"
            ref={menuButton}
            type="button"
            aria-controls="nav-links"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <div className="nav-links" data-open={open} id="nav-links">
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href="/recruiter"
            className="mobile-resume"
            onClick={() => setOpen(false)}
          >
            Recruiter view
          </a>
          <a
            href={site.resume}
            download
            className="mobile-resume"
            onClick={() => setOpen(false)}
          >
            Download résumé ↓
          </a>
        </div>
      </nav>
    </header>
  );
}
