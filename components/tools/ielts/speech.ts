"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Text-to-speech: English voices for the recordings and the examiner  */
/* ------------------------------------------------------------------ */

export function ttsSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (!ttsSupported()) return Promise.resolve([]);
  const voices = window.speechSynthesis.getVoices();
  if (voices.length) return Promise.resolve(voices);
  return new Promise((resolve) => {
    const done = () => resolve(window.speechSynthesis.getVoices());
    window.speechSynthesis.addEventListener("voiceschanged", done, { once: true });
    window.setTimeout(done, 1500);
  });
}

const FEMALE = /female|samantha|karen|serena|kate|moira|tessa|susan|hazel|libby|sonia|zira|aria|jenny|natasha|fiona|victoria|catherine|martha|emma|olivia|amy|joanna|salli/i;
const MALE = /\bmale|daniel|arthur|oliver|george|ryan|alex|david|mark|guy|thomas|james|william|brian|matthew|rishi|fred|lee|christopher|eric/i;
const NATURAL = /natural|neural|online|google|enhanced|premium/i;

export interface VoicePair {
  female: SpeechSynthesisVoice | null;
  male: SpeechSynthesisVoice | null;
}

let cachedPair: Promise<VoicePair> | null = null;

/** Two English voices, preferring British and natural-sounding ones. */
export function englishVoices(): Promise<VoicePair> {
  if (cachedPair) return cachedPair;
  cachedPair = loadVoices().then((all) => {
    const english = all.filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith("en"));
    const rank = (v: SpeechSynthesisVoice) =>
      (v.lang.toLowerCase().includes("gb") ? 4 : v.lang.toLowerCase().match(/au|nz|ie/) ? 2 : 0) + (NATURAL.test(v.name) ? 3 : 0);
    const sorted = [...english].sort((a, b) => rank(b) - rank(a));
    // Check "female" first: the MALE pattern would also match "Female".
    const female = sorted.find((v) => FEMALE.test(v.name)) ?? null;
    const male = sorted.find((v) => !FEMALE.test(v.name) && MALE.test(v.name)) ?? null;
    const fallbackA = sorted[0] ?? null;
    const fallbackB = sorted.find((v) => v !== (female ?? fallbackA)) ?? fallbackA;
    return { female: female ?? fallbackA, male: male ?? fallbackB };
  });
  return cachedPair;
}

/** Splits long lines so Chrome never has to hold one very long utterance. */
export function splitSentences(text: string): string[] {
  const parts = text.match(/[^.!?]+[.!?]+["']?(\s|$)|[^.!?]+$/g);
  return parts ? parts.map((s) => s.trim()).filter(Boolean) : [text];
}

export function speak(
  text: string,
  opts: { voice?: SpeechSynthesisVoice | null; rate?: number; pitch?: number } = {}
): Promise<void> {
  return new Promise((resolve) => {
    if (!ttsSupported()) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    if (opts.voice) {
      u.voice = opts.voice;
      u.lang = opts.voice.lang;
    } else {
      u.lang = "en-GB";
    }
    u.rate = opts.rate ?? 0.95;
    u.pitch = opts.pitch ?? 1;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
  });
}

export function stopSpeaking() {
  if (ttsSupported()) window.speechSynthesis.cancel();
}

/* ------------------------------------------------------------------ */
/*  Speech recognition (Chrome, Edge, Safari)                           */
/* ------------------------------------------------------------------ */

interface RecognitionResult {
  isFinal: boolean;
  0: { transcript: string };
}
interface RecognitionEvent {
  resultIndex: number;
  results: { length: number; [i: number]: RecognitionResult };
}
interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: RecognitionEvent) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
type RecognitionCtor = new () => Recognition;

function recognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function recognitionSupported(): boolean {
  return recognitionCtor() !== null;
}

/**
 * Live transcript of the microphone. Chrome ends a session after a pause,
 * so it restarts itself until stop() is called.
 */
export function useSpeechToText() {
  const [finalText, setFinalText] = useState("");
  const [interim, setInterim] = useState("");
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recRef = useRef<Recognition | null>(null);
  const wantRef = useRef(false);
  const finalRef = useRef("");
  const interimRef = useRef("");

  const start = useCallback(() => {
    const Ctor = recognitionCtor();
    if (!Ctor) return;
    finalRef.current = "";
    interimRef.current = "";
    setFinalText("");
    setInterim("");
    setError(null);
    wantRef.current = true;

    const begin = () => {
      const rec = new Ctor();
      rec.lang = "en-GB";
      rec.continuous = true;
      rec.interimResults = true;
      rec.onresult = (e) => {
        let live = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i];
          if (!r) continue;
          if (r.isFinal) finalRef.current = `${finalRef.current} ${r[0].transcript}`.trim();
          else live += r[0].transcript;
        }
        interimRef.current = live;
        setFinalText(finalRef.current);
        setInterim(live);
      };
      rec.onerror = (e) => {
        if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          wantRef.current = false;
          setError("Microphone access was blocked, so your speech can't be transcribed.");
        }
      };
      rec.onend = () => {
        if (wantRef.current) {
          try {
            begin();
          } catch {
            setListening(false);
          }
        } else {
          setListening(false);
        }
      };
      recRef.current = rec;
      rec.start();
    };

    try {
      begin();
      setListening(true);
    } catch {
      setError("Speech recognition could not start.");
    }
  }, []);

  /** Stops listening and returns the final transcript, including words still being recognised. */
  const stop = useCallback((): Promise<string> => {
    wantRef.current = false;
    return new Promise((resolve) => {
      const rec = recRef.current;
      if (!rec) return resolve(finalRef.current);
      // Stopping makes the recogniser finalise its last words; if it takes
      // too long, keep the words it had not finalised yet.
      const timer = window.setTimeout(() => {
        setListening(false);
        resolve(`${finalRef.current} ${interimRef.current}`.trim());
      }, 1500);
      rec.onend = () => {
        window.clearTimeout(timer);
        setListening(false);
        resolve(finalRef.current);
      };
      try {
        rec.stop();
      } catch {
        window.clearTimeout(timer);
        setListening(false);
        resolve(`${finalRef.current} ${interimRef.current}`.trim());
      }
    });
  }, []);

  useEffect(
    () => () => {
      wantRef.current = false;
      try {
        recRef.current?.abort();
      } catch {
        /* ignore */
      }
    },
    []
  );

  return { start, stop, finalText, interim, listening, error };
}
