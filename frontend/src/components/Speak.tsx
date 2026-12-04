"use client";

import { useState } from "react";
import { Volume2 } from "lucide-react";
import { useSettings } from "@/lib/settings";

/**
 * "Listen" button: reads the text aloud with the phone's own voice (Web Speech API).
 * Helps dealers who find reading hard. A Bangla voice must be installed on the phone;
 * if none is available the phone may use a different voice or stay silent.
 */
export function Speak({ text, className = "" }: { text: string; className?: string }) {
  const { lang } = useSettings();
  const [on, setOn] = useState(false);

  const play = () => {
    try {
      const synth = window.speechSynthesis;
      if (!synth) return;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === "bn" ? "bn-BD" : "en-GB";
      u.rate = 0.9;
      u.onend = () => setOn(false);
      u.onerror = () => setOn(false);
      setOn(true);
      synth.speak(u);
    } catch {
      setOn(false);
    }
  };

  return (
    <button
      type="button"
      onClick={play}
      aria-label={lang === "bn" ? "শুনুন" : "Listen"}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 px-3.5 text-[15px] font-semibold transition ${
        on ? "border-brand bg-brand text-white" : "border-brand/30 bg-brand-soft text-brand"
      } ${className}`}
    >
      <Volume2 size={18} />
      {lang === "bn" ? "শুনুন" : "Listen"}
    </button>
  );
}
