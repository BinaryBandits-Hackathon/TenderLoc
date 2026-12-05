# Research: Who wins public tenders? (concentration test)

_Team Binary Bandits · data collected Dec 2–4, 2026 · public award data only · data file: [`concentration-data.csv`](concentration-data.csv)_

## Why we ran it
Before building a tool for small contractors, we needed to know: **is public procurement open to many firms, or do a few firms win everything?** If a handful of firms won everything, paperwork help would not matter. If many different firms win, then getting the documents right is what decides who gets in.

## Method
- **Source:** public award notices on Bangladesh's e-GP portal (eContracts) and BPPA's public contract-award pages. No login.
- **Sample:** 157 award rows collected by 3 team members across central agencies, city corporations, pourashavas, upazila and district offices, universities and colleges.
- **Cleaning:**
  - Kept awards dated in **2026** only (Jan 6 – Dec 1, 2026). Removed 18 older rows.
  - Removed 2 duplicate rows, including one contract recorded by two collectors.
  - Merged 3 firm-name spelling variants (e.g. "Ltd" vs "Limited").
  - **Result: 138 awards (69 goods, 69 works) from 77 procuring offices.**
- **Privacy:** firm names are replaced by codes (F001…). We make no claim about any firm.

## Results

| | Awards | Different winners | Won only once in our sample | Top 5 firms' share of awards | Top 5 firms' share of value |
|---|---|---|---|---|---|
| **All** | 138 | **105** | 82 | 14% | 69% |
| Goods | 69 | 46 | 32 | 28% | 69% |
| Works | 69 | 59 | 50 | 16% | 75% |
| **Works under ৳5 crore** (our users' segment) | 44 | **39** | 34 | 23% | **36%** |

**Headline:** in 138 public awards from 2026, **105 different firms won**. In smaller works contracts (under ৳5 crore), **39 different firms won 44 contracts**.

## What it means for TenderLoc
1. **By number of contracts, the market is open.** Most winners appear once. For small works, no firm dominates.
2. **By value, money is concentrated in a few large contracts** (top 5 firms = 69% of value overall). Those are big national projects, not our users. In the under-৳5-crore segment, the top 5 hold only 36% of value.
3. So for a small contractor, **qualifying correctly is what gets them in the game**. In limited works tenders, e-GP even picks the winner **by e-lottery among all compliant bids** (standard tender document e-PW2B, ITT 46.2).

## Honest limits
- **Small, non-random sample.** Rows were picked by hand from public pages, so this is evidence, not proof.
- **Local repeat winners exist.** In **9 of the 27 offices** where we sampled 2 or more awards, the same firm won all of them.
- **One cluster:** 18 goods rows are lots of **one** ICT-equipment programme for many institutions, won by 4 firms. This raises the goods concentration figure.
- Published research (TIB's e-GP study) reports high concentration of **works value** in some agencies. Our sample agrees on value but shows many different winners **by count**, especially in smaller contracts.
- Award notices don't show how many firms bid, or why bids were rejected.

## How to reproduce
1. Go to the e-GP portal → **eContracts** (public), or BPPA → contract awards.
2. Record: procuring entity, entity type, description, value, award date, winner.
3. Keep 2026 awards, remove duplicates, merge name variants, count winners per segment.
