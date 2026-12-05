# 05 · Evaluation plan

> **These are targets, not results.** No accuracy figure for TenderLoc exists yet. Every number we publish later will say what it was measured on.

## Test data
- **Synthetic contractor "Example Traders":** a full document set made by hand, every page watermarked *SYNTHETIC – NOT A REAL DOCUMENT*.
- **Synthetic data sheets** in several variants (different years, amounts, accepted proof types).
- **~20 synthetic bids with planted mistakes:** old credit line, wrong assessment year, expired trade licence, expired enlistment renewal, non-similar experience, experience value too low, turnover too low, tender capacity short, unaccepted liquid-asset proof, name mismatch, combinations, and clean copies.
- **Real documents** (with consent) are evaluated **privately on one encrypted laptop** and never published.

## Metrics
| Metric | Target | How |
|---|---|---|
| Certificate field accuracy, synthetic set | ≥ 90% | Document benchmark |
| Certificate field accuracy, private real set | Reported honestly | Same benchmark, offline |
| Wrong values reaching the rules unconfirmed | 0 (confirmation gate) | By design + tests |
| Data-sheet requirement accuracy | ≥ 90% | Synthetic data-sheet benchmark |
| Planted-mistake recall / false alarms | ≥ 90% / ≤ 10% | pytest suite |
| Time to verdict (documents already stored) | < 30 s | Timer |
| LLM fallback vs. patterns only | Ship only if better | Same benchmark |

## Later
Agreement with real evaluators' decisions, through a formal request for redacted accepted/rejected bids (planned, not promised).
