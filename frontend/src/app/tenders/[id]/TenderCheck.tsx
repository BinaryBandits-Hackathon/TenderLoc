"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AlarmClock, ArrowLeft, Building2, CalendarClock, Check as CheckIcon, CircleCheck, Loader2, Package, ShieldCheck, Upload } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Speak } from "@/components/Speak";
import { Card, StatusIcon, useDate } from "@/components/ui";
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
      bn: "দরকার: গত ৫ বছরে ≥ ১টি বহুতল ভবন নির্মাণের অভিজ্ঞতা। আপনার প্রোফাইলে ভবনের কাজ নেই।",
      en: "Needed: ≥ 1 multi-storey building job in the last 5 years. Your profile has no building work.",
    },
  },
};

const GROUPS: { status: Status; key: string }[] = [
  { status: "fail", key: "check.gFail" },
  { status: "missing", key: "check.gMissing" },
  { status: "warn", key: "check.gWarn" },
  { status: "ok", key: "check.gOk" },
];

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
  const open = effective.filter((c) => c.status !== "ok");
  const fails = effective.filter((c) => c.status === "fail").length;
  const missing = effective.filter((c) => c.status === "missing").length;
  const warns = effective.filter((c) => c.status === "warn").length;
  const oks = effective.filter((c) => c.status === "ok").length;
  const ready = isDemo ? open.length === 0 : other.verdict === "ready";
  const fixList = [...open].sort((a, b) => (a.due ?? "").localeCompare(b.due ?? ""));

  // Index of the current step (0 Matched is always done; 5 = everything done).
  const stage = !isInterested ? 1 : !hasTds ? 2 : ready ? 5 : 3;

  const fixOne = (cid: number) => setFlow({ resolved: [...resolved.filter((x) => x !== cid), cid] });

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
              {t("tenders.security")}: <b className="text-ink">৳{num(taka(tender.security))}</b> · {tender.std} ·{" "}
              <span className="font-mono">{tender.id}</span>
            </span>
          )}
        </div>
      </Card>

      {!isInterested ? (
        <Card className="mt-4">
          <p className="text-lg font-semibold">{t("alerts.question")}</p>
          <p className="mt-1 text-[15px] text-muted">{t("flow.notInterestedYet")}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setFlow({ interested: [...interested, id], dismissed: dismissed.filter((x) => x !== id) })}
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
          {/* C: verdict */}
          {ready ? (
            <ReadyCard />
          ) : (
            <div className="mt-4 rounded-3xl bg-bad-soft p-5">
              <p className="text-sm font-semibold text-bad">{t("check.result")}</p>
              <p className="mt-1 text-2xl font-bold leading-tight text-ink">{t("check.verdictFix")}</p>
              <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                <Count n={fails} label={t("status.fail")} status="fail" num={num} />
                <Count n={missing} label={t("status.missing")} status="missing" num={num} />
                <Count n={warns} label={t("status.warn")} status="warn" num={num} />
                <Count n={oks} label={t("status.ok")} status="ok" num={num} />
              </div>
              <Speak className="mt-3" text={`${t("check.verdictFix")}. ${fixList.map((c) => pick(c.action ?? c.simple)).join(". ")}`} />
            </div>
          )}

          {/* D: fix-list ordered by deadline, one action per line */}
          {fixList.length > 0 && (
            <>
              <h2 className="mb-2 mt-6 text-lg font-semibold">{t("check.fixTitle")}</h2>
              <ol className="grid gap-2">
                {fixList.map((c, i) => (
                  <FixLine key={c.id} c={c} n={i + 1} onFixed={() => fixOne(c.id)} />
                ))}
              </ol>
            </>
          )}

          {/* C: grouped results */}
          {GROUPS.map((g) => {
            const items = effective.filter((c) => c.status === g.status);
            if (!items.length) return null;
            return (
              <section key={g.status}>
                <h2 className="mb-2 mt-6 flex items-center gap-2 text-lg font-semibold">
                  <StatusIcon status={g.status} size={16} /> {t(g.key)} · {num(items.length)}
                </h2>
                <div className="grid gap-2.5">
                  {items.map((c) => (
                    <ResultRow key={c.id} c={c} fixedNow={resolved.includes(c.id)} />
                  ))}
                </div>
              </section>
            );
          })}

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
      <p className="flex items-center gap-1.5 text-sm font-semibold text-ok">
        <CircleCheck size={18} aria-hidden /> {t("check.result")}
      </p>
      <p className="mt-1 text-2xl font-bold leading-tight">{t("flow.readyTitle")}</p>
      <p className="mt-2 text-[15px]">{t("flow.readyHelp")}</p>
    </div>
  );
}

function Count({ n, label, status, num }: { n: number; label: string; status: Status; num: (n: number) => string }) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-surface px-1 py-3">
      <StatusIcon status={status} size={16} />
      <p className="mt-1.5 text-2xl font-bold leading-none">{num(n)}</p>
      <p className="mt-1 text-[11px] font-semibold text-muted">{label}</p>
    </div>
  );
}

/** D: one fix action per line, with the date to finish it by, and an upload → re-check button. */
function FixLine({ c, n, onFixed }: { c: Check; n: number; onFixed: () => void }) {
  const { t, pick, num } = useSettings();
  const fmt = useDate();
  const [checking, setChecking] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  return (
    <li className="rounded-2xl border border-line bg-surface p-3.5">
      <div className="flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand">
          {num(n)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[16px] font-semibold leading-snug">{pick(c.action ?? c.simple)}</p>
          {c.due && (
            <p className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-bad">
              <AlarmClock size={16} aria-hidden /> {t("check.by").replace("{d}", fmt(c.due))}
            </p>
          )}
          <button
            type="button"
            disabled={checking}
            onClick={() => file.current?.click()}
            className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-4 font-semibold text-white disabled:opacity-60"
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
        </div>
      </div>
    </li>
  );
}

/** C: requirement · what we found · clause, always visible. */
function ResultRow({ c, fixedNow }: { c: Check; fixedNow?: boolean }) {
  const { t, pick, num, mode } = useSettings();
  return (
    <Card className="py-3">
      <div className="flex items-start gap-3">
        <StatusIcon status={c.status} size={20} />
        <div className="min-w-0 flex-1">
          <p className="text-[16px] font-semibold leading-snug">{pick(c.name)}</p>
          <p className="text-[15px]">{fixedNow ? t("fixflow.uploaded") : pick(c.simple)}</p>
          <dl className="mt-2 grid gap-1 text-sm">
            <Row k={t("check.required")} v={pick(c.required)} />
            <Row k={t("check.found")} v={pick(c.yours)} />
            <Row k={t("check.clause")} v={mode === "advanced" ? `${c.clause} · ${t("check.page")} ${num(c.page)}` : c.clause} />
          </dl>
        </div>
      </div>
    </Card>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2">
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
