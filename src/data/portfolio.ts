export interface SelectedSystem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  summary: string;
  architecture: string;
  tags: string[];
  telemetrySpecs: {
    label: string;
    value: string;
  }[];
}

export interface CredentialItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  issuedDate: string;
  credentialId: string;
}

export const HERO_CAPABILITIES = [
  "SHORT-FORM CLIP & UGC PRODUCTION",
  "LANDING PAGES & EDITORIAL SITES",
  "AI AGENTS & CYBERSECURITY",
] as const;

export const SELECTED_SYSTEMS: SelectedSystem[] = [
  {
    id: "vinz-bridge",
    index: "01",
    name: "VinZ Bridge / Devina",
    subtitle: "PC Companion & Task Queue for a Personal AI Operator",
    summary:
      "A tray companion on my Windows PC that connects my cloud AI operator to local workers through an audited task queue, with a screen-permission switch I control (off by default, forced off on every start). Stages 1-5B proven on my own machine.",
    architecture:
      "Windows-native queue worker with heartbeat, pause/resume (Gaming Mode), evidence-based task reports, and MuseLink file access limited to the Projects folder only. Command execution stays off until I enable it.",
    tags: [
      "Task Queue",
      "Local AI Operator",
      "Permission Switch",
      "Audit Trail",
      "Windows",
    ],
    telemetrySpecs: [
      { label: "STATUS", value: "Stages 1-5B Proven (Dec 2026)" },
      { label: "CONTROL", value: "Screen Switch: Off by Default" },
      { label: "FILE ACCESS", value: "MuseLink, Projects Folder Only" },
    ],
  },
  {
    id: "vinz-hq",
    index: "02",
    name: "VinZ HQ",
    subtitle: "Missed-Call Recovery for Home-Services Businesses",
    summary:
      "An English landing page with an async chat/email funnel, built as a working demo of positioning, page structure, and funnel design for an AI automation concept aimed at home-services businesses. Honest status: pre-client, no outreach sent yet, revenue Rp0.",
    architecture:
      "Chat/email-only funnel by design: short lead form and written replies. Landing page live as a demo of positioning and funnel structure.",
    tags: [
      "Landing Page",
      "Home Services",
      "Async Funnel",
      "US / Australia",
      "Pre-Client",
    ],
    telemetrySpecs: [
      { label: "FOCUS", value: "Positioning & Funnel Design" },
      { label: "FUNNEL", value: "Chat / Email Only, No Calls" },
      { label: "STATUS", value: "Pre-Client, Revenue Rp0" },
    ],
  },
  {
    id: "clipper-ugc",
    index: "03",
    name: "Clipper & UGC Production",
    subtitle: "Daily Short-Form Clips and Faceless UGC, Produced End to End",
    summary:
      "I run two TikTok clip channels and produce faceless UGC videos. As of 25 Dec 2026: @vinz_footballclipper has 18 videos with an established batch at 319-448 views each, and @vinz_funnyclip has 7 videos with a top clip at 379 views. First faceless UGC piece produced for JIVA.",
    architecture:
      "Full pipeline: moment selection from long livestreams, vertical 1080x1920 edit, synced subtitles with corrected names, safe-margin titles, loudness-normalized audio, and copy-ready titles with hashtags. Quality over quantity: only moments that actually land get posted.",
    tags: [
      "TikTok Clips",
      "Faceless UGC",
      "FFmpeg Pipeline",
      "Subtitles",
      "Daily Production",
    ],
    telemetrySpecs: [
      { label: "FOOTBALL CLIPS", value: "18 Videos, 319-448 Views (25 Dec 2026)" },
      { label: "FUNNY CLIPS", value: "7 Videos, Top Clip 379 Views" },
      { label: "UGC", value: "Faceless UGC for JIVA" },
    ],
  },
];

export const CREDENTIALS_LIST: CredentialItem[] = [
  {
    id: "cnsp",
    index: "01",
    title: "Certified Network Security Practitioner (CNSP) — With Merit",
    issuer: "The SecOps Group",
    issuedDate: "Issued Jun 28, 2025",
    credentialId: "10169323",
  },
  {
    id: "google-cyber",
    index: "02",
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Google",
    issuedDate: "Issued Feb 21, 2025",
    credentialId: "RDLAOFJTJ8YT",
  },
  {
    id: "ms-cyber",
    index: "03",
    title: "Microsoft Cybersecurity Analyst Professional Certificate",
    issuer: "Microsoft",
    issuedDate: "Issued Apr 4, 2025",
    credentialId: "M0BC3F9B5X4V",
  },
  {
    id: "btja",
    index: "04",
    title: "Blue Team Junior Analyst (BTJA)",
    issuer: "Security Blue Team",
    issuedDate: "Issued Feb 25, 2025",
    credentialId: "681980111",
  },
  {
    id: "ibm-cyber",
    index: "05",
    title: "IBM Cybersecurity Analyst Professional Certificate",
    issuer: "IBM",
    issuedDate: "Issued Feb 18, 2025",
    credentialId: "RXL6WSY9CPV7",
  },
];

export const CONTACT_INFO = {
  email: "vinzhq21@gmail.com",
  xUrl: "https://x.com/VinZHQ21",
  xHandle: "@VinZHQ21",
  whatsappUrl: "https://wa.me/6285122022265",
  whatsappDisplay: "+62 851-2202-2265",
  linkedinUrl: "https://www.linkedin.com/in/kevinferdinandlieman/",
  linkedinDisplay: "linkedin.com/in/kevinferdinandlieman",
  tiktokFootballUrl: "https://www.tiktok.com/@vinz_footballclipper",
  tiktokFootballHandle: "@vinz_footballclipper",
  tiktokFunnyUrl: "https://www.tiktok.com/@vinz_funnyclip",
  tiktokFunnyHandle: "@vinz_funnyclip",
};
