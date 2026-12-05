# 07 · Privacy and ethics

Contractors upload tax, licence and bank documents. Trust is the product.

## In the product (planned)
- **Consent** screen in Bangla and English before the first upload.
- **Delete my data** in one tap: documents, values and history.
- Documents go **only through the app to our server**, never through chat apps, SMS or any outside AI service.
- Files **encrypted at rest** (AES-256-GCM); download links expire after 15 minutes.
- ID numbers are encrypted and **masked** on screen.
- Every request is scoped to the signed-in phone number.
- Logs hold IDs and timings, **never field values**.
- **LLMs see only public tender text**, never contractor documents.
- We **never ask for e-GP usernames or passwords** and **never submit bids**.
- Alerts carry public tender information and a link only.
- Every result says: *"TenderLoc flags problems; you make the final decision."*
- Consistency issues are worded as **"clerical mismatch, check"** — we do not accuse anyone of forgery.
- Designed with Bangladesh's Personal Data Protection Ordinance 2025 in mind. **Open question:** whether data must stay in Bangladesh (our free server is abroad); resolved before real contractors upload.

## In this repository
- **Synthetic data only.** No real document, person, firm, ID, office, district, tender ID or real requirement value.
- Field interviews are **paraphrased and anonymised**; only roles are named.
- Public award data uses **codes** instead of firm names; we make no claim about any firm.
- Real documents used for private evaluation stay on one encrypted laptop, outside any repository folder.
- `.gitignore` blocks data, output and document files; CI will scan for ID and phone patterns from Dec 11.

## Data collection
We used only public pages that need no login and collected them by hand. We do not scrape e-GP behind logins.
