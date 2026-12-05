# 06 · Build plan (Dec 11, 12 PM → Dec 20)

## Before Dec 11: no code
Documents, accounts and synthetic data only: free-tier sign-ups (Oracle, Cloudflare), SMS gateway comparison, synthetic "Example Traders" documents and data sheets made by hand, a planted-mistake list, labelled similar-work title pairs from public award titles, and short calls with contractors about phones, alerts and prices.

## Lanes
| Lane | Owns |
|---|---|
| **App & UX** | PWA, Bangla UI, upload, confirm screen, results, fix-list |
| **Platform & Security** | API, database, auth, file store, hosting, security, alerts delivery |
| **Document Reading** | PDF/QR/OCR pipeline, field schemas, validators, benchmark |
| **Tender Rules & Alerts** | Clause splitter, requirement patterns, 12 checks, tests, submission pack |

## Day by day
| Day | App & UX | Platform & Security | Document Reading | Tender Rules & Alerts |
|---|---|---|---|---|
| 1 · Dec 11 | App shell from the mockup; PWA manifest | Compose: API + Postgres + worker; phone login (demo code); CI with personal-data scan | PDF/image loading; Tesseract in Docker | Clause splitter on synthetic data sheets |
| 2 · Dec 12 | Upload with phone-side resize | Upload endpoint, encrypted storage, job loop | Preprocessing; QR step | Money / years / dates patterns |
| 3 · Dec 13 | Confirm screen | Facts API + confirmation gate | Schemas: trade licence, TIN, VAT/BIN | Requirements model; checks 2, 3 |
| 4 · Dec 14 | Guided entry | Server deploy | Schemas: completion, payment, enlistment, credit line | Checks 4, 6, 7, 8 + tests |
| 5 · Dec 15 | Requirements view | Signed links, audit log, delete-my-data | Document typing; benchmark v1 | Checks 1, 5, 11, 12 |
| 6 · Dec 16 | Results + Bangla fix-list | Web push; add-a-tender | Fix weakest fields | Planted-mistake suite; LLM fallback trial |
| 7 · Dec 17 | **End-to-end demo flow** | **End-to-end demo flow** | Similar-work matcher | Checklist in upload order |
| 8 · Dec 18 | **Feature freeze**; Simple-mode polish | Reminders; SMS; saved public notices for matching | Benchmark (private real set, offline) | Final metrics |
| 9 · Dec 19 | Submission pack + Bangla guide | Hardening; laptop fallback rehearsal | Final metrics table | Demo data + script |
| 10 · Dec 20 | Fixes; record backup video | Fixes | Fixes | Fixes |

## Priorities
- **Must:** upload → read → confirm → data sheet → 12 checks → verdict + Bangla fix-list.
- **Should:** submission pack, web push alerts, similar-work matcher, LLM fallback (only if better).
- **Could:** SMS reminders, WhatsApp, an official notice feed if BPPA/CPTU provides one.

TenderLoc never logs in to e-GP or scrapes it; tenders come from contractors adding them and from saved public notices.

## Rules we follow
- Every member commits from their own account on **at least 8 of the 10 days**; small, frequent commits; no bulk uploads of earlier work.
- No real data in the repository; CI scans for ID and phone-number patterns.
- AI tools used are added to the README as they are used.

## Demo Day fallbacks
The same Compose file on a laptop · saved notices for alerts · recorded video of the full flow · if the LLM is off, patterns + the confirm screen still feed the rules.
