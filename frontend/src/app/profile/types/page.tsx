"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, ChevronDown, Info } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Speak } from "@/components/Speak";
import { Card } from "@/components/ui";
import { categories, workLines, type Support } from "@/data/egp";
import { useSettings } from "@/lib/settings";

const supportStyle: Record<Support, { cls: string; key: string }> = {
  now: { cls: "bg-ok-soft text-ok", key: "ttypes.now" },
  soon: { cls: "bg-warn-soft text-warn", key: "ttypes.soon" },
  no: { cls: "bg-bg text-muted", key: "ttypes.no" },
};

export default function TenderTypes() {
  const { t, pick, methods, workTypes, setProfile } = useSettings();
  const [open, setOpen] = useState<string>("works");
  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  return (
    <AppShell>
      <Link href="/profile/" className="mb-3 inline-flex min-h-10 items-center gap-1.5 font-semibold text-brand">
        <ArrowLeft size={18} /> {t("tprofile.back")}
      </Link>
      <h1 className="text-2xl font-bold leading-tight">{t("ttypes.title")}</h1>
      <p className="mt-1 text-[15px] text-muted">{t("ttypes.help")}</p>
      <Speak text={t("ttypes.help")} className="mt-2" />

      {/* Level 1: category → Level 2: method / standard document */}
      <div className="mt-4 grid gap-3">
        {categories.map((c) => {
          const isOpen = open === c.id;
          return (
            <Card key={c.id} className="p-0">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? "" : c.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-3 px-4 py-4 text-left"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand" aria-hidden>
                  <c.icon size={30} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold">{pick(c.name)}</span>
                  <span className="block text-sm text-muted">{pick(c.desc)}</span>
                </span>
                <ChevronDown size={22} className={`shrink-0 transition ${isOpen ? "rotate-180" : ""}`} />
              </button>

              {isOpen && (
                <ul className="divide-y divide-line border-t border-line">
                  {c.docs.map((d) => {
                    const s = supportStyle[d.support];
                    const on = methods.includes(d.code);
                    const can = d.support === "now";
                    return (
                      <li key={d.code} className="px-4 py-3">
                        <div className="flex items-start gap-3">
                          <button
                            type="button"
                            disabled={!can}
                            onClick={() => setProfile({ methods: toggle(methods, d.code) })}
                            aria-pressed={on}
                            aria-label={`${t("ttypes.choose")}: ${d.code}`}
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 ${
                              on ? "border-brand bg-brand text-white" : "border-line bg-surface"
                            } disabled:opacity-30`}
                          >
                            {on && <Check size={18} />}
                          </button>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-sm font-bold">{d.code}</span>
                              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${s.cls}`}>{t(s.key)}</span>
                            </div>
                            <p className="text-[16px] font-semibold leading-snug">{pick(d.method)}</p>
                            <p className="text-sm text-muted">{pick(d.limit)}</p>
                            {can && (
                              <div className="mt-2 rounded-xl bg-bg p-3">
                                <p className="mb-1 text-xs font-bold text-muted">{t("ttypes.needs")}</p>
                                <ul className="grid gap-1 text-[15px]">
                                  {d.needs.map((n, i) => (
                                    <li key={i}>• {pick(n)}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Card>
          );
        })}
      </div>

      {/* Level 3: kinds of work (used for "similar work" matching) */}
      <h2 className="mb-2 mt-6 text-lg font-semibold">{t("ttypes.workLines")}</h2>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {workLines.map((w) => {
          const on = workTypes.includes(w.id);
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => setProfile({ workTypes: toggle(workTypes, w.id) })}
              aria-pressed={on}
              className={`flex min-h-14 items-center gap-3 rounded-2xl border-2 px-4 text-left font-semibold transition ${
                on ? "border-brand bg-brand-soft" : "border-line bg-surface"
              }`}
            >
              <span className="text-brand" aria-hidden>
                <w.icon size={24} />
              </span>
              <span className="flex-1">{pick(w.name)}</span>
              {on && <Check size={20} className="text-brand" />}
            </button>
          );
        })}
      </div>

      <Link
        href="/profile/"
        className="mt-6 flex min-h-14 items-center justify-center rounded-2xl bg-brand text-lg font-bold text-white"
      >
        {t("ttypes.save")}
      </Link>

      <p className="mt-4 flex gap-2 text-sm text-muted">
        <Info size={16} className="mt-0.5 shrink-0" /> {t("ttypes.detailsNote")} {t("ttypes.source")}
      </p>
    </AppShell>
  );
}
