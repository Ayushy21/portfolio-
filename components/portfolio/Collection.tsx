"use client";
import { useEffect, useState } from "react";
import { selectedProjects, type ProjectId } from "@/data/portfolio";
import { Pixel } from "./Pixel";

const key = "ayush:lab-stars";
function savedStars() {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (Array.isArray(saved))
      return selectedProjects
        .map((p) => p.id)
        .filter((id) => saved.includes(id));
  } catch {
    /* Storage can be disabled */
  }
  return [];
}

export function useCollection() {
  const [earned, setEarned] = useState<ProjectId[]>([]);
  useEffect(() => {
    const read = () => setEarned(savedStars());
    const frame = requestAnimationFrame(read);
    function sync(e: StorageEvent) {
      if (e.key === key) read();
    }
    window.addEventListener("storage", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", sync);
    };
  }, []);
  function award(id: ProjectId) {
    if (earned.includes(id)) return;
    const stars = [...new Set([...earned, ...savedStars(), id])];
    setEarned(stars);
    try {
      localStorage.setItem(key, JSON.stringify(stars));
    } catch {
      /* Stay playable in memory */
    }
  }
  return { earned, award };
}

export function Collection({ earned }: { earned: ProjectId[] }) {
  const all = earned.length === selectedProjects.length;
  return (
    <div className="collection">
      <div aria-hidden="true">
        {selectedProjects.map((p) => (
          <span key={p.id} title={p.label} data-earned={earned.includes(p.id)}>
            <Pixel name="star" size={20} />
          </span>
        ))}
      </div>
      <span role="status">
        {all ? (
          <>
            <Pixel name="trophy" size={36} /> Lab champion! Byte says the cat
            has approved your work.
          </>
        ) : (
          <>
            {earned.length} / {selectedProjects.length} stars · Complete each
            demo to earn a trophy.
          </>
        )}
      </span>
    </div>
  );
}
