import {
  ArrowUp,
  ArrowUpRight,
  Download,
  GraduationCap,
  Mail,
  Plus,
  Trophy,
  Wrench,
} from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Github, Linkedin } from "@/components/portfolio/BrandIcons";
import { CopyEmail } from "@/components/portfolio/Interactions";
import { Workshop } from "@/components/portfolio/Workshop";
import { EvaluationTrail, Snapshot } from "@/components/portfolio/FieldNotes";
import { Pixel } from "@/components/portfolio/Pixel";
import { Reveal } from "@/components/ui/Reveal";
import { experience } from "@/data/experience";
import { toolkit } from "@/data/portfolio";
import { platforms } from "@/data/achievements";
import { site } from "@/data/site";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Workshop />
        <section
          id="experience"
          className="experience section"
          aria-labelledby="career-title"
        >
          <div className="wrap two-col">
            <Reveal>
              <div className="eyebrow">
                <Wrench /> 02 / Experience
              </div>
              <h2 id="career-title">
                Testing AI agents at {experience.company}
                <span>.</span>
              </h2>
              <h3>{experience.role}</h3>
              <p className="dates">
                {experience.period} · {experience.mode}
              </p>
              <p>
                When an AI agent says it fixed a bug, did it actually fix it? I
                built benchmark tasks and 30+ deterministic tests to find out.
              </p>
              <a className="text-link" href={site.resume} download>
                Read my résumé <Download size={18} />
              </a>
            </Reveal>
            <EvaluationTrail />
          </div>
        </section>
        <section
          id="about"
          className="about section"
          aria-labelledby="about-title"
        >
          <div className="wrap">
            <div className="two-col">
              <Snapshot />
              <Reveal>
                <div className="eyebrow">
                  <GraduationCap /> 03 / About me
                </div>
                <h2 id="about-title">
                  Off the clock<span>.</span>
                </h2>
                <p>
                  I’m Ayush, a computer science graduate from{" "}
                  <strong>MNNIT Allahabad</strong>. I like taking things apart,
                  figuring out why they work and putting them back together a
                  little better.
                </p>
                <p>
                  Competitive programming taught me to look for the one input
                  that breaks a solution. I still bring that habit to every app
                  and AI system I build.
                </p>
                <p>
                  Outside the lab, I served as an NCC Lance Corporal and
                  coordinated with the Nepathaya Committee. Flip the photo for
                  the story.
                </p>
                <div className="degree">
                  B.Tech · Computer Science &amp; Engineering · 2022–2026
                </div>
              </Reveal>
            </div>
            <div className="milestones">
              <Trophy size={34} />
              <a href={site.leetcode} target="_blank" rel="noopener noreferrer">
                <strong>500+</strong> DSA problems <ArrowUpRight />
              </a>
              <a href={site.leetcode} target="_blank" rel="noopener noreferrer">
                <strong>{platforms[1].metricValue}</strong> LeetCode peak{" "}
                <ArrowUpRight />
              </a>
              <span>
                <strong>{platforms[0].metricValue}</strong> Codeforces
                Specialist
              </span>
              <span>
                <strong>Alpha</strong> NCC ‘C’ Certificate
              </span>
            </div>
            <div className="tools" id="engineering">
              <h3>
                My toolkit<span>.</span>
              </h3>
              <div>
                {toolkit.map((area, i) => (
                  <details key={area.number}>
                    <summary>
                      {
                        [
                          "AI & machine learning",
                          "Full-stack development",
                          "Systems & infrastructure",
                        ][i]
                      }{" "}
                      <Plus />
                    </summary>
                    <ul className="skills">
                      {area.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section
          id="contact"
          className="contact section"
          aria-labelledby="contact-title"
        >
          <div className="wrap">
            <Pixel name="mail" />
            <div className="eyebrow">04 / Contact</div>
            <h2 id="contact-title">
              Say hello<span>.</span>
            </h2>
            <p>
              Have a role in mind, a project to share, or a tricky edge case?
              I’d love to hear from you.
            </p>
            <div className="contact-row">
              <a className="button primary" href={`mailto:${site.email}`}>
                <Mail />
                {site.email}
              </a>
              <CopyEmail />
            </div>
            <div className="contact-links">
              <a href={site.github} target="_blank" rel="noopener noreferrer">
                <Github /> GitHub
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin /> LinkedIn
              </a>
              <a href={site.resume} download>
                <Download size={16} /> Résumé
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wide">
        <span>
          <Pixel name="bot" /> © {new Date().getFullYear()} Ayush Yadav
        </span>
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
