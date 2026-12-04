"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Bell, Briefcase, ChevronRight, Info, Languages, Lock, SlidersHorizontal } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card, PageTitle, Segmented, Toggle } from "@/components/ui";
import { useSettings, type Lang, type Mode } from "@/lib/settings";

export default function SettingsPage() {
  const s = useSettings();
  const router = useRouter();
  const [tg, setTg] = useState(true);
  const [mail, setMail] = useState(false);

  return (
    <AppShell>
      <PageTitle title={s.t("settings.title")} subtitle={s.t("tprofile.accountHelp")} />

      <div className="grid gap-3">
        <Card>
          <h2 className="mb-3 flex items-center gap-2 font-semibold">
            <Languages size={18} /> {s.t("settings.language")}
          </h2>
          <Segmented<Lang>
            value={s.lang}
            onChange={s.setLang}
            options={[
              { value: "bn", label: "বাংলা" },
              { value: "en", label: "English" },
            ]}
          />
        </Card>

        <Card>
          <h2 className="mb-1 flex items-center gap-2 font-semibold">
            <SlidersHorizontal size={18} /> {s.t("settings.mode")}
          </h2>
          <p className="mb-3 text-sm text-muted">{s.t("settings.modeHelp")}</p>
          <Segmented<Mode>
            value={s.mode}
            onChange={s.setMode}
            options={[
              { value: "basic", label: s.t("onboard.basic") },
              { value: "advanced", label: s.t("onboard.advanced") },
            ]}
          />
        </Card>

        <Link href="/profile/">
          <Card className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Briefcase size={24} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{s.t("tprofile.title")}</span>
              <span className="block text-sm text-muted">{s.t("tprofile.subtitle")}</span>
            </span>
            <ChevronRight size={20} className="shrink-0 text-muted" />
          </Card>
        </Link>

        <Card>
          <h2 className="mb-2 flex items-center gap-2 font-semibold">
            <Bell size={18} /> {s.t("settings.alerts")}
          </h2>
          {[
            { label: s.t("settings.telegram"), v: tg, set: setTg },
            { label: s.t("settings.email"), v: mail, set: setMail },
          ].map((r) => (
            <div key={r.label} className="flex min-h-12 items-center justify-between">
              <span className="text-[17px]">{r.label}</span>
              <Toggle checked={r.v} onChange={r.set} label={r.label} />
            </div>
          ))}
          <div className="flex min-h-12 items-center justify-between text-muted">
            <span className="text-[17px]">{s.t("settings.whatsapp")}</span>
            <Toggle checked={false} onChange={() => {}} label={s.t("settings.whatsapp")} disabled />
          </div>
        </Card>

        <Card>
          <h2 className="mb-1 flex items-center gap-2 font-semibold">
            <Lock size={18} /> {s.t("settings.privacy")}
          </h2>
          <p className="text-[15px] text-muted">{s.t("settings.privacyText")}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className="min-h-11 rounded-xl border border-bad/40 px-4 font-semibold text-bad"
              onClick={() => {
                s.reset();
                router.replace("/");
              }}
            >
              {s.t("settings.deleteData")}
            </button>
            <button
              type="button"
              className="min-h-11 rounded-xl border border-line px-4 font-semibold"
              onClick={() => {
                s.reset();
                router.replace("/");
              }}
            >
              {s.t("settings.restart")}
            </button>
          </div>
        </Card>

        <p className="flex gap-2 text-sm text-muted">
          <Info size={16} className="mt-0.5 shrink-0" /> {s.t("settings.about")}
        </p>
      </div>
    </AppShell>
  );
}
