"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronsLeftRight,
  CircleX,
  Play,
  RotateCcw,
} from "lucide-react";

const questions = [
  {
    subject: "Computing",
    question: "Which data structure takes out the oldest item first?",
    choices: ["Stack", "Queue", "Set"],
    correct: 1,
    reason:
      "A queue works like a line at a ticket counter. The first to arrive is served first.",
  },
  {
    subject: "Space",
    question: "Which planet has the shortest day?",
    choices: ["Jupiter", "Mars", "Venus"],
    correct: 0,
    reason: "Jupiter spins once in just under ten hours.",
  },
  {
    subject: "Biology",
    question:
      "Which part of a plant cell captures sunlight for photosynthesis?",
    choices: ["Nucleus", "Cell wall", "Chloroplast"],
    correct: 2,
    reason: "Chloroplasts contain chlorophyll, a pigment that absorbs light.",
  },
];

export function QuizDemo({ onComplete }: { onComplete: () => void }) {
  const [topic, setTopic] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const item = questions[topic];

  function chooseTopic(index: number) {
    setTopic(index);
    setAnswer(null);
  }

  return (
    <div className="demo">
      <div className="console-label">
        VedaAI <span>Sample quiz</span>
      </div>
      <div className="options" role="group" aria-label="Subject">
        {questions.map(({ subject }, index) => (
          <button
            key={subject}
            aria-pressed={topic === index}
            onClick={() => chooseTopic(index)}
          >
            {subject}
          </button>
        ))}
      </div>
      <div
        key={topic}
        className="quiz-sheet"
        role="group"
        aria-label={item.question}
      >
        <strong>{item.question}</strong>
        {item.choices.map((choice, i) => (
          <button
            key={choice}
            onClick={() => {
              setAnswer(i);
              if (i === item.correct) onComplete();
            }}
            aria-pressed={answer === i}
            data-result={
              answer === null
                ? undefined
                : i === item.correct
                  ? "correct"
                  : i === answer
                    ? "incorrect"
                    : undefined
            }
          >
            <span>{String.fromCharCode(65 + i)}</span> {choice}
            {answer !== null &&
              (i === item.correct ? <Check /> : answer === i && <CircleX />)}
          </button>
        ))}
      </div>
      <p role="status">
        {answer === null ? (
          "Select an answer to check your work."
        ) : (
          <>
            <strong className={answer === item.correct ? "good" : "bad"}>
              {answer === item.correct ? "Correct!" : "Not quite."}
            </strong>{" "}
            {item.reason}
          </>
        )}
      </p>
      <div className="controls">
        <button onClick={() => chooseTopic((topic + 1) % questions.length)}>
          Next subject <ArrowRight />
        </button>
      </div>
    </div>
  );
}

const scenes = [
  { name: "Village", row: 1, score: "15.27" },
  { name: "Flowers", row: 0, score: "26.05" },
];

// The notebook saved three 458px square crops in each row of a single figure.
// Inset by two pixels on each edge to keep the white gutters outside the frame.
function frame(row: number, column: number) {
  return {
    backgroundPosition: `${((23 + column * 495) / (1489 - 454)) * 100}% ${((34 + row * 495) / (1423 - 454)) * 100}%`,
  };
}

export function ComparisonDemo({ onComplete }: { onComplete: () => void }) {
  const [scene, setScene] = useState(scenes[0]);
  const [reference, setReference] = useState(false);
  const [split, setSplit] = useState(45);
  const right = reference ? "Reference" : "Model output";
  return (
    <div className="demo">
      <div className="console-label">
        Notebook{" "}
        <span className="metric">
          <abbr title="Peak signal-to-noise ratio of the model output against the reference photo">
            PSNR
          </abbr>{" "}
          {scene.score} dB
        </span>
      </div>
      <div className="comparison">
        <div
          key={scene.name}
          className="compare-frame"
          style={frame(scene.row, reference ? 2 : 1)}
        />
        <div
          className="compare-frame"
          style={{
            ...frame(scene.row, 0),
            clipPath: `inset(0 ${100 - split}% 0 0)`,
          }}
        />
        <span className="split-line" style={{ left: split + "%" }}>
          <ChevronsLeftRight />
        </span>
        {split > 20 && <span className="input-label">Input</span>}
        {split < 65 && <span className="output-label">{right}</span>}
        <input
          type="range"
          aria-label={`${scene.name} input versus ${right}`}
          min="0"
          max="100"
          value={split}
          aria-valuetext={`${split}% input, ${100 - split}% ${right}`}
          onChange={(event) => {
            setSplit(event.target.valueAsNumber);
            onComplete();
          }}
        />
      </div>
      <p>
        Drag the divider to compare. The reference is the original well-lit
        photo.
      </p>
      <div
        className="options photo-tools"
        role="group"
        aria-label="Comparison settings"
      >
        {scenes.map((item) => (
          <button
            key={item.name}
            aria-pressed={scene === item}
            onClick={() => setScene(item)}
          >
            {item.name}
          </button>
        ))}
        <button
          aria-pressed={reference}
          onClick={() => setReference(!reference)}
        >
          Reference
        </button>
      </div>
    </div>
  );
}

const streams = ["docs.test", "video.test", "chat.test"];

export function TraceDemo({ onComplete }: { onComplete: () => void }) {
  const [blocked, setBlocked] = useState<string | null>(streams[1]);
  const [run, setRun] = useState(0);
  const filtered = blocked ? 1 : 0;
  return (
    <div className="demo">
      <div className="console-label">
        Traffic rules <span>Simulation</span>
      </div>
      <p>
        Choose one site to filter, then follow three sample packets. Select the
        same site again to allow all.
      </p>
      <div className="options policy" role="group" aria-label="Site to filter">
        {streams.map((site) => (
          <button
            key={site}
            aria-pressed={blocked === site}
            onClick={() => {
              setBlocked(blocked === site ? null : site);
              setRun(0);
            }}
          >
            {site}
          </button>
        ))}
      </div>
      <div className="trace">
        <div className="route">
          <span>Capture</span>
          <span>Worker</span>
          <span>Decision</span>
        </div>
        <div key={run} className={run ? "running" : undefined}>
          {streams.map((site, index) => (
            <div className="route" key={site}>
              <span>{site}</span>
              <div className="wire">
                <i />
                {index + 1}
              </div>
              <span className={run ? (site === blocked ? "bad" : "good") : ""}>
                {run ? (site === blocked ? "Filtered" : "Forwarded") : "Ready"}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p role="status" key={run} className={run ? "trace-result" : undefined}>
        {run
          ? `${streams.length - filtered} forwarded · ${filtered} filtered`
          : "Three packets ready to trace."}
      </p>
      <div className="controls">
        <button
          onClick={() => {
            setRun(run + 1);
            onComplete();
          }}
        >
          {run ? (
            <>
              <RotateCcw /> Replay
            </>
          ) : (
            <>
              <Play /> Run trace
            </>
          )}
        </button>
      </div>
    </div>
  );
}
