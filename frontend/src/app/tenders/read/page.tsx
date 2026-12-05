"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, ChevronRight, CircleCheck, FileText, Loader2, ScanLine, Upload } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card, PageTitle } from "@/components/ui";
import { requirements } from "@/data/mock";
import { useSettings } from "@/lib/settings";

type Phase = "idle" | "reading" | "done";
const STEPS = ["read.s1", "read.s2", "read.s3", "read.s4"];

export default function ReadTender() {
  const { t, pick, num, mode, tds, interested, setFlow } = useSettings();
  const file = useRef<HTMLInputElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");

  // Demo progress: the real pipeline (text → clauses → values → checks) runs on the server after Dec 11.
  useEffect(() => {
    if (phase !== "reading") return;
    if (step >= STEPS.length) {
      const done = setTimeout(() => setPhase("done"), 400);
      return () => clearTimeout(done);
    }
    const next = setTimeout(() => setStep((s) => s + 1), 750);
    return () => clearTimeout(next);
  }, [phase, step]);

  const start = (fileName: string) => {
    setName(fileName);
    setStep(0);
    setPhase("reading");
  };

  return (
    <AppShell>
      <Link href="/tenders/" className="mb-3 inline-flex min-h-10 items-center gap-1.5 font-semibold text-brand">
        <ArrowLeft size={18} /> {t("nav.tenders")}
      </Link>
      <PageTitle title={t("read.title")} subtitle={phase === "idle" ? t("read.help") : undefined} />

      {phase === "idle" && (
        <div className="grid gap-3">
          <button
            type="button"
            onClick={() => file.current?.click()}
            className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-brand/40 bg-brand-soft p-6 text-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand text-white">
              <Upload size={30} />
            </span>
            <span className="text-lg font-bold text-brand">{t("read.choose")}</span>
          </button>
          <input
            ref={file}
            type="file"
            accept="application/pdf,image/*"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && start(e.target.files[0].name)}
          />
          <button
            type="button"
            onClick={() => start(t("read.sampleName"))}
            className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-line bg-surface text-lg font-semibold"
          >
            <FileText size={20} /> {t("read.sample")}
          </button>
        </div>
      )}

      {phase === "reading" && (
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <ScanLine size={26} />
            </span>
            <div className="min-w-0">
              <p className="text-lg font-bold">{t("read.reading")}</p>
              <p className="truncate text-sm text-muted">{name}</p>
            </div>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-bg">
            <div
              className="h-full rounded-full bg-brand transition-all duration-700"
              style={{ width: `${Math.min(100, (step / STEPS.length) * 100)}%` }}
            />
          </div>
          <ol className="mt-4 grid gap-2.5">
            {STEPS.map((k, i) => (
              <li key={k} className={`flex items-center gap-3 text-[16px] ${i > step ? "text-muted" : ""}`}>
                {i < step ? (
                  <Check size={20} className="text-ok" />
                ) : i === step ? (
                  <Loader2 size={20} className="animate-spin text-brand motion-reduce:animate-none" />
                ) : (
                  <span className="h-5 w-5 rounded-full border-2 border-line" />
                )}
                {t(k)}
              </li>
            ))}
          </ol>
        </Card>
      )}

      {phase === "done" && (
        <>
          <div className="rounded-3xl bg-ok-soft p-5">
            <p className="flex items-center gap-1.5 text-sm font-semibold text-ok">
              <CircleCheck size={18} aria-hidden /> {num(requirements.length)} {t("read.found")}
            </p>
            <p className="mt-1 text-2xl font-bold leading-tight">{t("read.doneTitle")}</p>
            <p className="mt-1 text-[15px]">{t("read.doneHelp")}</p>
            <p className="mt-2 flex items-center gap-1.5 truncate text-sm text-muted">
              <FileText size={16} className="shrink-0" aria-hidden /> {name}
            </p>
          </div>

          <div className="mt-4 grid gap-2.5">
            {requirements.map((r, i) => (
              <Card key={i} className="py-3">
                {mode === "advanced" ? (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-[15px] font-semibold text-muted">{pick(r.name)}</p>
                      <span className="whitespace-nowrap rounded-full bg-bg px-2.5 py-0.5 text-xs font-semibold text-muted">
                        {r.clause} · {t("check.page")} {num(r.page)}
                      </span>
                    </div>
                    <p className="mt-1 text-[17px] font-semibold leading-snug">{pick(r.value)}</p>
                    <p className={`mt-1 text-xs font-semibold ${r.confidence < 0.92 ? "text-warn" : "text-ok"}`}>
                      {t("docs.confidence")}: {num(Math.round(r.confidence * 100))}%
                    </p>
                  </>
                ) : (
                  <p className="flex items-start gap-2 text-[17px] font-semibold leading-snug">
                    <ChevronRight size={20} className="mt-0.5 shrink-0 text-brand" aria-hidden /> {pick(r.plain)}
                  </p>
                )}
              </Card>
            ))}
          </div>

          <div className="mt-5 grid gap-2">
            <Link
              href="/tenders/SYN-2026-0141/"
              onClick={() =>
                setFlow({
                  tds: [...tds.filter((x) => x !== "SYN-2026-0141"), "SYN-2026-0141"],
                  interested: [...interested.filter((x) => x !== "SYN-2026-0141"), "SYN-2026-0141"],
                })
              }
              className="flex min-h-14 items-center justify-center rounded-2xl bg-brand text-lg font-bold text-white"
            >
              {t("read.checkMine")}
            </Link>
            <button
              type="button"
              onClick={() => setPhase("idle")}
              className="min-h-12 rounded-2xl border border-line bg-surface font-semibold"
            >
              {t("read.readAgain")}
            </button>
          </div>
        </>
      )}
    </AppShell>
  );
}
