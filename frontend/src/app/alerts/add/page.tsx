"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, ClipboardPaste, Hash, Info } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Speak } from "@/components/Speak";
import { Card, PageTitle } from "@/components/ui";
import { useSettings } from "@/lib/settings";

// Limited tenders (LTM) are not listed publicly on e-GP, so the contractor adds one
// when they hear of it: by tender ID or by pasting the notice text. Demo only.
export default function AddTender() {
  const { t, num } = useSettings();
  const [how, setHow] = useState<"id" | "paste">("id");
  const [id, setId] = useState("");
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);
  const ok = how === "id" ? /^\d{6,8}$/.test(id) : text.trim().length > 20;

  return (
    <AppShell>
      <Link href="/alerts/" className="mb-3 inline-flex min-h-10 items-center gap-1.5 font-semibold text-brand">
        <ArrowLeft size={18} /> {t("alerts.title")}
      </Link>
      <PageTitle title={t("addTender.title")} subtitle={t("addTender.help")} />
      <Speak text={t("addTender.help")} />

      {done ? (
        <Card className="mt-4 p-6 text-center">
          <Check size={44} className="mx-auto text-ok" />
          <p className="mt-2 text-xl font-bold">{t("addTender.added")}</p>
          <p className="mt-1 text-[15px] text-muted">{t("addTender.next")}</p>
          <Link
            href="/tenders/read/"
            className="mt-4 inline-flex min-h-12 items-center rounded-2xl bg-brand px-5 font-bold text-white"
          >
            {t("flow.uploadTds")} →
          </Link>
        </Card>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {(
              [
                { v: "id", icon: Hash, label: t("addTender.byId") },
                { v: "paste", icon: ClipboardPaste, label: t("addTender.byPaste") },
              ] as const
            ).map(({ v, icon: Icon, label }) => (
              <button
                key={v}
                type="button"
                onClick={() => setHow(v)}
                aria-pressed={how === v}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 rounded-2xl border-2 font-semibold ${
                  how === v ? "border-brand bg-brand-soft text-brand" : "border-line bg-surface"
                }`}
              >
                <Icon size={22} /> {label}
              </button>
            ))}
          </div>

          <Card className="mt-3">
            {how === "id" ? (
              <label className="block">
                <span className="mb-1 block text-[15px] font-semibold">{t("addTender.idLabel")}</span>
                <input
                  value={id}
                  onChange={(e) => setId(e.target.value.replace(/\D/g, "").slice(0, 8))}
                  inputMode="numeric"
                  placeholder={`${t("tprofile.example")}: ${num(1234567)}`}
                  className="min-h-14 w-full rounded-xl border border-line bg-bg px-4 text-xl tracking-wide outline-none focus:border-brand"
                />
              </label>
            ) : (
              <label className="block">
                <span className="mb-1 block text-[15px] font-semibold">{t("addTender.pasteLabel")}</span>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  rows={6}
                  placeholder={t("addTender.pastePh")}
                  className="w-full rounded-xl border border-line bg-bg p-3 text-[16px] outline-none focus:border-brand"
                />
              </label>
            )}
          </Card>

          <button
            type="button"
            disabled={!ok}
            onClick={() => setDone(true)}
            className="mt-4 min-h-14 w-full rounded-2xl bg-brand text-lg font-bold text-white disabled:opacity-40"
          >
            {t("addTender.save")}
          </button>
        </>
      )}

      <p className="mt-4 flex gap-2 text-sm text-muted">
        <Info size={16} className="mt-0.5 shrink-0" /> {t("addTender.why")}
      </p>
    </AppShell>
  );
}
