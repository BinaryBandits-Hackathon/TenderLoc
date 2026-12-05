"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { districtOptions } from "@/data/mock";
import { workLines } from "@/data/egp";
import { useSettings } from "@/lib/settings";

function Chip({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 px-4 text-[16px] font-semibold transition ${
        on ? "border-brand bg-brand text-white" : "border-line bg-surface text-ink"
      }`}
    >
      {on && <Check size={16} />}
      {label}
    </button>
  );
}

/** Work types, districts and LGED enlistment: used at sign-up and in Settings. */
export function ProfileForm() {
  const { t, pick, workTypes, districts, enlisted, setProfile } = useSettings();
  const [q, setQ] = useState("");
  const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  return (
    <div className="grid gap-5">
      <fieldset>
        <legend className="mb-2 text-[15px] font-semibold">{t("profile.workTypes")}</legend>
        <div className="flex flex-wrap gap-2">
          {workLines.map((o) => (
            <Chip
              key={o.id}
              on={workTypes.includes(o.id)}
              label={`${o.icon} ${pick(o.name)}`}
              onClick={() => setProfile({ workTypes: toggle(workTypes, o.id) })}
            />
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-[15px] font-semibold">{t("profile.districts")}</legend>
        {districts.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-2">
            {districtOptions
              .filter((o) => districts.includes(o.id))
              .map((o) => (
                <Chip key={o.id} on label={pick(o.label)} onClick={() => setProfile({ districts: toggle(districts, o.id) })} />
              ))}
          </div>
        )}
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("profile.searchDistrict")}
          aria-label={t("profile.searchDistrict")}
          className="mb-2 min-h-12 w-full rounded-xl border border-line bg-bg px-3.5 text-[16px] outline-none focus:border-brand"
        />
        <div className="grid max-h-56 grid-cols-2 gap-1.5 overflow-y-auto rounded-xl border border-line p-1.5 sm:grid-cols-3">
          {districtOptions
            .filter((o) => !districts.includes(o.id))
            .filter((o) => !q.trim() || o.label.bn.includes(q.trim()) || o.label.en.toLowerCase().includes(q.trim().toLowerCase()))
            .map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setProfile({ districts: [...districts, o.id] })}
                className="min-h-11 rounded-lg px-2 text-left text-[15px] font-medium hover:bg-brand-soft"
              >
                {pick(o.label)}
              </button>
            ))}
        </div>
        <p className="mt-1 text-xs text-muted">{t("profile.allDistricts")}</p>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-[15px] font-semibold">{t("profile.enlisted")}</legend>
        <div className="flex gap-2">
          <Chip on={enlisted} label={t("profile.yes")} onClick={() => setProfile({ enlisted: true })} />
          <Chip on={!enlisted} label={t("profile.no")} onClick={() => setProfile({ enlisted: false })} />
        </div>
      </fieldset>
    </div>
  );
}
