"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowLeft, Camera, Check, FileUp, Loader2, Lock, PenLine, Plus } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Speak } from "@/components/Speak";
import { Crop, SampleScan } from "@/components/Scan";
import { Card } from "@/components/ui";
import { demoListCounts, demoSectionState, sections, workLines, type Field } from "@/data/egp";
import { useSettings } from "@/lib/settings";

export function SectionForm({ id }: { id: string }) {
  const { t, pick, num, sectionsDone, setFlow } = useSettings();
  const router = useRouter();
  const s = sections.find((x) => x.id === id)!;
  const camera = useRef<HTMLInputElement>(null);
  const picker = useRef<HTMLInputElement>(null);

  // Demo: sections already filled in the sample profile start "read"; others start empty.
  const prefilled = demoSectionState[id] !== "todo" || sectionsDone.includes(id);
  const [phase, setPhase] = useState<"empty" | "reading" | "read">(prefilled ? "read" : "empty");
  const handSample = s.fields.find((f) => f.hand)?.example;
  const [entries, setEntries] = useState(s.list ? Math.max(1, demoListCounts[id] ?? 1) : 1);

  const onFile = () => {
    setPhase("reading");
    setTimeout(() => setPhase("read"), 1500); // demo: pretend OCR + field extraction
  };

  const save = () => {
    setFlow({ sectionsDone: [...sectionsDone.filter((x) => x !== id), id] });
    router.push("/profile/");
  };

  return (
    <AppShell>
      <Link href="/profile/" className="mb-3 inline-flex min-h-10 items-center gap-1.5 font-semibold text-brand">
        <ArrowLeft size={18} /> {t("tprofile.back")}
      </Link>

      <div className="flex items-start gap-3">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand" aria-hidden>
          <s.icon size={34} />
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold leading-tight">{pick(s.title)}</h1>
          <Speak text={`${pick(s.title)}. ${pick(s.paper)}. ${pick(s.why)}`} className="mt-2" />
        </div>
      </div>

      {/* Which paper + why */}
      <Card className="mt-4 grid gap-3">
        <Row label={t("tprofile.paper")} value={pick(s.paper)} strong />
        <Row label={t("tprofile.why")} value={pick(s.why)} />
        <Row label={t("tprofile.usedIn")} value={s.usedIn} mono />
      </Card>

      {/* Capture */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => camera.current?.click()}
          className="flex min-h-24 flex-col items-center justify-center gap-1.5 rounded-2xl bg-brand text-lg font-bold text-white"
        >
          <Camera size={30} />
          {t("tprofile.takePhoto")}
        </button>
        <button
          type="button"
          onClick={() => picker.current?.click()}
          className="flex min-h-24 flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-brand/30 bg-brand-soft text-lg font-bold text-brand"
        >
          <FileUp size={30} />
          {t("tprofile.chooseFile")}
        </button>
      </div>
      <input ref={camera} type="file" accept="image/*" capture="environment" className="hidden" onChange={onFile} />
      <input ref={picker} type="file" accept="image/*,application/pdf" className="hidden" onChange={onFile} />

      {phase === "reading" && (
        <Card className="mt-4 flex items-center gap-3">
          <Loader2 size={26} className="animate-spin text-brand motion-reduce:animate-none" />
          <span className="font-semibold">{t("tprofile.reading")}</span>
        </Card>
      )}

      {phase === "read" && <SampleScan hand={handSample ? pick(handSample) : undefined} />}

      {/* Fields */}
      <h2 className="mt-6 text-lg font-semibold">{phase === "read" ? t("tprofile.weRead") : t("tprofile.fill")}</h2>
      <p className="mb-3 text-sm text-muted">{t("tprofile.sampleNote")}</p>

      <div className="grid gap-4">
        {Array.from({ length: entries }, (_, i) => (
          <Card key={i} className="grid gap-3">
            {s.list && (
              <p className="text-sm font-bold text-muted">
                {t("tprofile.entry")} {num(i + 1)}
              </p>
            )}
            {s.fields.map((f) => (
              <FieldInput key={f.id} f={f} filled={phase === "read" && (!s.list || i === 0)} />
            ))}
          </Card>
        ))}
      </div>

      {s.list && (
        <button
          type="button"
          onClick={() => setEntries((n) => n + 1)}
          className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line font-semibold"
        >
          <Plus size={18} /> {t("tprofile.addNew")}
        </button>
      )}

      <button
        type="button"
        onClick={save}
        className="mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-ok text-lg font-bold text-white"
      >
        <Check size={22} /> {phase === "read" ? t("docs.allOk") : t("tprofile.save")}
      </button>
    </AppShell>
  );
}

function Row({ label, value, strong, mono }: { label: string; value: string; strong?: boolean; mono?: boolean }) {
  return (
    <div>
      <p className="text-sm font-semibold text-muted">{label}</p>
      <p className={`${strong ? "text-[17px] font-semibold" : "text-[15px]"} ${mono ? "font-mono text-sm" : ""}`}>{value}</p>
    </div>
  );
}

function FieldInput({ f, filled }: { f: Field; filled: boolean }) {
  const { t, pick } = useSettings();
  const [own, setOwn] = useState<string | null>(null);
  const shown = own ?? (filled && !f.hand ? pick(f.example) : "");
  const inputCls =
    "min-h-13 w-full rounded-xl border bg-bg px-3.5 py-3 text-[17px] outline-none focus:border-brand " +
    (f.hand && !own ? "border-warn" : "border-line");

  return (
    <label className="block">
      <span className="mb-1 flex items-center justify-between gap-2 text-[15px] font-semibold">
        {pick(f.label)}
        {f.sensitive && (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted">
            <Lock size={12} /> {t("tprofile.masked")}
          </span>
        )}
      </span>
      {f.hand && !own && (
        <span className="mb-1 flex items-center gap-2 rounded-lg bg-warn-soft px-2.5 py-1.5 text-sm font-semibold text-warn">
          <PenLine size={16} aria-hidden /> {t("tprofile.hand")}
        </span>
      )}
      {f.type === "select" ? (
        <select value={shown} onChange={(e) => setOwn(e.target.value)} className={inputCls}>
          <option value="">—</option>
          {(f.options ?? (f.id === "line" ? workLines.map((w) => w.name) : [f.example])).map((o) => (
            <option key={pick(o)} value={pick(o)}>
              {pick(o)}
            </option>
          ))}
        </select>
      ) : (
        <span className="flex items-center gap-2">
          {filled && <Crop hand={f.hand ? pick(f.example) : undefined} />}
          <input
            value={shown}
            onChange={(e) => setOwn(e.target.value)}
            placeholder={`${t("tprofile.example")}: ${pick(f.example)}`}
            inputMode={f.type === "number" || f.type === "money" ? "numeric" : undefined}
            readOnly={f.sensitive}
            className={inputCls}
          />
        </span>
      )}
      {f.hint && <span className="mt-1 block text-sm text-muted">{pick(f.hint)}</span>}
    </label>
  );
}
