"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, ListChecks, Smartphone, Sparkles, TriangleAlert } from "lucide-react";
import { Logo } from "@/components/AppShell";
import { ProfileForm } from "@/components/ProfileForm";
import { useSettings, type Lang, type Mode } from "@/lib/settings";

// Steps: 1 language · 2 phone · 3 code · 4 business + work · 5 app style
const TOTAL = 5;
const BN_TO_EN: Record<string, string> = { "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4", "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9" };
const digitsOnly = (s: string) => s.replace(/[০-৯]/g, (d) => BN_TO_EN[d]).replace(/\D/g, "");

export default function Onboarding() {
  const s = useSettings();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [firm, setFirm] = useState("");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (s.ready && s.onboarded) router.replace(s.profileStatus === "none" ? "/profile/" : "/home/");
  }, [s.ready, s.onboarded, s.profileStatus, router]);

  const phoneOk = /^0?1\d{9}$/.test(phone);
  const codeOk = /^\d{6}$/.test(code);
  const canNext =
    step === 2 ? phoneOk : step === 3 ? codeOk : step === 4 ? s.workTypes.length > 0 && s.districts.length > 0 : true;

  const next = () => {
    if (step === 2 && !phoneOk) return setTouched(true);
    if (step < TOTAL) return setStep(step + 1);
    s.finishOnboarding(firm.trim() || (s.lang === "bn" ? "উদাহরণ ট্রেডার্স" : "Example Traders"));
    router.push("/profile/"); // next: build and check the tender profile
  };

  const label =
    step === 2 ? s.t("auth.sendCode") : step === 3 ? s.t("auth.verify") : step === TOTAL ? s.t("onboard.start") : s.t("onboard.next");

  return (
    <div className="flex min-h-dvh flex-col bg-brand">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-8 pt-10">
        <div className="flex items-center gap-3 text-white">
          <Logo size={44} />
          <div>
            <p className="text-2xl font-bold leading-tight">{s.t("app.name")}</p>
            <p className="text-sm text-white/75">{s.t("app.tagline")}</p>
          </div>
        </div>

        <div className="mt-8 flex gap-2" aria-label={`${s.t("onboard.step")} ${step}/${TOTAL}`}>
          {Array.from({ length: TOTAL }, (_, i) => i + 1).map((n) => (
            <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= step ? "bg-white" : "bg-white/25"}`} />
          ))}
        </div>

        <div className="rise mt-6 flex flex-1 flex-col rounded-3xl bg-surface p-5 shadow-xl" key={step}>
          {step === 1 && (
            <>
              <h1 className="text-2xl font-bold">{s.t("onboard.welcome")}</h1>
              <p className="mt-2 text-[15px] text-muted">{s.t("onboard.pitch")}</p>
              <h2 className="mt-6 text-lg font-semibold">ভাষা বেছে নিন · Choose your language</h2>
              <div className="mt-3 grid gap-3">
                {(
                  [
                    { v: "bn", label: "বাংলা", sub: "সব কিছু বাংলায়" },
                    { v: "en", label: "English", sub: "Everything in English" },
                  ] as { v: Lang; label: string; sub: string }[]
                ).map((o) => (
                  <button
                    key={o.v}
                    type="button"
                    onClick={() => s.setLang(o.v)}
                    aria-pressed={s.lang === o.v}
                    className={`flex min-h-[72px] items-center justify-between rounded-2xl border-2 px-5 text-left transition ${
                      s.lang === o.v ? "border-brand bg-brand-soft" : "border-line"
                    }`}
                  >
                    <span>
                      <span className="block text-2xl font-bold">{o.label}</span>
                      <span className="block text-sm text-muted">{o.sub}</span>
                    </span>
                    {s.lang === o.v && <Check className="text-brand" size={28} />}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-sm text-muted">{s.t("onboard.langHint")}</p>
            </>
          )}

          {step === 2 && (
            <>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                <Smartphone size={28} />
              </span>
              <h1 className="mt-4 text-2xl font-bold">{s.t("auth.phoneTitle")}</h1>
              <p className="mt-1 text-[15px] text-muted">{s.t("auth.phoneHelp")}</p>
              <label htmlFor="phone" className="mt-6 block text-[15px] font-semibold">
                {s.t("auth.phoneLabel")}
              </label>
              <div className="mt-2 flex items-center gap-2 rounded-xl border border-line bg-bg px-4 focus-within:border-brand">
                <span className="text-lg font-semibold text-muted">+880</span>
                <input
                  id="phone"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  value={phone}
                  onChange={(e) => {
                    const d = digitsOnly(e.target.value).replace(/^880(?=0?1)/, "");
                    setPhone(d.slice(0, d.startsWith("0") ? 11 : 10));
                  }}
                  onBlur={() => setTouched(true)}
                  placeholder="1XXXXXXXXX"
                  className="min-h-14 w-full bg-transparent text-xl tracking-wide outline-none"
                />
              </div>
              {touched && !phoneOk && <p className="mt-2 text-sm font-semibold text-bad">{s.t("auth.badPhone")}</p>}
              <p className="mt-3 text-sm text-muted">{s.t("auth.demoCode")}</p>
            </>
          )}

          {step === 3 && (
            <>
              <h1 className="text-2xl font-bold">{s.t("auth.codeTitle")}</h1>
              <p className="mt-1 text-[15px] text-muted">
                {s.t("auth.codeSentTo")} <b className="text-ink">+880 {s.num(phone.replace(/^0/, ""))}</b>
              </p>
              <label htmlFor="code" className="mt-6 block text-[15px] font-semibold">
                {s.t("auth.codeLabel")}
              </label>
              <input
                id="code"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={code}
                onChange={(e) => setCode(digitsOnly(e.target.value).slice(0, 6))}
                placeholder="••••••"
                className="mt-2 min-h-16 w-full rounded-xl border border-line bg-bg px-4 text-center text-3xl tracking-[0.5em] outline-none focus:border-brand"
              />
              <p className="mt-3 text-sm text-muted">{s.t("auth.demoCode")}</p>
              <button
                type="button"
                onClick={() => {
                  setCode("");
                  setStep(2);
                }}
                className="mt-2 self-start text-sm font-semibold text-brand"
              >
                {s.t("auth.change")}
              </button>
            </>
          )}

          {step === 4 && (
            <>
              <h1 className="text-2xl font-bold">{s.t("profile.title")}</h1>
              <p className="mt-1 text-[15px] text-muted">{s.t("profile.help")}</p>
              <label htmlFor="firm" className="mt-5 block text-[15px] font-semibold">
                {s.t("onboard.firmLabel")}
              </label>
              <input
                id="firm"
                value={firm}
                onChange={(e) => setFirm(e.target.value)}
                placeholder={s.t("onboard.firmPlaceholder")}
                className="mb-5 mt-2 min-h-14 w-full rounded-xl border border-line bg-bg px-4 text-lg outline-none focus:border-brand"
                autoComplete="organization"
              />
              <ProfileForm />
              {(s.workTypes.length === 0 || s.districts.length === 0) && (
                <div className="mt-5 rounded-xl border-2 border-bad/40 bg-bad-soft p-3 text-[15px] font-semibold text-bad" role="status">
                  {s.workTypes.length === 0 && <p className="flex items-start gap-2"><TriangleAlert size={18} className="inline-block shrink-0 align-[-3px]" aria-hidden /> {s.t("profile.needWork")}</p>}
                  {s.districts.length === 0 && <p className="flex items-start gap-2"><TriangleAlert size={18} className="inline-block shrink-0 align-[-3px]" aria-hidden /> {s.t("profile.needPlace")}</p>}
                </div>
              )}
            </>
          )}

          {step === 5 && (
            <>
              <h1 className="text-2xl font-bold">{s.t("onboard.modeTitle")}</h1>
              <div className="mt-5 grid gap-3">
                {(
                  [
                    { v: "basic", icon: Sparkles, title: s.t("onboard.basic"), desc: s.t("onboard.basicDesc") },
                    { v: "advanced", icon: ListChecks, title: s.t("onboard.advanced"), desc: s.t("onboard.advancedDesc") },
                  ] as { v: Mode; icon: typeof Sparkles; title: string; desc: string }[]
                ).map(({ v, icon: Icon, title, desc }) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => s.setMode(v)}
                    aria-pressed={s.mode === v}
                    className={`flex items-start gap-4 rounded-2xl border-2 p-4 text-left transition ${
                      s.mode === v ? "border-brand bg-brand-soft" : "border-line"
                    }`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface text-brand">
                      <Icon size={24} />
                    </span>
                    <span>
                      <span className="block text-xl font-bold">{title}</span>
                      <span className="block text-[15px] text-muted">{desc}</span>
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="mt-auto flex gap-3 pt-8">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="flex min-h-14 items-center gap-2 rounded-2xl border border-line px-5 text-lg font-semibold"
              >
                <ArrowLeft size={20} />
                {s.t("onboard.back")}
              </button>
            )}
            <button
              type="button"
              onClick={next}
              disabled={!canNext && step !== 2}
              className="min-h-14 flex-1 rounded-2xl bg-brand text-lg font-bold text-white disabled:opacity-40"
            >
              {label}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
