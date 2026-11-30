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

export interface ServiceScope {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  scopePreset: string;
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
  "AI AGENTS & WORKFLOWS",
  "CUSTOM AI SOFTWARE",
  "RAPID FULL-STACK MVPS",
  "PROGRAMMATIC VIDEO",
  "SECURITY-FIRST AUDITS",
] as const;

export const SELECTED_SYSTEMS: SelectedSystem[] = [
  {
    id: "devina",
    index: "01",
    name: "DEVINA",
    subtitle: "Autonomous Personal AI Assistant & Desktop OS",
    summary:
      "A voice- and command-driven intelligent desktop assistant engineered for seamless local and cloud multi-LLM orchestration, real-time system control, and autonomous task execution.",
    architecture:
      "Built with Tauri v2, Rust, and Next.js with low-latency model fallback routing and tool-calling capabilities.",
    tags: [
      "Tauri v2",
      "Next.js",
      "Rust",
      "Multi-LLM Routing",
      "Autonomous AI",
    ],
    telemetrySpecs: [
      { label: "RUNTIME SHELL", value: "Tauri v2 + Rust IPC Core" },
      { label: "ORCHESTRATION", value: "Local & Cloud Multi-LLM Fallback" },
      { label: "EXECUTION", value: "Voice + Command Tool-Calling Pipeline" },
    ],
  },
  {
    id: "vinz-hq",
    index: "02",
    name: "VinZ HQ",
    subtitle: "3D Multi-Agent Autonomous Workspace",
    summary:
      "Spatial command center coordinating 12 specialized AI agents executing parallel research, software engineering, and QA pipelines with real-time token and workflow telemetry.",
    architecture:
      "Interactive 3D environment built with React Three Fiber, TypeScript, and automated Kanban state orchestration.",
    tags: [
      "React Three Fiber",
      "TypeScript",
      "Multi-Agent Systems",
      "Telemetry",
    ],
    telemetrySpecs: [
      { label: "AGENT CAPACITY", value: "12 Specialized Parallel Agents" },
      { label: "SPATIAL ENGINE", value: "React Three Fiber + TypeScript" },
      { label: "STATE CONTROL", value: "Automated Kanban & Token Telemetry" },
    ],
  },
  {
    id: "vexelframes",
    index: "03",
    name: "VexelFrames",
    subtitle: "Automated Educational & Edutainment YouTube Engine",
    summary:
      "End-to-end programmatic video production pipeline powering an engaging, fast-paced educational and entertainment YouTube channel—automating topic research, scriptwriting, dynamic motion graphics, and final rendering.",
    architecture:
      "Code-driven motion graphics and video synthesis pipeline built with Remotion, Node.js, and FFmpeg.",
    tags: [
      "Remotion",
      "Programmatic Video",
      "YouTube Automation",
      "Node.js",
    ],
    telemetrySpecs: [
      { label: "RENDER CORE", value: "Remotion + FFmpeg Batch Synthesis" },
      { label: "PIPELINE", value: "Topic Research -> Script -> Motion" },
      { label: "RUNTIME", value: "Node.js Automated Production Graph" },
    ],
  },
];

export const SERVICES_LIST: ServiceScope[] = [
  {
    id: "autonomous-agents",
    index: "01",
    title: "Autonomous AI Agents & Workflow Automation",
    description:
      "Custom autonomous agents, Telegram/Discord bots, API integrations, and resilient multi-LLM routing that eliminate manual bottlenecks.",
    deliverables: [
      "Multi-LLM Fallback",
      "Telegram / Discord Bots",
      "API Orchestration",
    ],
    scopePreset: "Autonomous AI Agents & Workflow Automation",
  },
  {
    id: "custom-software",
    index: "02",
    title: "Custom AI Dashboards & Desktop Software",
    description:
      "Fast, local-first desktop applications (Tauri) and internal web command centers (Next.js) built for total operational control.",
    deliverables: ["Tauri Desktop Apps", "Next.js Command Centers", "Local-First IPC"],
    scopePreset: "Custom AI Dashboards & Desktop Software",
  },
  {
    id: "rapid-mvp",
    index: "03",
    title: "Rapid Full-Stack MVP & Web Engineering",
    description:
      "Production-grade SaaS MVPs, high-converting editorial websites, and full-stack web apps shipped at AI-accelerated speed.",
    deliverables: ["Full-Stack SaaS MVP", "Editorial Web Systems", "Production APIs"],
    scopePreset: "Rapid Full-Stack MVP & Web Engineering",
  },
  {
    id: "programmatic-video",
    index: "04",
    title: "Programmatic Video & Content Engines",
    description:
      "Automated code-based short-form and YouTube video pipelines (Remotion / HyperFrames) from automated scripting to batch rendering.",
    deliverables: ["Remotion / HyperFrames", "Automated Scripting", "Batch FFmpeg Render"],
    scopePreset: "Programmatic Video & Content Engines",
  },
  {
    id: "security-audits",
    index: "05",
    title: "AI Research, Data Pipelines & Security-First Audits",
    description:
      "Multi-agent deep market research, structured data extraction/enrichment, and foundational cybersecurity hardening for AI infrastructure.",
    deliverables: [
      "Deep Research Agents",
      "Data Enrichment",
      "AI Infra Hardening",
    ],
    scopePreset: "AI Research, Data Pipelines & Security-First Audits",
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
};
