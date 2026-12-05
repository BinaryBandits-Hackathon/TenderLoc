# 04 · Checks spec (MVP: works tenders)

Requirement values come from **each tender's data sheet (TDS)**. Clause numbers follow the standard e-PW2A/e-PW2B documents (PPR 2025). Examples below are illustrative, not from any real tender.

| # | Check | Passes when | Evidence | MVP level |
|---|---|---|---|---|
| 1 | Enlistment | Required enlistment present; latest renewal valid at the deadline | Enlistment certificate | Should: printed certificate read; renewals always guided entry |
| 2 | Trade licence | Valid at the deadline; business type is contractor | Trade licence | Automated |
| 3 | Tax | TIN + return proof for the **assessment year the TDS names** + VAT/BIN (ITT 23.1) | Tax and VAT certificates | TIN/return: Must · VAT/BIN: Should; warns if the year differs |
| 4 | General experience | ≥ N years before the notice date (ITT 13.1(a)) | Earliest dated evidence | Automated |
| 5 | Specific experience | ≥ K **similar** completed contracts, each ≥ value, within Y years (ITT 13.1(b)) | Completion certificates + matcher | Automated; "unsure" → contractor decides |
| 6 | Turnover | Average annual turnover ≥ minimum over N years (ITT 14.1(a)) | Payment certificates | Automated |
| 7 | Liquid assets | ≥ minimum, using a **proof type the TDS accepts**; credit line dated within the allowed window (ITT 14.1(b)) | Credit line / bank letter | Automated |
| 8 | Tender capacity | A × N × 1.25 − B ≥ minimum (ITT 14.1(c)) | Payment certificates (A) + current commitments (B) | Automated |
| 9 | Personnel | Each required post has a CV meeting qualification and years (ITT 15) | CVs | Checklist |
| 10 | Equipment | Each item owned, hired or leased (ITT 16) | Proof documents | Checklist |
| 11 | Audit report | Present for the required years | Audit report | Presence + year |
| 12 | Consistency | Names match across documents (Bangla ↔ English); completion and payment certificates agree | All | Automated; reported as **"clerical mismatch, check"**, never "fake" |
| + | Data-sheet flags | e.g. an outdated assessment year in the TDS itself | TDS | Warning only |

**Handled by e-GP itself (not claimed as ours):** tender security, tender validity, price arithmetic.

## Every finding shows
Status (✅ / ❌ / ⚠️ / ❓) · the clause · the evidence (document + crop) · a fix, **Bangla first**.

## Statuses
| Status | Meaning |
|---|---|
| pass | Confirmed facts meet the requirement |
| fail | Confirmed facts do not meet it |
| missing | No document or value yet — **never shown as fail** |
| warn | Probably fine; something to double-check |
| unsure | The matcher can't decide; the contractor decides |
