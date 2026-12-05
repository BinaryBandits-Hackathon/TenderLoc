// SYNTHETIC DEMO DATA. Not real people, firms, tenders or documents.
// Districts, offices, work types and every number are deliberately different from any real case.
import type { Bi } from "@/lib/settings";

export type Status = "ok" | "warn" | "fail" | "missing";
export type DocStatus = "ok" | "confirm" | "warn" | "missing";

export const DEMO_TODAY = "2026-12-04";

// ---- All 64 districts, alphabetical (English). Nothing is preselected. ----
const D: [string, string, string][] = [
  ["bagerhat", "বাগেরহাট", "Bagerhat"], ["bandarban", "বান্দরবান", "Bandarban"], ["barguna", "বরগুনা", "Barguna"],
  ["barishal", "বরিশাল", "Barishal"], ["bhola", "ভোলা", "Bhola"], ["bogura", "বগুড়া", "Bogura"],
  ["brahmanbaria", "ব্রাহ্মণবাড়িয়া", "Brahmanbaria"], ["chandpur", "চাঁদপুর", "Chandpur"],
  ["chapainawabganj", "চাঁপাইনবাবগঞ্জ", "Chapai Nawabganj"], ["chattogram", "চট্টগ্রাম", "Chattogram"],
  ["chuadanga", "চুয়াডাঙ্গা", "Chuadanga"], ["coxsbazar", "কক্সবাজার", "Cox's Bazar"], ["cumilla", "কুমিল্লা", "Cumilla"],
  ["dhaka", "ঢাকা", "Dhaka"], ["dinajpur", "দিনাজপুর", "Dinajpur"], ["faridpur", "ফরিদপুর", "Faridpur"],
  ["feni", "ফেনী", "Feni"], ["gaibandha", "গাইবান্ধা", "Gaibandha"], ["gazipur", "গাজীপুর", "Gazipur"],
  ["gopalganj", "গোপালগঞ্জ", "Gopalganj"], ["habiganj", "হবিগঞ্জ", "Habiganj"], ["jamalpur", "জামালপুর", "Jamalpur"],
  ["jashore", "যশোর", "Jashore"], ["jhalokathi", "ঝালকাঠি", "Jhalokathi"], ["jhenaidah", "ঝিনাইদহ", "Jhenaidah"],
  ["joypurhat", "জয়পুরহাট", "Joypurhat"], ["khagrachhari", "খাগড়াছড়ি", "Khagrachhari"], ["khulna", "খুলনা", "Khulna"],
  ["kishoreganj", "কিশোরগঞ্জ", "Kishoreganj"], ["kurigram", "কুড়িগ্রাম", "Kurigram"], ["kushtia", "কুষ্টিয়া", "Kushtia"],
  ["lakshmipur", "লক্ষ্মীপুর", "Lakshmipur"], ["lalmonirhat", "লালমনিরহাট", "Lalmonirhat"], ["madaripur", "মাদারীপুর", "Madaripur"],
  ["magura", "মাগুরা", "Magura"], ["manikganj", "মানিকগঞ্জ", "Manikganj"], ["meherpur", "মেহেরপুর", "Meherpur"],
  ["moulvibazar", "মৌলভীবাজার", "Moulvibazar"], ["munshiganj", "মুন্সীগঞ্জ", "Munshiganj"], ["mymensingh", "ময়মনসিংহ", "Mymensingh"],
  ["naogaon", "নওগাঁ", "Naogaon"], ["narail", "নড়াইল", "Narail"], ["narayanganj", "নারায়ণগঞ্জ", "Narayanganj"],
  ["narsingdi", "নরসিংদী", "Narsingdi"], ["natore", "নাটোর", "Natore"], ["netrokona", "নেত্রকোণা", "Netrokona"],
  ["nilphamari", "নীলফামারী", "Nilphamari"], ["noakhali", "নোয়াখালী", "Noakhali"], ["pabna", "পাবনা", "Pabna"],
  ["panchagarh", "পঞ্চগড়", "Panchagarh"], ["patuakhali", "পটুয়াখালী", "Patuakhali"], ["pirojpur", "পিরোজপুর", "Pirojpur"],
  ["rajbari", "রাজবাড়ী", "Rajbari"], ["rajshahi", "রাজশাহী", "Rajshahi"], ["rangamati", "রাঙ্গামাটি", "Rangamati"],
  ["rangpur", "রংপুর", "Rangpur"], ["satkhira", "সাতক্ষীরা", "Satkhira"], ["shariatpur", "শরীয়তপুর", "Shariatpur"],
  ["sherpur", "শেরপুর", "Sherpur"], ["sirajganj", "সিরাজগঞ্জ", "Sirajganj"], ["sunamganj", "সুনামগঞ্জ", "Sunamganj"],
  ["sylhet", "সিলেট", "Sylhet"], ["tangail", "টাঙ্গাইল", "Tangail"], ["thakurgaon", "ঠাকুরগাঁও", "Thakurgaon"],
];
export const districtOptions: { id: string; label: Bi }[] = D.map(([id, bn, en]) => ({ id, label: { bn, en } }));

// ---- Matched tenders (synthetic) ----
export type Tender = {
  id: string;
  title: Bi;
  office: Bi;
  district: Bi;
  closes: string; // ISO date
  security: number;
  match: "ready" | "fix" | "notEligible";
  std: string; // BPPA standard document code
};

export const tenders: Tender[] = [
  {
    id: "SYN-2026-0141",
    title: { bn: "নমুনা বাজারে আরসিসি ড্রেন নির্মাণ (৪৮০ মি.)", en: "Construction of RCC drain at Sample Bazar (480 m)" },
    office: { bn: "উপজেলা প্রকৌশলী, এলজিইডি, কক্সবাজার সদর", en: "Upazila Engineer, LGED, Cox's Bazar Sadar" },
    district: { bn: "কক্সবাজার", en: "Cox's Bazar" },
    closes: "2026-12-22",
    security: 90000,
    match: "fix",
    std: "e-PW2A",
  },
  {
    id: "SYN-2026-0152",
    title: { bn: "নমুনা গ্রামে এইচবিবি রাস্তা নির্মাণ (৯০০ মি.)", en: "HBB road at Sample Village (900 m)" },
    office: { bn: "উপজেলা প্রকৌশলী, এলজিইডি, সুনামগঞ্জ সদর", en: "Upazila Engineer, LGED, Sunamganj Sadar" },
    district: { bn: "সুনামগঞ্জ", en: "Sunamganj" },
    closes: "2026-12-28",
    security: 45000,
    match: "ready",
    std: "e-PW2B",
  },
  {
    id: "SYN-2026-0163",
    title: { bn: "নমুনা ইউনিয়ন পরিষদ কমপ্লেক্স ভবন নির্মাণ", en: "Union Parishad complex building at Sample Union" },
    office: { bn: "নির্বাহী প্রকৌশলী, এলজিইডি, রাঙ্গামাটি", en: "Executive Engineer, LGED, Rangamati" },
    district: { bn: "রাঙ্গামাটি", en: "Rangamati" },
    closes: "2027-01-05",
    security: 240000,
    match: "notEligible",
    std: "e-PW2A",
  },
];

// ---- Check result for SYN-2026-0141 ----
// 3 fail · 2 missing · 2 check · rest OK
export type Check = {
  id: number;
  name: Bi;
  status: Status;
  simple: Bi; // one plain line
  action?: Bi; // one action for the fix-list
  due?: string; // ISO date to finish the action by
  clause: string;
  page: number;
  required: Bi;
  yours: Bi;
  evidence: Bi;
};

export const checks: Check[] = [
  {
    id: 5,
    name: { bn: "একই ধরনের কাজের অভিজ্ঞতা", en: "Similar work experience" },
    status: "fail",
    simple: { bn: "আরসিসি ড্রেনের যে কাজ দিয়েছেন, তার মূল্য কম।", en: "Your RCC drain job is below the minimum value." },
    action: { bn: "৳৩৫ লক্ষ বা বেশি মূল্যের আরসিসি ড্রেন/পয়ঃনিষ্কাশন কাজের সমাপ্তি সনদ যোগ করুন", en: "Add a completion certificate for an RCC drain job worth Tk 35 lakh or more" },
    due: "2026-12-12",
    clause: "ITT 13.1(b)",
    page: 3,
    required: { bn: "≥ ১টি আরসিসি ড্রেন, প্রতিটি ≥ ৳৩৫ লক্ষ, গত ৭ বছরে", en: "≥ 1 RCC drain, each ≥ Tk 35 lakh, last 7 years" },
    yours: { bn: "১টি, ৳২৮,৬০,০০০ (২০২৩)", en: "1, Tk 28,60,000 (2023)" },
    evidence: { bn: "কাজ সমাপ্তি সনদ #১", en: "Completion certificate #1" },
  },
  {
    id: 6,
    name: { bn: "গড় বার্ষিক টার্নওভার", en: "Average annual turnover" },
    status: "fail",
    simple: { bn: "গত ৩ বছরের গড় টার্নওভার কম।", en: "Your average turnover for the last 3 years is too low." },
    action: { bn: "২০২৩-২৪ ও ২০২৪-২৫ অর্থবছরের বাকি পরিশোধ সনদগুলো যোগ করুন", en: "Add the missing payment certificates for FY 2023-24 and 2024-25" },
    due: "2026-12-14",
    clause: "ITT 14.1(a)",
    page: 3,
    required: { bn: "> ৳৪০,০০,০০০ (গত ৩ অর্থবছর)", en: "> Tk 40,00,000 (last 3 financial years)" },
    yours: { bn: "৳৩১,৭০,০০০ (৪টি পরিশোধ সনদ থেকে)", en: "Tk 31,70,000 (from 4 payment certificates)" },
    evidence: { bn: "পরিশোধ সনদ", en: "Payment certificates" },
  },
  {
    id: 8,
    name: { bn: "টেন্ডার সক্ষমতা", en: "Tender capacity" },
    status: "fail",
    simple: { bn: "চলমান কাজ বাদ দিলে সক্ষমতা কম পড়ে।", en: "After your current works, capacity falls short." },
    action: { bn: "চলমান কাজের বাকি মূল্য ঠিক আছে কি না দেখুন; শেষ হওয়া কাজ তালিকা থেকে বাদ দিন", en: "Check the remaining value of current works; remove any that are finished" },
    due: "2026-12-15",
    clause: "ITT 14.1(c)",
    page: 3,
    required: { bn: "A×N×1.25−B ≥ ৳৪৫,০০,০০০", en: "A×N×1.25−B ≥ Tk 45,00,000" },
    yours: { bn: "A=৪১ লক্ষ, N=০.৭৫, B=৮ লক্ষ → ৳৩০.৪ লক্ষ", en: "A=41 lakh, N=0.75, B=8 lakh → Tk 30.4 lakh" },
    evidence: { bn: "পরিশোধ সনদ + চলমান কাজ", en: "Payment certificates + current works" },
  },
  {
    id: 11,
    name: { bn: "অডিট রিপোর্ট", en: "Audit report" },
    status: "missing",
    simple: { bn: "অডিট রিপোর্ট দেওয়া হয়নি।", en: "Audit report not added." },
    action: { bn: "গত ২ বছরের অডিট রিপোর্ট আপলোড করুন", en: "Upload audit reports for the last 2 years" },
    due: "2026-12-16",
    clause: "ITT 29.1(h)",
    page: 4,
    required: { bn: "গত ২ বছরের", en: "Last 2 years" },
    yours: { bn: "নেই", en: "Missing" },
    evidence: { bn: "—", en: "—" },
  },
  {
    id: 9,
    name: { bn: "জনবল (সিভি)", en: "Key personnel (CV)" },
    status: "missing",
    simple: { bn: "ফোরম্যানের সিভি নেই।", en: "Foreman's CV is missing." },
    action: { bn: "ফোরম্যানের সিভি (৪ বছরের অভিজ্ঞতা) যোগ করুন", en: "Add the Foreman's CV (4 years' experience)" },
    due: "2026-12-17",
    clause: "ITT 15.1",
    page: 3,
    required: { bn: "সাইট ইঞ্জিনিয়ার + ফোরম্যান", en: "Site Engineer + Foreman" },
    yours: { bn: "সাইট ইঞ্জিনিয়ার ✓, ফোরম্যান ✗", en: "Site Engineer ✓, Foreman ✗" },
    evidence: { bn: "সিভি (১টি)", en: "CVs (1)" },
  },
  {
    id: 3,
    name: { bn: "কর সংক্রান্ত কাগজ", en: "Tax documents" },
    status: "warn",
    simple: { bn: "টেন্ডারে যে করবর্ষ চাওয়া হয়েছে, আপনার সনদ তার আগের বছরের।", en: "Your tax certificate is from an earlier year than the tender asks for." },
    action: { bn: "২০২৫-২০২৬ করবর্ষের রিটার্ন জমার সনদ নিন, অথবা অফিসে জিজ্ঞেস করুন", en: "Get the 2025-2026 return certificate, or ask the office" },
    due: "2026-12-18",
    clause: "ITT 23.1(f)",
    page: 4,
    required: { bn: "টিআইএন + করবর্ষ ২০২৫-২০২৬ + ভ্যাট/বিআইএন", en: "TIN + AY 2025-2026 return + VAT/BIN" },
    yours: { bn: "টিআইএন ✓, করবর্ষ ২০২৪-২০২৫, বিআইএন ✓", en: "TIN ✓, AY 2024-2025, BIN ✓" },
    evidence: { bn: "আয়কর সনদ, ভ্যাট সনদ", en: "Tax certificate, VAT certificate" },
  },
  {
    id: 1,
    name: { bn: "এলজিইডি তালিকাভুক্তি", en: "LGED enlistment" },
    status: "warn",
    simple: { bn: "নবায়নের তারিখ হাতে লেখা, নিশ্চিত করুন।", en: "Renewal date is handwritten. Please confirm it." },
    action: { bn: "তালিকাভুক্তি বইয়ের সর্বশেষ নবায়নের তারিখ লিখে নিশ্চিত করুন", en: "Type and confirm the latest renewal date from your enlistment book" },
    due: "2026-12-19",
    clause: "ITT 5.13",
    page: 1,
    required: { bn: "এলজিইডি তালিকাভুক্ত, শেষ তারিখে বৈধ", en: "LGED enlisted, valid on deadline" },
    yours: { bn: "নিশ্চিত করা হয়নি", en: "Not confirmed" },
    evidence: { bn: "ঠিকাদার তালিকাভুক্তি বই", en: "Contractor enlistment book" },
  },
  {
    id: 2,
    name: { bn: "ট্রেড লাইসেন্স", en: "Trade licence" },
    status: "ok",
    simple: { bn: "শেষ তারিখে বৈধ।", en: "Valid on the deadline." },
    clause: "ITT 5.13",
    page: 1,
    required: { bn: "শেষ তারিখে বৈধ, ধরন: ঠিকাদার", en: "Valid on deadline, type: contractor" },
    yours: { bn: "বৈধ; দ্বিতীয় শ্রেণির ঠিকাদার", en: "Valid; second-class contractor" },
    evidence: { bn: "ট্রেড লাইসেন্স", en: "Trade licence" },
  },
  {
    id: 4,
    name: { bn: "সাধারণ অভিজ্ঞতা", en: "General experience" },
    status: "ok",
    simple: { bn: "৬ বছরের অভিজ্ঞতা (দরকার ৪)।", en: "6 years' experience (4 needed)." },
    clause: "ITT 13.1(a)",
    page: 2,
    required: { bn: "≥ ৪ বছর", en: "≥ 4 years" },
    yours: { bn: "৬ বছর", en: "6 years" },
    evidence: { bn: "তালিকাভুক্তি বই, সমাপ্তি সনদ", en: "Enlistment book, completion certificates" },
  },
  {
    id: 7,
    name: { bn: "তরল সম্পদ", en: "Liquid assets" },
    status: "ok",
    simple: { bn: "ব্যাংকের চিঠি ঠিক আছে।", en: "Your bank letter is fine." },
    clause: "ITT 14.1(b)",
    page: 3,
    required: { bn: "≥ ৳২২,০০,০০০; শেষ তারিখের ≤ ২৮ দিন আগে ইস্যু", en: "≥ Tk 22,00,000; issued ≤ 28 days before deadline" },
    yours: { bn: "৳২৬,০০,০০০; ২ ডিসেম্বর ২০২৬", en: "Tk 26,00,000; 2 Dec 2026" },
    evidence: { bn: "ব্যাংকের ক্রেডিট লাইন চিঠি", en: "Bank credit line letter" },
  },
  {
    id: 10,
    name: { bn: "যন্ত্রপাতি", en: "Equipment" },
    status: "ok",
    simple: { bn: "৪টি যন্ত্রই আছে।", en: "All 4 machines covered." },
    clause: "ITT 16.1",
    page: 3,
    required: { bn: "কংক্রিট মিক্সার, ভাইব্রেটর, পানির পাম্প, ট্রাক", en: "Concrete mixer, vibrator, water pump, truck" },
    yours: { bn: "৩টি নিজস্ব, ১টি ভাড়া", en: "3 owned, 1 hired" },
    evidence: { bn: "মালিকানা/ভাড়ার কাগজ", en: "Ownership / hire papers" },
  },
  {
    id: 12,
    name: { bn: "সনদের মিল", en: "Certificate consistency" },
    status: "ok",
    simple: { bn: "সনদগুলোর নাম ও টাকার অঙ্ক মিলেছে।", en: "Names and amounts on your certificates agree." },
    clause: "ITT 13.1(b)",
    page: 3,
    required: { bn: "সনদের তথ্য পরস্পর মিলতে হবে", en: "Certificate figures must agree" },
    yours: { bn: "মিলেছে", en: "They agree" },
    evidence: { bn: "সমাপ্তি ও পরিশোধ সনদ", en: "Completion and payment certificates" },
  },
];

// ---- What TenderLoc reads from the sample Data Sheet (SYN-2026-0141) ----
export type Requirement = { name: Bi; plain: Bi; value: Bi; clause: string; page: number; confidence: number };

export const requirements: Requirement[] = [
  { name: { bn: "লাইসেন্স", en: "Licence" }, plain: { bn: "এলজিইডিতে তালিকাভুক্ত হতে হবে", en: "You must be LGED enlisted" }, value: { bn: "শুধু এলজিইডি তালিকাভুক্ত", en: "LGED enlisted only" }, clause: "ITT 5.13", page: 1, confidence: 0.98 },
  { name: { bn: "সাধারণ অভিজ্ঞতা", en: "General experience" }, plain: { bn: "অন্তত ৪ বছর কাজের অভিজ্ঞতা", en: "At least 4 years of work" }, value: { bn: "কমপক্ষে ৪ বছর", en: "At least 4 years" }, clause: "ITT 13.1(a)", page: 2, confidence: 0.97 },
  { name: { bn: "একই ধরনের কাজ", en: "Similar work" }, plain: { bn: "আগে অন্তত ১টি বড় আরসিসি ড্রেনের কাজ করেছেন", en: "You did at least 1 big RCC drain job before" }, value: { bn: "১টি আরসিসি ড্রেন, প্রতিটি ≥ ৳৩৫ লক্ষ, গত ৭ বছরে", en: "1 RCC drain, each ≥ Tk 35 lakh, last 7 years" }, clause: "ITT 13.1(b)", page: 3, confidence: 0.93 },
  { name: { bn: "গড় বার্ষিক টার্নওভার", en: "Average annual turnover" }, plain: { bn: "গত ৩ বছরে বছরে গড়ে ৪০ লক্ষ টাকার বেশি কাজের টাকা পেয়েছেন", en: "You were paid over Tk 40 lakh a year on average (3 years)" }, value: { bn: "> ৳৪০,০০,০০০ (গত ৩ অর্থবছর)", en: "> Tk 40,00,000 (last 3 financial years)" }, clause: "ITT 14.1(a)", page: 3, confidence: 0.96 },
  { name: { bn: "তরল সম্পদ", en: "Liquid assets" }, plain: { bn: "ব্যাংকের চিঠিতে অন্তত ২২ লক্ষ টাকা দেখাতে হবে", en: "A bank letter showing at least Tk 22 lakh" }, value: { bn: "≥ ৳২২,০০,০০০; সাধারণ ব্যাংক স্টেটমেন্ট চলবে না", en: "≥ Tk 22,00,000; a plain bank statement does not count" }, clause: "ITT 14.1(b)", page: 3, confidence: 0.95 },
  { name: { bn: "টেন্ডার সক্ষমতা", en: "Tender capacity" }, plain: { bn: "হাতে থাকা কাজ বাদ দিয়েও যথেষ্ট সামর্থ্য", en: "Enough capacity after your current works" }, value: { bn: "≥ ৳৪৫,০০,০০০ (A×N×1.25−B)", en: "≥ Tk 45,00,000 (A×N×1.25−B)" }, clause: "ITT 14.1(c)", page: 3, confidence: 0.94 },
  { name: { bn: "জনবল", en: "Key personnel" }, plain: { bn: "একজন সাইট ইঞ্জিনিয়ার ও একজন ফোরম্যান", en: "A Site Engineer and a Foreman" }, value: { bn: "সাইট ইঞ্জিনিয়ার (৫/৩ বছর) + ফোরম্যান (৪ বছর)", en: "Site Engineer (5/3 years) + Foreman (4 years)" }, clause: "ITT 15.1", page: 3, confidence: 0.9 },
  { name: { bn: "যন্ত্রপাতি", en: "Equipment" }, plain: { bn: "৪টি যন্ত্র নিজের বা ভাড়ায়", en: "4 machines, owned or hired" }, value: { bn: "কংক্রিট মিক্সার, ভাইব্রেটর, পানির পাম্প, ট্রাক", en: "Concrete mixer, vibrator, water pump, truck" }, clause: "ITT 16.1", page: 3, confidence: 0.91 },
  { name: { bn: "কর সংক্রান্ত কাগজ", en: "Tax documents" }, plain: { bn: "২০২৫-২৬ সালের আয়কর রিটার্ন জমার সনদ", en: "Tax return certificate for 2025-26" }, value: { bn: "টিআইএন + করবর্ষ ২০২৫-২০২৬ + ভ্যাট/বিআইএন", en: "TIN + AY 2025-2026 return + VAT/BIN" }, clause: "ITT 23.1(f)", page: 4, confidence: 0.97 },
  { name: { bn: "অডিট রিপোর্ট", en: "Audit report" }, plain: { bn: "গত ২ বছরের হিসাবের অডিট", en: "Audited accounts for 2 years" }, value: { bn: "গত ২ বছরের", en: "Last 2 years" }, clause: "ITT 29.1(h)", page: 4, confidence: 0.95 },
  { name: { bn: "টেন্ডারের মেয়াদ", en: "Tender validity" }, plain: { bn: "দরপত্র ৯০ দিন বৈধ রাখতে হবে", en: "Your bid stays valid for 90 days" }, value: { bn: "৯০ দিন", en: "90 days" }, clause: "ITT 30.1", page: 4, confidence: 0.99 },
  { name: { bn: "টেন্ডার জামানত", en: "Tender security" }, plain: { bn: "ব্যাংকের মাধ্যমে ৯০ হাজার টাকা জামানত", en: "Tk 90,000 security through your bank" }, value: { bn: "৳৯০,০০০ (ই-জিপি ব্যাংকের মাধ্যমে)", en: "Tk 90,000 (through your e-GP bank)" }, clause: "ITT 32.1", page: 4, confidence: 0.99 },
];

// ---- Submission pack: files in e-GP upload order ----
export type PackItem = { file: string; name: Bi; status: "ready" | "fix" | "missing" | "form"; note?: Bi };

export const packItems: PackItem[] = [
  { file: "01_TenderSubmissionLetter", name: { bn: "দরপত্র জমার চিঠি (ই-জিপি ফর্ম)", en: "Tender Submission Letter (e-GP form)" }, status: "form", note: { bn: "ই-জিপিতে সরাসরি পূরণ করবেন", en: "You fill this directly in e-GP" } },
  { file: "02_TradeLicence.pdf", name: { bn: "ট্রেড লাইসেন্স", en: "Trade licence" }, status: "ready" },
  { file: "03_LGED_Enlistment.pdf", name: { bn: "এলজিইডি তালিকাভুক্তি বই", en: "LGED enlistment book" }, status: "fix", note: { bn: "নবায়নের তারিখ নিশ্চিত করুন", en: "Confirm the renewal date" } },
  { file: "04_TIN_TaxReturn.pdf", name: { bn: "টিআইএন + আয়কর সনদ", en: "TIN + income tax certificate" }, status: "fix", note: { bn: "২০২৫-২০২৬ করবর্ষের সনদ লাগবে", en: "Needs the 2025-2026 certificate" } },
  { file: "05_VAT_BIN.pdf", name: { bn: "ভ্যাট/বিআইএন সনদ", en: "VAT / BIN certificate" }, status: "ready" },
  { file: "06_Completion_Drain.pdf", name: { bn: "কাজ সমাপ্তি সনদ (আরসিসি ড্রেন)", en: "Completion certificate (RCC drain)" }, status: "fix", note: { bn: "৳৩৫ লক্ষ+ মূল্যের সনদ লাগবে", en: "Needs a Tk 35 lakh+ certificate" } },
  { file: "07_PaymentCertificates.pdf", name: { bn: "পরিশোধ সনদ", en: "Payment certificates" }, status: "fix", note: { bn: "বাকি অর্থবছরের সনদ যোগ করুন", en: "Add the missing years" } },
  { file: "08_BankCreditLine.pdf", name: { bn: "ব্যাংকের ক্রেডিট লাইন চিঠি", en: "Bank credit line letter" }, status: "ready" },
  { file: "09_AuditReport.pdf", name: { bn: "অডিট রিপোর্ট", en: "Audit report" }, status: "missing" },
  { file: "10_CV_SiteEngineer.pdf", name: { bn: "সিভি: সাইট ইঞ্জিনিয়ার", en: "CV: Site Engineer" }, status: "ready" },
  { file: "11_CV_Foreman.pdf", name: { bn: "সিভি: ফোরম্যান", en: "CV: Foreman" }, status: "missing" },
  { file: "12_Equipment.pdf", name: { bn: "যন্ত্রপাতির কাগজ", en: "Equipment papers" }, status: "ready" },
];

// Which check fixes which pack file (used after the contractor uploads a fix).
export const packCheckMap: Record<string, number> = {
  "03_LGED_Enlistment.pdf": 1,
  "04_TIN_TaxReturn.pdf": 3,
  "06_Completion_Drain.pdf": 5,
  "07_PaymentCertificates.pdf": 6,
  "09_AuditReport.pdf": 11,
  "11_CV_Foreman.pdf": 9,
};

// ---- Base papers needed to verify a tender profile (done once) ----
export const profileDocIds = ["trade-licence", "enlistment", "tax", "vat", "credit-line", "completion-1", "payments"];

// ---- Alerts: e-GP notices matched to this contractor's profile ----
export type Alert = { tenderId: string; when: Bi; reasons: Bi[]; fit: "likely" | "check" | "no" };

export const alerts: Alert[] = [
  {
    tenderId: "SYN-2026-0141",
    when: { bn: "আজ, সকাল ৯:১০", en: "Today, 9:10 AM" },
    reasons: [
      { bn: "ড্রেনের কাজ", en: "Drain work" },
      { bn: "কক্সবাজার", en: "Cox's Bazar" },
      { bn: "এলজিইডি তালিকাভুক্তি লাগবে ✓", en: "LGED enlistment needed ✓" },
      { bn: "জামানত ৳৯০ হাজার", en: "Security Tk 90 thousand" },
    ],
    fit: "likely",
  },
  {
    tenderId: "SYN-2026-0152",
    when: { bn: "গতকাল", en: "Yesterday" },
    reasons: [
      { bn: "রাস্তার কাজ", en: "Road work" },
      { bn: "সুনামগঞ্জ", en: "Sunamganj" },
      { bn: "জামানত ৳৪৫ হাজার", en: "Security Tk 45 thousand" },
    ],
    fit: "likely",
  },
  {
    tenderId: "SYN-2026-0163",
    when: { bn: "২ দিন আগে", en: "2 days ago" },
    reasons: [
      { bn: "ভবন নির্মাণ (আপনার প্রোফাইলে নেই)", en: "Building work (not in your profile)" },
      { bn: "রাঙ্গামাটি", en: "Rangamati" },
    ],
    fit: "check",
  },
];

export const guideSteps: Bi[] = [
  { bn: "নিজের অ্যাকাউন্ট দিয়ে ই-জিপিতে লগ-ইন করুন। (আমরা কখনো আপনার পাসওয়ার্ড চাই না।)", en: "Log in to e-GP with your own account. (We never ask for your password.)" },
  { bn: "টেন্ডার আইডি দিয়ে টেন্ডারটি খুঁজুন এবং ডকুমেন্ট ফি পরিশোধ করুন।", en: "Find the tender by its ID and pay the document fee." },
  { bn: "আপনার ই-জিপি ব্যাংক থেকে ই-টেন্ডার জামানত চান।", en: "Ask your e-GP bank for the e-tender security." },
  { bn: "ফর্মে নিচের তথ্যগুলো কপি করে বসান।", en: "Copy the values below into the forms." },
  { bn: "ফাইলগুলো ওপরের ক্রমে আপলোড করুন।", en: "Upload the files in the order shown above." },
  { bn: "সব শেষবার মিলিয়ে নিন, তারপর শেষ সময়ের আগে নিজে জমা দিন।", en: "Check everything once more, then submit yourself before the deadline time." },
];

// ---- Paper vault (synthetic) ----
export type DocField = { label: Bi; value: Bi; confidence: number; handwritten?: boolean };
export type VaultDoc = { id: string; name: Bi; status: DocStatus; validUntil?: string; note?: Bi; fields: DocField[] };

export const docs: VaultDoc[] = [
  {
    id: "trade-licence",
    name: { bn: "ট্রেড লাইসেন্স", en: "Trade licence" },
    status: "ok",
    validUntil: "2027-06-30",
    fields: [
      { label: { bn: "লাইসেন্স নং", en: "Licence no." }, value: { bn: "০৭৯৩১", en: "07931" }, confidence: 0.97 },
      { label: { bn: "প্রতিষ্ঠানের নাম", en: "Business name" }, value: { bn: "মেসার্স উদাহরণ ট্রেডার্স", en: "M/S Example Traders" }, confidence: 0.78 },
      { label: { bn: "ব্যবসার ধরন", en: "Business type" }, value: { bn: "দ্বিতীয় শ্রেণির ঠিকাদার", en: "Second-class contractor" }, confidence: 0.94 },
      { label: { bn: "মেয়াদ", en: "Valid until" }, value: { bn: "৩০ জুন ২০২৭", en: "30 June 2027" }, confidence: 0.95 },
    ],
  },
  {
    id: "enlistment",
    name: { bn: "এলজিইডি তালিকাভুক্তি বই", en: "LGED enlistment book" },
    status: "confirm",
    note: { bn: "নবায়নের তারিখ হাতে লেখা", en: "Renewal date is handwritten" },
    fields: [
      { label: { bn: "সর্বশেষ নবায়ন (মেয়াদ)", en: "Latest renewal (valid until)" }, value: { bn: "", en: "" }, confidence: 0.29, handwritten: true },
      { label: { bn: "বই নং", en: "Book no." }, value: { bn: "৪১/০০০০০", en: "41/00000" }, confidence: 0.69 },
      { label: { bn: "জেলা", en: "District" }, value: { bn: "কক্সবাজার", en: "Cox's Bazar" }, confidence: 0.88 },
    ],
  },
  {
    id: "tax",
    name: { bn: "আয়কর সনদ", en: "Income tax certificate" },
    status: "warn",
    note: { bn: "করবর্ষ টেন্ডারের সাথে মেলে না", en: "Assessment year differs from the tender" },
    fields: [
      { label: { bn: "করদাতার নাম", en: "Taxpayer name" }, value: { bn: "মোঃ উদাহরণ মিয়া", en: "Md. Udahoron Mia" }, confidence: 0.93 },
      { label: { bn: "করবর্ষ", en: "Assessment year" }, value: { bn: "২০২৪-২০২৫", en: "2024-2025" }, confidence: 0.98 },
    ],
  },
  {
    id: "vat",
    name: { bn: "ভ্যাট নিবন্ধন সনদ (বিআইএন)", en: "VAT registration (BIN)" },
    status: "ok",
    fields: [
      { label: { bn: "প্রতিষ্ঠানের নাম", en: "Entity name" }, value: { bn: "M/S EXAMPLE TRADERS", en: "M/S EXAMPLE TRADERS" }, confidence: 0.99 },
      { label: { bn: "কার্যক্রম", en: "Activity" }, value: { bn: "নির্মাণ প্রতিষ্ঠান", en: "Construction firm" }, confidence: 0.97 },
    ],
  },
  {
    id: "completion-1",
    name: { bn: "কাজ সমাপ্তি সনদ #১ (আরসিসি ড্রেন)", en: "Completion certificate #1 (RCC drain)" },
    status: "warn",
    note: { bn: "এই টেন্ডারের জন্য মূল্য কম", en: "Value too low for this tender" },
    fields: [
      { label: { bn: "কাজের নাম", en: "Name of works" }, value: { bn: "নমুনা বাজারে আরসিসি ড্রেন", en: "RCC drain at Sample Market" }, confidence: 0.86 },
      { label: { bn: "চুক্তিমূল্য", en: "Contract value" }, value: { bn: "৳২৮,৬০,০০০", en: "Tk 28,60,000" }, confidence: 0.95 },
      { label: { bn: "সমাপ্তির তারিখ", en: "Completion date" }, value: { bn: "৯ আগস্ট ২০২৩", en: "9 August 2023" }, confidence: 0.92 },
    ],
  },
  {
    id: "payments",
    name: { bn: "পরিশোধ সনদ (৪টি)", en: "Payment certificates (4)" },
    status: "warn",
    note: { bn: "টার্নওভার কম পড়ছে", en: "Turnover falls short" },
    fields: [{ label: { bn: "মোট (৩ অর্থবছর)", en: "Total (3 financial years)" }, value: { bn: "৳৯৫,১০,০০০", en: "Tk 95,10,000" }, confidence: 0.91 }],
  },
  {
    id: "credit-line",
    name: { bn: "ব্যাংকের ক্রেডিট লাইন চিঠি", en: "Bank credit line letter" },
    status: "ok",
    fields: [
      { label: { bn: "পরিমাণ", en: "Amount" }, value: { bn: "৳২৬,০০,০০০", en: "Tk 26,00,000" }, confidence: 0.97 },
      { label: { bn: "ইস্যুর তারিখ", en: "Issue date" }, value: { bn: "২ ডিসেম্বর ২০২৬", en: "2 Dec 2026" }, confidence: 0.96 },
    ],
  },
  { id: "audit", name: { bn: "অডিট রিপোর্ট", en: "Audit report" }, status: "missing", fields: [] },
];
