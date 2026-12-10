export interface PlatformNode {
  id: string;
  idx: string;
  code: string;
  name: string;
  fullName: string;
  tag: string;
  headline: string;
  description: string;
  accent: string;
  metrics: { label: string; value: string }[];
  capabilities: string[];
}

export const DIGINEX_PLATFORMS: PlatformNode[] = [
  {
    id: "onestudio",
    idx: "01",
    code: "LOG 104 A _",
    name: "OneStudio",
    fullName: "DigiNex OneStudio",
    tag: "THE CREATOR'S PLATFORM",
    headline: "Ship ideas at the speed of thought.",
    description:
      "Unified multimodal synthesis studio. Compose interfaces, neural workflows, and generative media inside one deterministic workspace.",
    accent: "#AD8AFF",
    metrics: [
      { label: "LATENCY", value: "14.2 MS" },
      { label: "PIPELINES", value: "420+ ACTIVE" },
      { label: "STATUS", value: "NOMINAL" },
    ],
    capabilities: [
      "Multimodal Prompt-to-Product Canvas",
      "Real-time Agentic Code & UI Synthesis",
      "Zero-Friction Edge Deployment",
    ],
  },
  {
    id: "shield",
    idx: "02",
    code: "LOG 218 S _",
    name: "Shield",
    fullName: "DigiNex Shield",
    tag: "THE SECURITY FORTRESS",
    headline: "Security that sees tomorrow.",
    description:
      "Predictive zero-trust perimeter. Detects adversarial prompt injection, anomalous telemetry, and perimeter drift before execution.",
    accent: "#00D4AA",
    metrics: [
      { label: "THREAT BLOCK", value: "99.98%" },
      { label: "AUDIT LOGS", value: "IMMUTABLE" },
      { label: "STATUS", value: "ARMED" },
    ],
    capabilities: [
      "Autonomous Threat Neutralization",
      "Cryptographic Model Attestation",
      "Real-time Payload Inspection",
    ],
  },
  {
    id: "assist",
    idx: "03",
    code: "LOG 335 C _",
    name: "Assist",
    fullName: "DigiNex Assist",
    tag: "THE COMPLIANCE ENGINE",
    headline: "Borders, dissolved.",
    description:
      "Cross-jurisdictional regulatory intelligence. Continuously maps sovereign AI mandates, privacy charters, and enterprise governance.",
    accent: "#4A9EFF",
    metrics: [
      { label: "REGIONS", value: "50+ ACTIVE" },
      { label: "DRIFT", value: "0.00%" },
      { label: "STATUS", value: "VERIFIED" },
    ],
    capabilities: [
      "Automated Policy Synthesis",
      "Cross-Border Data Residency Routing",
      "Continuous Compliance Telemetry",
    ],
  },
  {
    id: "flow",
    idx: "04",
    code: "LOG 449 F _",
    name: "Flow",
    fullName: "DigiNex Flow",
    tag: "THE AUTOMATION BACKBONE",
    headline: "Work that runs itself.",
    description:
      "Self-healing orchestration mesh. Connects ERP, cloud telemetry, and autonomous agents into resilient, observable state machines.",
    accent: "#FF9900",
    metrics: [
      { label: "DECISIONS/MO", value: "100M+" },
      { label: "UPTIME", value: "99.97%" },
      { label: "STATUS", value: "STREAMING" },
    ],
    capabilities: [
      "Event-Driven Agentic Orchestration",
      "Deterministic Replay & Rollback",
      "Sub-Second Webhook Mesh",
    ],
  },
  {
    id: "ethera",
    idx: "05",
    code: "LOG 567 G _",
    name: "Ethera",
    fullName: "DigiNex Ethera",
    tag: "THE INTELLIGENCE NETWORK",
    headline: "A thousand minds, one answer.",
    description:
      "Federated reasoning fabric. Routes complex queries across specialized foundation models with consensus verification and memory persistence.",
    accent: "#FF4A8A",
    metrics: [
      { label: "NODES", value: "1,024+" },
      { label: "CONSENSUS", value: "BFT-SYNC" },
      { label: "STATUS", value: "COHERENT" },
    ],
    capabilities: [
      "Multi-Model Consensus Routing",
      "Persistent Episodic Memory Graph",
      "Calibrated Confidence Scoring",
    ],
  },
  {
    id: "synapse",
    idx: "06",
    code: "LOG 987 ZX _",
    name: "Synapse",
    fullName: "DigiNex Synapse",
    tag: "THE INTELLIGENT ENVIRONMENT",
    headline: "Spaces that feel you.",
    description:
      "Ambient spatial & biometric interface. Bridges physical sensors, local vision streams, and adaptive HUDs with zero cloud leakage.",
    accent: "#C8FF00",
    metrics: [
      { label: "EDGE VISION", value: "60 FPS" },
      { label: "CLOUD UPLOAD", value: "0 BYTES" },
      { label: "STATUS", value: "SENSING" },
    ],
    capabilities: [
      "Local-First Biometric Calibration",
      "Spatial HUD & Gesture Telemetry",
      "Privacy-Preserving Edge Inference",
    ],
  },
];

export const VISION_QUESTIONS = [
  { num: "01", q: "WHAT COMES AFTER FRAGMENTED SOFTWARE?" },
  { num: "02", q: "CAN SIX PLATFORMS THINK AS ONE OPERATING MIND?" },
  { num: "03", q: "WHO OWNS THE MEMORY OF AN ENTERPRISE?" },
  { num: "04", q: "WHEN DOES AUTOMATION BECOME INTUITION?" },
  { num: "05", q: "HOW DO YOU SECURE AN INTELLIGENCE THAT EVOLVES?" },
  { num: "06", q: "WHAT REMAINS HUMAN IN A FUSED ECOSYSTEM?" },
  { num: "07", q: "CAN COMPLIANCE MOVE AT MACHINE VELOCITY?" },
  { num: "08", q: "ARE YOU BUILDING FOR YESTERDAY OR 2030?" },
];

export const ARCHIVE_STAGES = [
  {
    stage: "STAGE 1",
    title: "Neural Init",
    date: "DEC 05, 2026",
    lead: "CLARA VOSS // ARCHITECT",
    status: "COMPLETED" as const,
    code: "LOG 104 A _",
    summary:
      "Core memory graph initialized. Six platform endpoints bound to unified DiginexAI telemetry bus.",
  },
  {
    stage: "STAGE 2",
    title: "Biometric Calibration",
    date: "DEC 10, 2026",
    lead: "US // SYNAPSE LEAD",
    status: "IN PROGRESS" as const,
    code: "LOG 987 ZX _",
    summary:
      "Local optical sensor handshake required. Zero-upload client-side shader & dithering pipeline ready.",
  },
  {
    stage: "STAGE 3",
    title: "Memory Foundation",
    date: "DEC 22, 2026",
    lead: "MAYA KRISHNAN // ETHERA CORE",
    status: "PENDING" as const,
    code: "335 SSDXV 32 JK",
    summary:
      "Episodic context indexing across OneStudio, Flow, and Assist workspaces.",
  },
  {
    stage: "STAGE 4",
    title: "Ecosystem Sync",
    date: "FEB 13, 2027",
    lead: "RICHARD SVEINSON // SHIELD OPS",
    status: "PENDING" as const,
    code: "LOG 567 G _",
    summary:
      "Full cryptographic attestation and autonomous deployment authorization.",
  },
];
