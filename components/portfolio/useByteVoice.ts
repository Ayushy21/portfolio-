import { useCallback, useEffect, useRef, useState } from "react";
import type { Topic } from "@/lib/byte";

// SpeechRecognition is still prefixed in several browsers.
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  abort(): void;
  stop(): void;
  onresult: (event: {
    results: ArrayLike<{ 0: { transcript: string }; isFinal: boolean }>;
  }) => void;
  onerror: (event: { error: string }) => void;
  onend: () => void;
};
type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

const micErrors: Record<string, string> = {
  "not-allowed":
    "Microphone access is off. Allow it in site settings or type a question.",
  "service-not-allowed":
    "Voice input is blocked in this browser. You can still type.",
  "audio-capture":
    "No microphone found. Check your input device or type below.",
  network: "Speech recognition couldn’t connect. Please try again or type.",
  "no-speech": "I didn’t hear a question. Try again or type below.",
  "language-not-supported":
    "English voice input isn’t available in this browser.",
};

export function useByteVoice() {
  const [playing, setPlaying] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const [partial, setPartial] = useState("");
  const [notice, setNotice] = useState("");
  const [canListen, setCanListen] = useState(true);
  const player = useRef<HTMLAudioElement | null>(null);
  const recording = useRef<Recognition | null>(null);
  const timeout = useRef<number | undefined>(undefined);

  const stop = useCallback(() => {
    const audio = player.current;
    player.current = null;
    audio?.pause();
    setPlaying(null);
    window.clearTimeout(timeout.current);
    const mic = recording.current;
    recording.current = null;
    mic?.abort();
    setListening(false);
    setPartial("");
    setNotice("");
  }, []);

  useEffect(() => {
    function onHide() {
      if (document.hidden) stop();
    }
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", stop);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", stop);
      stop();
    };
  }, [stop]);

  function play(topic: Topic, id: number) {
    stop();
    const audio = new Audio(`/byte/${topic}.mp3`);
    player.current = audio;
    setPlaying(id);
    const end = (failed = false) => {
      if (player.current !== audio) return;
      player.current = null;
      setPlaying(null);
      if (failed)
        setNotice("Couldn’t play that reply. Tap Listen to try again.");
    };
    audio.onended = () => end();
    audio.onerror = () => end(true);
    void audio.play().catch(() => end(true));
  }

  function listen(submit: (text: string) => void) {
    if (recording.current) {
      recording.current.stop();
      return;
    }
    stop();
    const browser = window as SpeechWindow;
    const Engine = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    if (!Engine || !window.isSecureContext) {
      setCanListen(false);
      setNotice(
        "Voice input isn’t available here. Type a question and tap Listen to hear Byte.",
      );
      return;
    }
    try {
      const mic = new Engine();
      recording.current = mic;
      mic.lang = "en-IN";
      mic.continuous = false;
      mic.interimResults = true;
      let finalText = "";
      function finish(error?: string) {
        if (recording.current !== mic) return;
        stop();
        if (error) setNotice(error);
        else if (finalText) submit(finalText.slice(0, 300));
        else setNotice(micErrors["no-speech"]);
      }
      mic.onresult = (event) => {
        if (recording.current !== mic) return;
        const results = Array.from(event.results);
        const text = results
          .map((row) => row[0].transcript)
          .join(" ")
          .trim();
        setPartial(text);
        if (results.every((row) => row.isFinal)) {
          finalText = text;
          finish();
        }
      };
      mic.onerror = (event) =>
        finish(
          micErrors[event.error] ??
            "Voice input stopped. Try again or type below.",
        );
      mic.onend = () => finish();
      setListening(true);
      timeout.current = window.setTimeout(
        () => finish("Listening timed out. Tap the mic to try again."),
        20000,
      );
      mic.start();
    } catch {
      stop();
      setNotice(
        "Couldn’t start the microphone. Check your browser permissions.",
      );
    }
  }
  return { playing, listening, partial, notice, canListen, listen, play, stop };
}
