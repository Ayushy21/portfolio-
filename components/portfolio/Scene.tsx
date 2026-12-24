"use client";

import { useEffect, useState } from "react";
import {
  CloudRain,
  CloudSun,
  Snowflake,
  Sun,
  Sunrise,
  Sunset,
} from "lucide-react";

const modes = [
  ["Auto", CloudSun],
  ["Clear", Sun],
  ["Sunrise", Sunrise],
  ["Sunset", Sunset],
  ["Rain", CloudRain],
  ["Snow", Snowflake],
] as const;
function seasonalScene() {
  const now = new Date(),
    hour = now.getHours(),
    month = now.getMonth();
  if (hour >= 5 && hour < 8) return "Sunrise";
  if (hour >= 17 && hour < 20) return "Sunset";
  if (month === 11 || month === 0) return "Snow";
  if (month >= 5 && month <= 8) return "Rain";
  return "Clear";
}

export function Scene({ pats }: { pats: number }) {
  const [mode, setMode] = useState(0);
  const [auto, setAuto] = useState("Clear");
  useEffect(() => {
    const tick = () => setAuto(seasonalScene());
    const frame = requestAnimationFrame(tick);
    const timer = setInterval(tick, 60000);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
    };
  }, []);
  const [name, Icon] = modes[mode];
  const scene = mode === 0 ? auto : name;
  const next = (mode + 1) % modes.length;
  return (
    <>
      <div aria-hidden="true" className="atmosphere" data-scene={scene}>
        <div className="little-cloud" />
        <div className="wings">
          <i />
          <i />
        </div>
        <div className="hand-motion" />
        <div className="dish-motion" />
        <div className="robot-motion" />
        {!!pats && <div key={pats} className="stretch" />}
        <div className="sky-glow" />
        {(scene === "Snow" || scene === "Rain") && (
          <div className="precipitation">
            {Array.from({ length: 36 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: ((i * 37) % 100) + "%",
                  animationDelay: -((i * 13) % 53) / 10 + "s",
                  animationDuration:
                    (scene === "Rain" ? 0.9 : 6) * (1 + (i % 5) / 7) + "s",
                }}
              />
            ))}
          </div>
        )}
      </div>
      <button
        className="weather square"
        type="button"
        onClick={() => setMode(next)}
        aria-label={
          "Weather · " +
          (mode === 0 ? "Auto, " : "") +
          scene +
          ". Switch to " +
          modes[next][0]
        }
        title={"Weather · " + name + " / Next · " + modes[next][0]}
      >
        <Icon />
        <span aria-live="polite">
          {mode === 0 ? "Auto · " : ""}
          {scene}
        </span>
      </button>
    </>
  );
}
