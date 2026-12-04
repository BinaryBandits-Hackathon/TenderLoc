"use client";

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
        <div className="flex flex-wrap gap-2">
          {districtOptions.map((o) => (
            <Chip
              key={o.id}
              on={districts.includes(o.id)}
              label={pick(o.label)}
              onClick={() => setProfile({ districts: toggle(districts, o.id) })}
            />
          ))}
        </div>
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
