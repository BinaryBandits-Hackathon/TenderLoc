"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import bn from "@/messages/bn.json";
import en from "@/messages/en.json";

export type Lang = "bn" | "en";
export type Mode = "basic" | "advanced";
export type Bi = { bn: string; en: string };

export type Profile = { workTypes: string[]; districts: string[]; enlisted: boolean; methods: string[] };
export type ProfileStatus = "none" | "checking" | "verified";
type Flow = {
  profileStatus: ProfileStatus;
  interested: string[]; // tender ids the dealer said "yes" to
  dismissed: string[]; // tender ids the dealer said "not now" to
  resolved: number[]; // check ids fixed by uploading a paper (demo)
  tds: string[]; // tender ids whose Data Sheet the dealer uploaded
  sectionsDone: string[]; // profile sections the dealer completed (demo)
};
type Stored = { lang: Lang; mode: Mode; firm: string; onboarded: boolean } & Profile & Flow;

type Settings = Stored & {
  ready: boolean;
  setLang: (l: Lang) => void;
  setMode: (m: Mode) => void;
  setProfile: (p: Partial<Profile> & { firm?: string }) => void;
  setFlow: (p: Partial<Flow>) => void;
  finishOnboarding: (firm: string) => void;
  reset: () => void;
  t: (key: string) => string;
  pick: (v: Bi) => string;
  num: (n: number | string) => string;
};

const dicts: Record<Lang, unknown> = { bn, en };
const KEY = "tenderloc.settings.v1";
const DEFAULTS: Stored = {
  lang: "bn",
  mode: "basic",
  firm: "",
  onboarded: false,
  workTypes: ["road-bc", "road-hbb"],
  districts: ["pabna", "naogaon"],
  enlisted: true,
  methods: ["e-PW2A", "e-PW2B"],
  profileStatus: "none",
  interested: [],
  dismissed: [],
  resolved: [],
  tds: [],
  sectionsDone: [],
};
const strArr = (v: unknown, fallback: string[]) =>
  Array.isArray(v) && v.every((x) => typeof x === "string") ? (v as string[]) : fallback;
const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

// --- A tiny store over localStorage (this device only; demo sends nothing anywhere) ---
const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}
function readRaw(): string | null {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}
function parse(raw: string | null): Stored {
  if (!raw) return DEFAULTS;
  try {
    const s = JSON.parse(raw);
    return {
      lang: s.lang === "en" ? "en" : "bn",
      mode: s.mode === "advanced" ? "advanced" : "basic",
      firm: typeof s.firm === "string" ? s.firm : "",
      onboarded: s.onboarded === true,
      workTypes: strArr(s.workTypes, DEFAULTS.workTypes),
      districts: strArr(s.districts, DEFAULTS.districts),
      enlisted: s.enlisted !== false,
      methods: strArr(s.methods, DEFAULTS.methods),
      profileStatus: s.profileStatus === "verified" || s.profileStatus === "checking" ? s.profileStatus : "none",
      interested: strArr(s.interested, []),
      dismissed: strArr(s.dismissed, []),
      resolved: Array.isArray(s.resolved) ? s.resolved.filter((x: unknown) => typeof x === "number") : [],
      tds: strArr(s.tds, []),
      sectionsDone: strArr(s.sectionsDone, []),
    };
  } catch {
    return DEFAULTS;
  }
}
function write(next: Stored) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((l) => l());
}

const Ctx = createContext<Settings | null>(null);

function lookup(dict: unknown, key: string): string | undefined {
  let cur: unknown = dict;
  for (const part of key.split(".")) {
    if (cur && typeof cur === "object" && part in (cur as Record<string, unknown>)) {
      cur = (cur as Record<string, unknown>)[part];
    } else return undefined;
  }
  return typeof cur === "string" ? cur : undefined;
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  // null on the server / first render, the stored string after hydration.
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  const ready = raw !== null;
  const stored = useMemo(() => parse(raw), [raw]);
  const {
    lang,
    mode,
    firm,
    onboarded,
    workTypes,
    districts,
    enlisted,
    methods,
    profileStatus,
    interested,
    dismissed,
    resolved,
    tds,
    sectionsDone,
  } = stored;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const update = useCallback((patch: Partial<Stored>) => write({ ...parse(readRaw()), ...patch }), []);

  const t = useCallback(
    (key: string) => lookup(dicts[lang], key) ?? lookup(dicts.en, key) ?? key,
    [lang],
  );
  const pick = useCallback((v: Bi) => v[lang], [lang]);
  const num = useCallback(
    (n: number | string) => {
      const s = String(n);
      return lang === "bn" ? s.replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]) : s;
    },
    [lang],
  );

  const value = useMemo<Settings>(
    () => ({
      lang,
      mode,
      firm,
      onboarded,
      workTypes,
      districts,
      enlisted,
      methods,
      profileStatus,
      interested,
      dismissed,
      resolved,
      tds,
      sectionsDone,
      ready,
      setLang: (l) => update({ lang: l }),
      setMode: (m) => update({ mode: m }),
      setProfile: (p) => update(p),
      setFlow: (p) => update(p),
      finishOnboarding: (f) => update({ firm: f, onboarded: true }),
      reset: () =>
        update({
          firm: "",
          onboarded: false,
          mode: "basic",
          profileStatus: "none",
          interested: [],
          dismissed: [],
          resolved: [],
          tds: [],
          sectionsDone: [],
        }),
      t,
      pick,
      num,
    }),
    [
      lang,
      mode,
      firm,
      onboarded,
      workTypes,
      districts,
      enlisted,
      methods,
      profileStatus,
      interested,
      dismissed,
      resolved,
      tds,
      sectionsDone,
      ready,
      update,
      t,
      pick,
      num,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSettings() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSettings must be used inside SettingsProvider");
  return v;
}

/** Format taka in the South Asian style (lakh/crore grouping). */
export function taka(n: number) {
  const s = Math.round(n).toString();
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${rest},${last3}`;
}
