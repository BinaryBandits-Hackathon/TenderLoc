"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Bell, Check, CircleCheck, Copy, Download, FileText, Hand, ListChecks, ShieldCheck, TriangleAlert } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card, PageTitle, Toggle } from "@/components/ui";
import { guideSteps, packCheckMap, packItems, tenders, type PackItem } from "@/data/mock";
import { taka, useSettings } from "@/lib/settings";

const itemStyle: Record<PackItem["status"], { cls: string; key: string }> = {
  ready: { cls: "bg-ok-soft text-ok", key: "pack.ready" },
  fix: { cls: "bg-warn-soft text-warn", key: "pack.fix" },
  missing: { cls: "bg-bad-soft text-bad", key: "pack.missing" },
  form: { cls: "bg-brand-soft text-brand", key: "pack.form" },
};

export function Pack({ id }: { id: string }) {
  const { t, pick, num, firm, resolved } = useSettings();
  const tender = tenders.find((x) => x.id === id)!;
  // The ready sample tender has every paper in order; on the demo tender, papers fixed
  // through "upload / update" on the check screen count as ready.
  const items: PackItem[] = packItems.map((p) => {
    if (p.status === "form") return p;
    const fixed = tender.match === "ready" || resolved.includes(packCheckMap[p.file] ?? -1);
    return fixed ? { ...p, status: "ready", note: undefined } : p;
  });
  const open = items.filter((p) => p.status === "fix" || p.status === "missing").length;
  const [done, setDone] = useState<boolean[]>(() => guideSteps.map(() => false));
  const [remind, setRemind] = useState(true);

  const copyRows = [
    { k: t("pack.firm"), v: firm },
    { k: t("pack.tenderId"), v: tender.id },
    { k: t("pack.validity"), v: `${num(90)} ${t("pack.days")}` },
    { k: t("pack.security"), v: `৳${num(taka(tender.security))}` },
  ];

  return (
    <AppShell>
      <Link
        href={`/tenders/${tender.id}/`}
        className="mb-3 inline-flex min-h-10 items-center gap-1.5 font-semibold text-brand"
      >
        <ArrowLeft size={18} /> {t("pack.back")}
      </Link>
      <PageTitle title={t("pack.title")} subtitle={`${t("pack.subtitle")} · ${pick(tender.title)}`} />

      <p className="mb-3 flex items-start gap-2 rounded-2xl border-2 border-brand/30 bg-brand-soft p-4 text-[16px] font-bold text-brand">
        <Hand size={20} className="mt-0.5 shrink-0" aria-hidden /> {t("pack.selfSubmit")}
      </p>
      <div className={`flex items-start gap-2 rounded-2xl p-4 font-semibold ${open ? "bg-warn-soft text-warn" : "bg-ok-soft text-ok"}`}>
        {open ? (
          <TriangleAlert size={20} className="mt-0.5 shrink-0" aria-hidden />
        ) : (
          <CircleCheck size={20} className="mt-0.5 shrink-0" aria-hidden />
        )}
        {open ? t("pack.notReady") : t("pack.allReady")}
      </div>

      {/* Files in upload order */}
      <h2 className="mb-2 mt-5 flex items-center gap-2 text-lg font-semibold">
        <FileText size={18} /> {t("pack.files")}
      </h2>
      <Card className="divide-y divide-line p-0">
        {items.map((p, i) => {
          const s = itemStyle[p.status];
          return (
            <div key={p.file} className="flex items-center gap-3 px-4 py-3">
              <span className="w-7 shrink-0 text-center text-sm font-bold text-muted">{num(i + 1)}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold leading-snug">{pick(p.name)}</span>
                <span className="block truncate font-mono text-xs text-muted">{p.file}</span>
                {p.note && <span className="block text-sm text-muted">{pick(p.note)}</span>}
              </span>
              <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-sm font-semibold ${s.cls}`}>
                {t(s.key)}
              </span>
            </div>
          );
        })}
      </Card>
      <button
        type="button"
        disabled
        className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-line bg-surface font-semibold disabled:opacity-50"
      >
        <Download size={18} /> {t("pack.download")}
      </button>
      <p className="mt-1 text-center text-xs text-muted">{t("pack.downloadNote")}</p>

      {/* Values to copy */}
      <h2 className="mb-2 mt-6 flex items-center gap-2 text-lg font-semibold">
        <Copy size={18} /> {t("pack.copyTitle")}
      </h2>
      <Card className="divide-y divide-line p-0">
        {copyRows.map((r) => (
          <CopyRow key={r.k} label={r.k} value={r.v} />
        ))}
      </Card>

      {/* Step-by-step guide */}
      <h2 className="mb-2 mt-6 flex items-center gap-2 text-lg font-semibold">
        <ListChecks size={18} /> {t("pack.guide")}
      </h2>
      <ol className="grid gap-2">
        {guideSteps.map((g, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => setDone((d) => d.map((x, j) => (j === i ? !x : x)))}
              aria-pressed={done[i]}
              className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${
                done[i] ? "border-ok bg-ok-soft" : "border-line bg-surface"
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  done[i] ? "bg-ok text-white" : "bg-brand-soft text-brand"
                }`}
              >
                {done[i] ? <Check size={18} /> : num(i + 1)}
              </span>
              <span className={`text-[16px] leading-snug ${done[i] ? "text-muted line-through" : ""}`}>{pick(g)}</span>
            </button>
          </li>
        ))}
      </ol>

      <Card className="mt-4 flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 font-semibold">
          <Bell size={18} /> {t("pack.remind")}
        </span>
        <Toggle checked={remind} onChange={setRemind} label={t("pack.remind")} />
      </Card>

      <p className="mt-4 flex gap-2 text-sm text-muted">
        <ShieldCheck size={16} className="mt-0.5 shrink-0" /> {t("docs.privacy")}
      </p>
    </AppShell>
  );
}

function CopyRow({ label, value }: { label: string; value: string }) {
  const { t } = useSettings();
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3">
      <span className="min-w-0">
        <span className="block text-sm text-muted">{label}</span>
        <span className="block break-words text-[17px] font-semibold">{value}</span>
      </span>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          } catch {
            /* clipboard blocked: user can still read the value */
          }
        }}
        className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl px-3 font-semibold ${
          copied ? "bg-ok text-white" : "border border-line"
        }`}
      >
        {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? t("pack.copied") : t("pack.copy")}
      </button>
    </div>
  );
}
