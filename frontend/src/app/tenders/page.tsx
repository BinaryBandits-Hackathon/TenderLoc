"use client";

import Link from "next/link";
import { Building2, ChevronRight, Construction, Info, Upload } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card, PageTitle, daysBetween, useDate } from "@/components/ui";
import { DEMO_TODAY, tenders, type Tender } from "@/data/mock";
import { taka, useSettings } from "@/lib/settings";

const matchStyle: Record<Tender["match"], { cls: string; key: string }> = {
  ready: { cls: "bg-ok-soft text-ok", key: "tenders.ready" },
  fix: { cls: "bg-warn-soft text-warn", key: "tenders.fix" },
  notEligible: { cls: "bg-bad-soft text-bad", key: "tenders.notEligible" },
};

export default function Tenders() {
  const { t, pick, num, mode } = useSettings();
  const fmt = useDate();

  return (
    <AppShell>
      <PageTitle title={t("tenders.title")} subtitle={t("tenders.subtitle")} />

      <Link
        href="/tenders/read/"
        className="flex w-full items-center gap-4 rounded-2xl border-2 border-dashed border-brand/40 bg-brand-soft p-4 text-left"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
          <Upload size={24} />
        </span>
        <span>
          <span className="block text-lg font-semibold text-brand">{t("tenders.uploadTds")}</span>
          <span className="block text-[15px] text-muted">{t("tenders.uploadTdsDesc")}</span>
        </span>
      </Link>

      <div className="mt-5 grid gap-3">
        {tenders.map((x) => {
          const m = matchStyle[x.match];
          const left = daysBetween(DEMO_TODAY, x.closes);
          return (
            <Link key={x.id} href={`/tenders/${x.id}/`}>
              <Card className="transition active:scale-[0.99]">
                <div className="flex items-start justify-between gap-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-sm font-semibold ${m.cls}`}>{t(m.key)}</span>
                  <span className="whitespace-nowrap text-sm font-semibold text-muted">
                    {num(left)} {t("home.daysLeft")}
                  </span>
                </div>
                <p className="mt-2 text-[17px] font-semibold leading-snug">{pick(x.title)}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                  <Building2 size={15} /> {pick(x.office)}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-sm">
                  <span>
                    <span className="text-muted">{t("tenders.closes")}: </span>
                    <span className="font-semibold">{fmt(x.closes)}</span>
                  </span>
                  {mode === "advanced" && (
                    <span>
                      <span className="text-muted">{t("tenders.security")}: </span>
                      <span className="font-semibold whitespace-nowrap">৳{num(taka(x.security))}</span>
                    </span>
                  )}
                  <span className="flex items-center font-semibold text-brand">
                    {t("tenders.open")} <ChevronRight size={18} />
                  </span>
                </div>
                <p className="mt-2 flex flex-wrap items-center gap-1 text-xs font-semibold text-muted">
                  <Construction size={14} aria-hidden /> {t("tenders.works")} · <span className="font-mono">{x.std}</span>
                  {mode === "advanced" && <span className="font-mono"> · {x.id}</span>}
                </p>
              </Card>
            </Link>
          );
        })}
      </div>

      <p className="mt-4 flex gap-2 text-sm text-muted">
        <Info size={16} className="mt-0.5 shrink-0" /> {t("tenders.savedNote")}
      </p>
    </AppShell>
  );
}
