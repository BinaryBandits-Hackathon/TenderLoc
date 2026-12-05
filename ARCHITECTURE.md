# 03 · Architecture (planned)

> **This is a design, not code.** Under the competition rules (§5.2, §5.3), backend, database, API and AI implementation starts **Dec 11, 2026, 12:00 PM** and is built in small daily commits. Nothing here has been measured yet; see [05 Evaluation plan](docs/05-evaluation-plan.md).

## Principles

1. **AI reads, the contractor confirms, rules decide.** No verdict uses a value the contractor hasn't confirmed.
2. **Cheapest exact source first:** QR code → PDF text → OCR → guided entry.
3. **Contractor documents never go to an LLM.** An LLM may only see public tender text, and only if it measures better than patterns alone.
4. **Boring tech.** One Docker Compose file, PostgreSQL, Python. The same file runs on a server or a laptop.
5. **Measure, don't promise.** A number goes public only with "measured on …".
6. **We never ask for, store or use e-GP logins.** The contractor submits in e-GP themselves.

## System

```mermaid
flowchart LR
  subgraph Phone
    N[Push / SMS alert] --> APP[TenderLoc PWA<br/>Bangla-first]
  end
  APP -- HTTPS --> API[FastAPI<br/>phone-code login · sessions]
  subgraph Server ["Server (Docker Compose)"]
    API --> DB[(PostgreSQL<br/>users · facts · tenders · jobs)]
    API --> FS[(Encrypted file store<br/>server disk)]
    DB --> W[Worker<br/>read · TDS · check · pack]
    SCH[Scheduler<br/>reminders · notice matching] --> DB
    SCH --> NT[Notifier<br/>web push · SMS]
  end
  NT --> N
  SRC[Tender sources<br/>added by contractors · saved notices] --> API
  W -. public TDS text only .-> LLM[(Optional LLM)]
```

## 0 · Accounts and login

- **Phone number + one-time SMS code → session** (httpOnly, Secure, SameSite=Lax cookie, short-lived; refresh on use). No passwords.
- The API runs on a **subdomain of the app** (e.g. `api.tender.vantaloc.com`), so the app and API count as the same site and phone browsers don't block the login cookie.
- The **user account** (phone, language, mode) is separate from the **tender profile** (the firm and its papers). One user can later manage more than one firm.
- SMS goes through a local Bangladeshi SMS gateway behind the `Notifier` interface. Rate limit: a few codes per number per hour.

## 1 · Where tenders come from

- **The contractor adds a tender:** a tender ID, or a pasted notice. This is the only way to get limited tenders (LTM), which e-GP does not list publicly.
- **Saved notices:** a small set of public notices kept by the team for matching and demos.
- **Later:** an official feed, if BPPA/CPTU provides one.

TenderLoc **does not log in to e-GP, does not get round CAPTCHAs and does not scrape** e-GP pages. The contractor uploads the tender data sheet they downloaded from e-GP.

## 2 · Reading contractor documents

| Step | Method | Output |
|---|---|---|
| 1 | QR code on system-generated certificates (OpenCV) | Exact values |
| 2 | PDF text layer (pdfplumber; pages rendered with pypdfium2), with a garbled-font (Bijoy/SutonnyMJ) check | Text with positions |
| 3 | Preprocess + OCR: find the page, fix perspective, deskew, remove shadows, denoise, remove ruling lines → Tesseract ben+eng | Text + confidence |
| 4 | Field schema per document type → validators | Named fields |
| 5 | Handwritten or low confidence → guided entry (crop shown, contractor types) | Typed value |
| 6 | Confirmation gate | confirmed / corrected / entered |

**Validators:**
- formats: TIN, BIN and phone numbers
- dates, and Bangladesh's July–June fiscal year
- money: the amount in figures must match the amount in words
- Bangla digits and lakh/crore normalisation

**Names across Bangla and English** are compared with fuzzy matching. A doubtful match is **flagged for the contractor to confirm**, never decided automatically.

**Provenance.** Every value keeps:
- its source (QR / PDF / OCR / typed)
- the document, page, box and crop
- confidence, state and confirmation time

### Document types

| Tier | Documents |
|---|---|
| **Must** (read + confirm) | Trade licence · e-TIN / tax return acknowledgement · completion / payment certificate · bank credit-line letter |
| **Should** | VAT/BIN certificate · enlistment (printed certificate; handwritten renewals always use guided entry) |
| **Checklist only** | Audit report (presence + year) · personnel CVs · equipment |

## 3 · Reading the tender data sheet (public)

**PDF data sheets.** e-GP data sheets are generated as PDFs with an English text layer. The pipeline:
1. A clause splitter finds the clauses (ITT 13.1(a) …).
2. Pattern extractors run per check: years, money, counts, tax year, accepted proof types and enlistment authority.
3. Each requirement keeps its clause, page and snippet.

Low-confidence clauses are shown to the contractor to check. An optional LLM fallback may help here, on public text only.

**Photos or scans of a printed data sheet** go through OCR. Every requirement found that way is then shown to the contractor to check before it is used.

## 4 · Rule engine

**12 deterministic checks** ([04 Checks spec](docs/04-checks-spec.md)). Each check is a pure function:

`requirements + confirmed facts + date → finding {pass | fail | missing | warn | unsure, clause, evidence, fix (bn/en)}`

- The date is an input because some rules depend on it, e.g. a credit line issued no more than 28 days before the original deadline.
- **Missing ≠ fail.**
- The checks are tested with pytest against synthetic bids with planted mistakes.
- **The verdict is not AI, on purpose.**

**Similar-work matcher (check 5):**
- A domain dictionary (BC, HBB, RCC, bituminous…) + TF-IDF + RapidFuzz.
- A small multilingual embedding model is tried, and kept only if it scores better on labelled title pairs.
- "Unsure" goes to the contractor.

## 5 · Output

The output has three parts: a verdict, a Bangla fix-list, and a submission checklist in e-GP's upload order, with values to copy. The contractor submits in e-GP themselves.

## Security & privacy

- **Consent** screen (bn/en) before the first upload; **delete my data** in one tap.
- **Scoped access:** every query is limited to the signed-in user's firm.
- **Encrypted at rest:** files are encrypted with AES-256-GCM before they are written. The key lives only in the server's environment, never in the database or git.
- **Short-lived links:** files are reachable only through signed links that expire after 15 minutes.
- **No field values in logs.** The audit log records who did what and when, never NID, TIN, BIN or amounts.
- **Real documents** are used only on one encrypted team laptop, never in a repo folder. A pre-commit and CI scan blocks NID/TIN/BIN/phone patterns.
- **Data residency:** designed with Bangladesh's PDPO 2025 in mind. Where data must be stored is a **known open question** to resolve before real users.

## What "our AI" is

| Part | Technique | Data |
|---|---|---|
| Bangla/English document reading | QR → text → preprocessing + Tesseract → schemas → validators | Private |
| Document typing | Keyword rules + schema vote | Private |
| Data-sheet extraction | Clause splitter + patterns; optional LLM fallback | Public |
| Similar-work matching | Dictionary + TF-IDF + fuzzy matching (embeddings if better) | Work titles |
| Learning from corrections | OCR-vs-confirmed pairs stored (with consent) as evaluation data | Private |

**We do not claim** any of the following:
- our own LLM, or a trained foundation model
- integration with e-GP, or submitting bids
- fraud detection
- 100% accuracy

## Stack

| Layer | Choice | Licence |
|---|---|---|
| App | Next.js static export, Tailwind CSS, lucide-react, our own bn/en text files, PWA service worker | MIT / ISC |
| API | FastAPI + Pydantic | MIT |
| Login | Phone + SMS one-time code; server-side sessions | — |
| Queue | Postgres jobs table (`FOR UPDATE SKIP LOCKED`), one worker; no Redis | — |
| Database | PostgreSQL 16 | PostgreSQL |
| PDF | pdfplumber, pypdfium2 (not PyMuPDF, which is AGPL) | MIT / Apache-2.0 |
| Image / QR | OpenCV | Apache-2.0 |
| OCR | Tesseract, tessdata_best ben + eng | Apache-2.0 |
| Matching | scikit-learn, RapidFuzz | BSD / MIT |
| Rules | Python + pytest; YAML message templates (never executed) | MIT |
| Encryption | Python `cryptography` (AES-256-GCM) | Apache-2.0 / BSD |
| Alerts | Web push (VAPID) + local SMS gateway behind one `Notifier` interface; WhatsApp later | — |
| Scheduler | APScheduler | MIT |
| Errors | Server logs only (IDs and timings, no field values); no outside error service | — |

## Hosting

**Cost:** ৳0 hosting during the pilot (free tiers, or the team laptop as fallback); SMS is paid per message (~৳0.3–0.5). A small paid VPS only if free capacity runs out.

| What | Where |
|---|---|
| App + mockup | Cloudflare Pages (`tender.vantaloc.com`) |
| API | Same server, on `api.tender.vantaloc.com` |
| API, worker, database, encrypted files | Docker Compose on one server (Oracle Always Free ARM; a small paid VPS only if needed) |
| Backups | Nightly database dump + encrypted file copy, kept off the server |
| Fallback | A team laptop running the same Compose file |
| Demo Day | The laptop + a recorded backup video |

## Data model (outline)

- **users**: phone, language, mode
- **firms**: tender profile
- **documents**
- **facts**: value + provenance + state
- **tenders**
- **tds**
- **requirements**
- **check_runs**
- **packs**
- **subscriptions**: work types, places, methods
- **reminders**
- **jobs**
- **audit_log**: never field values
