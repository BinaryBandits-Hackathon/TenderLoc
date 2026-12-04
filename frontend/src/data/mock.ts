// SYNTHETIC DEMO DATA. Not real people, firms, tenders or documents.
import type { Bi } from "@/lib/settings";

export type Status = "ok" | "warn" | "fail";
export type DocStatus = "ok" | "confirm" | "warn" | "missing";

export const DEMO_TODAY = "2026-12-04";

// ---- Dealer work profile options (used at sign-up and in Settings) ----
export const workTypeOptions: { id: string; label: Bi }[] = [
  { id: "road", label: { bn: "রাস্তা", en: "Roads" } },
  { id: "drain", label: { bn: "ড্রেন", en: "Drains" } },
  { id: "building", label: { bn: "ভবন", en: "Buildings" } },
  { id: "bridge", label: { bn: "ব্রিজ/কালভার্ট", en: "Bridges / culverts" } },
  { id: "water", label: { bn: "পানি সরবরাহ", en: "Water supply" } },
  { id: "goods", label: { bn: "মালামাল সরবরাহ", en: "Goods supply" } },
];

export const districtOptions: { id: string; label: Bi }[] = [
  { id: "pabna", label: { bn: "পাবনা", en: "Pabna" } },
  { id: "naogaon", label: { bn: "নওগাঁ", en: "Naogaon" } },
  { id: "bogura", label: { bn: "বগুড়া", en: "Bogura" } },
  { id: "rajshahi", label: { bn: "রাজশাহী", en: "Rajshahi" } },
  { id: "natore", label: { bn: "নাটোর", en: "Natore" } },
  { id: "sirajganj", label: { bn: "সিরাজগঞ্জ", en: "Sirajganj" } },
];

// ---- What TenderLoc reads from the sample Data Sheet (SYN-2026-0141) ----
export type Requirement = { name: Bi; value: Bi; clause: string; page: number; confidence: number };

export const requirements: Requirement[] = [
  { name: { bn: "লাইসেন্স", en: "Licence" }, value: { bn: "শুধু এলজিইডি তালিকাভুক্ত", en: "LGED enlisted only" }, clause: "ITT 5.13", page: 1, confidence: 0.98 },
  { name: { bn: "সাধারণ অভিজ্ঞতা", en: "General experience" }, value: { bn: "কমপক্ষে ৫ বছর", en: "At least 5 years" }, clause: "ITT 13.1(a)", page: 1, confidence: 0.97 },
  { name: { bn: "একই ধরনের কাজ", en: "Similar work" }, value: { bn: "১টি বিটুমিনাস কার্পেটিং রাস্তা, প্রতিটি ≥ ৳৫০ লক্ষ, গত ৫ বছরে", en: "1 bituminous carpeting road, each ≥ Tk 50 lakh, last 5 years" }, clause: "ITT 13.1(b)", page: 2, confidence: 0.93 },
  { name: { bn: "গড় বার্ষিক টার্নওভার", en: "Average annual turnover" }, value: { bn: "> ৳৫০,০০,০০০ (গত ৫ অর্থবছর)", en: "> Tk 50,00,000 (last 5 financial years)" }, clause: "ITT 14.1(a)", page: 2, confidence: 0.96 },
  { name: { bn: "তরল সম্পদ", en: "Liquid assets" }, value: { bn: "≥ ৳৩০,০০,০০০; ব্যাংক স্টেটমেন্ট চলবে না", en: "≥ Tk 30,00,000; bank statement not accepted" }, clause: "ITT 14.1(b)", page: 2, confidence: 0.95 },
  { name: { bn: "টেন্ডার সক্ষমতা", en: "Tender capacity" }, value: { bn: "≥ ৳৫০,০০,০০০ (A×N×1.25−B)", en: "≥ Tk 50,00,000 (A×N×1.25−B)" }, clause: "ITT 14.1(c)", page: 2, confidence: 0.94 },
  { name: { bn: "জনবল", en: "Key personnel" }, value: { bn: "সাইট ইঞ্জিনিয়ার + ওয়ার্ক সুপারভাইজার", en: "Site Engineer + Work Supervisor" }, clause: "ITT 15.1", page: 2, confidence: 0.9 },
  { name: { bn: "যন্ত্রপাতি", en: "Equipment" }, value: { bn: "এক্সকাভেটর, পাম্প, ড্রাম ট্রাক, রোলার, হট মিক্স প্ল্যান্ট", en: "Excavator, pump, drum truck, roller, hot mix plant" }, clause: "ITT 16.1", page: 2, confidence: 0.91 },
  { name: { bn: "কর সংক্রান্ত কাগজ", en: "Tax documents" }, value: { bn: "টিআইএন + করবর্ষ ২০২৫-২০২৬ + ভ্যাট/বিআইএন", en: "TIN + AY 2025-2026 return + VAT/BIN" }, clause: "ITT 23.1(f)", page: 3, confidence: 0.97 },
  { name: { bn: "অডিট রিপোর্ট", en: "Audit report" }, value: { bn: "গত ১ বছরের", en: "Past 1 year" }, clause: "ITT 29.1(h)", page: 3, confidence: 0.95 },
  { name: { bn: "টেন্ডারের মেয়াদ", en: "Tender validity" }, value: { bn: "১২০ দিন", en: "120 days" }, clause: "ITT 30.1", page: 3, confidence: 0.99 },
  { name: { bn: "টেন্ডার জামানত", en: "Tender security" }, value: { bn: "৳১,৫০,০০০ (ই-জিপি ব্যাংকের মাধ্যমে)", en: "Tk 1,50,000 (through your e-GP bank)" }, clause: "ITT 32.1", page: 3, confidence: 0.99 },
];

// ---- Submission pack: files in e-GP upload order ----
export type PackItem = { file: string; name: Bi; status: "ready" | "fix" | "missing" | "form"; note?: Bi };

export const packItems: PackItem[] = [
  { file: "01_TenderSubmissionLetter", name: { bn: "দরপত্র জমার চিঠি (e-GP ফর্ম)", en: "Tender Submission Letter (e-GP form)" }, status: "form", note: { bn: "ই-জিপিতে সরাসরি পূরণ করবেন", en: "You fill this directly in e-GP" } },
  { file: "02_TradeLicence.pdf", name: { bn: "ট্রেড লাইসেন্স", en: "Trade licence" }, status: "ready" },
  { file: "03_LGED_Enlistment.pdf", name: { bn: "এলজিইডি তালিকাভুক্তি বই", en: "LGED enlistment book" }, status: "fix", note: { bn: "নবায়নের তারিখ নিশ্চিত করুন", en: "Confirm the renewal date" } },
  { file: "04_TIN_eReturn.pdf", name: { bn: "টিআইএন + আয়কর সনদ", en: "TIN + income tax certificate" }, status: "fix", note: { bn: "করবর্ষ অফিসে জিজ্ঞেস করুন", en: "Ask the office about the assessment year" } },
  { file: "05_VAT_BIN.pdf", name: { bn: "ভ্যাট/বিআইএন সনদ", en: "VAT / BIN certificate" }, status: "ready" },
  { file: "06_Completion_BCRoad.pdf", name: { bn: "কাজ সমাপ্তি সনদ (বিটুমিনাস রাস্তা)", en: "Completion certificate (bituminous road)" }, status: "ready" },
  { file: "07_PaymentCertificates.pdf", name: { bn: "পরিশোধ সনদ (৯টি)", en: "Payment certificates (9)" }, status: "ready" },
  { file: "08_CreditLine_PW3-7.pdf", name: { bn: "ক্রেডিট লাইন চিঠি (PW3-7)", en: "Credit line letter (PW3-7)" }, status: "fix", note: { bn: "নতুন চিঠি নিন (২৪ নভেম্বর ২০২৬ বা পরে)", en: "Get a new letter (on or after 24 Nov 2026)" } },
  { file: "09_AuditReport.pdf", name: { bn: "অডিট রিপোর্ট", en: "Audit report" }, status: "missing" },
  { file: "10_CV_SiteEngineer.pdf", name: { bn: "সিভি: সাইট ইঞ্জিনিয়ার", en: "CV: Site Engineer" }, status: "ready" },
  { file: "11_CV_WorkSupervisor.pdf", name: { bn: "সিভি: ওয়ার্ক সুপারভাইজার", en: "CV: Work Supervisor" }, status: "missing" },
  { file: "12_Equipment.pdf", name: { bn: "যন্ত্রপাতির কাগজ", en: "Equipment papers" }, status: "ready" },
];

// Which check fixes which pack file (used after the dealer uploads a fix).
export const packCheckMap: Record<string, number> = {
  "03_LGED_Enlistment.pdf": 1,
  "04_TIN_eReturn.pdf": 3,
  "08_CreditLine_PW3-7.pdf": 7,
  "09_AuditReport.pdf": 11,
  "11_CV_WorkSupervisor.pdf": 9,
};

// ---- Base papers needed to verify a tender profile (done once) ----
export const profileDocIds = ["trade-licence", "enlistment", "tax", "vat", "credit-line", "completion-1", "payments"];

// ---- Alerts: e-GP notices matched to this dealer's profile ----
export type Alert = {
  tenderId: string;
  when: Bi;
  reasons: Bi[];
  fit: "likely" | "check" | "no";
};

export const alerts: Alert[] = [
  {
    tenderId: "SYN-2026-0141",
    when: { bn: "আজ, সকাল ৯:১০", en: "Today, 9:10 AM" },
    reasons: [
      { bn: "রাস্তার কাজ", en: "Road work" },
      { bn: "পাবনা", en: "Pabna" },
      { bn: "এলজিইডি তালিকাভুক্তি লাগবে ✓", en: "LGED enlistment needed ✓" },
      { bn: "জামানত ৳১.৫ লক্ষ", en: "Security Tk 1.5 lakh" },
    ],
    fit: "likely",
  },
  {
    tenderId: "SYN-2026-0152",
    when: { bn: "গতকাল", en: "Yesterday" },
    reasons: [
      { bn: "ড্রেনের কাজ", en: "Drain work" },
      { bn: "নওগাঁ", en: "Naogaon" },
      { bn: "জামানত ৳৬০ হাজার", en: "Security Tk 60 thousand" },
    ],
    fit: "likely",
  },
  {
    tenderId: "SYN-2026-0163",
    when: { bn: "২ দিন আগে", en: "2 days ago" },
    reasons: [
      { bn: "ভবন নির্মাণ (আপনার প্রোফাইলে নেই)", en: "Building work (not in your profile)" },
      { bn: "বগুড়া", en: "Bogura" },
    ],
    fit: "check",
  },
];

export const guideSteps: Bi[] = [
  { bn: "নিজের অ্যাকাউন্ট দিয়ে ই-জিপিতে লগ-ইন করুন। (আমরা কখনো আপনার পাসওয়ার্ড চাই না।)", en: "Log in to e-GP with your own account. (We never ask for your password.)" },
  { bn: "টেন্ডার আইডি দিয়ে টেন্ডারটি খুঁজুন এবং ডকুমেন্ট ফি পরিশোধ করুন।", en: "Find the tender by its ID and pay the document fee." },
  { bn: "আপনার ই-জিপি ব্যাংক থেকে ই-টেন্ডার জামানত (৳১,৫০,০০০) চান।", en: "Ask your e-GP bank for the e-tender security (Tk 1,50,000)." },
  { bn: "ফর্মে নিচের তথ্যগুলো কপি করে বসান।", en: "Copy the values below into the forms." },
  { bn: "ফাইলগুলো ওপরের ক্রমে আপলোড করুন।", en: "Upload the files in the order shown above." },
  { bn: "সব শেষবার মিলিয়ে নিন, তারপর শেষ সময়ের আগে জমা দিন।", en: "Check everything once more, then submit before the deadline time." },
];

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
    title: {
      bn: "বিটুমিনাস কার্পেটিং দ্বারা নমুনা ইউনিয়ন সড়ক উন্নয়ন (চেইনেজ ০–৮৫০ মি.)",
      en: "Improvement of Sample Union Road by bituminous carpeting (Ch. 0–850 m)",
    },
    office: { bn: "নির্বাহী প্রকৌশলী, এলজিইডি, পাবনা", en: "Executive Engineer, LGED, Pabna" },
    district: { bn: "পাবনা", en: "Pabna" },
    closes: "2026-12-22",
    security: 150000,
    match: "fix",
    std: "e-PW2A",
  },
  {
    id: "SYN-2026-0152",
    title: {
      bn: "নমুনা বাজারে আরসিসি ড্রেন নির্মাণ (৩২০ মি.)",
      en: "Construction of RCC drain at Sample Bazar (320 m)",
    },
    office: { bn: "উপজেলা প্রকৌশলী, এলজিইডি, নওগাঁ সদর", en: "Upazila Engineer, LGED, Naogaon Sadar" },
    district: { bn: "নওগাঁ", en: "Naogaon" },
    closes: "2026-12-28",
    security: 60000,
    match: "ready",
    std: "e-PW2B",
  },
  {
    id: "SYN-2026-0163",
    title: {
      bn: "নমুনা সরকারি প্রাথমিক বিদ্যালয়ের দোতলা ভবন নির্মাণ",
      en: "Construction of two-storey building, Sample Govt. Primary School",
    },
    office: { bn: "নির্বাহী প্রকৌশলী, এলজিইডি, বগুড়া", en: "Executive Engineer, LGED, Bogura" },
    district: { bn: "বগুড়া", en: "Bogura" },
    closes: "2027-01-05",
    security: 300000,
    match: "notEligible",
    std: "e-PW2A",
  },
];

export type Check = {
  id: number;
  name: Bi;
  status: Status;
  simple: Bi; // one line for Simple mode
  fix?: Bi; // what to do (fail/warn)
  clause: string;
  page: number;
  required: Bi;
  yours: Bi;
  evidence: Bi;
};

// Check result for SYN-2026-0141 (the demo case)
export const checks: Check[] = [
  {
    id: 7,
    name: { bn: "তরল সম্পদ (ক্রেডিট লাইন)", en: "Liquid assets (credit line)" },
    status: "fail",
    simple: {
      bn: "ব্যাংকের ক্রেডিট লাইন চিঠিটি অনেক পুরোনো।",
      en: "Your bank's credit line letter is too old.",
    },
    fix: {
      bn: "ব্যাংক থেকে নতুন ক্রেডিট লাইন চিঠি নিন। জমার শেষ তারিখের আগের ২৮ দিনের মধ্যে ইস্যু হতে হবে (২৪ নভেম্বর ২০২৬ বা পরে)।",
      en: "Get a new credit line letter from your bank. It must be issued within 28 days before the deadline (on or after 24 Nov 2026).",
    },
    clause: "ITT 14.1(b)",
    page: 2,
    required: { bn: "≥ ৳৩০,০০,০০০; শেষ তারিখের ≤ ২৮ দিন আগে ইস্যু", en: "≥ Tk 30,00,000; issued ≤ 28 days before deadline" },
    yours: { bn: "৳৩৫,০০,০০০; ১৮ নভেম্বর ২০২৬ (৩৪ দিন আগে)", en: "Tk 35,00,000; 18 Nov 2026 (34 days before)" },
    evidence: { bn: "ক্রেডিট লাইন চিঠি (ফর্ম PW3-7)", en: "Credit line letter (Form PW3-7)" },
  },
  {
    id: 11,
    name: { bn: "অডিট রিপোর্ট", en: "Audit report" },
    status: "fail",
    simple: { bn: "অডিট রিপোর্ট আপলোড করা হয়নি।", en: "Audit report has not been uploaded." },
    fix: {
      bn: "গত ১ বছরের অডিট করা হিসাব (ব্যালান্স শিট ও লাভ-ক্ষতি) আপলোড করুন।",
      en: "Upload audited accounts (balance sheet and profit & loss) for the last 1 year.",
    },
    clause: "ITT 29.1(h)",
    page: 3,
    required: { bn: "গত ১ বছরের", en: "Past 1 year" },
    yours: { bn: "নেই", en: "Missing" },
    evidence: { bn: "—", en: "—" },
  },
  {
    id: 1,
    name: { bn: "এলজিইডি তালিকাভুক্তি", en: "LGED enlistment" },
    status: "warn",
    simple: {
      bn: "তালিকাভুক্তি বইয়ের নবায়নের তারিখ হাতে লেখা, নিশ্চিত করুন।",
      en: "Enlistment renewal date is handwritten. Please confirm it.",
    },
    fix: {
      bn: "‘আমার কাগজ’-এ গিয়ে তালিকাভুক্তি বইয়ের সর্বশেষ নবায়নের তারিখ লিখে দিন।",
      en: "Go to My papers and type the latest renewal date from your enlistment book.",
    },
    clause: "ITT 5.13",
    page: 1,
    required: { bn: "এলজিইডি তালিকাভুক্ত, শেষ তারিখে বৈধ", en: "LGED enlisted, valid on deadline" },
    yours: { bn: "নিশ্চিত করা হয়নি", en: "Not confirmed" },
    evidence: { bn: "ঠিকাদার তালিকাভুক্তি বই, পৃষ্ঠা ১", en: "Contractor enlistment book, page 1" },
  },
  {
    id: 3,
    name: { bn: "কর সংক্রান্ত কাগজ", en: "Tax documents" },
    status: "warn",
    simple: {
      bn: "টেন্ডারে যে করবর্ষ চাওয়া হয়েছে, আপনার সনদ অন্য বছরের।",
      en: "Your tax certificate is for a different year than the tender asks for.",
    },
    fix: {
      bn: "টেন্ডারে চাওয়া হয়েছে ২০২৫-২০২৬ করবর্ষ, আপনার আছে ২০২৬-২০২৭। অফিসে জিজ্ঞেস করুন নতুন বছরের সনদ চলবে কি না।",
      en: "The tender asks for assessment year 2025-2026; you have 2026-2027. Ask the office whether the newer year is accepted.",
    },
    clause: "ITT 23.1(f)",
    page: 3,
    required: { bn: "টিআইএন + করবর্ষ ২০২৫-২০২৬ + ভ্যাট/বিআইএন", en: "TIN + AY 2025-2026 return + VAT/BIN" },
    yours: { bn: "টিআইএন ✓, করবর্ষ ২০২৬-২০২৭, বিআইএন ✓", en: "TIN ✓, AY 2026-2027, BIN ✓" },
    evidence: { bn: "ই-রিটার্ন সনদ, ভ্যাট সনদ", en: "eReturn certificate, VAT certificate" },
  },
  {
    id: 9,
    name: { bn: "জনবল", en: "Key personnel" },
    status: "warn",
    simple: { bn: "ওয়ার্ক সুপারভাইজারের সিভি নেই।", en: "Work Supervisor's CV is missing." },
    fix: {
      bn: "ওয়ার্ক সুপারভাইজারের (এইচএসসি, ৩ বছর অভিজ্ঞতা) সিভি ফর্ম e-PW2A-5-এ যোগ করুন।",
      en: "Add a Work Supervisor's CV (HSC, 3 years' experience) on Form e-PW2A-5.",
    },
    clause: "ITT 15.1",
    page: 2,
    required: { bn: "সাইট ইঞ্জিনিয়ার + ওয়ার্ক সুপারভাইজার", en: "Site Engineer + Work Supervisor" },
    yours: { bn: "সাইট ইঞ্জিনিয়ার ✓, ওয়ার্ক সুপারভাইজার ✗", en: "Site Engineer ✓, Work Supervisor ✗" },
    evidence: { bn: "সিভি (১টি)", en: "CVs (1)" },
  },
  {
    id: 12,
    name: { bn: "সনদের মিল", en: "Certificate consistency" },
    status: "warn",
    simple: {
      bn: "একটি কাজ সমাপ্তি সনদে ‘আর্থিক অগ্রগতি ১০০%’, কিন্তু পরিশোধ ৭১%।",
      en: "A completion certificate says '100% financial progress' but only 71% was paid.",
    },
    fix: {
      bn: "সনদ প্রদানকারী অফিস থেকে সংশোধিত সনদ বা পরিশোধের প্রমাণ নিন।",
      en: "Get a corrected certificate or proof of payment from the issuing office.",
    },
    clause: "ITT 13.1(b)",
    page: 2,
    required: { bn: "সনদের তথ্য পরস্পর মিলতে হবে", en: "Certificate figures must agree" },
    yours: { bn: "চুক্তিমূল্য ৳৩৫,০২,০০০; পরিশোধ ৳২৫,০০,০০০", en: "Contract Tk 35,02,000; paid Tk 25,00,000" },
    evidence: { bn: "কাজ সমাপ্তি সনদ #২", en: "Completion certificate #2" },
  },
  {
    id: 2,
    name: { bn: "ট্রেড লাইসেন্স", en: "Trade licence" },
    status: "ok",
    simple: { bn: "৩০ জুন ২০২৭ পর্যন্ত বৈধ।", en: "Valid until 30 June 2027." },
    clause: "ITT 5.13",
    page: 1,
    required: { bn: "শেষ তারিখে বৈধ, ব্যবসার ধরন: ঠিকাদার", en: "Valid on deadline, type: contractor" },
    yours: { bn: "৩০ জুন ২০২৭; প্রথম শ্রেণির ঠিকাদার", en: "30 June 2027; first-class contractor" },
    evidence: { bn: "ট্রেড লাইসেন্স", en: "Trade licence" },
  },
  {
    id: 4,
    name: { bn: "সাধারণ অভিজ্ঞতা", en: "General experience" },
    status: "ok",
    simple: { bn: "৭ বছরের অভিজ্ঞতা (দরকার ৫)।", en: "7 years' experience (5 needed)." },
    clause: "ITT 13.1(a)",
    page: 1,
    required: { bn: "≥ ৫ বছর", en: "≥ 5 years" },
    yours: { bn: "৭ বছর", en: "7 years" },
    evidence: { bn: "তালিকাভুক্তি বই, সমাপ্তি সনদ", en: "Enlistment book, completion certificates" },
  },
  {
    id: 5,
    name: { bn: "একই ধরনের কাজের অভিজ্ঞতা", en: "Similar work experience" },
    status: "ok",
    simple: {
      bn: "১টি বিটুমিনাস রাস্তার কাজ, ৳৬২ লক্ষ (দরকার ৳৫০ লক্ষ)।",
      en: "1 bituminous road job, Tk 62 lakh (Tk 50 lakh needed).",
    },
    clause: "ITT 13.1(b)",
    page: 2,
    required: { bn: "≥ ১টি বিটুমিনাস কার্পেটিং রাস্তা, প্রতিটি ≥ ৳৫০ লক্ষ, গত ৫ বছরে", en: "≥ 1 bituminous carpeting road, each ≥ Tk 50 lakh, last 5 years" },
    yours: { bn: "১টি, ৳৬২,৪০,০০০ (২০২৪); মিল ৯১%", en: "1, Tk 62,40,000 (2024); match 91%" },
    evidence: { bn: "কাজ সমাপ্তি সনদ #১", en: "Completion certificate #1" },
  },
  {
    id: 6,
    name: { bn: "গড় বার্ষিক টার্নওভার", en: "Average annual turnover" },
    status: "ok",
    simple: { bn: "গড় ৳৬৮ লক্ষ (দরকার ৳৫০ লক্ষ+)।", en: "Average Tk 68 lakh (more than Tk 50 lakh needed)." },
    clause: "ITT 14.1(a)",
    page: 2,
    required: { bn: "> ৳৫০,০০,০০০, গত ৫ অর্থবছর", en: "> Tk 50,00,000, last 5 financial years" },
    yours: { bn: "৳৬৮,২০,০০০ (৯টি পরিশোধ সনদ থেকে)", en: "Tk 68,20,000 (from 9 payment certificates)" },
    evidence: { bn: "পরিশোধ সনদ", en: "Payment certificates" },
  },
  {
    id: 8,
    name: { bn: "টেন্ডার সক্ষমতা", en: "Tender capacity" },
    status: "ok",
    simple: { bn: "সক্ষমতা ৳৮২ লক্ষ (দরকার ৳৫০ লক্ষ)।", en: "Capacity Tk 82 lakh (Tk 50 lakh needed)." },
    clause: "ITT 14.1(c)",
    page: 2,
    required: { bn: "A×N×1.25−B ≥ ৳৫০,০০,০০০", en: "A×N×1.25−B ≥ Tk 50,00,000" },
    yours: { bn: "A=৮২ লক্ষ, N=১, B=২০.৫ লক্ষ → ৳৮২ লক্ষ", en: "A=82 lakh, N=1, B=20.5 lakh → Tk 82 lakh" },
    evidence: { bn: "পরিশোধ সনদ + আপনার চলমান কাজ", en: "Payment certificates + your current works" },
  },
  {
    id: 10,
    name: { bn: "যন্ত্রপাতি", en: "Equipment" },
    status: "ok",
    simple: { bn: "৫টি যন্ত্রই আছে (হট মিক্স প্ল্যান্ট ভাড়ায়)।", en: "All 5 machines covered (hot mix plant hired)." },
    clause: "ITT 16.1",
    page: 2,
    required: { bn: "এক্সকাভেটর, পানির পাম্প, ড্রাম ট্রাক, রোলার, হট মিক্স প্ল্যান্ট", en: "Excavator, water pump, drum truck, roller, hot mix plant" },
    yours: { bn: "৪টি নিজস্ব, ১টি ভাড়া", en: "4 owned, 1 hired" },
    evidence: { bn: "মালিকানা/ভাড়ার কাগজ", en: "Ownership / hire papers" },
  },
];

export type DocField = {
  label: Bi;
  value: Bi;
  confidence: number; // 0..1
  handwritten?: boolean;
};

export type VaultDoc = {
  id: string;
  name: Bi;
  status: DocStatus;
  validUntil?: string;
  note?: Bi;
  fields: DocField[];
};

export const docs: VaultDoc[] = [
  {
    id: "trade-licence",
    name: { bn: "ট্রেড লাইসেন্স", en: "Trade licence" },
    status: "ok",
    validUntil: "2027-06-30",
    fields: [
      { label: { bn: "লাইসেন্স নং", en: "Licence no." }, value: { bn: "০০৪১২", en: "00412" }, confidence: 0.97 },
      { label: { bn: "প্রতিষ্ঠানের নাম", en: "Business name" }, value: { bn: "মেসার্স উদাহরণ ট্রেডার্স", en: "M/S Example Traders" }, confidence: 0.82 },
      { label: { bn: "ব্যবসার ধরন", en: "Business type" }, value: { bn: "প্রথম শ্রেণির ঠিকাদার", en: "First-class contractor" }, confidence: 0.94 },
      { label: { bn: "নবায়নের অর্থবছর", en: "Renewal financial year" }, value: { bn: "২০২৬-২০২৭", en: "2026-2027" }, confidence: 0.96 },
      { label: { bn: "মেয়াদ", en: "Valid until" }, value: { bn: "৩০ জুন ২০২৭", en: "30 June 2027" }, confidence: 0.95 },
    ],
  },
  {
    id: "enlistment",
    name: { bn: "এলজিইডি তালিকাভুক্তি বই", en: "LGED enlistment book" },
    status: "confirm",
    note: { bn: "নবায়নের তারিখ হাতে লেখা", en: "Renewal date is handwritten" },
    fields: [
      { label: { bn: "বই নং", en: "Book no." }, value: { bn: "২৫/০০০০০", en: "25/00000" }, confidence: 0.71 },
      { label: { bn: "জেলা", en: "District" }, value: { bn: "নওগাঁ", en: "Naogaon" }, confidence: 0.88 },
      { label: { bn: "সর্বশেষ নবায়ন (মেয়াদ)", en: "Latest renewal (valid until)" }, value: { bn: "", en: "" }, confidence: 0.31, handwritten: true },
    ],
  },
  {
    id: "tax",
    name: { bn: "আয়কর সনদ (ই-রিটার্ন)", en: "Income tax certificate (eReturn)" },
    status: "warn",
    note: { bn: "করবর্ষ টেন্ডারের সাথে মেলে না", en: "Assessment year differs from the tender" },
    fields: [
      { label: { bn: "করদাতার নাম", en: "Taxpayer name" }, value: { bn: "মোঃ উদাহরণ মিয়া", en: "Md. Udahoron Mia" }, confidence: 0.93 },
      { label: { bn: "করবর্ষ", en: "Assessment year" }, value: { bn: "২০২৬-২০২৭", en: "2026-2027" }, confidence: 0.98 },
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
    name: { bn: "কাজ সমাপ্তি সনদ #১ (বিটুমিনাস রাস্তা)", en: "Completion certificate #1 (bituminous road)" },
    status: "ok",
    fields: [
      { label: { bn: "কাজের নাম", en: "Name of works" }, value: { bn: "নমুনা সড়কে বিটুমিনাস কার্পেটিং", en: "Bituminous carpeting of Sample Road" }, confidence: 0.9 },
      { label: { bn: "চুক্তিমূল্য", en: "Contract value" }, value: { bn: "৳৬২,৪০,০০০", en: "Tk 62,40,000" }, confidence: 0.96 },
      { label: { bn: "সমাপ্তির তারিখ", en: "Completion date" }, value: { bn: "১৪ মার্চ ২০২৪", en: "14 March 2024" }, confidence: 0.95 },
    ],
  },
  {
    id: "completion-2",
    name: { bn: "কাজ সমাপ্তি সনদ #২ (সীমানা প্রাচীর)", en: "Completion certificate #2 (boundary wall)" },
    status: "warn",
    note: { bn: "অগ্রগতি ১০০% কিন্তু পরিশোধ ৭১%", en: "Progress 100% but 71% paid" },
    fields: [
      { label: { bn: "চুক্তিমূল্য", en: "Contract value" }, value: { bn: "৳৩৫,০২,০০০", en: "Tk 35,02,000" }, confidence: 0.95 },
      { label: { bn: "চূড়ান্ত পরিশোধ", en: "Final amount paid" }, value: { bn: "৳২৫,০০,০০০", en: "Tk 25,00,000" }, confidence: 0.94 },
      { label: { bn: "আর্থিক অগ্রগতি", en: "Financial progress" }, value: { bn: "১০০%", en: "100%" }, confidence: 0.97 },
    ],
  },
  {
    id: "payments",
    name: { bn: "পরিশোধ সনদ (৯টি)", en: "Payment certificates (9)" },
    status: "ok",
    fields: [
      { label: { bn: "মোট (৫ অর্থবছর)", en: "Total (5 financial years)" }, value: { bn: "৳৩,৪১,০০,০০০", en: "Tk 3,41,00,000" }, confidence: 0.92 },
    ],
  },
  {
    id: "credit-line",
    name: { bn: "ব্যাংক ক্রেডিট লাইন চিঠি", en: "Bank credit line letter" },
    status: "warn",
    note: { bn: "এই টেন্ডারের জন্য অনেক পুরোনো", en: "Too old for this tender" },
    fields: [
      { label: { bn: "পরিমাণ", en: "Amount" }, value: { bn: "৳৩৫,০০,০০০", en: "Tk 35,00,000" }, confidence: 0.97 },
      { label: { bn: "ইস্যুর তারিখ", en: "Issue date" }, value: { bn: "১৮ নভেম্বর ২০২৬", en: "18 Nov 2026" }, confidence: 0.96 },
    ],
  },
  {
    id: "audit",
    name: { bn: "অডিট রিপোর্ট", en: "Audit report" },
    status: "missing",
    fields: [],
  },
];
