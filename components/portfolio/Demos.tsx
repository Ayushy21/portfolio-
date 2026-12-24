"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  CircleX,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Unplug,
  Wrench,
} from "lucide-react";

type Item = { name: string };
const cases: { input: Item[]; expected: string | null }[] = [
  { input: [{ name: "Byte" }], expected: "Byte" },
  { input: [], expected: null },
];

function check(patched: boolean) {
  return cases.map(({ input, expected }) => {
    try {
      const actual = patched ? (input[0]?.name ?? null) : input[0].name;
      return { pass: actual === expected, value: JSON.stringify(actual) };
    } catch {
      return { pass: false, value: "TypeError" };
    }
  });
}

export function CodeDemo({ onComplete }: { onComplete: () => void }) {
  const [patched, setPatched] = useState(false);
  const [results, setResults] = useState<ReturnType<typeof check>>();
  const passed = results?.every((result) => result.pass);
  const failed = results && !passed;

  return (
    <div className="demo">
      <div className="console-label">
        getFirst.ts <span>01 / Review</span>
      </div>
      <p>Return the first name, or null if the list is empty.</p>
      <pre>
        <code>
          <b>function</b> getFirst(items) {"{"}
          {"\n"}
          <span className={patched ? "good" : failed ? "bad" : ""}>
            {"  "}return items[0]{patched ? "?.name ?? null" : ".name"}
          </span>
          {"\n"}
          {"}"}
        </code>
      </pre>
      <div className="console-label">
        Test cases <span>02 / Verify</span>
      </div>
      {cases.map(({ input }, i) => (
        <div className="case" key={i}>
          <code>{JSON.stringify(input)}</code>
          {results ? (
            <span className={results[i].pass ? "good" : "bad"}>
              {results[i].pass ? <Check /> : <CircleX />} {results[i].value}
            </span>
          ) : (
            <span>Ready</span>
          )}
        </div>
      ))}
      <p role="status" className={failed ? "bad" : passed ? "good" : ""}>
        {failed
          ? "1/2 passed. The empty list has no first item."
          : passed
            ? "2/2 passed. The empty list now returns null."
            : patched
              ? "Patch applied. Verify it against both inputs."
              : "Will both tests pass? Try the generated function."}
      </p>
      <div className="controls">
        {passed ? (
          <button
            onClick={() => {
              setPatched(false);
              setResults(undefined);
            }}
          >
            <RotateCcw /> Start over
          </button>
        ) : failed ? (
          <button
            onClick={() => {
              setPatched(true);
              setResults(undefined);
            }}
          >
            <Wrench /> Apply fix
          </button>
        ) : (
          <button
            data-fanfare={patched || undefined}
            onClick={() => {
              const results = check(patched);
              setResults(results);
              if (results.every((test) => test.pass)) onComplete();
            }}
          >
            <Play /> {patched ? "Rerun tests" : "Run tests"}
          </button>
        )}
      </div>
    </div>
  );
}

const updates = [0.36, 0.57, 0.93];

export function SentinelDemo({ onComplete }: { onComplete: () => void }) {
  const [online, setOnline] = useState([true, true, true]);
  const [merged, setMerged] = useState(false);
  const active = updates.filter((_, i) => online[i]);
  const mean = active.reduce((sum, value) => sum + value, 0) / active.length;
  return (
    <div className="demo network">
      <div className="console-label">
        Federated learning <span>Sample round</span>
      </div>
      <p>
        Each gateway shares one model weight. Raw traffic stays local. Select a
        gateway to connect or disconnect it.
      </p>
      <div className="nodes">
        <div>
          <ShieldCheck /> Global weight{" "}
          <strong>{merged ? mean.toFixed(2) : "—"}</strong>
        </div>
        <svg viewBox="0 0 300 50" preserveAspectRatio="none" aria-hidden="true">
          {online.map(
            (on, i) =>
              on && (
                <path
                  key={i}
                  className={merged ? "transmit" : ""}
                  d={`M${50 + 100 * i} 50V25H150V0`}
                />
              ),
          )}
        </svg>
        {updates.map((value, i) => (
          <button
            key={value}
            aria-pressed={online[i]}
            disabled={online[i] && active.length === 1}
            onClick={() => {
              setOnline(online.map((on, idx) => (i === idx ? !on : on)));
              setMerged(false);
            }}
          >
            Node {i + 1}
            <strong>{online[i] ? value : <Unplug />}</strong>
          </button>
        ))}
      </div>
      <p role="status">
        {merged
          ? `Average weight ≈ (${active.join(" + ")}) / ${active.length} ≈ ${mean.toFixed(2)}`
          : `${active.length} of 3 gateways ready. At least one must stay online.`}
      </p>
      <div className="controls">
        {merged ? (
          <button
            onClick={() => {
              setOnline([true, true, true]);
              setMerged(false);
            }}
          >
            <RotateCcw /> Reset network
          </button>
        ) : (
          <button
            onClick={() => {
              setMerged(true);
              onComplete();
            }}
            data-fanfare
          >
            Merge updates <ArrowRight />
          </button>
        )}
      </div>
    </div>
  );
}

const replies = [
  "Message delivered! I’m a local demo. Ask me about Ayush, his projects, or how to get in touch.",
  "Ayush studied computer science at MNNIT Allahabad and worked on agent evaluation at Xelron.",
  "Try a CodeSense review, merge updates in Sentinel or take a VedaAI quiz. You can also brighten a photo in Low Light or follow packets in the DPI Engine.",
  "Use the Contact link below to email Ayush. This chat stays in your browser.",
];

function reply(message: string) {
  if (/contact|email|reach|hire/i.test(message)) return replies[3];
  if (/projects?|codesense|sentinel|built|veda|low.light|dpi/i.test(message))
    return replies[2];
  if (/ayush|work|study|experience/i.test(message)) return replies[1];
  return replies[0];
}

export function ChatDemo({ onComplete }: { onComplete: () => void }) {
  const [messages, setMessages] = useState([
    "Hi! I’m Byte. Ask me about Ayush or his projects.",
  ]);
  const log = useRef<HTMLDivElement>(null);
  const waiting = messages.length % 2 === 0;
  useEffect(() => {
    const node = log.current;
    if (node) node.scrollTop = node.scrollHeight;
    if (!waiting) return;
    const id = window.setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        reply(previous[previous.length - 1]),
      ]);
    }, 650);
    return () => window.clearTimeout(id);
  }, [messages, waiting]);
  return (
    <div className="demo chat">
      <div className="console-label">
        Byte <span>● Online</span>
      </div>
      <div
        className="messages"
        ref={log}
        role="log"
        aria-label="Chat messages"
        tabIndex={0}
      >
        {messages.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
        {waiting && <p>Typing…</p>}
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const message = String(
            new FormData(form).get("message") ?? "",
          ).trim();
          if (!message || waiting) return;
          setMessages([...messages, message]);
          onComplete();
          form.reset();
        }}
      >
        <input
          name="message"
          aria-label="Message Byte"
          maxLength={240}
          autoComplete="off"
          placeholder="Type a message…"
          required
        />
        <button aria-label="Send message" disabled={waiting}>
          <Send />
        </button>
      </form>
      <small>Scripted replies · Messages stay on this device.</small>
    </div>
  );
}
