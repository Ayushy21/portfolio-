"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Pixel } from "./Pixel";

const stages = [
  [
    "Design",
    "Write a developer task",
    "I turned debugging, command-line execution and error handling into realistic tasks for Terminal-Bench, Finch and Terminus.",
  ],
  [
    "Run",
    "Follow the agent",
    "I read execution traces to see which commands the agent ran, what it changed and where its approach broke down.",
  ],
  [
    "Verify",
    "Check the actual result",
    "I designed 30+ deterministic edge-case tests. An oracle supplied the expected result so repeated runs could be checked against the same standard.",
  ],
  [
    "Refine",
    "Find the source of failure",
    "Sometimes the evaluation itself was the problem. I worked with senior engineers to refine the task instructions, validation logic and automated pipeline.",
  ],
];

export function EvaluationTrail() {
  const [step, setStep] = useState(0);
  const last = step === stages.length - 1;
  return (
    <div className="trail">
      <noscript>
        {stages.map(([name, title, text]) => (
          <div key={name} className="trail-note">
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </noscript>
      <div
        className="trail-stops"
        role="group"
        aria-label="Explore my evaluation workflow"
      >
        <span
          className="trail-progress"
          style={{ transform: `scaleX(${step / (stages.length - 1)})` }}
        />
        <span
          className="trail-bot"
          style={{ transform: `translateX(${step * 100}%)` }}
        >
          <Pixel key={step} name="bot" />
        </span>
        {stages.map(([name], i) => (
          <button
            key={name}
            aria-pressed={step === i}
            onClick={() => setStep(i)}
          >
            <span className="pin" data-visited={i < step} />
            {name}
          </button>
        ))}
      </div>
      <div className="trail-note" aria-live="polite">
        <div key={step}>
          <h3>{stages[step][1]}</h3>
          <p>{stages[step][2]}</p>
        </div>
      </div>
      <div className="trail-controls">
        <button
          className="square"
          disabled={step === 0}
          onClick={() => setStep(step - 1)}
          aria-label="Previous step"
        >
          <ArrowLeft />
        </button>
        <span>0{step + 1} / 04</span>
        <button
          className="button small"
          onClick={() => setStep(last ? 0 : step + 1)}
        >
          {last ? (
            <>
              Restart <RotateCcw />
            </>
          ) : (
            <>
              Next step <ArrowRight />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function Snapshot() {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      className="snapshot"
      aria-pressed={flipped}
      onClick={() => setFlipped(!flipped)}
    >
      <span className="snapshot-faces">
        <span className="snapshot-note" aria-hidden={!flipped}>
          <Pixel name="star" />
          <strong>Notes from campus</strong>I served as an NCC Lance Corporal,
          earned an Alpha grade on my NCC ‘C’ Certificate, and coordinated with
          the Nepathaya Committee. I learned how to lead a team and when to step
          back and listen.
        </span>
        <Image
          aria-hidden={flipped}
          width={1448}
          height={1086}
          src="/lab-buddies.webp"
          alt="Pixel illustration of Ayush and Byte on campus"
          sizes="(max-width: 800px) 88vw, 440px"
        />
      </span>
      <span className="caption">
        {flipped ? "Back to the photo" : "Ayush & Byte"}{" "}
        <span>
          <RotateCcw size={15} /> Flip
        </span>
      </span>
    </button>
  );
}
