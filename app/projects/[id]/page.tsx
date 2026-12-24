import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Play, BookOpen } from "lucide-react";
import { selectedProjects } from "@/data/portfolio";
import { notes } from "@/data/lab";
import { Architecture } from "@/components/portfolio/Architecture";
import { Reading, pageMeta } from "@/components/portfolio/Reading";
import { Pixel } from "@/components/portfolio/Pixel";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return selectedProjects.map(({ id }) => ({ id }));
}
async function getProject({ params }: Props) {
  const { id } = await params;
  return selectedProjects.find((p) => p.id === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const project = await getProject(props);
  return pageMeta(project.name, project.description, "/projects/" + project.id);
}

export default async function ProjectPage(props: Props) {
  const p = await getProject(props);
  const demo = "/?project=" + p.id + "#work";
  const note = notes.find((n) => n.project === p.id);
  return (
    <Reading back={demo} label="Workbench">
      <div className="eyebrow">
        <Pixel name={p.id} size={38} /> {p.category} · {p.date}
      </div>
      <h1>
        {p.name}
        <span>.</span>
      </h1>
      <p className="lead">{p.description}</p>
      <ul className="skills">
        {p.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div className="actions">
        <Link className="button primary" href={demo}>
          <Play />
          Try demo
        </Link>
        <a className="button" href={p.source}>
          Source code <ArrowUpRight />
        </a>
        {p.demo && (
          <a className="button" href={p.demo}>
            Live project <ArrowUpRight />
          </a>
        )}
        {"notebook" in p && (
          <a className="button" href={p.notebook}>
            Notebook <ArrowUpRight />
          </a>
        )}
      </div>
      <h2>
        Architecture<span>.</span>
      </h2>
      <Architecture id={p.id} />
      {p.details.map((d) => (
        <section key={d.title}>
          <h2>{d.title}</h2>
          <p>{d.text}</p>
        </section>
      ))}
      {note && (
        <Link className="read-more" href={"/notes/" + note.slug}>
          <BookOpen size={19} />
          {note.title}
          <ArrowUpRight />
        </Link>
      )}
      <h2>Other projects</h2>
      <div className="more-reading">
        {selectedProjects
          .filter((o) => o.id !== p.id)
          .map((o) => (
            <Link key={o.id} href={"/projects/" + o.id}>
              <Pixel name={o.id} size={24} />
              {o.label}
            </Link>
          ))}
      </div>
    </Reading>
  );
}
