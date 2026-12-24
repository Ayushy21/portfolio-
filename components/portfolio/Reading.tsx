import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import { notes } from "@/data/lab";
import { Pixel } from "./Pixel";
import { site } from "@/data/site";
import type { Metadata } from "next";

export function pageMeta(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title + " — " + site.name,
      description,
      url: path,
      siteName: site.name,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function Reading({
  children,
  back = "/",
  label = "Back to the lab",
}: {
  children: React.ReactNode;
  back?: string;
  label?: string;
}) {
  return (
    <main className="reading wrap">
      <nav aria-label="Portfolio">
        <Link href={back}>
          <ArrowLeft size={18} />
          {label}
        </Link>
        <Link href="/">
          <Pixel name="bot" size={32} /> Ayush Yadav
        </Link>
      </nav>
      {children}
    </main>
  );
}

export function Journal() {
  return (
    <section id="notes" aria-labelledby="notes-title" className="journal">
      <div className="eyebrow">
        <BookOpen size={18} /> Lab notebook
      </div>
      <h3 id="notes-title">
        Engineering notes<span>.</span>
      </h3>
      <div className="note-grid">
        {notes.map((note) => (
          <Link
            href={"/notes/" + note.slug}
            className={`note-card cart-${note.project}`}
            key={note.slug}
          >
            <span>
              <Pixel name={note.project} size={32} />
              <ArrowUpRight size={22} />
            </span>
            <small>{note.category}</small>
            <h4>{note.title}</h4>
            <p>{note.intro}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
