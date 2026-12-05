"use client";

import Link from "next/link";
import { CircleCheck, CircleDashed, CircleX, TriangleAlert, ChevronRight, type LucideIcon } from "lucide-react";
import type { DocStatus, Status } from "@/data/mock";
import { useSettings } from "@/lib/settings";

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-line bg-surface p-4 shadow-[0_1px_2px_rgba(15,27,51,0.04)] ${className}`}>
      {children}
    </div>
  );
}

const statusStyle: Record<Status, { icon: LucideIcon; cls: string }> = {
  ok: { icon: CircleCheck, cls: "bg-ok-soft text-ok" },
  warn: { icon: TriangleAlert, cls: "bg-warn-soft text-warn" },
  fail: { icon: CircleX, cls: "bg-bad-soft text-bad" },
  missing: { icon: CircleDashed, cls: "bg-bg text-muted" },
};

export function StatusIcon({ status, size = 22 }: { status: Status; size?: number }) {
  const { icon: Icon, cls } = statusStyle[status];
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full p-1.5 ${cls}`} aria-hidden>
      <Icon size={size} strokeWidth={2.2} />
    </span>
  );
}

export function StatusPill({ status }: { status: Status }) {
  const { t } = useSettings();
  const { cls } = statusStyle[status];
  return <span className={`rounded-full px-2.5 py-0.5 text-sm font-semibold ${cls}`}>{t(`status.${status}`)}</span>;
}

const docStyle: Record<DocStatus, string> = {
  ok: "bg-ok-soft text-ok",
  confirm: "bg-brand-soft text-brand",
  warn: "bg-warn-soft text-warn",
  missing: "bg-bad-soft text-bad",
};
const docKey: Record<DocStatus, string> = {
  ok: "docs.statusOk",
  confirm: "docs.statusConfirm",
  warn: "docs.statusWarn",
  missing: "docs.statusMissing",
};

export function DocPill({ status }: { status: DocStatus }) {
  const { t } = useSettings();
  return (
    <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-sm font-semibold ${docStyle[status]}`}>
      {t(docKey[status])}
    </span>
  );
}

export function BigTile({
  href,
  icon: Icon,
  title,
  desc,
  tone = "brand",
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  desc?: string;
  tone?: "brand" | "plain";
}) {
  const toneCls =
    tone === "brand" ? "bg-brand text-white border-brand" : "bg-surface text-ink border-line";
  return (
    <Link
      href={href}
      className={`flex min-h-[88px] items-center gap-4 rounded-2xl border p-4 transition active:scale-[0.99] ${toneCls}`}
    >
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
          tone === "brand" ? "bg-white/15" : "bg-brand-soft text-brand"
        }`}
      >
        <Icon size={26} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-semibold leading-snug">{title}</span>
        {desc && (
          <span className={`block text-[15px] ${tone === "brand" ? "text-white/80" : "text-muted"}`}>{desc}</span>
        )}
      </span>
      <ChevronRight size={22} className="shrink-0 opacity-70" />
    </Link>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative h-8 w-14 shrink-0 rounded-full transition disabled:opacity-40 ${
        checked ? "bg-brand" : "bg-line"
      }`}
    >
      <span
        className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${
          checked ? "left-7" : "left-1"
        }`}
      />
    </button>
  );
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="grid grid-flow-col auto-cols-fr gap-1 rounded-xl bg-bg p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
          className={`min-h-11 rounded-lg px-3 text-base font-semibold transition ${
            value === o.value ? "bg-surface text-brand shadow-sm" : "text-muted"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-4">
      <h1 className="text-2xl font-bold leading-tight text-balance">{title}</h1>
      {subtitle && <p className="mt-1 text-[15px] text-muted">{subtitle}</p>}
    </div>
  );
}

/** Format an ISO date for display in the chosen language. */
export function useDate() {
  const { lang } = useSettings();
  return (iso: string) =>
    new Date(iso + "T00:00:00").toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
}

export function daysBetween(fromIso: string, toIso: string) {
  const a = new Date(fromIso + "T00:00:00").getTime();
  const b = new Date(toIso + "T00:00:00").getTime();
  return Math.round((b - a) / 86400000);
}
