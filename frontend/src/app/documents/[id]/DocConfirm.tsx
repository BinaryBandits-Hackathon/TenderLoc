"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Camera, Check, Lock, Pencil } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card, DocPill } from "@/components/ui";
import { docs, type DocField } from "@/data/mock";
import { useSettings } from "@/lib/settings";

export function DocConfirm({ id }: { id: string }) {
  const { t, pick } = useSettings();
  const doc = docs.find((d) => d.id === id)!;
  const [allOk, setAllOk] = useState(false);

  return (
    <AppShell>
      <Link href="/documents/" className="mb-3 inline-flex min-h-10 items-center gap-1.5 font-semibold text-brand">
        <ArrowLeft size={18} /> {t("docs.back")}
      </Link>

      <div className="flex items-start justify-between gap-3">
        <h1 className="text-2xl font-bold leading-tight">{pick(doc.name)}</h1>
        <DocPill status={doc.status} />
      </div>

      {doc.fields.length === 0 ? (
        <Card className="mt-4 text-center">
          <p className="text-[15px] text-muted">{t("docs.addDesc")}</p>
          <Link
            href="/documents/"
            className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-2xl bg-brand px-5 font-bold text-white"
          >
            <Camera size={20} /> {t("docs.add")}
          </Link>
        </Card>
      ) : (
        <>
          <SampleScan />
          <h2 className="mt-5 text-lg font-semibold">{t("docs.confirmTitle")}</h2>
          <p className="mb-3 text-[15px] text-muted">{t("docs.confirmHelp")}</p>
          <div className="grid gap-3">
            {/* Low-confidence fields first, so the contractor checks the risky ones */}
            {[...doc.fields]
              .sort((a, b) => a.confidence - b.confidence)
              .map((f, i) => (
                <FieldRow key={`${i}-${allOk}`} f={f} forceDone={allOk && !f.handwritten} />
              ))}
          </div>
          <button
            type="button"
            onClick={() => setAllOk(true)}
            className="mt-4 flex min-h-16 w-full items-center justify-center gap-2 rounded-2xl bg-ok text-xl font-bold text-white"
          >
            <Check size={24} /> {t("docs.allOk")}
          </button>
          {doc.fields.some((f) => f.handwritten) && (
            <p className="mt-2 text-center text-sm text-muted">{t("docs.allOkNote")}</p>
          )}
        </>
      )}

      <p className="mt-4 flex gap-2 text-sm text-muted">
        <Lock size={16} className="mt-0.5 shrink-0" /> {t("docs.privacy")}
      </p>
    </AppShell>
  );
}

function FieldRow({ f, forceDone }: { f: DocField; forceDone?: boolean }) {
  const { t, pick, num, mode } = useSettings();
  const [editing, setEditing] = useState(Boolean(f.handwritten));
  // Follow the language setting until the user types their own value.
  const [edited, setEdited] = useState<string | null>(null);
  const value = edited ?? pick(f.value);
  const setValue = (v: string) => setEdited(v);
  const [doneSelf, setDone] = useState(false);
  const done = doneSelf || Boolean(forceDone);
  const pct = Math.round(f.confidence * 100);
  const low = f.confidence < 0.8;

  return (
    <Card className={done ? "border-ok" : low ? "border-warn" : ""}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-semibold text-muted">{pick(f.label)}</p>
        {mode === "advanced" && (
          <span className={`text-xs font-semibold ${low ? "text-warn" : "text-ok"}`}>
            {t("docs.confidence")}: {num(pct)}%
          </span>
        )}
      </div>

      {f.handwritten && !done && (
        <p className="mt-2 rounded-lg bg-warn-soft px-3 py-2 text-sm font-semibold text-warn">✍️ {t("docs.handwritten")}</p>
      )}

      {editing && !done ? (
        <div className="mt-2 flex gap-2">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="min-h-12 min-w-0 flex-1 rounded-xl border border-line bg-bg px-3 text-lg outline-none focus:border-brand"
            aria-label={pick(f.label)}
            placeholder={f.handwritten ? "৩০-০৬-২০২৭" : ""}
          />
          <button
            type="button"
            onClick={() => value.trim() && setDone(true)}
            className="min-h-12 rounded-xl bg-brand px-4 font-bold text-white"
          >
            {t("docs.save")}
          </button>
        </div>
      ) : (
        <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-3">
            <Crop />
            <p className="text-xl font-semibold">{value}</p>
          </span>
          {done ? (
            <span className="inline-flex items-center gap-1 font-semibold text-ok">
              <Check size={18} /> {t("docs.saved")}
            </span>
          ) : (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line px-3 font-semibold"
              >
                <Pencil size={16} /> {t("docs.edit")}
              </button>
              <button
                type="button"
                onClick={() => setDone(true)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-ok px-3 font-semibold text-white"
              >
                <Check size={16} /> {t("docs.looksRight")}
              </button>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

/** A drawn stand-in for the photographed paper. Synthetic: no real document is shown. */
function SampleScan() {
  const { t } = useSettings();
  return (
    <figure className="mt-4">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-[#fbf8f1] p-4 shadow-inner">
        <div className="absolute inset-2 rounded-xl border-4 border-double border-[#cfc6b4]" aria-hidden />
        <div className="relative space-y-2.5 px-3 py-2">
          <div className="mx-auto h-3 w-1/2 rounded bg-[#3b3a36]/70" />
          <div className="mx-auto h-2.5 w-1/3 rounded bg-[#3b3a36]/40" />
          {[70, 55, 80, 62].map((w, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="h-2 w-20 rounded bg-[#3b3a36]/35" />
              <div className="h-2 rounded bg-[#3b3a36]/60" style={{ width: `${w}%` }} />
            </div>
          ))}
          <div className="flex items-center gap-3">
            <div className="h-2 w-20 rounded bg-[#3b3a36]/35" />
            <div className="rounded-md border-2 border-brand px-2 py-0.5 font-[cursive] text-sm text-[#2b3a8a]">
              ৩০/৬/২৭ ?
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <div className="h-10 w-10 rounded-full border-2 border-[#7a5ea8]/50" />
          </div>
        </div>
      </div>
      <figcaption className="mt-1 text-xs text-muted">{t("docs.cropNote")}</figcaption>
    </figure>
  );
}

/** Placeholder for the cropped part of the photo where this value was read (synthetic). */
function Crop() {
  return (
    <span
      aria-hidden
      className="relative inline-block h-10 w-20 shrink-0 overflow-hidden rounded-md border border-[#cfc6b4] bg-[#fbf8f1]"
    >
      <span className="absolute left-2 top-2 h-1.5 w-12 rounded bg-[#3b3a36]/50" />
      <span className="absolute left-2 top-5 h-1.5 w-8 rounded bg-[#3b3a36]/35" />
      <span className="absolute inset-0 rounded-md ring-2 ring-inset ring-brand/50" />
    </span>
  );
}
