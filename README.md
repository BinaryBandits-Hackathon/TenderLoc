# TenderLoc

**Finds what would get a small contractor's e-GP bid rejected, and how to fix it, before they submit.**
জমা দেওয়ার আগেই জানুন — *know before you submit.*

**TenderLoc by Team Binary Bandits** — a bid-readiness checker for small contractors (ঠিকাদার) bidding on Bangladesh e-GP tenders.
Built for **Aethermind 2026 · National Innovation Challenge** (BRAC University Computer Club) · Category **2.5 Industry and Enterprise Automation** · **SDG 9.3** (also 8.3, 16.6)

> **Round 1 status: static frontend mockup + documentation only.**
> Following the rulebook (§3.2, §5.3), this repository contains **no backend, database, API or AI code** before **Dec 11, 2026, 12:00 PM**. Building starts then, in daily commits from each member's own account.
> Everything you can click is a frontend-only prototype running on **synthetic sample data**. "Reading", "checking" and "verifying" screens are simulated with timers; no document is uploaded or processed anywhere.

| | |
|---|---|
| Live mockup | **https://tender.vantaloc.com** |
| Pitch deck (PDF) | **https://drive.google.com/file/d/1ACPlZFbMhqbs1CO0uvrHp9LzeUEvbiiD/view?usp=sharing** |
| Video (≤ 3 min) | **https://youtu.be/aecqMIYBCAw** |

---

## The problem

Bangladesh's standard tender documents say that if any required document or information is missing, **"the Tender shall be considered rejected"** (e-PW2B ITT 40.2; e-PW2A ITT 44.2). Nothing can be corrected after opening (ITT 41.2). In limited works tenders, ties at the lowest price go to an e-lottery **among compliant bids only** (ITT 46.2), so one paperwork slip removes a contractor from the draw.

Every tender's Data Sheet (TDS) changes the template's rules, so contractors can't learn them once. Today they guess, or pay an agent.

## Evidence at a glance

| Figure | What it is | Source |
|---|---|---|
| **40%** | Share of the national budget spent through public procurement | [BPPA](https://bppa.gov.bd/media-communication/news-1488.html) |
| **1,43,374** | Registered e-GP tenderers | [BPPA, Nov 2025 (via BSS)](https://www.bssnews.net/business/340182) |
| **All** | Public procurement must now go through e-GP | [BPPA](https://www.bppa.gov.bd/media-communication/news-1555.html) |
| **৳10–15k** | Can be lost per attempt, notice to submission, even if the bid fails | [Field interviews, Dec 3](docs/research/field-findings.md) |
| **~1 in 10** | Bids rejected as non-responsive | A government engineer's estimate |
| **6** | Unmet requirements in one real bid set we checked by hand | [Manual check](docs/research/manual-check.md) |
| **0** | Limited works tenders shown in e-GP's public search | [Our check, Dec 4](docs/research/egp-notice-check.md) |
| **105 of 138** | Different firms winning 138 public 2026 awards; 39 firms won 44 works contracts under ৳5 crore | [Concentration test](docs/research/concentration-test.md) |

Every number and its source: [`docs/research/sources.md`](docs/research/sources.md).

## The solution

1. **Find** — tender alerts by district and work type; add a limited tender you heard about in two taps.
2. **Store** — upload certificates once; TenderLoc reads them (Bangla + English) and **you confirm every value** next to the image it came from.
3. **Check** — upload the tender's Data Sheet; 12 deterministic checks compare it with your confirmed documents, clause by clause.
4. **Fix and submit** — a verdict, a Bangla fix-list, and a submission pack in e-GP's upload order.

**AI reads, the contractor confirms, rules decide.** TenderLoc flags problems; the contractor makes the final decision and submits on e-GP themselves. **TenderLoc never asks for or stores e-GP passwords.**

## What the mockup shows

1. **Account** — mobile number + one-time code (demo: any 6 digits), language (বাংলা / English), Simple or Detailed mode.
2. **Tender profile** — owner photo and 13 paper sections (trade licence, LGED enlistment book, eReturn tax certificate, VAT/BIN, e-GP registration, liquid assets, audit report, completion and payment certificates, personnel, equipment, current works).
3. **Tender types** — the real e-GP structure: Works / Goods / Physical services → method and BPPA standard document (e.g. e-PW2A OTM up to ৳5 crore, e-PW2B LTM up to ৳5 crore).
4. **Alerts** — matched tenders with "why you got this", *Yes, interested / Not now*, a sample phone notification, and "Add a tender" for limited tenders, which e-GP does not list publicly. Channels: app push, SMS, WhatsApp (coming soon).
5. **Tender check** — read the Data Sheet → requirements with clause and page → check against the profile → Bangla fix-list → upload a fix → re-check.
6. **Submission pack** — files in e-GP upload order, values to copy, and a step-by-step guide.

**Accessibility for low-literacy users:** Bangla first, large buttons, colour + icon status, a help sheet, and "শুনুন / Listen" buttons that use the phone's built-in text-to-speech (a Bangla voice must be installed on the phone).

## Run the mockup

```bash
cd frontend
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to frontend/out/ (deployed on Cloudflare Pages)
```

## Documentation

| Doc | Contents |
|---|---|
| [01 Problem](docs/01-problem.md) | The rejection rules, root cause, who is affected |
| [02 User flow](docs/02-user-flow.md) | The contractor's journey, screen by screen |
| [03 Architecture](ARCHITECTURE.md) | Planned system: reading ladder, confirmation gate, rule engine, stack, hosting |
| [04 Checks spec](docs/04-checks-spec.md) | The 12 MVP checks and the clauses they come from |
| [05 Evaluation plan](docs/05-evaluation-plan.md) | Test data and metric **targets** (no results yet) |
| [06 Build plan](docs/06-build-plan.md) | Dec 11–20, day by day, four lanes |
| [07 Privacy and ethics](docs/07-privacy-and-ethics.md) | What we store, what we never do |
| [08 Business model](docs/08-business-model.md) | Pricing, go-to-market, competitors |
| [Research](docs/research/README.md) | Methods, data and limits of every finding |

## Repository layout

```
README.md      this file
LICENSE        MIT
frontend/      static Next.js mockup (synthetic data)
docs/          design and research documents (no code)
  research/    methods, coded public data, sources
```

## Data and privacy

- **All names, numbers and documents in the app are synthetic** (e.g. "উদাহরণ ট্রেডার্স / Example Traders"). No real person's or firm's data is in this repository.
- Interview findings are paraphrased and anonymised; firm names in public award data are replaced by codes.
- e-GP categories, procurement methods, standard document codes and value limits come from the **BPPA** list of online standard tender documents: https://www.bppa.gov.bd/standard-documents/online-standard-tender-document.html
- Clause references (e.g. ITT 14.1(b)) follow the structure of BPPA standard tender documents.
- Details: [07 Privacy and ethics](docs/07-privacy-and-ethics.md).

## AI tools and outside software used (rulebook §7.2)

**AI assistance**
| Tool | How it was used |
|---|---|
| Claude / Claude Code (Anthropic) | Helped write the frontend mockup code, the Bangla/English interface text, the documentation, research write-ups and pitch materials. |
| Google Gemini | Used by a team member as an AI assistant during planning and development. |
| CapCut (noise isolation, free feature) | Removed background noise from our own recorded voice in the pitch video. |

All AI output was reviewed and edited by the team. All research figures come from our own field interviews, public e-GP/BPPA pages and the standard tender documents; AI tools did not generate data. No image, video, voice or music in this project was generated by AI: the video uses our own footage and voices, with AI used only to clean background noise.

**Open-source libraries and assets**
| Software / asset | Use | Licence |
|---|---|---|
| Next.js 16.5 | Web framework (static export) | MIT |
| React 19.3 | UI library | MIT |
| Tailwind CSS 4.3 | Styling | MIT |
| lucide-react 1.87 | Icons | ISC |
| Hind Siliguri (Google Fonts) | Bangla + Latin font | SIL Open Font License |
| TypeScript 5.9 | Type checking | Apache-2.0 |
| ESLint | Linting | MIT |
| nuhil/bangladesh-geocode | Division, district and upazila names (`frontend/src/data/geo.ts`) | MIT |

**Browser features:** Web Speech API (built into the phone/browser) for the Listen buttons; no external speech service is called.

## Team Binary Bandits

| Member | Lane from Dec 11 |
|---|---|
| Hasin Ishrak Labib | App & UX |
| Kazi Walid Hasan | Document Reading |
| Tijul Kabir Toha | Platform & Security |
| S.M. Luban Mahafuz | Tender Rules & Alerts |

**Lanes:** App & UX · Platform & Security · Document Reading · Tender Rules & Alerts — see [build plan](docs/06-build-plan.md).

## Licence

MIT — see [LICENSE](LICENSE).
