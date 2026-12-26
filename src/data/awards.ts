export type AwardCategory =
  | "Awards & Trophies"
  | "Certificates & Enlistments"
  | "Exhibitions & Summits"
  | "Community Honours";

export interface AwardItem {
  id: string;
  src: string;
  title: string;
  issuer: string;
  year: string;
  category: AwardCategory;
  description: string;
}

export const AWARDS: AwardItem[] = [
  {
    id: "district-award-2017",
    src: "/assets/awards/01_District_Award_2017.webp",
    title: "District Award 2017 — Second Prize",
    issuer: "Directorate of Industries, Govt. of Maharashtra",
    year: "2017",
    category: "Awards & Trophies",
    description:
      "Honoured for notable performance in the small-scale industrial sector under the Maharashtra Government District Industries Award scheme, presented to Shri Ashapak Sayed Logade (M/s Aahil Products Co. Pvt. Ltd.).",
  },
  {
    id: "national-industrial-excellence",
    src: "/assets/awards/05_National_Industrial_Excellence_Award.webp",
    title: "National Industrial Excellence Award",
    issuer: "National Chamber of Commerce & Industry of India (N.C.C.I.I.), Mumbai",
    year: "Honour",
    category: "Awards & Trophies",
    description:
      "Silver plaque and wooden pedestal trophy presented to Mr. Ashapak S. Logade in recognition of industrial excellence and contribution to manufacturing.",
  },
  {
    id: "rashtriya-nirman-ratna-cert",
    src: "/assets/awards/12_Rashtriya_Nirman_Ratna_Certificate_2019.webp",
    title: "Rashtriya Nirman Ratna Award Certificate",
    issuer: "National Education & Human Resource Development Organisation, Mumbai",
    year: "2019",
    category: "Awards & Trophies",
    description:
      "Awarded to Mr. Ashapak S. Logade (Aahil Products Co. Pvt. Ltd., Khopoli) at the 30th National Seminar on 'National Economic Growth Through Individual Contribution', 27 February 2019.",
  },
  {
    id: "rashtriya-nirman-ratna-trophy",
    src: "/assets/awards/13_Rashtriya_Nirman_Ratna_Trophy.webp",
    title: "Rashtriya Nirman Ratna Award Trophy",
    issuer: "National Education & Human Resource Development Organisation, Mumbai",
    year: "2019",
    category: "Awards & Trophies",
    description:
      "Companion crystal-and-gold trophy presented alongside the Rashtriya Nirman Ratna Award certificate to Mr. Ashapak S. Logade.",
  },
  {
    id: "quality-brands-2016-2020",
    src: "/assets/awards/14_Quality_Brands_Trophy_2016_2020.webp",
    title: "Quality Brands Award 2016–2020",
    issuer: "Quality Brand Times, Mumbai",
    year: "2016–2020",
    category: "Awards & Trophies",
    description:
      "Presented to Aahil Products Co. Pvt. Ltd., Raigad (M.S.) under the Quality Brands India selection recognizing consistent product quality standards.",
  },
  {
    id: "iso-9001-2015",
    src: "/assets/awards/10_ISO_9001_2015_Registration.webp",
    title: "ISO 9001:2015 Quality Management Certificate",
    issuer: "UK Certification and Assessment Ltd. (UKASCERT)",
    year: "2022",
    category: "Certificates & Enlistments",
    description:
      "Certificate No. Q-174120072022 certifying Aahil Products Company Private Limited for manufacturing and supply of security fencing, gabion boxes, rockfall netting, and fabrication products.",
  },
  {
    id: "trademark-registration",
    src: "/assets/awards/06_Trademark_Registration_Certificate.webp",
    title: "Trademark Registration Certificate (Class 6)",
    issuer: "Trade Marks Registry, Government of India",
    year: "2022",
    category: "Certificates & Enlistments",
    description:
      "Official registration under the Trade Marks Act, 1999 (Trade Mark No. 5314110) protecting the Aahil Fence & Gabion brand name and emblem across wire mesh and fencing products.",
  },
  {
    id: "nsic-enlistment",
    src: "/assets/awards/09_NSIC_Government_Purchase_Enlistment.webp",
    title: "NSIC Government Purchase Enlistment Certificate",
    issuer: "The National Small Industries Corporation Ltd. (Govt. of India)",
    year: "2019",
    category: "Certificates & Enlistments",
    description:
      "Enlisted under the Single Point Registration Scheme for participation in Central Government Store Purchase Programmes as a registered MSE.",
  },
  {
    id: "tata-steel-association-2024",
    src: "/assets/awards/22_Tata_Steel_Association_Certificate_2024.webp",
    title: "Tata Steel / Tata Wiron Authorised Dealer",
    issuer: "Tata Steel Ltd. (Global Wires India)",
    year: "2024",
    category: "Certificates & Enlistments",
    description:
      "Certificate of Association appointing Aahil Products Co. Pvt. Ltd. as authorised dealer for GI Wire & Wire Products for January 2024 to December 2024.",
  },
  {
    id: "acetech-mumbai-2026",
    src: "/assets/awards/19_ACETECH_Mumbai_2026.webp",
    title: "ACETECH Mumbai 2026 Appreciation Plaque",
    issuer: "ABEC · ACETECH Mumbai (NESCO)",
    year: "2026",
    category: "Exhibitions & Summits",
    description:
      "20 Years of ACETECH appreciation plaque presented to Aahil Products Company Pvt. Ltd. for participation at Bombay Exhibition Centre (19–22 November 2026).",
  },
  {
    id: "raigad-business-expo-2026",
    src: "/assets/awards/24_Raigad_Business_Expo_2026.webp",
    title: "Raigad Business Expo 2026 Certificate of Honour",
    issuer: "Raigad Business Expo",
    year: "2026",
    category: "Exhibitions & Summits",
    description:
      "Sammaanpatra awarded in appreciation of Aahil Products' participation and industrial contribution at Raigad Business Expo 2026 (27–29 November 2026).",
  },
  {
    id: "acetech-mumbai-2025",
    src: "/assets/awards/23_ACETECH_Mumbai_2025.webp",
    title: "ACETECH Mumbai 2025 Appreciation Plaque",
    issuer: "ABEC · ACETECH Mumbai (NESCO)",
    year: "2025",
    category: "Exhibitions & Summits",
    description:
      "Golden appreciation plaque presented to Aahil Products Company Pvt. Ltd. at ACETECH Mumbai, Bombay Exhibition Centre (6–9 November 2025).",
  },
  {
    id: "lokmat-infra-2024",
    src: "/assets/awards/17_Lokmat_Infra_Town_Hall_2024.webp",
    title: "Lokmat Infra Town Hall Conclave 2024",
    issuer: "Lokmat · Guest of Honour",
    year: "2024",
    category: "Exhibitions & Summits",
    description:
      "Token of appreciation presented for gracious presence as Guest of Honour at the Lokmat Infra Town Hall Conclave 2024.",
  },
  {
    id: "mmnf-summit-2024",
    src: "/assets/awards/16_MMNF_Business_Summit_2024.webp",
    title: "MMNF State Level NGO & Business Summit 2024",
    issuer: "Maharashtra Minority NGO Forum (MMNF)",
    year: "2024",
    category: "Exhibitions & Summits",
    description:
      "Honour plaque presented at the MMNF State Level NGO & Business Summit 2024 recognizing entrepreneurial leadership and business contribution.",
  },
  {
    id: "maharashtra-msme-defence-expo",
    src: "/assets/awards/07_Maharashtra_Expo_Memento.webp",
    title: "Maharashtra MSME Defence Expo Memento",
    issuer: "Maharashtra MSME Defence Expo · Make in India",
    year: "Memento",
    category: "Exhibitions & Summits",
    description:
      "Commemorative shield celebrating MSME manufacturing participation under the Make in India defence and industrial initiative.",
  },
  {
    id: "urja-2024",
    src: "/assets/awards/21_Urja_2024.webp",
    title: "Urja 2024 Recognition Trophy",
    issuer: "Latur Multistate Co-op Credit Society Ltd.",
    year: "2024",
    category: "Community Honours",
    description:
      "Wooden and brass recognition memento presented at the Urja 2024 gathering celebrating collective enterprise and growth.",
  },
  {
    id: "senior-citizens-2025",
    src: "/assets/awards/18_Senior_Citizens_Recognition_2025.webp",
    title: "Senior Citizens Association Honour 2025",
    issuer: "Jyeshtha Nagrik Sabha, Khopoli",
    year: "2025",
    category: "Community Honours",
    description:
      "Gungaurav Samarambh 2025 memento presented to Shri Ashapak Logade (Aahil Products) on the occasion of Maharashtra Day and Labour Day.",
  },
  {
    id: "help-recognition-2023",
    src: "/assets/awards/15_HELP_Recognition_2023.webp",
    title: "HELP! Social Service Honour 2023",
    issuer: "HELP! Social Organization, Raigad",
    year: "2023",
    category: "Community Honours",
    description:
      "Presented to Shri Ashapak Logade on the organization's 9th Anniversary for selfless community and accident-relief service work in Raigad.",
  },
  {
    id: "independence-day-2022",
    src: "/assets/awards/03_Independence_Day_Recognition_2022.webp",
    title: "Independence Day Appreciation Certificate",
    issuer: "Tehsil Office, Khalapur",
    year: "2022",
    category: "Community Honours",
    description:
      "Azadi Ka Amrit Mahotsav recognition presented on 15 August 2022 honouring Shri Ashapak Logade as a notable young entrepreneur in Khalapur.",
  },
  {
    id: "indira-college-appreciation",
    src: "/assets/awards/20_Indira_College_Appreciation.webp",
    title: "Token of Appreciation — Indira College",
    issuer: "Indira College of Commerce & Science, Pune",
    year: "Honour",
    category: "Community Honours",
    description:
      "Golden plaque presented in gratitude for support and association with Shree Chanakya Education Society's Indira College of Commerce & Science, Pune.",
  },
  {
    id: "golden-winged-trophy",
    src: "/assets/awards/04_Golden_Winged_Trophy.webp",
    title: "Golden Winged Excellence Trophy",
    issuer: "Awarded to Mr. Ashapak Logade",
    year: "Trophy",
    category: "Awards & Trophies",
    description:
      "Sculpted gold-finish winged achievement trophy displayed in the Aahil Products awards collection.",
  },
  {
    id: "aahil-wooden-memento",
    src: "/assets/awards/02_AAHIL_Wooden_Memento.webp",
    title: "Aahil Fence & Gabion Commemorative Memento",
    issuer: "Khopoli, Raigad",
    year: "Memento",
    category: "Community Honours",
    description:
      "Custom polished wooden commemorative memento inscribed with 'AAHIL FENCE & GABION, KHOPOLI'.",
  },
];

export const AWARD_CATEGORIES: ("All" | AwardCategory)[] = [
  "All",
  "Awards & Trophies",
  "Certificates & Enlistments",
  "Exhibitions & Summits",
  "Community Honours",
];
