"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Camera, ChevronRight, FileText, Lock } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card, DocPill, PageTitle, useDate } from "@/components/ui";
import { docs } from "@/data/mock";
import { useSettings } from "@/lib/settings";

export default function Documents() {
  const { t, pick } = useSettings();
  const fmt = useDate();
  const file = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<"idle" | "reading" | "done">("idle");

  const onPick = () => {
    setState("reading");
    setTimeout(() => setState("done"), 1400); // demo only: nothing is uploaded
  };

  return (
    <AppShell>
      <PageTitle title={t("docs.title")} subtitle={t("docs.subtitle")} />

      <button
        type="button"
        onClick={() => file.current?.click()}
        className="flex w-full items-center gap-4 rounded-2xl bg-brand p-4 text-left text-white"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
          <Camera size={26} />
        </span>
        <span>
          <span className="block text-lg font-semibold">{t("docs.add")}</span>
          <span className="block text-[15px] text-white/80">
            {state === "reading" ? t("docs.uploading") : state === "done" ? t("docs.uploadDone") : t("docs.addDesc")}
          </span>
        </span>
      </button>
      <input
        ref={file}
        type="file"
        accept="image/*,application/pdf"
        capture="environment"
        className="hidden"
        onChange={onPick}
      />
      {state === "done" && (
        <Link
          href="/documents/enlistment/"
          className="mt-2 block rounded-xl bg-brand-soft px-4 py-3 text-center font-semibold text-brand"
        >
          {t("docs.confirmTitle")} →
        </Link>
      )}

      <div className="mt-5 grid gap-3">
        {docs.map((d) => (
          <Link key={d.id} href={`/documents/${d.id}/`}>
            <Card className="flex items-center gap-3 transition active:scale-[0.99]">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bg text-muted">
                <FileText size={22} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold leading-snug">{pick(d.name)}</span>
                <span className="block text-sm text-muted">
                  {d.note
                    ? pick(d.note)
                    : d.validUntil
                      ? `${t("docs.validUntil")}: ${fmt(d.validUntil)}`
                      : " "}
                </span>
              </span>
              <DocPill status={d.status} />
              <ChevronRight size={18} className="shrink-0 text-muted" />
            </Card>
          </Link>
        ))}
      </div>

      <p className="mt-4 flex gap-2 text-sm text-muted">
        <Lock size={16} className="mt-0.5 shrink-0" /> {t("docs.privacy")}
      </p>
    </AppShell>
  );
}
