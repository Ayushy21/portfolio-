import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Play } from "lucide-react";
import { notes } from "@/data/lab";
import { selectedProjects } from "@/data/portfolio";
import { Reading, pageMeta } from "@/components/portfolio/Reading";
import { Pixel } from "@/components/portfolio/Pixel";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}
async function getNote({ params }: Props) {
  const { slug } = await params;
  return notes.find((n) => n.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const note = await getNote(props);
  return pageMeta(note.title, note.intro, "/notes/" + note.slug);
}
export default async function Article(props: Props) {
  const note = await getNote(props);
  const project = selectedProjects.find((p) => p.id === note.project)!;
  return (
    <Reading back="/#notes" label="All notes">
      <article>
        <div className="eyebrow">
          <Pixel name={project.id} size={36} />
          {note.category} · By Ayush Yadav
        </div>
        <h1>{note.title}</h1>
        <p className="lead">{note.intro}</p>
        {note.sections.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
        <div className="actions">
          <Link
            className="button primary"
            href={"/?project=" + project.id + "#work"}
          >
            <Play />
            Try {project.label}
          </Link>
          <Link className="button" href={"/projects/" + project.id}>
            Architecture
            <ArrowRight />
          </Link>
        </div>
      </article>
    </Reading>
  );
}
