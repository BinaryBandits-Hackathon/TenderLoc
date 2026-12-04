"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  Building2,
  CalendarClock,
  Check as CheckIcon,
  ChevronDown,
  Loader2,
  Package,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card, StatusIcon, StatusPill, useDate } from "@/components/ui";
import { checks as demoChecks, tenders, type Check, type Status } from "@/data/mock";
import { taka, useSettings, type Bi } from "@/lib/settings";

const DEMO_ID = "SYN-2026-0141";

// Simple sample outcomes for the two other demo tenders.
const otherOutcome: Record<string, { verdict: "ready" | "no"; text: Bi }> = {
  "SYN-2026-0152": {
    verdict: "ready",
    text: {
      bn: "১২টি যাচাইয়ের সবগুলো ঠিক আছে (নমুনা)। জমার প্যাকেট তৈরি করতে পারেন।",
      en: "All 12 checks passed (sample). You can make the submission pack.",
    },
  },
  "SYN-2026-0163": {
    verdict: "no",
    text: {
      bn: "দরকার: গত ৫ বছরে ≥ ১টি বহুতল ভবন নির্মাণের অভিজ্ঞতা (৳১.৫ কোটি+)। আপনার এমন কোনো সনদ নেই।",
      en: "Needed: ≥ 1 multi-storey building job in the last 5 years (Tk 1.5 crore+). You have no such certificate.",
    },
  },
};

export function TenderCheck({ id }: { id: string }) {
  const { t, pick, num, mode, interested, dismissed, resolved, tds, setFlow } = useSettings();
  const fmt = useDate();
  const tender = tenders.find((x) => x.id === id)!;
  const isDemo = id === DEMO_ID;
  const other = otherOutcome[id];

  // Flow: matched → interested → Data Sheet → checked → ready
  const isInterested = interested.includes(id);
  const hasTds = isDemo ? tds.includes(id) : true; // the other samples come with a Data Sheet already read

  // After a fix is uploaded and re-checked, that check counts as OK (demo).
  const effective = demoChecks.map((c) => ({ ...c, status: (resolved.includes(c.id) ? "ok" : c.status) as Status }));
  const fails = effective.filter((c) => c.status === "fail");
  const warns = effective.filter((c) => c.status === "warn");
  const oks = effective.filter((c) => c.status === "ok");
  const ready = isDemo ? fails.length + warns.length === 0 : other.verdict === "ready";

  // Index of the current step (0 Matched is always done; 5 = everything done).
  const stage = !isInterested ? 1 : !hasTds ? 2 : ready ? 5 : 3;

  return (
    <AppShell>
      <Link href="/tenders/" className="mb-3 inline-flex min-h-10 items-center gap-1.5 font-semibold text-brand">
        <ArrowLeft size={18} /> {t("check.back")}
      </Link>

      <Stepper stage={stage} />

      <Card>
        <p className="text-[17px] font-semibold leading-snug">{pick(tender.title)}</p>
        <div className="mt-2 grid gap-1 text-sm text-muted">
          <span className="flex items-center gap-1.5">
            <Building2 size={15} /> {pick(tender.office)}
          </span>
          <span className="flex items-center gap-1.5">
            <CalendarClock size={15} /> {t("tenders.closes")}: <b className="text-ink">{fmt(tender.closes)}</b>
          </span>
          {mode === "advanced" && (
            <span>
              {t("tenders.security")}: <b className="text-ink">৳{num(taka(tender.security))}</b> · ID{" "}
              <span className="font-mono">{tender.id}</span>
            </span>
          )}
        </div>
      </Card>

      {!isInterested ? (
        /* Step 1 → 2: ask first */
        <Card className="mt-4">
          <p className="text-lg font-semibold">{t("alerts.question")}</p>
          <p className="mt-1 text-[15px] text-muted">{t("flow.notInterestedYet")}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                setFlow({ interested: [...interested, id], dismissed: dismissed.filter((x) => x !== id) })
              }
              className="min-h-12 rounded-xl bg-brand font-bold text-white"
            >
              {t("alerts.yes")}
            </button>
            <Link
              href="/alerts/"
              onClick={() => setFlow({ dismissed: [...dismissed.filter((x) => x !== id), id] })}
              className="flex min-h-12 items-center justify-center rounded-xl border border-line font-semibold"
            >
              {t("alerts.no")}
            </Link>
          </div>
        </Card>
      ) : !hasTds ? (
        /* Step 3: the Data Sheet has the real requirements */
        <div className="mt-4 rounded-3xl border-2 border-dashed border-brand/40 bg-brand-soft p-5">
          <p className="text-lg font-bold text-brand">{t("flow.needTds")}</p>
          <p className="mt-1 text-[15px]">{t("flow.needTdsHelp")}</p>
          <Link
            href="/tenders/read/"
            className="mt-4 flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-brand text-lg font-bold text-white"
          >
            <Upload size={20} /> {t("flow.uploadTds")}
          </Link>
        </div>
      ) : isDemo ? (
        <>
          {/* Verdict */}
          {ready ? (
            <ReadyCard />
          ) : (
            <div className="mt-4 rounded-3xl bg-bad-soft p-5">
              <p className="text-sm font-semibold text-bad">{t("check.result")}</p>
              <p className="mt-1 text-2xl font-bold leading-tight text-ink">{t("check.verdictFix")}</p>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <Count n={fails.length} label={t("check.fails")} cls="text-bad" num={num} />
                <Count n={warns.length} label={t("check.warns")} cls="text-warn" num={num} />
                <Count n={oks.length} label={t("check.oks")} cls="text-ok" num={num} />
              </div>
            </div>
          )}

          {/* Fix list with upload → re-check */}
          {!ready && (
            <>
              <h2 className="mb-2 mt-6 text-lg font-semibold">{t("check.fixList")}</h2>
              <div className="grid gap-3">
                {[...fails, ...warns].map((c) => (
                  <CheckRow
                    key={c.id}
                    c={c}
                    showFix
                    onFixed={() => setFlow({ resolved: [...resolved.filter((x) => x !== c.id), c.id] })}
                  />
                ))}
              </div>
            </>
          )}

          {/* Passed checks */}
          <h2 className="mb-2 mt-6 text-lg font-semibold">
            {t("check.allChecks")} · ✅ {num(oks.length)}
          </h2>
          <div className="grid gap-3">
            {oks.map((c) => (
              <CheckRow key={c.id} c={c} fixedNow={resolved.includes(c.id)} />
            ))}
          </div>

          <PackButton id={id} />
        </>
      ) : (
        <>
          {other.verdict === "ready" ? (
            <ReadyCard />
          ) : (
            <div className="mt-4 rounded-3xl bg-bad-soft p-5">
              <p className="text-sm font-semibold text-bad">{t("check.result")}</p>
              <p className="mt-1 text-2xl font-bold leading-tight">{t("check.verdictNo")}</p>
              <p className="mt-2 text-[15px]">{pick(other.text)}</p>
            </div>
          )}
          {other.verdict === "ready" && <PackButton id={id} />}
        </>
      )}

      <p className="mt-4 flex gap-2 text-sm text-muted">
        <ShieldCheck size={16} className="mt-0.5 shrink-0" /> {t("check.disclaimer")}
      </p>
    </AppShell>
  );
}

function Stepper({ stage }: { stage: number }) {
  const { t } = useSettings();
  const labels = ["flow.s1", "flow.s2", "flow.s3", "flow.s4", "flow.s5"];
  return (
    <ol className="mb-3 grid grid-cols-5 gap-1" aria-label="Progress">
      {labels.map((k, i) => {
        const done = i < stage;
        const current = i === stage;
        return (
          <li key={k} className="text-center">
            <span
              className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                done ? "bg-ok text-white" : current ? "bg-brand text-white" : "bg-line text-muted"
              }`}
            >
              {done ? <CheckIcon size={16} /> : i + 1}
            </span>
            <span className={`mt-1 block text-[11px] font-semibold leading-tight ${current ? "text-brand" : "text-muted"}`}>
              {t(k)}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function ReadyCard() {
  const { t } = useSettings();
  return (
    <div className="mt-4 rounded-3xl bg-ok-soft p-5">
      <p className="text-sm font-semibold text-ok">✅ {t("check.result")}</p>
      <p className="mt-1 text-2xl font-bold leading-tight">{t("flow.readyTitle")}</p>
      <p className="mt-2 text-[15px]">{t("flow.readyHelp")}</p>
    </div>
  );
}

function Count({ n, label, cls, num }: { n: number; label: string; cls: string; num: (n: number) => string }) {
  return (
    <div className="rounded-2xl bg-surface px-2 py-3">
      <p className={`text-3xl font-bold leading-none ${cls}`}>{num(n)}</p>
      <p className="mt-1 text-xs font-semibold text-muted">{label}</p>
    </div>
  );
}

function CheckRow({
  c,
  showFix,
  onFixed,
  fixedNow,
}: {
  c: Check;
  showFix?: boolean;
  onFixed?: () => void;
  fixedNow?: boolean;
}) {
  const { t, pick, num, mode } = useSettings();
  const [open, setOpen] = useState(false);
  const [checking, setChecking] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const detailed = mode === "advanced" || open;

  return (
    <Card>
      <div className="flex items-start gap-3">
        <StatusIcon status={c.status} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[17px] font-semibold leading-snug">{pick(c.name)}</p>
            {mode === "advanced" && <StatusPill status={c.status} />}
          </div>
          <p className="mt-1 text-[15px]">{fixedNow ? `✓ ${t("fixflow.uploaded")}` : pick(c.simple)}</p>

          {showFix && c.fix && (
            <p className="mt-3 rounded-xl bg-bg px-3 py-2.5 text-[15px] font-medium">👉 {pick(c.fix)}</p>
          )}

          {showFix && onFixed && (
            <>
              <button
                type="button"
                disabled={checking}
                onClick={() => file.current?.click()}
                className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-4 font-semibold text-white disabled:opacity-60"
              >
                {checking ? (
                  <>
                    <Loader2 size={18} className="animate-spin motion-reduce:animate-none" /> {t("fixflow.recheck")}
                  </>
                ) : (
                  <>
                    <Upload size={18} /> {t("fixflow.upload")}
                  </>
                )}
              </button>
              <input
                ref={file}
                type="file"
                accept="image/*,application/pdf"
                capture="environment"
                className="hidden"
                onChange={(e) => {
                  if (!e.target.files?.length) return;
                  setChecking(true);
                  setTimeout(() => {
                    setChecking(false);
                    onFixed();
                  }, 1300); // demo: pretend to read and re-check the new paper
                }}
              />
            </>
          )}

          {detailed && (
            <dl className="mt-3 grid gap-1.5 border-t border-line pt-3 text-sm">
              <Row k={t("check.required")} v={pick(c.required)} />
              <Row k={t("check.yours")} v={pick(c.yours)} />
              <Row k={t("check.evidence")} v={pick(c.evidence)} />
              <Row k={`${t("check.clause")} · ${t("check.page")}`} v={`${c.clause} · ${num(c.page)}`} />
            </dl>
          )}

          {mode === "basic" && (
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="mt-2 flex min-h-10 items-center gap-1 text-sm font-semibold text-brand"
              aria-expanded={open}
            >
              {open ? t("check.hideDetails") : t("check.showDetails")}
              <ChevronDown size={16} className={`transition ${open ? "rotate-180" : ""}`} />
            </button>
          )}
        </div>
      </div>
    </Card>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-2">
      <dt className="text-muted">{k}</dt>
      <dd className="font-medium">{v}</dd>
    </div>
  );
}

function PackButton({ id }: { id: string }) {
  const { t } = useSettings();
  return (
    <div className="mt-6">
      <Link
        href={`/tenders/${id}/pack/`}
        className="flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-brand text-lg font-bold text-white"
      >
        <Package size={22} /> {t("check.pack")}
      </Link>
      <p className="mt-2 text-center text-sm text-muted">{t("check.packDesc")}</p>
    </div>
  );
}
