"use client";

import Link from "next/link";
import { BadgeCheck, Bell, CalendarClock, CircleX, Gavel, ScanLine } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { BigTile, Card, DocPill, daysBetween, useDate } from "@/components/ui";
import { DEMO_TODAY, checks, docs, tenders } from "@/data/mock";
import { useSettings } from "@/lib/settings";

export default function Home() {
  const { t, pick, num, firm, mode, profileStatus } = useSettings();
  const fmt = useDate();
  const next = [...tenders].filter((x) => x.match !== "notEligible").sort((a, b) => a.closes.localeCompare(b.closes))[0];
  const left = daysBetween(DEMO_TODAY, next.closes);
  const fails = checks.filter((c) => c.status === "fail").length;

  return (
    <AppShell>
      <p className="text-[15px] text-muted">{t("home.hello")},</p>
      <h1 className="flex flex-wrap items-center gap-2 text-2xl font-bold leading-tight">
        {firm}
        {profileStatus === "verified" && (
          <span className="inline-flex items-center gap-1 rounded-full bg-ok-soft px-2.5 py-0.5 text-sm font-semibold text-ok">
            <BadgeCheck size={16} /> {t("verify.badge")}
          </span>
        )}
      </h1>

      {profileStatus !== "verified" && (
        <Link
          href="/profile/"
          className="mt-4 flex items-center gap-3 rounded-2xl border-2 border-warn/40 bg-warn-soft p-4 font-semibold text-warn"
        >
          <BadgeCheck size={24} className="shrink-0" />
          <span className="flex-1">
            {profileStatus === "checking" ? t("verify.bannerChecking") : t("verify.banner")}
          </span>
          <span aria-hidden>→</span>
        </Link>
      )}

      {/* Next deadline hero */}
      <Link
        href={`/tenders/${next.id}/`}
        className="mt-4 block overflow-hidden rounded-3xl bg-brand p-5 text-white shadow-lg shadow-brand/20"
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-white/80">
          <CalendarClock size={18} /> {t("home.nextDeadline")}
        </div>
        <div className="mt-3 flex items-end gap-3">
          <span className="text-6xl font-bold leading-none">{num(left)}</span>
          <span className="pb-1 text-lg font-semibold">{t("home.daysLeft")}</span>
        </div>
        <p className="mt-3 text-[17px] font-semibold leading-snug">{pick(next.title)}</p>
        <p className="text-sm text-white/75">
          {pick(next.office)} · {fmt(next.closes)}
        </p>
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-white/12 px-4 py-3">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <CircleX size={18} aria-hidden /> {num(fails)} {t("check.fails")}
          </span>
          <span className="rounded-xl bg-white px-3 py-1.5 text-sm font-bold text-brand">{t("home.checkNow")}</span>
        </div>
      </Link>

      <div className="mt-4 grid gap-3">
        <BigTile href="/tenders/read/" icon={ScanLine} title={t("home.checkTender")} desc={t("home.checkTenderDesc")} />
        <BigTile
          href="/tenders/"
          icon={Gavel}
          tone="plain"
          title={t("home.newTenders")}
          desc={`${num(tenders.length)} · ${t("tenders.subtitle")}`}
        />
        <BigTile
          href="/profile/"
          icon={BadgeCheck}
          tone="plain"
          title={t("tprofile.title")}
          desc={t("tprofile.typesHelp")}
        />
      </div>

      <h2 className="mb-2 mt-6 flex items-center gap-2 text-lg font-semibold">
        <Bell size={18} /> {t("home.reminders")}
      </h2>
      <Card className="divide-y divide-line p-0">
        {docs
          .filter((d) => d.status !== "ok")
          .slice(0, mode === "advanced" ? 5 : 3)
          .map((d) => (
            <Link key={d.id} href={`/documents/${d.id}/`} className="flex items-center justify-between gap-3 px-4 py-3.5">
              <span className="min-w-0">
                <span className="block font-semibold">{pick(d.name)}</span>
                {d.note && <span className="block text-sm text-muted">{pick(d.note)}</span>}
              </span>
              <DocPill status={d.status} />
            </Link>
          ))}
      </Card>

      {mode === "advanced" && (
        <>
          <h2 className="mb-2 mt-6 text-lg font-semibold">{t("home.stats")}</h2>
          <div className="grid grid-cols-3 gap-3">
            {[
              { n: 14, k: "home.checksRun" },
              { n: 23, k: "home.problemsCaught" },
              { n: 5, k: "home.bidsReady" },
            ].map((s) => (
              <Card key={s.k} className="text-center">
                <p className="text-3xl font-bold text-brand">{num(s.n)}</p>
                <p className="text-sm text-muted">{t(s.k)}</p>
              </Card>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">{t("app.demo")}</p>
        </>
      )}
    </AppShell>
  );
}
