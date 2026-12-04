// e-GP reference structure (real categories) + contractor profile form layout (real field names).
// Categories, methods, codes and value limits are taken from BPPA's "Online Standard Tender
// Document" list (bppa.gov.bd, checked Dec 2026). Field lists mirror real bid documents
// (trade licence, LGED enlistment book, eReturn, VAT Mushak-2.3, completion and payment
// certificates, Data Sheet clauses). All VALUES shown in the app are synthetic.
import type { Bi } from "@/lib/settings";

// ---------------------------------------------------------------------------
// 1) Tender type tree:  Category → Method / standard document → work type
// ---------------------------------------------------------------------------
export type Support = "now" | "soon" | "no";

export type StdDoc = {
  code: string; // BPPA standard document code
  method: Bi;
  limit: Bi;
  support: Support; // what TenderLoc does for it today
  needs: Bi[]; // what this type usually asks the bidder for (details always come from the Data Sheet)
};

export type Category = { id: string; icon: string; name: Bi; desc: Bi; docs: StdDoc[] };

export const categories: Category[] = [
  {
    id: "works",
    icon: "🏗️",
    name: { bn: "পূর্ত কাজ (Works)", en: "Works" },
    desc: { bn: "রাস্তা, ব্রিজ, ভবন, ড্রেন ইত্যাদি নির্মাণ", en: "Roads, bridges, buildings, drains and other construction" },
    docs: [
      {
        code: "e-PW2A",
        method: { bn: "উন্মুক্ত দরপত্র (OTM)", en: "Open Tendering Method (OTM)" },
        limit: { bn: "৫ কোটি টাকা পর্যন্ত", en: "Up to Tk 5 crore" },
        support: "now",
        needs: [
          { bn: "ট্রেড লাইসেন্স, টিআইএন, রিটার্ন, ভ্যাট/বিআইএন", en: "Trade licence, TIN, tax return, VAT/BIN" },
          { bn: "সাধারণ ও একই ধরনের কাজের অভিজ্ঞতা", en: "General and similar work experience" },
          { bn: "টার্নওভার (পরিশোধ সনদ), তরল সম্পদ, টেন্ডার সক্ষমতা", en: "Turnover (payment certificates), liquid assets, tender capacity" },
          { bn: "জনবল ও যন্ত্রপাতি, টেন্ডার জামানত", en: "Key personnel and equipment, tender security" },
        ],
      },
      {
        code: "e-PW2B",
        method: { bn: "সীমিত দরপত্র (LTM)", en: "Limited Tendering Method (LTM)" },
        limit: { bn: "৫ কোটি টাকা পর্যন্ত", en: "Up to Tk 5 crore" },
        support: "now",
        needs: [
          { bn: "ক্রয়কারী অফিসে তালিকাভুক্তি (যেমন এলজিইডি তালিকাভুক্তি বই)", en: "Enlistment with the procuring office (e.g. LGED enlistment book)" },
          { bn: "ট্রেড লাইসেন্স, টিআইএন, রিটার্ন, ভ্যাট/বিআইএন", en: "Trade licence, TIN, tax return, VAT/BIN" },
          { bn: "বাকি শর্ত ডেটা শিট অনুযায়ী", en: "Other conditions as in the Data Sheet" },
        ],
      },
      {
        code: "e-PW1(a) / e-PW1(b)",
        method: { bn: "কোটেশন পদ্ধতি (RFQ)", en: "Request for Quotation (RFQ)" },
        limit: { bn: "১৫ লক্ষ টাকা পর্যন্ত", en: "Up to Tk 15 lakh" },
        support: "soon",
        needs: [{ bn: "সহজ শর্ত; পরে যোগ হবে", en: "Simpler conditions; coming later" }],
      },
      {
        code: "e-PW3",
        method: { bn: "উন্মুক্ত দরপত্র (OTM), বড় কাজ", en: "Open Tendering Method (OTM), large works" },
        limit: { bn: "৫ কোটি টাকার বেশি", en: "Above Tk 5 crore" },
        support: "soon",
        needs: [{ bn: "বড় কাজের শর্ত; পরে যোগ হবে", en: "Large-works conditions; coming later" }],
      },
      {
        code: "e-PW3A",
        method: { bn: "এক ধাপ দুই খাম (OSTETM)", en: "One Stage Two Envelope (OSTETM)" },
        limit: { bn: "যেকোনো মূল্য", en: "Any value" },
        support: "soon",
        needs: [{ bn: "কারিগরি ও আর্থিক প্রস্তাব আলাদা খামে", en: "Technical and financial offers in separate envelopes" }],
      },
      {
        code: "e-PW3D",
        method: { bn: "উন্নয়ন সহযোগীর নিয়মে OTM", en: "OTM under a Development Partner's rules" },
        limit: { bn: "যেকোনো মূল্য", en: "Any value" },
        support: "no",
        needs: [{ bn: "দাতা সংস্থার নিজস্ব নিয়ম", en: "The development partner's own rules" }],
      },
    ],
  },
  {
    id: "goods",
    icon: "📦",
    name: { bn: "মালামাল (Goods)", en: "Goods" },
    desc: { bn: "যন্ত্রপাতি, আসবাব, কম্পিউটার, ওষুধ ইত্যাদি সরবরাহ", en: "Supply of equipment, furniture, computers, medicines and more" },
    docs: [
      {
        code: "e-PG2",
        method: { bn: "উন্মুক্ত/সীমিত দরপত্র (OTM/LTM)", en: "Open / Limited Tendering (OTM/LTM)" },
        limit: { bn: "৫০ লক্ষ টাকা পর্যন্ত", en: "Up to Tk 50 lakh" },
        support: "soon",
        needs: [{ bn: "পরে যোগ হবে", en: "Coming later" }],
      },
      {
        code: "e-PG3",
        method: { bn: "উন্মুক্ত দরপত্র (OTM)", en: "Open Tendering Method (OTM)" },
        limit: { bn: "৫০ লক্ষ টাকার বেশি", en: "Above Tk 50 lakh" },
        support: "soon",
        needs: [{ bn: "পরে যোগ হবে", en: "Coming later" }],
      },
      {
        code: "e-PG3A",
        method: { bn: "ফ্রেমওয়ার্ক চুক্তি (OTM/LTM)", en: "Framework Agreement (OTM/LTM)" },
        limit: { bn: "—", en: "—" },
        support: "soon",
        needs: [{ bn: "পরে যোগ হবে", en: "Coming later" }],
      },
      {
        code: "e-PG1",
        method: { bn: "কোটেশন পদ্ধতি (RFQ)", en: "Request for Quotation (RFQ)" },
        limit: { bn: "৮ লক্ষ টাকা পর্যন্ত", en: "Up to Tk 8 lakh" },
        support: "soon",
        needs: [{ bn: "পরে যোগ হবে", en: "Coming later" }],
      },
      {
        code: "e-PG4",
        method: { bn: "আন্তর্জাতিক উন্মুক্ত দরপত্র", en: "International Open Tendering" },
        limit: { bn: "যেকোনো মূল্য", en: "Any value" },
        support: "no",
        needs: [{ bn: "আন্তর্জাতিক দরদাতাদের জন্য", en: "For international bidders" }],
      },
    ],
  },
  {
    id: "physical",
    icon: "🧹",
    name: { bn: "ভৌত সেবা (Physical services)", en: "Physical services" },
    desc: { bn: "পরিচ্ছন্নতা, নিরাপত্তা, আউটসোর্সিং জনবল ইত্যাদি", en: "Cleaning, security, outsourced staff and similar" },
    docs: [
      {
        code: "e-PPS2",
        method: { bn: "আউটসোর্সিং জনবল (OTM/LTM)", en: "Outsourced service personnel (OTM/LTM)" },
        limit: { bn: "—", en: "—" },
        support: "no",
        needs: [{ bn: "এখন সমর্থিত নয়", en: "Not supported yet" }],
      },
      {
        code: "e-PPS3",
        method: { bn: "অন্যান্য ভৌত সেবা (OTM/LTM)", en: "Other physical services (OTM/LTM)" },
        limit: { bn: "—", en: "—" },
        support: "no",
        needs: [{ bn: "এখন সমর্থিত নয়", en: "Not supported yet" }],
      },
      {
        code: "e-PPS6",
        method: { bn: "সরাসরি ক্রয় (DPM)", en: "Direct Procurement (DPM)" },
        limit: { bn: "—", en: "—" },
        support: "no",
        needs: [{ bn: "এখন সমর্থিত নয়", en: "Not supported yet" }],
      },
    ],
  },
];

// Works sub-types used for "similar work" matching (LGED-style work lines).
export const workLines: { id: string; icon: string; name: Bi }[] = [
  { id: "road-bc", icon: "🛣️", name: { bn: "রাস্তা: বিটুমিনাস কার্পেটিং", en: "Road: bituminous carpeting" } },
  { id: "road-hbb", icon: "🧱", name: { bn: "রাস্তা: এইচবিবি / ইট বিছানো", en: "Road: HBB / brick-paved" } },
  { id: "road-rcc", icon: "🛤️", name: { bn: "রাস্তা: আরসিসি / সিসি", en: "Road: RCC / CC" } },
  { id: "bridge", icon: "🌉", name: { bn: "ব্রিজ ও কালভার্ট", en: "Bridges and culverts" } },
  { id: "building", icon: "🏫", name: { bn: "ভবন (স্কুল, অফিস, কমপ্লেক্স)", en: "Buildings (schools, offices, complexes)" } },
  { id: "drain", icon: "🚰", name: { bn: "ড্রেন ও পয়ঃনিষ্কাশন", en: "Drains and sewerage" } },
  { id: "water", icon: "💧", name: { bn: "পানি সরবরাহ ও স্যানিটেশন", en: "Water supply and sanitation" } },
  { id: "wall", icon: "🧱", name: { bn: "সীমানা প্রাচীর ও ছোট নির্মাণ", en: "Boundary walls and small works" } },
];

// ---------------------------------------------------------------------------
// 2) Contractor (tender) profile form layout: sections → fields (UI only, no database)
// ---------------------------------------------------------------------------
export type FieldType = "text" | "number" | "date" | "select" | "money";
export type Field = {
  id: string;
  label: Bi;
  type: FieldType;
  example: Bi; // synthetic example shown as placeholder
  options?: Bi[];
  hint?: Bi;
  sensitive?: boolean; // shown masked, never needed for checks
  hand?: boolean; // often handwritten on the paper
};

export type Section = {
  id: string;
  icon: string;
  title: Bi;
  paper: Bi; // the paper the dealer photographs
  why: Bi; // one plain sentence: why we need it
  usedIn: string; // which Data Sheet clause(s) use it
  list?: boolean; // many entries (certificates, CVs, equipment)
  fields: Field[];
};

export const sections: Section[] = [
  {
    id: "owner",
    icon: "🧑",
    title: { bn: "মালিক ও প্রতিষ্ঠান", en: "Owner and business" },
    paper: { bn: "মালিকের ছবি + জাতীয় পরিচয়পত্র", en: "Owner's photo + national ID" },
    why: { bn: "ই-জিপিতে দরপত্রে স্বাক্ষর করবেন যিনি, তাঁর পরিচয় মেলাতে।", en: "To match the person who signs the bid in e-GP." },
    usedIn: "ITT 20/21 (signatory), e-GP registration",
    fields: [
      { id: "firmBn", label: { bn: "প্রতিষ্ঠানের নাম (বাংলা)", en: "Business name (Bangla)" }, type: "text", example: { bn: "মেসার্স উদাহরণ ট্রেডার্স", en: "মেসার্স উদাহরণ ট্রেডার্স" } },
      { id: "firmEn", label: { bn: "প্রতিষ্ঠানের নাম (ইংরেজি)", en: "Business name (English)" }, type: "text", example: { bn: "M/S EXAMPLE TRADERS", en: "M/S EXAMPLE TRADERS" } },
      { id: "ownership", label: { bn: "মালিকানার ধরন", en: "Type of ownership" }, type: "select", example: { bn: "একক মালিকানা", en: "Proprietorship" }, options: [{ bn: "একক মালিকানা", en: "Proprietorship" }, { bn: "অংশীদারি", en: "Partnership" }, { bn: "লিমিটেড কোম্পানি", en: "Limited company" }] },
      { id: "owner", label: { bn: "মালিকের নাম", en: "Owner's name" }, type: "text", example: { bn: "মোঃ উদাহরণ মিয়া", en: "Md. Udahoron Mia" } },
      { id: "nid", label: { bn: "জাতীয় পরিচয়পত্র নম্বর", en: "National ID number" }, type: "text", example: { bn: "•••• •••• ••১২", en: "•••• •••• ••12" }, sensitive: true, hint: { bn: "শুধু শেষ ২টি অঙ্ক দেখানো হয়", en: "Only the last 2 digits are shown" } },
      { id: "address", label: { bn: "ব্যবসার ঠিকানা", en: "Business address" }, type: "text", example: { bn: "নমুনা মোড়, নওগাঁ", en: "Sample More, Naogaon" } },
    ],
  },
  {
    id: "tradeLicence",
    icon: "📜",
    title: { bn: "ট্রেড লাইসেন্স", en: "Trade licence" },
    paper: { bn: "পৌরসভা / সিটি কর্পোরেশন / ইউনিয়ন পরিষদের ট্রেড লাইসেন্স", en: "Municipality / city corporation / union parishad trade licence" },
    why: { bn: "জমার শেষ তারিখে লাইসেন্স বৈধ থাকতে হবে।", en: "The licence must be valid on the submission deadline." },
    usedIn: "ITT 20(h) / 5.13",
    fields: [
      { id: "issuer", label: { bn: "ইস্যুকারী কর্তৃপক্ষ", en: "Issuing authority" }, type: "select", example: { bn: "নওগাঁ পৌরসভা", en: "Naogaon Municipality" }, options: [{ bn: "পৌরসভা", en: "Municipality" }, { bn: "সিটি কর্পোরেশন", en: "City corporation" }, { bn: "ইউনিয়ন পরিষদ", en: "Union parishad" }] },
      { id: "no", label: { bn: "লাইসেন্স নং", en: "Licence no." }, type: "text", example: { bn: "০০৪১২", en: "00412" } },
      { id: "licId", label: { bn: "লাইসেন্স আইডি", en: "Licence ID" }, type: "text", example: { bn: "০৩-০০৮-০০৪১২", en: "03-008-00412" }, hint: { bn: "শেষে লাইসেন্স নং থাকে", en: "Ends with the licence number" } },
      { id: "bizType", label: { bn: "ব্যবসার ধরন", en: "Business type" }, type: "text", example: { bn: "প্রথম শ্রেণির ঠিকাদার", en: "First-class contractor" } },
      { id: "fy", label: { bn: "নবায়নের অর্থবছর", en: "Renewal financial year" }, type: "text", example: { bn: "২০২৬-২০২৭", en: "2026-2027" } },
      { id: "validTo", label: { bn: "মেয়াদ (যে তারিখ পর্যন্ত বলবৎ)", en: "Valid until" }, type: "date", example: { bn: "৩০ জুন ২০২৭", en: "30 June 2027" } },
    ],
  },
  {
    id: "enlistment",
    icon: "📘",
    title: { bn: "এলজিইডি তালিকাভুক্তি বই", en: "LGED enlistment book" },
    paper: { bn: "ঠিকাদার তালিকাভুক্তি বহি (প্রথম পাতা + সর্বশেষ নবায়নের পাতা)", en: "Contractor enlistment book (first page + latest renewal page)" },
    why: { bn: "সীমিত দরপত্রে (LTM) আর যেখানে ‘এলজিইডি তালিকাভুক্ত’ চাওয়া হয়, সেখানে লাগে।", en: "Needed for limited tendering (LTM) and wherever 'LGED enlisted' is required." },
    usedIn: "ITT 5.13, e-PW2B",
    fields: [
      { id: "book", label: { bn: "বই নং", en: "Book no." }, type: "text", example: { bn: "২৫/০০০০০", en: "25/00000" } },
      { id: "district", label: { bn: "তালিকাভুক্তির জেলা", en: "District of enlistment" }, type: "text", example: { bn: "নওগাঁ", en: "Naogaon" } },
      { id: "since", label: { bn: "তালিকাভুক্তির তারিখ", en: "Date of enlistment" }, type: "date", example: { bn: "১২ জানুয়ারি ২০১৯", en: "12 January 2019" } },
      { id: "renewTo", label: { bn: "সর্বশেষ নবায়ন: মেয়াদ", en: "Latest renewal: valid until" }, type: "date", example: { bn: "৩০ জুন ২০২৭", en: "30 June 2027" }, hand: true },
      { id: "challan", label: { bn: "নবায়ন ফি: ব্যাংক ও চালান নং", en: "Renewal fee: bank and challan no." }, type: "text", example: { bn: "নমুনা ব্যাংক, চালান ০০০০", en: "Sample Bank, challan 0000" }, hand: true },
    ],
  },
  {
    id: "tax",
    icon: "🧾",
    title: { bn: "আয়কর (টিআইএন ও রিটার্ন)", en: "Income tax (TIN and return)" },
    paper: { bn: "ই-রিটার্ন আয়কর সনদ (QR কোডসহ)", en: "eReturn income tax certificate (with QR code)" },
    why: { bn: "ডেটা শিটে যে করবর্ষ চাওয়া হয়, সেই বছরের রিটার্ন জমার প্রমাণ লাগে।", en: "Proof of filing for the assessment year named in the Data Sheet." },
    usedIn: "ITT 23.1(f)",
    fields: [
      { id: "tin", label: { bn: "টিআইএন", en: "TIN" }, type: "text", example: { bn: "•••••••••৭৯৫", en: "•••••••••795" }, sensitive: true },
      { id: "ay", label: { bn: "করবর্ষ", en: "Assessment year" }, type: "text", example: { bn: "২০২৬-২০২৭", en: "2026-2027" } },
      { id: "circle", label: { bn: "কর সার্কেল ও অঞ্চল", en: "Tax circle and zone" }, type: "text", example: { bn: "সার্কেল-০০০, অঞ্চল-রাজশাহী", en: "Circle-000, Zone-Rajshahi" } },
    ],
  },
  {
    id: "vat",
    icon: "🏷️",
    title: { bn: "ভ্যাট নিবন্ধন (বিআইএন)", en: "VAT registration (BIN)" },
    paper: { bn: "মূসক-২.৩ ভ্যাট নিবন্ধন সনদ", en: "Mushak-2.3 VAT registration certificate" },
    why: { bn: "দরপত্রে ভ্যাট নিবন্ধন / বিআইএন জমা দিতে হয়।", en: "The bid must include VAT registration / BIN." },
    usedIn: "ITT 23.1(f)",
    fields: [
      { id: "bin", label: { bn: "বিআইএন", en: "BIN" }, type: "text", example: { bn: "০০০০০০০০০-০০০০", en: "000000000-0000" } },
      { id: "entity", label: { bn: "প্রতিষ্ঠানের নাম", en: "Name of the entity" }, type: "text", example: { bn: "M/S EXAMPLE TRADERS", en: "M/S EXAMPLE TRADERS" } },
      { id: "activity", label: { bn: "প্রধান অর্থনৈতিক কার্যক্রম", en: "Major economic activity" }, type: "text", example: { bn: "নির্মাণ প্রতিষ্ঠান", en: "Construction firm" } },
      { id: "effective", label: { bn: "কার্যকর তারিখ", en: "Effective date" }, type: "date", example: { bn: "০২ সেপ্টেম্বর ২০১৯", en: "02 September 2019" } },
    ],
  },
  {
    id: "egp",
    icon: "💻",
    title: { bn: "ই-জিপি নিবন্ধন", en: "e-GP registration" },
    paper: { bn: "ই-জিপি নিবন্ধনের তথ্য (পাসওয়ার্ড নয়)", en: "e-GP registration details (not the password)" },
    why: { bn: "নিবন্ধনের মেয়াদ শেষ হলে দরপত্র জমা দেওয়া যায় না।", en: "You cannot submit if your e-GP registration has expired." },
    usedIn: "e-GP registration",
    fields: [
      { id: "email", label: { bn: "ই-জিপি লগ-ইন ইমেইল", en: "e-GP login email" }, type: "text", example: { bn: "example@mail.com", en: "example@mail.com" } },
      { id: "regTo", label: { bn: "নিবন্ধনের মেয়াদ", en: "Registration valid until" }, type: "date", example: { bn: "১৫ মার্চ ২০২৭", en: "15 March 2027" } },
      { id: "bank", label: { bn: "ই-জিপি সদস্য ব্যাংক (জামানতের জন্য)", en: "e-GP member bank (for tender security)" }, type: "text", example: { bn: "নমুনা ব্যাংক পিএলসি", en: "Sample Bank PLC" } },
    ],
  },
  {
    id: "finance",
    icon: "🏦",
    title: { bn: "আর্থিক সামর্থ্য (তরল সম্পদ)", en: "Financial capacity (liquid assets)" },
    paper: { bn: "ব্যাংকের ক্রেডিট লাইন চিঠি (ফর্ম PW3-7) বা ঋণ মঞ্জুরিপত্র", en: "Bank credit line letter (Form PW3-7) or credit sanction letter" },
    why: { bn: "পূর্ত কাজে সাধারণ ব্যাংক স্টেটমেন্ট তরল সম্পদ হিসেবে গণ্য হয় না।", en: "For works, a plain bank statement does not count as liquid assets." },
    usedIn: "ITT 14.1(b)",
    fields: [
      { id: "kind", label: { bn: "প্রমাণের ধরন", en: "Type of proof" }, type: "select", example: { bn: "ক্রেডিট লাইন চিঠি (PW3-7)", en: "Credit line letter (PW3-7)" }, options: [{ bn: "ক্রেডিট লাইন চিঠি (PW3-7)", en: "Credit line letter (PW3-7)" }, { bn: "ঋণ মঞ্জুরিপত্র + ঋণ হিসাবের স্টেটমেন্ট", en: "Credit sanction letter + credit account statement" }, { bn: "অডিট রিপোর্টে চলতি মূলধন", en: "Working capital in audit report" }] },
      { id: "bank", label: { bn: "তফসিলি ব্যাংক", en: "Scheduled bank" }, type: "text", example: { bn: "নমুনা ব্যাংক পিএলসি", en: "Sample Bank PLC" } },
      { id: "amount", label: { bn: "পরিমাণ", en: "Amount" }, type: "money", example: { bn: "৳৩৫,০০,০০০", en: "Tk 35,00,000" } },
      { id: "issued", label: { bn: "ইস্যুর তারিখ", en: "Issue date" }, type: "date", example: { bn: "১৮ নভেম্বর ২০২৬", en: "18 November 2026" }, hint: { bn: "জমার মূল শেষ তারিখের ২৮ দিনের বেশি পুরোনো হলে চলবে না", en: "Must not be older than 28 days before the original deadline" } },
    ],
  },
  {
    id: "audit",
    icon: "📊",
    title: { bn: "অডিট রিপোর্ট", en: "Audit report" },
    paper: { bn: "চার্টার্ড অ্যাকাউন্ট্যান্ট দ্বারা অডিট করা ব্যালান্স শিট ও লাভ-ক্ষতি", en: "Balance sheet and profit & loss audited by a chartered accountant" },
    why: { bn: "ডেটা শিটে যত বছরের চাওয়া হয়, তত বছরের লাগে।", en: "Needed for the number of years the Data Sheet asks for." },
    usedIn: "ITT 29.1(h)",
    fields: [
      { id: "fy", label: { bn: "অর্থবছর", en: "Financial year" }, type: "text", example: { bn: "২০২৫-২০২৬", en: "2025-2026" } },
      { id: "auditor", label: { bn: "অডিট ফার্ম", en: "Audit firm" }, type: "text", example: { bn: "নমুনা অ্যান্ড কোং, চার্টার্ড অ্যাকাউন্ট্যান্টস", en: "Sample & Co., Chartered Accountants" } },
      { id: "wc", label: { bn: "চলতি মূলধন", en: "Working capital" }, type: "money", example: { bn: "৳১২,০০,০০০", en: "Tk 12,00,000" } },
    ],
  },
  {
    id: "experience",
    icon: "🏁",
    title: { bn: "কাজ সমাপ্তি সনদ", en: "Work completion certificates" },
    paper: { bn: "ক্রয়কারী অফিসের ‘Work Completion Certificate’", en: "'Work Completion Certificate' from the procuring office" },
    why: { bn: "একই ধরনের কাজের অভিজ্ঞতা ও কাজের মূল্য প্রমাণ করে।", en: "Proves similar work experience and the value of past jobs." },
    usedIn: "ITT 13.1(a)(b), 14.1(c)",
    list: true,
    fields: [
      { id: "office", label: { bn: "ইস্যুকারী অফিস", en: "Issuing office" }, type: "text", example: { bn: "নির্বাহী প্রকৌশলী, নমুনা বিভাগ", en: "Executive Engineer, Sample Division" } },
      { id: "tenderId", label: { bn: "টেন্ডার আইডি / চুক্তি নং", en: "Tender ID / contract no." }, type: "text", example: { bn: "০০০০০০০", en: "0000000" } },
      { id: "works", label: { bn: "কাজের নাম", en: "Name of works" }, type: "text", example: { bn: "নমুনা সড়কে বিটুমিনাস কার্পেটিং", en: "Bituminous carpeting of Sample Road" } },
      { id: "line", label: { bn: "কাজের ধরন", en: "Work type" }, type: "select", example: { bn: "রাস্তা: বিটুমিনাস কার্পেটিং", en: "Road: bituminous carpeting" } },
      { id: "value", label: { bn: "মূল চুক্তিমূল্য", en: "Original contract value" }, type: "money", example: { bn: "৳৬২,৪০,০০০", en: "Tk 62,40,000" } },
      { id: "paid", label: { bn: "চূড়ান্ত পরিশোধ", en: "Final amount paid" }, type: "money", example: { bn: "৳৬২,৪০,০০০", en: "Tk 62,40,000" } },
      { id: "done", label: { bn: "সমাপ্তির তারিখ", en: "Completion date" }, type: "date", example: { bn: "১৪ মার্চ ২০২৪", en: "14 March 2024" } },
      { id: "progress", label: { bn: "ভৌত / আর্থিক অগ্রগতি", en: "Physical / financial progress" }, type: "text", example: { bn: "১০০% / ১০০%", en: "100% / 100%" } },
    ],
  },
  {
    id: "payments",
    icon: "💵",
    title: { bn: "পরিশোধ সনদ (টার্নওভার)", en: "Payment certificates (turnover)" },
    paper: { bn: "ক্রয়কারী অফিসের ‘Certificate of Payments’", en: "'Certificate of Payments' from the procuring office" },
    why: { bn: "ডেটা শিট অনুযায়ী পরিশোধ সনদই নির্মাণ টার্নওভার হিসেবে ধরা হয়।", en: "The Data Sheet counts payment certificates as construction turnover." },
    usedIn: "ITT 14.1(a)",
    list: true,
    fields: [
      { id: "office", label: { bn: "ইস্যুকারী অফিস", en: "Issuing office" }, type: "text", example: { bn: "নির্বাহী প্রকৌশলী, নমুনা জেলা", en: "Executive Engineer, Sample District" } },
      { id: "fy", label: { bn: "অর্থবছর", en: "Financial year" }, type: "text", example: { bn: "২০২৪-২০২৫", en: "2024-2025" } },
      { id: "bill", label: { bn: "বিলের পরিমাণ", en: "Bill amount" }, type: "money", example: { bn: "৳২৭,২৮,০০০", en: "Tk 27,28,000" } },
      { id: "net", label: { bn: "নিট পরিশোধ", en: "Net payment" }, type: "money", example: { bn: "৳২০,৫৯,৬৪০", en: "Tk 20,59,640" } },
    ],
  },
  {
    id: "personnel",
    icon: "👷",
    title: { bn: "জনবল (সিভি)", en: "Key personnel (CVs)" },
    paper: { bn: "ফর্ম e-PW2A-5 অনুযায়ী সিভি ও সনদ", en: "CVs on Form e-PW2A-5 with certificates" },
    why: { bn: "সাইট ইঞ্জিনিয়ার, ওয়ার্ক সুপারভাইজার ইত্যাদির যোগ্যতা ও অভিজ্ঞতা।", en: "Qualifications and experience of the Site Engineer, Work Supervisor and others." },
    usedIn: "ITT 15.1",
    list: true,
    fields: [
      { id: "post", label: { bn: "পদ", en: "Post" }, type: "select", example: { bn: "সাইট ইঞ্জিনিয়ার", en: "Site Engineer" } },
      { id: "name", label: { bn: "নাম", en: "Name" }, type: "text", example: { bn: "নমুনা প্রকৌশলী", en: "Sample Engineer" } },
      { id: "edu", label: { bn: "শিক্ষাগত যোগ্যতা", en: "Qualification" }, type: "text", example: { bn: "ডিপ্লোমা (সিভিল)", en: "Diploma (Civil)" } },
      { id: "years", label: { bn: "মোট / একই ধরনের অভিজ্ঞতা (বছর)", en: "Total / similar experience (years)" }, type: "text", example: { bn: "৬ / ৪", en: "6 / 4" } },
    ],
  },
  {
    id: "equipment",
    icon: "🚜",
    title: { bn: "যন্ত্রপাতি", en: "Equipment" },
    paper: { bn: "মালিকানা বা ভাড়ার চুক্তির কাগজ", en: "Ownership papers or hire / lease agreement" },
    why: { bn: "ডেটা শিটে যে যন্ত্রগুলো চাওয়া হয়, সেগুলো নিজের বা ভাড়ায় আছে কি না।", en: "Whether you own or can hire the machines the Data Sheet lists." },
    usedIn: "ITT 16.1",
    list: true,
    fields: [
      { id: "type", label: { bn: "যন্ত্র", en: "Machine" }, type: "select", example: { bn: "রোলার", en: "Roller" } },
      { id: "qty", label: { bn: "সংখ্যা", en: "Number" }, type: "number", example: { bn: "১", en: "1" } },
      { id: "source", label: { bn: "নিজস্ব / ভাড়া / লিজ", en: "Owned / hired / leased" }, type: "select", example: { bn: "নিজস্ব", en: "Owned" } },
    ],
  },
  {
    id: "commitments",
    icon: "⏳",
    title: { bn: "চলমান কাজ", en: "Current works" },
    paper: { bn: "চলমান কাজের কার্যাদেশ / চুক্তিপত্র", en: "Work orders / contracts of ongoing works" },
    why: { bn: "টেন্ডার সক্ষমতার হিসাবে (A×N×1.25−B) বাকি কাজের মূল্য ‘B’ লাগে।", en: "The tender-capacity formula (A×N×1.25−B) needs the value of remaining work, 'B'." },
    usedIn: "ITT 14.1(c)",
    list: true,
    fields: [
      { id: "works", label: { bn: "কাজের নাম", en: "Name of works" }, type: "text", example: { bn: "নমুনা ড্রেন নির্মাণ", en: "Sample drain construction" } },
      { id: "left", label: { bn: "বাকি কাজের মূল্য", en: "Value of work remaining" }, type: "money", example: { bn: "৳২০,৫০,০০০", en: "Tk 20,50,000" } },
    ],
  },
];

// Which sections are already complete in the synthetic demo profile.
export const demoSectionState: Record<string, "done" | "check" | "todo"> = {
  owner: "done",
  tradeLicence: "done",
  enlistment: "check",
  tax: "done",
  vat: "done",
  egp: "done",
  finance: "todo",
  audit: "todo",
  experience: "done",
  payments: "done",
  personnel: "check",
  equipment: "done",
  commitments: "done",
};

// Synthetic entries for list sections (count shown in the hub).
export const demoListCounts: Record<string, number> = {
  experience: 2,
  payments: 9,
  personnel: 1,
  equipment: 5,
  commitments: 1,
};
