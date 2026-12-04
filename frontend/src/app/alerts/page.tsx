"use client";

import Link from "next/link";
import { BadgeCheck, Building2, CalendarClock, Info } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card, PageTitle, useDate } from "@/components/ui";
import { alerts, tenders } from "@/data/mock";
import { useSettings } from "@/lib/settings";

export default function Alerts() {
  const { t, pick, profileStatus, interested, dismissed, setFlow } = useSettings();
  const fmt = useDate();

  if (profileStatus !== "verified") {
    return (
      <AppShell>
        <PageTitle title={t("alerts.title")} />
        <Card className="p-6 text-center">
          <BadgeCheck size={44} className="mx-auto text-muted" />
          <p className="mt-3 text-lg font-semibold">{t("alerts.lockedTitle")}</p>
          <Link
            href="/profile/"
            className="mt-4 inline-flex min-h-12 items-center rounded-2xl bg-brand px-5 font-bold text-white"
          >
            {t("alerts.lockedAction")}
          </Link>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <PageTitle title={t("alerts.title")} subtitle={t("alerts.subtitle")} />
      <div className="grid gap-3">
        {alerts.map((a) => {
          const tender = tenders.find((x) => x.id === a.tenderId)!;
          const yes = interested.includes(a.tenderId);
          const no = dismissed.includes(a.tenderId);
          return (
            <Card key={a.tenderId} className={no ? "opacity-60" : ""}>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-sm font-semibold ${
                    a.fit === "likely" ? "bg-ok-soft text-ok" : "bg-warn-soft text-warn"
                  }`}
                >
                  {a.fit === "likely" ? t("alerts.likely") : t("alerts.check")}
                </span>
                <span className="text-sm text-muted">{pick(a.when)}</span>
              </div>
              <p className="mt-2 text-[17px] font-semibold leading-snug">{pick(tender.title)}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                <Building2 size={15} /> {pick(tender.office)}
              </p>
              <p className="flex items-center gap-1.5 text-sm text-muted">
                <CalendarClock size={15} /> {t("tenders.closes")}: {fmt(tender.closes)}
              </p>

              <p className="mt-3 text-sm font-semibold text-muted">{t("alerts.why")}</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {a.reasons.map((r, i) => (
                  <span key={i} className="rounded-full bg-bg px-2.5 py-1 text-sm">
                    {pick(r)}
                  </span>
                ))}
              </div>

              <div className="mt-4 border-t border-line pt-3">
                {yes ? (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-ok">✓ {t("alerts.interested")}</span>
                    <Link
                      href={`/tenders/${tender.id}/`}
                      className="inline-flex min-h-11 items-center rounded-xl bg-brand px-4 font-bold text-white"
                    >
                      {t("alerts.open")} →
                    </Link>
                  </div>
                ) : no ? (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-muted">{t("alerts.dismissed")}</span>
                    <button
                      type="button"
                      onClick={() => setFlow({ dismissed: dismissed.filter((x) => x !== a.tenderId) })}
                      className="min-h-11 rounded-xl border border-line px-4 font-semibold"
                    >
                      {t("alerts.undo")}
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="mb-2 font-semibold">{t("alerts.question")}</p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setFlow({ interested: [...interested, a.tenderId] })}
                        className="min-h-12 rounded-xl bg-brand font-bold text-white"
                      >
                        {t("alerts.yes")}
                      </button>
                      <button
                        type="button"
                        onClick={() => setFlow({ dismissed: [...dismissed, a.tenderId] })}
                        className="min-h-12 rounded-xl border border-line font-semibold"
                      >
                        {t("alerts.no")}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </Card>
          );
        })}
      </div>
      <p className="mt-4 flex gap-2 text-sm text-muted">
        <Info size={16} className="mt-0.5 shrink-0" /> {t("tenders.savedNote")}
      </p>
    </AppShell>
  );
}
