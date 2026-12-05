"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Bell, CircleHelp, FlaskConical, FolderOpen, Gavel, House, Phone, Settings } from "lucide-react";
import { Speak } from "@/components/Speak";
import { alerts } from "@/data/mock";
import { useSettings } from "@/lib/settings";

const tabs = [
  { href: "/home/", key: "nav.home", icon: House },
  { href: "/tenders/", key: "nav.tenders", icon: Gavel },
  { href: "/profile/", key: "nav.profile", icon: FolderOpen },
  { href: "/settings/", key: "nav.settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { t, lang, setLang, mode, ready, onboarded, num, profileStatus, interested, dismissed } = useSettings();
  const unread =
    profileStatus === "verified"
      ? alerts.filter((a) => !interested.includes(a.tenderId) && !dismissed.includes(a.tenderId)).length
      : 0;
  const path = usePathname();
  const [help, setHelp] = useState(false);
  const router = useRouter();

  // Send first-time users to language + setup.
  useEffect(() => {
    if (ready && !onboarded) router.replace("/");
  }, [ready, onboarded, router]);

  return (
    <div className="mx-auto flex min-h-dvh max-w-[960px] flex-col md:flex-row md:gap-6 md:px-6 md:py-6">
      {/* Desktop side navigation */}
      <aside className="hidden w-56 shrink-0 md:block">
        <div className="sticky top-6">
          <Brand />
          <nav className="mt-6 flex flex-col gap-1">
            {tabs.map(({ href, key, icon: Icon }) => {
              const active = path?.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-[17px] font-semibold ${
                    active ? "bg-brand text-white" : "text-ink hover:bg-surface"
                  }`}
                >
                  <Icon size={20} />
                  {t(key)}
                </Link>
              );
            })}
          </nav>
          <p className="mt-6 px-3 text-xs text-muted">{t("app.demo")}</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-bg/90 px-4 py-3 backdrop-blur md:static md:border-0 md:bg-transparent md:px-0 md:pt-0">
          <div className="md:hidden">
            <Brand />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setHelp(true)}
              aria-label={t("help.title")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface"
            >
              <CircleHelp size={20} />
            </button>
            <Link
              href="/alerts/"
              aria-label={t("alerts.title")}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface"
            >
              <Bell size={20} />
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-bad px-1 text-xs font-bold text-white">
                  {num(unread)}
                </span>
              )}
            </Link>
            {mode === "advanced" && (
              <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">
                {t("onboard.advanced")}
              </span>
            )}
            <button
              type="button"
              onClick={() => setLang(lang === "bn" ? "en" : "bn")}
              className="min-h-10 rounded-full border border-line bg-surface px-3 text-sm font-semibold"
              aria-label="Switch language / ভাষা বদলান"
            >
              {lang === "bn" ? "English" : "বাংলা"}
            </button>
          </div>
        </header>

        <main className="rise flex-1 px-4 pb-28 pt-4 md:px-0 md:pb-10">
          {/* Round 1 rule: this is a frontend-only mockup on sample data */}
          <p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-warn-soft px-3 py-1 text-xs font-semibold text-warn">
            <FlaskConical size={14} aria-hidden /> {t("app.mockTag")}
          </p>
          {children}
        </main>
      </div>

      {/* Help sheet: plain steps + listen + helpline */}
      {help && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-ink/40 p-3 md:items-center"
          onClick={() => setHelp(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t("help.title")}
            onClick={(e) => e.stopPropagation()}
            className="rise w-full max-w-md rounded-3xl bg-surface p-5 shadow-xl"
          >
            <p className="text-xl font-bold">{t("help.title")}</p>
            <ol className="mt-3 grid gap-2">
              {t("help.steps")
                .split(/\s{2,}/)
                .map((line) => (
                  <li key={line} className="rounded-xl bg-bg px-3 py-2.5 text-[16px] font-medium">
                    {line}
                  </li>
                ))}
            </ol>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Speak text={t("help.steps")} />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-2 text-sm font-semibold text-brand">
                <Phone size={16} aria-hidden /> {t("help.call")}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setHelp(false)}
              className="mt-4 min-h-12 w-full rounded-2xl bg-brand font-bold text-white"
            >
              {t("help.close")}
            </button>
          </div>
        </div>
      )}

      {/* Mobile bottom navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
        {tabs.map(({ href, key, icon: Icon }) => {
          const active = path?.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex min-h-16 flex-col items-center justify-center gap-0.5 text-[13px] font-semibold ${
                active ? "text-brand" : "text-muted"
              }`}
            >
              <Icon size={24} strokeWidth={active ? 2.4 : 2} />
              {t(key)}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function Brand() {
  const { t } = useSettings();
  return (
    <Link href="/home/" className="flex items-center gap-2">
      <Logo />
      <span className="leading-tight">
        <span className="block text-lg font-bold">{t("app.name")}</span>
        <span className="block text-[11px] text-muted">{t("app.by")}</span>
      </span>
    </Link>
  );
}

export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <rect width="48" height="48" rx="12" fill="#006a4e" />
      <path d="M15 12h14l6 6v18a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2V14a2 2 0 0 1 2-2z" fill="#fff" />
      <path d="M29 12v6h6" fill="#bfe0d4" />
      <path d="M18.5 27.5l4 4 8-9" fill="none" stroke="#138a4f" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
