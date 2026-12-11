export type EngineSlug = "growth" | "engineering" | "esg-regtech";

export interface EngineSpec {
  slug: EngineSlug;
  href: string;
  number: string;
  code: string;
  label: string;
  title: string;
  promise: string;
  description: string;
  audience: string[];
  capabilities: string[];
  ctaLabel: string;
  accent: string;
}

export const ENGINES: EngineSpec[] = [
  {
    slug: "growth",
    href: "/growth",
    number: "01",
    code: "01 / GROWTH ENGINE",
    label: "Growth Engine",
    title: "AI-Powered Digital Marketing & Growth",
    promise:
      "Build a brand people recognise, a search presence AI systems can understand, and a demand engine that can be measured.",
    description:
      "DiginexAI combines human brand judgment with AI-assisted execution so positioning, website experience, search visibility, paid acquisition, content, and attribution reinforce one another.",
    audience: ["Founders", "CMOs", "Growth & Demand Leaders"],
    capabilities: [
      "Brand identity and high-conversion digital experiences",
      "SEO, AEO, GEO, and technical search architecture",
      "Paid media, content systems, and conversion optimisation",
      "Revenue attribution and growth telemetry",
    ],
    ctaLabel: "Explore Growth Engine",
    accent: "#AD8AFF",
  },
  {
    slug: "engineering",
    href: "/engineering",
    number: "02",
    code: "02 / BUILD ENGINE",
    label: "AI & Software Engineering",
    title: "Custom AI & Software Product Engineering",
    promise:
      "Turn operational bottlenecks into secure, scalable products, portals, automations, and intelligent workflows.",
    description:
      "Build the systems your operation cannot buy off the shelf—with clear rules, human approval points, role-based access, and measurable performance targets.",
    audience: ["CTOs", "COOs", "Product & Operations Leaders"],
    capabilities: [
      "Custom web and mobile applications",
      "AI agents, knowledge assistants, and workflow automation",
      "Vertical SaaS products and internal enterprise platforms",
      "Integrations, approval gates, and operational guardrails",
    ],
    ctaLabel: "Explore AI & Software Engineering",
    accent: "#00F2FF",
  },
  {
    slug: "esg-regtech",
    href: "/esg-regtech",
    number: "03",
    code: "03 / TRUST ENGINE",
    label: "ESG & RegTech Intelligence",
    title: "Enterprise & ESG RegTech Intelligence",
    promise:
      "Create stronger sustainability, compliance, supply-chain, and risk systems with data that can be traced, reviewed, and acted on.",
    description:
      "Structure ESG reporting, carbon intelligence, supplier risk, human-rights due diligence, and sustainability analytics into governed operational systems.",
    audience: ["CSOs", "CFOs", "Risk & Sustainability Leaders"],
    capabilities: [
      "ESG reporting intelligence and disclosure workflows",
      "Carbon accounting and decarbonisation modelling",
      "Supply-chain risk and human-rights due diligence",
      "Sustainability analytics for finance and investment decisions",
    ],
    ctaLabel: "Explore ESG & RegTech Intelligence",
    accent: "#D4A047",
  },
];

export interface BottleneckRoute {
  id: string;
  challenge: string;
  recommendedEngine: string;
  engineSlug: EngineSlug;
  engineHref: string;
  startingComponents: string[];
  expectedFirstOutcome: string;
}

export const BOTTLENECK_ROUTES: BottleneckRoute[] = [
  {
    id: "qualified-demand",
    challenge: "Generate more qualified demand",
    recommendedEngine: "Growth Engine",
    engineSlug: "growth",
    engineHref: "/growth",
    startingComponents: [
      "Search and visibility audit",
      "Conversion-path review",
      "Content and acquisition system",
      "Measurement and attribution setup",
    ],
    expectedFirstOutcome:
      "A clear, prioritised growth system with measurable next actions.",
  },
  {
    id: "custom-system",
    challenge: "Build a custom AI or software system",
    recommendedEngine: "AI & Software Engineering (Build Engine)",
    engineSlug: "engineering",
    engineHref: "/engineering",
    startingComponents: [
      "Architecture & workflow discovery",
      "Portal or product scope blueprint",
      "Human approval gate & RBAC design",
      "Prototype & integration plan",
    ],
    expectedFirstOutcome:
      "A production-ready technical blueprint and scoped first delivery milestone.",
  },
  {
    id: "operational-bottleneck",
    challenge: "Automate an operational bottleneck",
    recommendedEngine: "AI & Software Engineering (Build Engine)",
    engineSlug: "engineering",
    engineHref: "/engineering",
    startingComponents: [
      "Bottleneck & handoff mapping",
      "Trigger-to-action workflow design",
      "Human-in-the-loop review gates",
      "Observability & audit event logging",
    ],
    expectedFirstOutcome:
      "A governed automation workflow that removes manual queues without losing oversight.",
  },
  {
    id: "search-ai-visibility",
    challenge: "Improve search and AI visibility",
    recommendedEngine: "Growth Engine",
    engineSlug: "growth",
    engineHref: "/growth",
    startingComponents: [
      "Technical SEO, AEO & GEO baseline",
      "Entity & schema architecture review",
      "Answer-first content structuring",
      "Citation & organic demand telemetry",
    ],
    expectedFirstOutcome:
      "Structured brand and research signals that search engines and AI systems can parse accurately.",
  },
  {
    id: "esg-reporting",
    challenge: "Prepare for ESG reporting or compliance",
    recommendedEngine: "ESG & RegTech Intelligence (Trust Engine)",
    engineSlug: "esg-regtech",
    engineHref: "/esg-regtech",
    startingComponents: [
      "Source data & lineage inventory",
      "Disclosure workflow mapping",
      "Validation & evidence retention controls",
      "Audit-trail & review structure",
    ],
    expectedFirstOutcome:
      "Traceable sustainability and compliance data ready for internal review and qualified advisers.",
  },
  {
    id: "supply-chain-risk",
    challenge: "Map supply-chain and human-rights risk",
    recommendedEngine: "ESG & RegTech Intelligence (Trust Engine)",
    engineSlug: "esg-regtech",
    engineHref: "/esg-regtech",
    startingComponents: [
      "Supplier tier & risk data mapping",
      "Due-diligence screening workflows",
      "Escalation & remediation tracking",
      "Governance & evidence reporting",
    ],
    expectedFirstOutcome:
      "Continuous visibility into supplier risk signals with documented review and escalation paths.",
  },
];

export interface CapabilityLayer {
  slug: "onestudio" | "shield" | "assist" | "flow" | "ethera" | "synapse";
  title: string;
  commercialMeaning: string;
  role: string;
  inputs: string[];
  outputs: string[];
  guardrail: string;
  example: string;
  accent: string;
}

export const OPERATING_MODEL_LAYERS: CapabilityLayer[] = [
  {
    slug: "onestudio",
    title: "OneStudio",
    commercialMeaning: "Creative systems, brand production, product experience",
    role: "Aligns brand identity, web interfaces, and product UX into a unified front-end system.",
    inputs: ["Brand positioning", "User research", "Design tokens", "Conversion goals"],
    outputs: ["High-conversion web experiences", "Product UI systems", "Structured content blocks"],
    guardrail: "Human brand and editorial review before public release.",
    example: "Rebuilding a fragmented multi-region marketing site into one conversion architecture.",
    accent: "#AD8AFF",
  },
  {
    slug: "shield",
    title: "Shield",
    commercialMeaning: "Governance, security, approvals, risk controls",
    role: "Enforces role-based access, approval gates, data boundaries, and auditability.",
    inputs: ["Access policies", "Compliance rules", "Risk thresholds", "Audit requirements"],
    outputs: ["Approval checkpoints", "Permissioned actions", "Immutable audit logs"],
    guardrail: "Actions requiring risk acceptance pause for explicit human sign-off.",
    example: "Requiring compliance sign-off before external disclosure reports are finalised.",
    accent: "#36D399",
  },
  {
    slug: "assist",
    title: "Assist",
    commercialMeaning: "Knowledge assistants, internal copilots, customer support",
    role: "Surfaces verified institutional knowledge for internal teams and customer journeys.",
    inputs: ["Approved documentation", "CRM context", "Support queues", "User queries"],
    outputs: ["Cited draft responses", "Triage summaries", "Guided next actions"],
    guardrail: "Grounded only in approved sources with clear escalation to human specialists.",
    example: "Triaging complex B2B onboarding questions with source-linked policy answers.",
    accent: "#00F2FF",
  },
  {
    slug: "flow",
    title: "Flow",
    commercialMeaning: "Workflow automation, API integration, operational routing",
    role: "Connects triggers, systems, owners, and outcomes across the operational core.",
    inputs: ["CRM events", "Web forms", "Operational data", "Human decisions"],
    outputs: ["Routed tasks", "Approved actions", "Status updates", "Audit events"],
    guardrail: "Deterministic fallback and human override on every automated branch.",
    example: "Qualification and routing of a high-value inbound enterprise assessment.",
    accent: "#D4A047",
  },
  {
    slug: "ethera",
    title: "Ethera",
    commercialMeaning: "Intelligence, data synthesis, analytics, search visibility",
    role: "Synthesises operational, search, and sustainability data into decision-ready intelligence.",
    inputs: ["Attribution telemetry", "Search/AEO signals", "ESG & supplier datasets"],
    outputs: ["Prioritised insights", "Visibility diagnostics", "Traceable analytical briefs"],
    guardrail: "Separates verified observations from directional model estimates.",
    example: "Connecting acquisition spend, search visibility, and pipeline quality in one view.",
    accent: "#FF6B6B",
  },
  {
    slug: "synapse",
    title: "Synapse",
    commercialMeaning: "Connected systems, dashboards, physical-digital interfaces",
    role: "Bridges operational data, executive dashboards, and field/sensor touchpoints.",
    inputs: ["Cross-system feeds", "Facility/supply-chain telemetry", "Executive KPIs"],
    outputs: ["Unified command views", "Live status boards", "Cross-vertical alerts"],
    guardrail: "Minimum-necessary data retention and strict tenant isolation.",
    example: "Giving leadership one view across demand velocity, delivery queues, and ESG readiness.",
    accent: "#F6C453",
  },
];

export const SYNERGY_FLOW = [
  "Brand Authority",
  "Qualified Demand",
  "Intelligent Customer Journey",
  "Automated Operations",
  "Governed Data and Decisions",
  "Measurable Business Value",
];

export const ARCHIVE_CATEGORIES = [
  "Growth Intelligence",
  "AI Product Engineering",
  "Workflow Automation",
  "Search, AEO & GEO",
  "ESG & RegTech",
  "Supply-Chain Intelligence",
  "Governance & Trust",
  "DiginexAI Horizon",
] as const;

export type ArchiveCategory = (typeof ARCHIVE_CATEGORIES)[number];

export interface ResearchArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: ArchiveCategory;
  readTime: string;
  updatedAt: string;
  author: string;
  reviewer: string;
  engineSlug: EngineSlug;
  executiveBrief: {
    whatChanged: string;
    whyItMatters: string;
    whatToDo: string;
  };
  roleNotes: {
    General: string;
    CEO: string;
    CMO: string;
    CTO: string;
    "CSO / CFO": string;
  };
  sections: { heading: string; body: string }[];
}

export const RESEARCH_ARTICLES: ResearchArticle[] = [
  {
    slug: "why-your-marketing-stack-cannot-see-its-own-bottlenecks",
    title: "Why Your Marketing Stack Cannot See Its Own Bottlenecks",
    subtitle: "Connecting brand positioning, conversion paths, and revenue attribution into one measurable system.",
    category: "Growth Intelligence",
    readTime: "6 min read",
    updatedAt: "Reviewed Q4 2026",
    author: "DiginexAI Growth Strategy",
    reviewer: "Editorial & Strategy Review",
    engineSlug: "growth",
    executiveBrief: {
      whatChanged: "Acquisition channels multiplied while attribution and conversion telemetry stayed fragmented.",
      whyItMatters: "Teams optimise clicks and impressions without seeing where qualified demand actually stalls.",
      whatToDo: "Audit the end-to-end journey from search/AI discovery through qualification and CRM handoff.",
    },
    roleNotes: {
      General: "Treat marketing, website UX, and CRM routing as one connected pipeline.",
      CEO: "Focus spend on measurable pipeline contribution rather than channel vanity metrics.",
      CMO: "Unify SEO, paid acquisition, and landing conversion around shared attribution definitions.",
      CTO: "Instrument clean event schemas between web forms, analytics, and CRM.",
      "CSO / CFO": "Require transparent CAC and payback visibility before scaling campaign budgets.",
    },
    sections: [
      {
        heading: "Disconnected tools hide conversion friction",
        body: "When SEO, paid media, and web design operate in separate silos, every handoff leaks context. Visitors arrive with clear intent and hit generic forms or slow qualification loops.",
      },
      {
        heading: "Building a connected growth telemetry layer",
        body: "By linking search visibility, page engagement, and downstream sales milestones, leaders can see exactly where demand is created and where it is lost.",
      },
    ],
  },
  {
    slug: "aeo-and-geo-building-brand-authority-for-ai-search",
    title: "AEO and GEO: Building Brand Authority for AI Search",
    subtitle: "How structured clarity, verifiable proof, and technical architecture help AI systems understand your business.",
    category: "Search, AEO & GEO",
    readTime: "7 min read",
    updatedAt: "Reviewed Q4 2026",
    author: "DiginexAI Search Architecture",
    reviewer: "Editorial & Strategy Review",
    engineSlug: "growth",
    executiveBrief: {
      whatChanged: "Buyers increasingly discover vendors through AI answer engines alongside traditional search.",
      whyItMatters: "Vague jargon and unverified claims reduce trust and make offerings invisible to answer synthesis.",
      whatToDo: "Publish clear service definitions, answer-first copy, and truthful structured data.",
    },
    roleNotes: {
      General: "Clarity and evidence outperform keyword stuffing in both human and AI discovery.",
      CEO: "Ensure your core value proposition can be summarised accurately in one sentence.",
      CMO: "Structure research hubs around real buyer questions with explicit methodology.",
      CTO: "Maintain clean semantic HTML, canonical URLs, and schema aligned with visible content.",
      "CSO / CFO": "Verify that all public claims and ESG statements are backed by auditable sources.",
    },
    sections: [
      {
        heading: "From keyword density to entity clarity",
        body: "Modern search and AI retrieval systems evaluate whether an organisation clearly defines what it does, who it serves, and what evidence supports its claims.",
      },
      {
        heading: "Ethical boundaries in AEO and GEO",
        body: "AEO and GEO improve discoverability signals; they never guarantee third-party AI citations. Long-term authority comes from accurate, useful research.",
      },
    ],
  },
  {
    slug: "the-90-day-ai-automation-roadmap-for-operations-teams",
    title: "The 90-Day AI Automation Roadmap for Operations Teams",
    subtitle: "Moving from manual queues to governed workflows with measurable operational impact.",
    category: "Workflow Automation",
    readTime: "8 min read",
    updatedAt: "Reviewed Q4 2026",
    author: "DiginexAI Systems Engineering",
    reviewer: "Engineering Architecture Review",
    engineSlug: "engineering",
    executiveBrief: {
      whatChanged: "Off-the-shelf copilots rarely fit multi-step internal processes with approval rules.",
      whyItMatters: "Unstructured automation creates silent failures and compliance risk.",
      whatToDo: "Start with one high-cost bottleneck, define human approval gates, and ship in 30-day increments.",
    },
    roleNotes: {
      General: "Target repetitive triage and routing bottlenecks first before complex autonomous loops.",
      CEO: "Demand measurable cycle-time and error-rate baselines before funding broad rollouts.",
      CMO: "Connect inbound qualification workflows directly to sales readiness.",
      CTO: "Enforce least-privilege API scopes, deterministic retries, and audit logging.",
      "CSO / CFO": "Verify human sign-off gates exist for financial, legal, or regulated actions.",
    },
    sections: [
      {
        heading: "Phase 1: Baseline and bottleneck selection",
        body: "Map the exact triggers, inputs, exceptions, and manual handoffs of a single operational queue before writing orchestration code.",
      },
      {
        heading: "Phase 2: Governed execution and observability",
        body: "Every automated action should emit an inspectable audit event and provide a clean human override path.",
      },
    ],
  },
  {
    slug: "what-a-governed-ai-workflow-actually-looks-like",
    title: "What a Governed AI Workflow Actually Looks Like",
    subtitle: "Trigger, inputs, decision logic, human approval gates, action, and audit trail.",
    category: "Governance & Trust",
    readTime: "6 min read",
    updatedAt: "Reviewed Q4 2026",
    author: "DiginexAI Trust & Architecture",
    reviewer: "Security & Governance Review",
    engineSlug: "engineering",
    executiveBrief: {
      whatChanged: "Enterprise buyers now require explainability and override controls before deploying AI workflows.",
      whyItMatters: "Black-box automation breaks down when auditors or operators need to trace a decision.",
      whatToDo: "Design explicit state transitions and immutable audit logs into every workflow.",
    },
    roleNotes: {
      General: "Governance is an architectural feature, not an afterthought.",
      CEO: "Protect brand trust by keeping humans accountable for high-impact decisions.",
      CMO: "Ensure customer-facing assistants cite verified sources only.",
      CTO: "Separate probabilistic synthesis from deterministic validation and execution.",
      "CSO / CFO": "Require traceable evidence retention for every regulated workflow.",
    },
    sections: [
      {
        heading: "Separating synthesis from execution",
        body: "AI models can classify, draft, and summarise—but deterministic rules and role-based permissions must govern what actually mutates production systems.",
      },
    ],
  },
  {
    slug: "from-esg-spreadsheets-to-audit-ready-intelligence",
    title: "From ESG Spreadsheets to Audit-Ready Intelligence",
    subtitle: "Structuring sustainability disclosures with traceable data lineage and review controls.",
    category: "ESG & RegTech",
    readTime: "7 min read",
    updatedAt: "Reviewed Q4 2026",
    author: "DiginexAI ESG & RegTech",
    reviewer: "Subject Matter Review",
    engineSlug: "esg-regtech",
    executiveBrief: {
      whatChanged: "Sustainability reporting expectations require verifiable source lineage rather than manual spreadsheet rollups.",
      whyItMatters: "Fragmented spreadsheets introduce version drift, missing evidence, and costly audit delays.",
      whatToDo: "Establish a governed data journey from source capture through validation, review, and retention.",
    },
    roleNotes: {
      General: "Replace ad-hoc spreadsheet collection with structured validation and approval workflows.",
      CEO: "Turn compliance readiness into reliable strategic visibility for stakeholders.",
      CMO: "Avoid unverified sustainability claims in external brand communications.",
      CTO: "Implement versioned data pipelines and role-based access controls.",
      "CSO / CFO": "Maintain complete evidence trails alongside qualified external assurance advisers.",
    },
    sections: [
      {
        heading: "Why spreadsheet-based ESG breaks at scale",
        body: "Manual email collection across subsidiaries and suppliers creates unverified numbers with no audit trail.",
      },
    ],
  },
  {
    slug: "carbon-data-is-not-a-carbon-strategy",
    title: "Carbon Data Is Not a Carbon Strategy",
    subtitle: "Moving from static emissions inventories to actionable decarbonisation modelling.",
    category: "ESG & RegTech",
    readTime: "5 min read",
    updatedAt: "Reviewed Q4 2026",
    author: "DiginexAI ESG & RegTech",
    reviewer: "Subject Matter Review",
    engineSlug: "esg-regtech",
    executiveBrief: {
      whatChanged: "Collecting emissions numbers once a year no longer satisfies leadership or capital allocators.",
      whyItMatters: "Without scenario modelling and operational ownership, carbon data stays disconnected from decisions.",
      whatToDo: "Link emissions baselines to operational levers, supplier engagement, and capital planning.",
    },
    roleNotes: {
      General: "Use carbon data to guide operational and procurement trade-offs.",
      CEO: "Align transition targets with capital allocation and business growth.",
      CMO: "Communicate verified progress rather than broad net-zero slogans.",
      CTO: "Integrate operational telemetry so baselines update continuously.",
      "CSO / CFO": "Model financial and transition risk alongside emissions scenarios.",
    },
    sections: [
      {
        heading: "From retrospective counting to decision support",
        body: "Effective carbon intelligence connects operational activity data to practical reduction levers and governance milestones.",
      },
    ],
  },
  {
    slug: "how-to-build-a-custom-saas-product-without-building-another-silo",
    title: "How to Build a Custom SaaS Product Without Building Another Silo",
    subtitle: "Designing vertical platforms and portals that integrate cleanly with your existing core.",
    category: "AI Product Engineering",
    readTime: "6 min read",
    updatedAt: "Reviewed Q4 2026",
    author: "DiginexAI Product Engineering",
    reviewer: "Engineering Architecture Review",
    engineSlug: "engineering",
    executiveBrief: {
      whatChanged: "Custom internal tools often become isolated islands that duplicate customer and operational data.",
      whyItMatters: "Siloed software slows down teams and increases maintenance overhead.",
      whatToDo: "Design clean API boundaries, shared identity, and observable event streams from day one.",
    },
    roleNotes: {
      General: "Build custom software around clear domain boundaries and existing systems of record.",
      CEO: "Ensure new software assets compound operational leverage.",
      CMO: "Connect customer portals directly to lifecycle engagement.",
      CTO: "Prioritise clean contracts, testability, and zero-trust access.",
      "CSO / CFO": "Avoid redundant SaaS licensing and fragmented data governance.",
    },
    sections: [
      {
        heading: "Clean boundaries over monolithic rewrites",
        body: "Modern custom portals should wrap and orchestrate core systems rather than trapping data in yet another database.",
      },
    ],
  },
  {
    slug: "the-human-approval-gate-where-ai-should-stop-and-teams-should-decide",
    title: "The Human Approval Gate: Where AI Should Stop and Teams Should Decide",
    subtitle: "Designing practical checkpoints that balance speed with accountability.",
    category: "Governance & Trust",
    readTime: "5 min read",
    updatedAt: "Reviewed Q4 2026",
    author: "DiginexAI Trust & Architecture",
    reviewer: "Security & Governance Review",
    engineSlug: "engineering",
    executiveBrief: {
      whatChanged: "Teams are discovering that full autonomy is rarely desirable for high-stakes decisions.",
      whyItMatters: "Clear human checkpoints prevent costly errors while still capturing 80% of the speed gain.",
      whatToDo: "Classify workflow actions by risk tier and place approval gates before irreversible commitments.",
    },
    roleNotes: {
      General: "Automate preparation and routing; keep humans in control of final commitments.",
      CEO: "Define explicit risk thresholds for automated vs human-approved decisions.",
      CMO: "Keep human editorial review on brand-critical messaging.",
      CTO: "Implement pause-and-resume workflow states with clear audit attribution.",
      "CSO / CFO": "Enforce dual control on regulated disclosures and financial actions.",
    },
    sections: [
      {
        heading: "Risk-tiered automation",
        body: "Low-risk classification and routing can run continuously; external communications, financial approvals, and compliance filings pause for human review.",
      },
    ],
  },
  {
    slug: "supply-chain-risk-mapping-from-reactive-reporting-to-continuous-visibility",
    title: "Supply-Chain Risk Mapping: From Reactive Reporting to Continuous Visibility",
    subtitle: "Structuring supplier due diligence and human-rights risk signals into repeatable workflows.",
    category: "Supply-Chain Intelligence",
    readTime: "7 min read",
    updatedAt: "Reviewed Q4 2026",
    author: "DiginexAI ESG & RegTech",
    reviewer: "Subject Matter Review",
    engineSlug: "esg-regtech",
    executiveBrief: {
      whatChanged: "Global supply chains face heightened regulatory and human-rights due-diligence scrutiny.",
      whyItMatters: "Annual supplier questionnaires miss emerging tier-2 and tier-3 operational risks.",
      whatToDo: "Combine structured supplier onboarding, risk scoring, and documented remediation workflows.",
    },
    roleNotes: {
      General: "Turn due diligence into a continuous, documented operational rhythm.",
      CEO: "Protect enterprise resilience and brand reputation across global tiers.",
      CMO: "Back ethical sourcing statements with verifiable due-diligence records.",
      CTO: "Connect supplier portals with structured risk-flagging pipelines.",
      "CSO / CFO": "Track remediation progress and evidence retention across supplier cohorts.",
    },
    sections: [
      {
        heading: "Continuous visibility across supplier tiers",
        body: "Effective supply-chain intelligence pairs structured supplier data with clear escalation and remediation ownership.",
      },
    ],
  },
  {
    slug: "growth-automation-and-governance-should-not-be-three-separate-projects",
    title: "Growth, Automation, and Governance Should Not Be Three Separate Projects",
    subtitle: "Why connecting the front end, operational core, and trust layer compounds business value.",
    category: "DiginexAI Horizon",
    readTime: "6 min read",
    updatedAt: "Reviewed Q4 2026",
    author: "DiginexAI Strategy",
    reviewer: "Executive Editorial Review",
    engineSlug: "growth",
    executiveBrief: {
      whatChanged: "Organisations often hire separate agencies for marketing, software, and compliance.",
      whyItMatters: "Siloed vendors create disconnected data, duplicated effort, and slower execution.",
      whatToDo: "Adopt one connected operating model across demand, operations, and governance.",
    },
    roleNotes: {
      General: "Every front-end improvement should flow cleanly into governed operations.",
      CEO: "Eliminate vendor fragmentation with one accountable architecture.",
      CMO: "Connect demand generation directly to operational delivery capacity.",
      CTO: "Use shared data contracts across marketing, product, and compliance.",
      "CSO / CFO": "Ensure growth and automation scale within governed risk boundaries.",
    },
    sections: [
      {
        heading: "Compounding value across three engines",
        body: "When brand authority, automated workflows, and governed data share one architecture, every improvement strengthens the entire business.",
      },
    ],
  },
];

export interface CaseStudyItem {
  slug: string;
  title: string;
  engine: string;
  engineSlug: EngineSlug;
  publishStatus: "Illustrative" | "Anonymised Approved";
  problem: string;
  scope: string[];
  outcome: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "b2b-demand-and-attribution-unification",
    title: "Unifying Brand, Search Visibility & Lead Routing",
    engine: "Growth Engine",
    engineSlug: "growth",
    publishStatus: "Illustrative",
    problem:
      "Fragmented campaigns, unclear search/AI visibility, and manual lead handoffs delayed sales response.",
    scope: [
      "Search & AEO/GEO architecture",
      "Conversion-focused web rebuild",
      "Automated CRM qualification routing",
    ],
    outcome:
      "Illustrative engagement pattern: clearer pipeline attribution and faster qualified response workflows.",
  },
  {
    slug: "governed-operations-and-document-triage",
    title: "Automated Operational Triage with Human Approval Gates",
    engine: "AI & Software Engineering",
    engineSlug: "engineering",
    publishStatus: "Illustrative",
    problem:
      "High-volume document verification and internal service requests created multi-day operational queues.",
    scope: [
      "Custom internal operations portal",
      "AI-assisted classification & drafting",
      "Role-based human approval checkpoints",
    ],
    outcome:
      "Illustrative engagement pattern: reduced manual queue friction while preserving full auditability.",
  },
  {
    slug: "traceable-esg-and-supplier-due-diligence",
    title: "Structured ESG Disclosure & Supplier Risk Workflow",
    engine: "ESG & RegTech Intelligence",
    engineSlug: "esg-regtech",
    publishStatus: "Illustrative",
    problem:
      "Sustainability and supplier risk data lived across disconnected spreadsheets with no version history.",
    scope: [
      "Centralised data lineage & validation",
      "Supplier due-diligence workflow",
      "Evidence retention & review controls",
    ],
    outcome:
      "Illustrative engagement pattern: audit-ready traceability supporting internal governance and external advisers.",
  },
];

export interface IndustryPlaybook {
  slug: string;
  sector: string;
  context: string;
  bottlenecks: string[];
  recommendedInterventions: string[];
  kpis: string[];
}

export const INDUSTRY_PLAYBOOKS: IndustryPlaybook[] = [
  {
    slug: "commerce-retail",
    sector: "Commerce & Retail",
    context: "High-competition digital acquisition paired with complex inventory, support, and supplier transparency.",
    bottlenecks: [
      "Rising paid acquisition costs with unclear attribution",
      "High support ticket volume on orders and returns",
      "Limited visibility into tier-2 supplier compliance",
    ],
    recommendedInterventions: [
      "Growth Engine: Technical SEO, AEO & conversion optimisation",
      "Build Engine: Governed support triage assistant & order portal",
      "Trust Engine: Supplier due-diligence & sustainability data mapping",
    ],
    kpis: ["Qualified conversion rate", "Median support resolution time", "Supplier data completeness"],
  },
  {
    slug: "hospitality",
    sector: "Hospitality",
    context: "Multi-property guest demand, concierge operations, and regional sustainability expectations.",
    bottlenecks: [
      "Disconnected booking journeys and direct-channel leakage",
      "Manual guest inquiry routing across teams",
      "Fragmented energy, water, and waste reporting across properties",
    ],
    recommendedInterventions: [
      "Growth Engine: Direct-demand search & experience architecture",
      "Build Engine: Multilingual guest-ops copilot with staff handoff",
      "Trust Engine: Property-level ESG data capture & review workflows",
    ],
    kpis: ["Direct booking share", "Staff response velocity", "Property reporting timeliness"],
  },
  {
    slug: "real-estate",
    sector: "Real Estate",
    context: "Long-cycle buyer/investor qualification, document-heavy transactions, and portfolio carbon tracking.",
    bottlenecks: [
      "Slow qualification of inbound buyer and tenant inquiries",
      "Manual KYC/document verification handoffs",
      "Inconsistent asset-level emissions and compliance tracking",
    ],
    recommendedInterventions: [
      "Growth Engine: High-trust digital showcase & investor discovery",
      "Build Engine: Client portal with governed document workflows",
      "Trust Engine: Portfolio carbon & ESG intelligence",
    ],
    kpis: ["Qualified inquiry rate", "Document turnaround time", "Asset data coverage"],
  },
  {
    slug: "b2b-operations",
    sector: "B2B Operations",
    context: "Complex multi-stakeholder sales, custom service delivery, and enterprise procurement scrutiny.",
    bottlenecks: [
      "Marketing and sales systems disconnected from delivery capacity",
      "Manual RFP, onboarding, and internal knowledge lookup",
      "Increasing buyer security and ESG due-diligence questionnaires",
    ],
    recommendedInterventions: [
      "Growth Engine: Authority content, AEO/GEO & pipeline attribution",
      "Build Engine: Custom client portals & workflow automation",
      "Trust Engine: Audit-ready governance & compliance workflows",
    ],
    kpis: ["Pipeline velocity", "Onboarding cycle time", "Audit & due-diligence readiness"],
  },
];
