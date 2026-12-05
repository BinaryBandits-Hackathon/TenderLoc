# Manual check: would a check find real problems?

## What we did
With consent, we checked **one real contractor's bid documents** against **one real tender's data sheet** by hand, clause by clause, the way TenderLoc will.

The documents, the contractor, the office, the location and the tender's values are **private and never published**. The mockup uses a separate synthetic example with different numbers.

## Result
**6 unmet requirements** — enough for rejection under ITT 40.2, before price is even considered.

The kinds of problems we saw (general categories only):
- a requirement whose value is set in the data sheet, not the template;
- documents for a year other than the one the data sheet asks for;
- proof in a form the data sheet doesn't list;
- details that differ between related certificates.

## Lessons for the design
1. **Every tender must be read individually** — the data sheet overrides the template.
2. **Handwritten entries (e.g. enlistment renewals) can't be trusted to OCR** → guided entry.
3. **"Missing" and "fail" must be separate** — a missing document is fixable.
4. **The fix matters as much as the flag** → Bangla fix-list with where to get each document.

## Limits
One bid set. It shows the problem is real, not how common it is.
