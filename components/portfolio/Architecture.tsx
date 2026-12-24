"use client";

import { useState } from "react";
import { ArrowRight, Box, Cpu, Layers, Monitor } from "lucide-react";
import { architecture } from "@/data/lab";
import type { ProjectId } from "@/data/portfolio";

const icons = [Monitor, Layers, Cpu, Box];

export function Architecture({ id }: { id: ProjectId }) {
  const [step, setStep] = useState(0);
  const flow = architecture[id];
  return (
    <div className={`blueprint cart-${id}`}>
      <div
        className="flow"
        role="group"
        aria-label="Choose an architecture stage"
      >
        {flow.map(([label], i) => {
          const Icon = icons[i];
          return (
            <button
              key={label}
              aria-pressed={i === step}
              onClick={() => setStep(i)}
            >
              <Icon />
              {label}
              {i < flow.length - 1 && (
                <i
                  aria-hidden="true"
                  style={{ animationDelay: i * 0.85 + "s" }}
                />
              )}
            </button>
          );
        })}
      </div>
      <div className="flow-caption">
        <p aria-live="polite" key={step}>
          <strong>
            {step + 1} / {flow.length} · {flow[step][0]}
          </strong>{" "}
          {flow[step][1]}
        </p>
        <button
          className="square"
          aria-label="Next architecture stage"
          onClick={() => setStep((step + 1) % flow.length)}
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
