"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BadgeCheck, Camera, ChevronRight, CircleCheck, Info, Layers, Loader2, Smartphone } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Speak } from "@/components/Speak";
import { Card } from "@/components/ui";
import { categories, demoListCounts, demoSectionState, sections } from "@/data/egp";
import { useSettings } from "@/lib/settings";

const GROUPS: { key: string; ids: string[] }[] = [
  { key: "tprofile.gIdentity", ids: ["owner", "tradeLicence", "enlistment", "egp"] },
  { key: "tprofile.gTax", ids: ["tax", "vat"] },
  { key: "tprofile.gMoney", ids: ["finance", "audit", "payments"] },
  { key: "tprofile.gWork", ids: ["experience", "personnel", "equipment", "commitments"] },
];

const pill = {
  done: "bg-ok-soft text-ok",
  check: "bg-warn-soft text-warn",
  todo: "bg-brand text-white",
};

export default function TenderProfile() {
  const { t, pick, num, firm, methods, profileStatus, setFlow, sectionsDone } = useSettings();
  const [photo, setPhoto] = useState<string | null>(null);
  const photoInput = useRef<HTMLInputElement>(null);

  // A section the dealer saved on its own page counts as done.
  const stateOf = (id: string) => (sectionsDone.includes(id) ? "done" : demoSectionState[id]);
  const total = sections.length;
  const done = sections.filter((s) => stateOf(s.id) !== "todo").length;
  const complete = done === total;

  useEffect(() => {
    if (profileStatus !== "checking") return;
    const id = setTimeout(() => setFlow({ profileStatus: "verified" }), 2600);
    return () => clearTimeout(id);
  }, [profileStatus, setFlow]);

  const chosen = categories.flatMap((c) => c.docs).filter((d) => methods.includes(d.code));

  return (
    <AppShell>
      {/* Header: photo, name, status */}
      <div className="flex items-start gap-4">
        <button
          type="button"
          onClick={() => photoInput.current?.click()}
          className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-brand/40 bg-brand-soft text-brand"
          aria-label={t("tprofile.addPhoto")}
        >
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt={t("tprofile.photo")} className="h-full w-full object-cover" />
          ) : (
            <span className="flex flex-col items-center text-xs font-semibold">
              <Camera size={26} />
              {t("tprofile.addPhoto")}
            </span>
          )}
        </button>
        <input
          ref={photoInput}
          type="file"
          accept="image/*"
          capture="user"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) setPhoto(URL.createObjectURL(f)); // stays in this browser only
          }}
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-muted">{t("tprofile.title")}</p>
          <h1 className="text-2xl font-bold leading-tight">{firm}</h1>
          {profileStatus === "verified" ? (
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-ok-soft px-2.5 py-0.5 text-sm font-semibold text-ok">
              <BadgeCheck size={16} /> {t("verify.badge")}
            </span>
          ) : (
            <p className="mt-1 text-sm text-muted">{t("tprofile.subtitle")}</p>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Speak text={t("tprofile.listenHub")} />
        <Link
          href="/settings/"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-[15px] font-semibold"
        >
          <Smartphone size={17} /> {t("tprofile.account")}
        </Link>
      </div>

      {/* Progress */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-sm font-semibold">
          <span>
            {num(done)}/{num(total)} {t("verify.progress")}
          </span>
          <span className="text-muted">{num(Math.round((done / total) * 100))}%</span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-ok transition-all" style={{ width: `${(done / total) * 100}%` }} />
        </div>
      </div>

      {/* Tender types */}
      <Link href="/profile/types/" className="mt-4 block">
        <Card className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Layers size={24} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold">{t("tprofile.types")}</span>
            <span className="block text-sm text-muted">
              {chosen.length ? chosen.map((d) => `${d.code} · ${pick(d.method)}`).join(" | ") : t("tprofile.typesHelp")}
            </span>
          </span>
          <ChevronRight size={20} className="shrink-0 text-muted" />
        </Card>
      </Link>

      {/* Sections by group */}
      {GROUPS.map((g) => (
        <section key={g.key}>
          <h2 className="mb-2 mt-6 text-lg font-semibold">{t(g.key)}</h2>
          <Card className="divide-y divide-line p-0">
            {g.ids.map((id) => {
              const s = sections.find((x) => x.id === id)!;
              const st = stateOf(id);
              return (
                <Link key={id} href={`/profile/${id}/`} className="flex min-h-[72px] items-center gap-3 px-4 py-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand" aria-hidden>
                    <s.icon size={26} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[17px] font-semibold leading-snug">{pick(s.title)}</span>
                    <span className="block truncate text-sm text-muted">
                      {s.list && demoListCounts[id] ? `${num(demoListCounts[id])}${t("tprofile.entries")} · ` : ""}
                      {pick(s.paper)}
                    </span>
                  </span>
                  <span className={`whitespace-nowrap rounded-full px-3 py-1 text-sm font-bold ${pill[st]}`}>
                    {st === "done" ? "" : st === "check" ? "! " : "+ "}
                    {t(`tprofile.${st}`)}
                  </span>
                </Link>
              );
            })}
          </Card>
        </section>
      ))}

      {/* Submit for checking */}
      <div className="mt-6">
        {profileStatus === "checking" ? (
          <Card className="flex items-center gap-3">
            <Loader2 size={28} className="animate-spin text-brand motion-reduce:animate-none" />
            <span>
              <span className="block font-bold">{t("verify.checking")}</span>
              <span className="block text-sm text-muted">{t("verify.checkingHelp")}</span>
            </span>
          </Card>
        ) : profileStatus === "verified" ? (
          <Link
            href="/alerts/"
            className="flex min-h-14 items-center justify-center rounded-2xl bg-ok text-lg font-bold text-white"
          >
            <CircleCheck size={20} className="mr-1.5" aria-hidden /> {t("verify.verified")} · {t("alerts.title")}
          </Link>
        ) : (
          <button
            type="button"
            disabled={!complete}
            onClick={() => setFlow({ profileStatus: "checking" })}
            className="min-h-14 w-full rounded-2xl bg-brand text-lg font-bold text-white disabled:opacity-40"
          >
            {complete ? t("verify.submit") : t("verify.needAll")}
          </button>
        )}
      </div>

      <p className="mt-4 flex gap-2 text-sm text-muted">
        <Info size={16} className="mt-0.5 shrink-0" /> {t("verify.meaning")} {t("tprofile.sampleNote")}
      </p>
    </AppShell>
  );
}
