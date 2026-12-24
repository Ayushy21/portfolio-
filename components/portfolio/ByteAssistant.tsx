"use client";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  Download,
  Mail,
  Mic,
  Monitor,
  RotateCcw,
  Send,
  Square,
  UserRound,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { selectedProjects, type ProjectId } from "@/data/portfolio";
import { site } from "@/data/site";
import { experience } from "@/data/experience";
import { answerQuestion, replies, type Answer, type Topic } from "@/lib/byte";
import { Pixel } from "./Pixel";
import { useByteVoice } from "./useByteVoice";
import { inferIntent } from "@/lib/local-intent";

type Message = Answer & { id: number; question: string };
const initial: Message = { id: 0, question: "", topic: "welcome" };
const starters = [
  { icon: UserRound, label: "About Ayush", question: "Who is Ayush?" },
  { icon: Monitor, label: "Projects", question: "What has he built?" },
  {
    icon: BriefcaseBusiness,
    label: "Experience",
    question: "Where did he intern?",
  },
  { icon: Mail, label: "Get in touch", question: "How can I reach him?" },
];

const sections: Partial<Record<Topic, [string, string]>> = {
  about: ["About Ayush", "about"],
  skills: ["View toolkit", "engineering"],
  experience: ["See experience", "experience"],
  education: ["About Ayush", "about"],
  achievements: ["Coding milestones", "stats"],
  campus: ["Campus photo", "about"],
};

function Bars() {
  return (
    <span className="byte-bars" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

type Props = {
  select: (id: ProjectId) => void;
  launcher: RefObject<HTMLButtonElement | null>;
};

export function ByteAssistant({ select, launcher }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const pending = useRef<AbortController | null>(null);
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([initial]);
  const [draft, setDraft] = useState("");
  // Voice questions get spoken answers by default. Typed questions stay quiet.
  const [autoVoice, setAutoVoice] = useState<boolean | null>(null);
  const voice = useByteVoice();
  const last = messages[messages.length - 1];

  useEffect(() => {
    const node = log.current;
    const answer = node
      ?.querySelectorAll(".byte-answer")
      .item(messages.length - 1);
    if (node && answer) {
      // Reveal the beginning of long answers on small screens.
      node.scrollTop +=
        answer.getBoundingClientRect().top -
        node.getBoundingClientRect().top -
        12;
    }
  }, [messages, voice.listening, voice.notice]);

  useEffect(() => () => pending.current?.abort(), []);

  function cancelPending() {
    pending.current?.abort();
    pending.current = null;
    setThinking(false);
  }

  async function submit(raw: string, spoken = false, explicit?: Answer) {
    const question = raw.trim();
    if (!question) return;
    cancelPending();
    let answer = explicit ?? answerQuestion(question, last.project);
    if (answer.topic === "unknown" && "LanguageModel" in window) {
      const controller = new AbortController();
      pending.current = controller;
      setThinking(true);
      voice.stop();
      const timer = window.setTimeout(() => controller.abort(), 3200);
      answer = await Promise.race([
        inferIntent(question, last, controller.signal),
        new Promise<Answer>((resolve) =>
          controller.signal.addEventListener(
            "abort",
            () => resolve({ topic: "unknown" }),
            { once: true },
          ),
        ),
      ]);
      window.clearTimeout(timer);
      if (pending.current !== controller) return;
      cancelPending();
      if (!dialog.current?.open || document.hidden) return;
    }
    const id = nextId.current++;
    if (autoVoice ?? spoken) voice.play(answer.topic, id);
    else voice.stop();
    setMessages((previous) => [
      ...previous.slice(-29),
      { id, question, ...answer },
    ]);
    setDraft("");
  }

  function reset() {
    cancelPending();
    voice.stop();
    setMessages([initial]);
    setDraft("");
  }

  function close() {
    voice.stop();
    dialog.current?.close();
  }

  function openProject(id: ProjectId) {
    select(id);
    close();
  }

  function links({ topic, project, insight, compare }: Answer) {
    const item = selectedProjects.find((p) => p.id === project);
    const section = sections[topic];
    if (compare)
      return (
        <>
          {selectedProjects
            .filter((p) => compare.includes(p.id))
            .map((p) => (
              <p className="byte-stack" key={p.id}>
                <a className="byte-email" href={"/projects/" + p.id}>
                  {p.label} ↗
                </a>{" "}
                {p.description}
              </p>
            ))}
        </>
      );
    if (item)
      return (
        <>
          {insight && <p className="byte-stack">{insight}</p>}
          {topic === "stack" && (
            <p className="byte-stack">
              {item.name} · {item.stack.join(" · ")}
            </p>
          )}
          <div className="byte-links">
            <a href="#work" onClick={() => openProject(item.id)} data-mute>
              Try {item.label}
              <ArrowUpRight />
            </a>
            <a href={"/projects/" + item.id} data-mute>
              Architecture <ArrowUpRight />
            </a>
            <a
              href={item.source}
              target="_blank"
              rel="noopener noreferrer"
              data-mute
            >
              Source code
              <ArrowUpRight />
            </a>
          </div>
        </>
      );
    if (topic === "projects")
      return (
        <div className="byte-projects">
          {selectedProjects.map((p) => (
            <button
              key={p.id}
              data-mute
              onClick={() =>
                submit(p.label, false, { topic: p.id, project: p.id })
              }
            >
              <Pixel name={p.id} />
              {p.label}
            </button>
          ))}
        </div>
      );
    if (topic === "links")
      return (
        <div className="byte-links">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            data-mute
          >
            GitHub <ArrowUpRight />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-mute
          >
            LinkedIn <ArrowUpRight />
          </a>
          <a
            href={site.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            data-mute
          >
            LeetCode <ArrowUpRight />
          </a>
        </div>
      );
    if (topic === "contact" || topic === "hire")
      return (
        <>
          <a className="byte-email" href={`mailto:${site.email}`} data-mute>
            {site.email}
          </a>
          <div className="byte-links">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-mute
            >
              LinkedIn <ArrowUpRight />
            </a>
            <a href="#contact" onClick={close} data-mute>
              Contact section <ArrowUpRight />
            </a>
            <a href="/recruiter" data-mute>
              Recruiter view <ArrowUpRight />
            </a>
          </div>
        </>
      );
    if (topic === "resume")
      return (
        <div className="byte-links">
          <a href={site.resume} download data-mute>
            Download résumé <Download />
          </a>
        </div>
      );
    if (section)
      return (
        <>
          {topic === "about" && (
            <p className="byte-stack">Based in {site.location}</p>
          )}
          {topic === "experience" && (
            <p className="byte-stack">
              {experience.period} · {experience.mode}
            </p>
          )}
          <div className="byte-links">
            <a href={`#${section[1]}`} onClick={close} data-mute>
              {section[0]}
              <ArrowUpRight />
            </a>
          </div>
        </>
      );
  }

  const prompts = last.project
    ? [
        ...(last.topic !== "stack" ? ["Tech stack"] : []),
        "How does it work?",
        "Similar project",
        "Next project",
        "All projects",
      ]
    : last.topic === "about"
      ? ["Education", "Skills", "Experience", "Campus", "Résumé"]
      : last.topic === "experience"
        ? ["Skills", "Education", "Achievements", "Résumé"]
        : last.topic === "projects"
          ? [
              "AI role",
              "Full-stack role",
              "Systems role",
              "Experience",
              "Skills",
              "Contact",
            ]
          : ["Skills", "Projects", "Experience", "Résumé", "Contact"].filter(
              (p) => answerQuestion(p).topic !== last.topic,
            );

  return (
    <>
      <button
        type="button"
        className="byte-launch"
        ref={launcher}
        aria-label="Ask Byte by voice or chat"
        aria-haspopup="dialog"
        aria-controls="byte-dialog"
        data-mute
        onClick={() => {
          dialog.current?.showModal();
          if (log.current) log.current.scrollTop = log.current.scrollHeight;
        }}
      >
        <span>
          <Pixel name="bot" />
        </span>
        <strong>Ask Byte</strong>
        <Bars />
      </button>
      <dialog
        ref={dialog}
        id="byte-dialog"
        className="byte-dialog"
        aria-labelledby="byte-title"
        onCancel={voice.stop}
        onClose={() => {
          cancelPending();
          voice.stop();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="byte-shell">
          <header className="byte-header">
            <span className="byte-avatar" data-active={voice.playing !== null}>
              <Pixel name="bot" />
            </span>
            <div className="byte-name">
              <h2 id="byte-title">Ask Byte</h2>
              <span>
                {voice.listening
                  ? "Listening…"
                  : voice.playing !== null
                    ? "Speaking…"
                    : "Ayush’s lab guide"}
              </span>
            </div>
            <button
              className="square"
              data-mute
              type="button"
              aria-label="Automatic voice replies"
              disabled={thinking}
              aria-pressed={!!autoVoice}
              title={autoVoice ? "Mute voice replies" : "Hear every reply"}
              onClick={() => {
                if (autoVoice) voice.stop();
                else voice.play(last.topic, last.id);
                setAutoVoice(!autoVoice);
              }}
            >
              {autoVoice ? <Volume2 /> : <VolumeX />}
            </button>
            <button
              className="square"
              data-mute
              type="button"
              title="Start over"
              aria-label="Clear conversation"
              onClick={reset}
            >
              <RotateCcw />
            </button>
            <button
              className="square"
              data-mute
              type="button"
              aria-label="Close Byte"
              onClick={close}
            >
              <X />
            </button>
          </header>
          <div
            className="byte-log"
            ref={log}
            role="log"
            aria-label="Conversation with Byte"
            tabIndex={0}
          >
            {messages.map((message) => (
              <div key={message.id} className="byte-turn">
                {message.question && (
                  <p className="byte-question">
                    <span className="sr-only">You asked </span>
                    {message.question}
                  </p>
                )}
                <div className="byte-answer">
                  <p>
                    <span className="sr-only">Byte says </span>
                    {replies[message.topic]}
                  </p>
                  {links(message)}
                  <button
                    type="button"
                    data-mute
                    className="byte-listen"
                    onClick={() =>
                      voice.playing === message.id
                        ? voice.stop()
                        : voice.play(message.topic, message.id)
                    }
                  >
                    {voice.playing === message.id ? (
                      <>
                        <Bars /> Stop audio
                      </>
                    ) : (
                      <>
                        <Volume2 /> Listen
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
            {last.id === 0 && (
              <div className="byte-starters">
                {starters.map(({ icon: Icon, label, question }) => (
                  <button
                    key={label}
                    data-mute
                    onClick={() => submit(question)}
                  >
                    <Icon />
                    {label}
                  </button>
                ))}
              </div>
            )}
            <div className="byte-prompts">
              {(last.id === 0
                ? ["Best AI project", "Skills", "Résumé", "GitHub"]
                : prompts
              ).map((text) => (
                <button
                  key={text}
                  type="button"
                  data-mute
                  onClick={() => submit(text)}
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
          <form
            className="byte-composer"
            onSubmit={(event) => {
              event.preventDefault();
              submit(draft);
            }}
          >
            <div className="byte-status" role="status">
              {thinking ? (
                "Matching your question on this device…"
              ) : voice.listening ? (
                <>
                  <Bars />
                  <span>{voice.partial || "Listening… Ask a question."}</span>
                  <button type="button" data-mute onClick={voice.stop}>
                    Cancel
                  </button>
                </>
              ) : (
                voice.notice ||
                (voice.canListen
                  ? "Tap the mic to talk. Your browser may process speech online."
                  : "Use text chat and tap Listen for audio.")
              )}
            </div>
            <div className="byte-entry">
              {voice.canListen && (
                <button
                  className="square primary byte-mic"
                  disabled={thinking}
                  type="button"
                  data-mute
                  aria-label={
                    voice.listening ? "Finish speaking" : "Ask by voice"
                  }
                  aria-pressed={voice.listening}
                  onClick={() =>
                    voice.listen((text) => {
                      if (autoVoice === null) setAutoVoice(true);
                      submit(text, true);
                    })
                  }
                >
                  {voice.listening ? <Square fill="currentColor" /> : <Mic />}
                </button>
              )}
              <input
                aria-label="Question for Byte"
                placeholder="Ask about Ayush…"
                maxLength={300}
                autoComplete="off"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                readOnly={voice.listening || thinking}
              />
              <button
                className="square byte-send"
                data-mute
                type="submit"
                aria-label="Send question"
                disabled={!draft.trim() || voice.listening || thinking}
              >
                <Send />
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}
