# 02 · User flow

Live mockup: **https://tender.vantaloc.com** — all data is synthetic ("নমুনা তথ্য").

## Principles
- **Bangla first**, English available. **Simple** mode (big buttons, icons, short lines) and **Detailed** mode (clauses, evidence).
- **Phone first.** An installable web app (PWA); works on cheap Android phones.
- **Documents once, reused for every tender.**
- **The contractor decides.** TenderLoc flags problems and suggests fixes; it never submits a bid and never asks for e-GP passwords.

## Journey

| # | Step | Screen | What happens |
|---|---|---|---|
| 1 | Start | Language + mode | Choose Bangla/English and Simple/Detailed |
| 2 | Sign in | Phone + one-time code | No email or password needed |
| 3 | Set up | Districts + work types | All 64 districts; used for alerts |
| 4 | Store | Document store | Upload trade licence, TIN, VAT/BIN, enlistment, completion and payment certificates, credit line. Badges show ✅ valid / ⚠️ expiring |
| 5 | Confirm | Confirm screen | Each value TenderLoc read is shown **next to the image crop it came from**, lowest confidence first; one tap "সব ঠিক আছে" confirms the rest |
| 6 | Guided entry | Handwritten fields | Handwritten renewals are typed by the contractor while looking at the crop; we don't guess |
| 7 | Find | Alerts | Push notification / SMS for matching tenders from saved public notices, or **"add a tender"** for a limited tender heard about elsewhere |
| 8 | Requirements | Tender view | Upload the data sheet; TenderLoc lists 12 requirements, each with its clause |
| 9 | Results | Verdict | Each check: ✅ pass · ❌ fail · ⚠️ check · ❓ missing (missing is never shown as fail) |
| 10 | Fix | Bangla fix-list | What to get, from where, before which date |
| 11 | Submit | Submission pack | Files in e-GP's upload order + a short Bangla guide. The contractor uploads on e-GP |
| — | Settings | Alerts + privacy | Push, SMS (WhatsApp later); **delete my data** in one tap |

## Alerts
- **Web push** (free) for matching tenders and expiry reminders. Tenders come from saved public notices and from tenders contractors add; TenderLoc never logs in to or scrapes e-GP.
- **SMS** for must-not-miss deadlines (~৳0.3–0.5 each).
- **WhatsApp** later.
Alerts carry public tender information and a link only — never document contents.
