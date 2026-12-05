# 03 · Architecture (planned)

> **This is a design, not code.** Per the competition rules, implementation starts **Dec 11, 2026, 12 PM** and is built in daily commits. Nothing here has been measured yet; see [05 Evaluation plan](05-evaluation-plan.md).

## Principles
1. **AI reads, the contractor confirms, rules decide.** No verdict is based on a value the contractor hasn't confirmed.
2. **Cheapest exact source first:** QR code → PDF text → OCR → guided entry.
3. **Contractor documents never go to an LLM.** An LLM may only touch public tender text, and only if it measures better than patterns alone.
4. **Boring, free tech.** One Docker Compose file, PostgreSQL, Python. Runs on a free server or a laptop.
5. **Measure, don't promise.** A number goes public only with "measured on …".

## System

```mermaid
flowchart LR
  subgraph Phone
    N[Push / SMS alert] --> APP[TenderLoc PWA<br/>Bangla-first]
  end
  APP -- HTTPS --> API[FastAPI]
  subgraph Server ["Server (Docker Compose)"]
    API --> DB[(PostgreSQL<br/>facts · tenders · jobs)]
    API --> FS[(Encrypted file store)]
    DB --> W[Worker<br/>read · TDS · check · pack]
    SCH[Scheduler<br/>notices · reminders] --> DB
    NT[Notifier<br/>web push · SMS] --> N
  end
  W -. public TDS text only .-> LLM[(Optional LLM)]
```

## 1 · Reading contractor documents
| Step | Method | Output |
|---|---|---|
| 1 | **QR** on system-generated certificates (OpenCV) | Exact values |
| 2 | **PDF text layer** (pdfplumber; pages rendered with pypdfium2), with a garbled-font check | Text with positions |
| 3 | **Preprocess + OCR:** find page, fix perspective, deskew, denoise, remove ruling lines → **Tesseract `ben+eng`** | Text + confidence |
| 4 | **Field schema** per document type → validators | Named fields |
| 5 | **Handwritten / low confidence → guided entry** | Contractor types it |
| 6 | **Confirmation gate** | `confirmed` / `corrected` / `entered` |

**Validators:** TIN/BIN/phone formats, dates, Bangladesh fiscal year (July–June), money written in figures vs. words must agree, Bangla digit and lakh/crore normalisation, name matching across Bangla and English.

**Every value keeps its provenance:** source (QR / PDF / OCR / typed), document, page, box, crop, confidence, state, confirmation time.

**MVP document types:** trade licence, e-TIN / return acknowledgement, VAT/BIN, completion certificate, payment certificate, enlistment, credit-line letter. Audit report = presence + year. CVs and equipment = checklist.

## 2 · Reading the tender data sheet (public)
Born-digital e-GP data sheets have an English text layer:
clause splitter (`ITT 13.1(a)` …) → pattern extractors per check (years, money, counts, tax year, accepted proof types, enlistment authority) → requirements, each with clause, page and snippet. Low-confidence clauses are shown to the contractor; an **optional LLM fallback** may help here, on public text only.

The contractor uploads the data sheet they downloaded. **TenderLoc does not log in to e-GP and does not scrape behind logins.**

## 3 · Rule engine
12 deterministic checks ([04 Checks spec](04-checks-spec.md)), each a pure function:
`requirements + confirmed facts + date → finding {pass | fail | missing | warn | unsure, clause, evidence, fix (bn/en)}`.
Tested with pytest against synthetic bids with planted mistakes. **Missing ≠ fail.** The verdict is not AI, on purpose.

**Similar-work matcher (check 5):** a domain dictionary (BC, HBB, RCC, bituminous…) + TF-IDF; a small multilingual embedding model is tried and kept only if it scores better on labelled title pairs. "Unsure" goes to the contractor.

## 4 · Output
Verdict · Bangla fix-list · submission pack in e-GP's upload order.

## What "our AI" is
| Part | Technique | Data |
|---|---|---|
| Bangla/English document reading | QR → text → preprocessing + Tesseract → schemas → validators | Private |
| Document typing | Keyword rules + schema vote | Private |
| Data-sheet extraction | Clause splitter + patterns; optional LLM fallback | Public |
| Similar-work matching | Dictionary + TF-IDF (embeddings if better) | Work titles |
| Learning from corrections | Stored (with consent) as evaluation data | Private |

**We do not claim:** our own LLM, a trained foundation model, integration with e-GP, bid submission, fraud detection, or 100% accuracy.

## Stack
| Layer | Choice | Licence |
|---|---|---|
| App | Next.js static export, Tailwind, shadcn/ui, next-intl (bn/en), PWA service worker | MIT |
| API | FastAPI + Pydantic | MIT |
| Queue | Postgres `jobs` table (`FOR UPDATE SKIP LOCKED`), one worker; no Redis | — |
| Database | PostgreSQL 16 | PostgreSQL |
| PDF | pdfplumber, pypdfium2 (**not PyMuPDF — AGPL**) | MIT / Apache-2.0 |
| Image / QR | OpenCV | Apache-2.0 |
| OCR | Tesseract, `tessdata_best` ben + eng | Apache-2.0 |
| Matching | scikit-learn, RapidFuzz | BSD / MIT |
| Rules | Python + pytest; YAML message templates | MIT |
| Alerts | Web push (VAPID) + local SMS gateway behind one interface; WhatsApp later | — |
| Scheduler | APScheduler | MIT |

## Hosting (৳0 during the pilot)
| What | Where |
|---|---|
| App + mockup | Cloudflare Pages |
| API, worker, database | Docker Compose on an Oracle Always Free ARM VM |
| Fallback | Hugging Face Spaces + Neon Postgres, or a team laptop + Cloudflare tunnel |
| Files | Cloudflare R2, encrypted (AES-256-GCM) before upload |
| Demo Day | Same Compose file on a laptop + recorded backup |

## Data model (outline)
`users` · `documents` · `facts` (value + provenance + state) · `tenders` · `tds` · `requirements` · `check_runs` · `packs` · `subscriptions` · `reminders` · `jobs` · `audit_log` (never field values).
