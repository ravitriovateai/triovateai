export type AppRoute =
  | '/'
  | '/services'
  | '/services/ai-automation'
  | '/services/legacy-modernisation'
  | '/services/senior-engineering-pods'
  | '/services/custom-ai-erp'
  | '/industries'
  | '/industries/education'
  | '/industries/construction'
  | '/industries/healthcare'
  | '/industries/corporate-offices'
  | '/pilots'
  | '/about'
  | '/security'
  | '/insights'
  | '/careers'
  | '/contact'
  | '/demo'
  | '/privacy'
  | '/terms'
  | '/cookies'
  | '/404';

export interface RouteMeta {
  title: string;
  description: string;
  breadcrumb?: { label: string; path?: AppRoute }[];
}

export interface ServiceDetail {
  route: AppRoute;
  slug: 'ai-automation' | 'legacy-modernisation' | 'senior-engineering-pods' | 'custom-ai-erp';
  priorityTag: string;
  name: string;
  shortName: string;
  h1: string;
  summary: string;
  intro: string;
  whoItHelps: string;
  typicalTimeline: string;
  engagementNote: string;
  image: string;
  imageAlt: string;
  problems: string[];
  whatWeBuild: string[];
  exampleWorkflows: { title: string; desc: string }[];
  process: { step: string; desc: string }[];
  deliverables: string[];
  safeguards: string[];
  ctaLabel: string;
}

export interface IndustryDetail {
  route: AppRoute;
  slug: 'education' | 'construction' | 'healthcare' | 'corporate-offices';
  name: string;
  h1: string;
  summary: string;
  intro: string;
  image: string;
  imageAlt: string;
  pains: string[];
  workflows: string[];
  modules: string[];
  safeguards: string[];
  pilotStartingPoint: string;
  targetBenchmarks: { label: string; value: string; note: string }[];
}

export interface PilotScenario {
  id: string;
  sector: 'Enterprise Ops' | 'Education' | 'Construction' | 'Healthcare';
  title: string;
  problem: string;
  workflow: string;
  systems: string[];
  humanControls: string;
  targetBenchmark: string;
  typicalPilot: string;
}

export interface InsightGuide {
  id: string;
  title: string;
  category: 'AI Automation' | 'Modernisation' | 'Operations' | 'Engineering Pods' | 'AI-ERP';
  readingTime: string;
  publishedDate: string;
  summary: string;
  sections: { heading: string; body: string }[];
}

export const SITE_CONFIG = {
  companyName: 'TriovateAI Technologies Private Limited',
  shortName: 'TriovateAI',
  cin: 'U62011TS2026PTC225179',
  jurisdiction: 'Hyderabad, Telangana, India',
  domain: 'https://www.triovateai.com',
  email: 'contact@triovateai.com',
  careersEmail: 'careers@triovateai.com',
  phoneDisplay: '+91 83093 50392',
  phoneHref: 'tel:+918309350392',
  whatsappHref: 'https://wa.me/918309350392?text=Hello%20TriovateAI%2C%20I%20would%20like%20to%20book%20a%20discovery%20call.',
  linkedinHref: 'https://www.linkedin.com/company/triovateai-technologies-pvt-ltd',
  address: 'Plot #901, Flat #302, DSR Tranquil, Ayyappa Society Main Road, Madhapur, Hyderabad 500081, Telangana, India',
  legalLastUpdated: 'January 2027',
  ogImage: '/images/og-triovateai.jpg',
  modernisationImage: '/images/legacy-modernisation-engine.png',
  videoSrc: '/media/triovateai-intro-2min.mp4',
  videoPoster: '/media/triovateai-intro-poster.jpg',
  videoCaptions: '/media/triovateai-intro-captions-en.vtt'
};

export const ROUTE_META: Record<AppRoute, RouteMeta> = {
  '/': {
    title: 'TriovateAI | AI Automation, Legacy Cloud Modernisation & Senior Engineering Pods',
    description: 'TriovateAI helps organisations automate repetitive work on existing systems, modernise legacy applications and data to the cloud with in-house Auto-Migrate AI Engines, and add senior engineering capacity.'
  },
  '/services': {
    title: 'Services | AI Automation, Legacy Modernisation, Senior Pods & AI-ERP — TriovateAI',
    description: 'Primary services in AI automation on existing systems and AI-accelerated legacy-to-cloud modernisation & data migration, alongside senior engineering pods and custom AI-ERP.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Services' }]
  },
  '/services/ai-automation': {
    title: 'AI Automation on Existing Systems | TriovateAI',
    description: 'Connect practical AI assistants to your ERP, CRM, documents, email and WhatsApp to cut repetitive work with human approval and audit logs.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Services', path: '/services' }, { label: 'AI Automation' }]
  },
  '/services/legacy-modernisation': {
    title: 'Legacy Modernisation, Cloud Upgrades & Data Migration | TriovateAI',
    description: 'Upgrade legacy applications and databases to modern cloud architectures using TriovateAI\'s in-house Auto-Migrate / Modernize AI Engines with principal architect verification.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Services', path: '/services' }, { label: 'Legacy Modernisation' }]
  },
  '/services/senior-engineering-pods': {
    title: 'Dedicated Senior Engineering Pods | TriovateAI',
    description: 'Add senior engineers and principal architect oversight to your roadmap with transparent delivery, governance and client IP ownership.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Services', path: '/services' }, { label: 'Senior Engineering Pods' }]
  },
  '/services/custom-ai-erp': {
    title: 'Custom AI-ERP for Institutions | TriovateAI',
    description: 'Modular AI-ERP for institutions when existing software cannot support operational needs, with role permissions, ledgers, scheduling and audit logs.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Services', path: '/services' }, { label: 'Custom AI-ERP' }]
  },
  '/industries': {
    title: 'Industries | Education, Construction, Healthcare & Corporate Offices — TriovateAI',
    description: 'AI automation, legacy cloud modernisation and custom operational platforms tailored to real sector workflows.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Industries' }]
  },
  '/industries/education': {
    title: 'Education AI Automation & AI-ERP | TriovateAI',
    description: 'Admissions enquiry assistants, fee reminders, timetables, attendance and parent communication for schools, colleges and universities.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Industries', path: '/industries' }, { label: 'Education' }]
  },
  '/industries/construction': {
    title: 'Construction & Infrastructure AI Automation & AI-ERP | TriovateAI',
    description: 'Bill of Quantities (BOQ) support, site progress, contractor bills, vendor invoices and document search for construction and engineering firms.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Industries', path: '/industries' }, { label: 'Construction' }]
  },
  '/industries/healthcare': {
    title: 'Hospitals & Healthcare AI Automation & AI-ERP | TriovateAI',
    description: 'Patient enquiry handling, appointment scheduling, billing and insurance claim pre-checks with privacy and clinician review.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Industries', path: '/industries' }, { label: 'Healthcare' }]
  },
  '/industries/corporate-offices': {
    title: 'Corporate Offices & Enterprise Operations AI | TriovateAI',
    description: 'HR queries, onboarding, finance approvals, IT helpdesk, legacy upgrades and cited internal document search for multi-branch corporate offices.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Industries', path: '/industries' }, { label: 'Corporate Offices' }]
  },
  '/pilots': {
    title: 'Pilots | Illustrative AI & Modernisation Pilot Scenarios — TriovateAI',
    description: 'Explore illustrative pilot scenarios covering AI automation, legacy code & data modernisation, admissions, document search, approvals and helpdesks.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Pilots' }]
  },
  '/about': {
    title: 'About TriovateAI | Enterprise Discipline, Startup Agility',
    description: 'TriovateAI is a Hyderabad-based AI and modernisation partner led by senior principal architects.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'About' }]
  },
  '/security': {
    title: 'Security & Governance | TriovateAI',
    description: 'How TriovateAI designs AI workflows and cloud migrations with access control, human approval, source citations, audit logs and client IP ownership.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Security & Governance' }]
  },
  '/insights': {
    title: 'Insights | Practical AI & Modernisation Guides — TriovateAI',
    description: 'Plain-language guides on AI automation, legacy-to-cloud modernisation, senior engineering pods and AI-ERP.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Insights' }]
  },
  '/careers': {
    title: 'Careers | TriovateAI',
    description: 'Join TriovateAI to build practical AI automation, legacy modernisation engines and senior engineering solutions.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Careers' }]
  },
  '/contact': {
    title: 'Contact & Book a Discovery Call | TriovateAI',
    description: 'Book a TriovateAI discovery call to scope an AI workflow pilot, legacy-to-cloud modernisation, or senior engineering pod.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Contact' }]
  },
  '/demo': {
    title: 'Try Trio Voice Assistant | TriovateAI Demo',
    description: 'Try Trio, TriovateAI\'s multilingual voice assistant, and ask about AI automation, legacy modernisation and senior engineering pods.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Try Trio Demo' }]
  },
  '/privacy': {
    title: 'Privacy Policy | TriovateAI',
    description: 'How TriovateAI Technologies Private Limited collects, uses and protects personal information.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Privacy Policy' }]
  },
  '/terms': {
    title: 'Terms of Use | TriovateAI',
    description: 'Terms governing use of the TriovateAI website and demo tools.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Terms of Use' }]
  },
  '/cookies': {
    title: 'Cookie & Data Notice | TriovateAI',
    description: 'Information on cookies, consent preferences, form data and microphone permissions on triovateai.com.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Cookie & Data Notice' }]
  },
  '/404': {
    title: 'Page Not Found | TriovateAI',
    description: 'The requested page could not be found on TriovateAI.'
  }
};

// Ordered strictly by service priority:
// 1. AI Automation (Primary)
// 2. Legacy Modernisation & Cloud Migration (Primary)
// 3. Senior Engineering Pods (Delivery Capacity)
// 4. Custom AI-ERP (Least priority / Optional Platform)
export const SERVICES_DATA: ServiceDetail[] = [
  {
    route: '/services/ai-automation',
    slug: 'ai-automation',
    priorityTag: 'Primary service',
    name: 'AI Automation on Existing Systems',
    shortName: 'AI Automation',
    h1: 'Reduce manual work without replacing your core software',
    summary: 'Connect practical AI assistants to your ERP, CRM, documents, email and WhatsApp. Your team reviews exceptions; routine work moves with citations and audit logs.',
    intro: 'We connect AI assistants directly to the Enterprise Resource Planning (ERP), Customer Relationship Management (CRM), databases, documents, email and WhatsApp your team already relies on.',
    whoItHelps: 'Operations heads, finance teams, support leads and institution administrators losing hours each week to copy-pasting and repeat enquiries.',
    typicalTimeline: 'Typical pilot in 3–5 weeks, subject to scope, system access and approval rules.',
    engagementNote: 'Scoped after discovery',
    image: '/images/dashboard-ai-automation.webp',
    imageAlt: 'Illustrative AI automation dashboard with enquiry queue, document citations and approval tasks',
    problems: [
      'Staff repeatedly answering the same fee, policy, or status questions across email, phone and WhatsApp.',
      'Manual re-entry of data from PDFs, invoices and forms into ERP or CRM screens.',
      'Important answers buried inside long policy manuals, contracts and past tickets.',
      'Approvals stuck in inbox threads with no clear status or audit history.'
    ],
    whatWeBuild: [
      'Enquiry assistants for WhatsApp, web and internal helpdesks.',
      'Private document search that shows exact source citations for every answer.',
      'Invoice, bill and form extraction routed into approval queues.',
      'Automated CRM/ERP record updates with exception-only human review.'
    ],
    exampleWorkflows: [
      { title: 'Enquiry & Triage Assistant', desc: 'Answers routine questions using approved documents and escalates sensitive or complex cases to staff.' },
      { title: 'Cited Document Search', desc: 'Staff ask plain-language questions across manuals, policies and past records and verify answers via source links.' },
      { title: 'Document-to-Approval Routing', desc: 'Reads incoming PDFs or emails, checks completeness, routes for human sign-off and logs every action.' }
    ],
    process: [
      { step: '1. Discover', desc: 'Map one repetitive workflow, connected tools, data readiness and approval rules.' },
      { step: '2. Pilot', desc: 'Build a focused pilot with agreed baseline metrics and human checkpoints.' },
      { step: '3. Integrate', desc: 'Connect via secure APIs or connectors without disrupting your core software.' },
      { step: '4. Govern & Scale', desc: 'Monitor exception rates, audit logs and expand to adjacent workflows.' }
    ],
    deliverables: [
      'Working workflow automation integrated with agreed existing systems',
      'Human-in-the-loop approval rules and exception queue',
      'Source citation view (where document search applies) and audit trail',
      'Handover documentation, team walkthrough and 100% client IP ownership (subject to contract)'
    ],
    safeguards: [
      'Least-privilege access to existing databases and APIs',
      'Mandatory human approval before sensitive updates or external communications',
      'Source citations to reduce unverified AI outputs',
      'Full action audit logs for management review'
    ],
    ctaLabel: 'Book a Discovery Call'
  },
  {
    route: '/services/legacy-modernisation',
    slug: 'legacy-modernisation',
    priorityTag: 'Primary service',
    name: 'Legacy Modernisation & Cloud Migration',
    shortName: 'Legacy Modernisation',
    h1: 'Modernise legacy code and data to the cloud—accelerated by our Auto-Migrate AI Engines',
    summary: 'Upgrade ageing monoliths, outdated frameworks and legacy databases into modern cloud-native target versions using our in-house Auto-Migrate / Modernize AI Engines and principal architect verification.',
    intro: 'When legacy applications become costly to maintain, hard to hire for, or unable to scale in the cloud, TriovateAI combines our in-house built Auto-Migrate / Modernize AI Engines with senior architect oversight to automatically convert legacy codebases into clean target-version code and execute low-risk data migrations.',
    whoItHelps: 'CTOs, VP Engineering and IT heads running older enterprise applications, monolithic codebases, or on-premise databases that need cloud-native upgrades without multi-year rewrite risk.',
    typicalTimeline: 'Initial codebase assessment & pilot module conversion in 3–5 weeks; phased full rollout scoped after discovery.',
    engagementNote: 'Scoped after discovery',
    image: '/images/legacy-modernisation-engine.png',
    imageAlt: 'TriovateAI Auto-Migrate AI Engine architecture showing legacy systems and data converting into modern cloud target code and cloud databases with architect verification',
    problems: [
      'End-of-life frameworks, older Java/.NET/PHP/AngularJS stacks, or monolithic applications creating security and maintenance bottlenecks.',
      'Manual line-by-line rewrites that stall for quarters, exceed budget, and break undocumented business logic.',
      'High-risk database migrations where schema mismatches, downtime, or data loss threaten live operations.',
      'Legacy systems that cannot expose clean APIs for cloud scaling or modern AI workflows.'
    ],
    whatWeBuild: [
      'Automated legacy-to-target code conversion powered by our in-house Auto-Migrate / Modernize AI Engines.',
      'Cloud-based application upgrades (AWS, Azure, or GCP) with containerised microservices and modern APIs.',
      'End-to-end database schema modernisation, ETL pipelines, and zero-loss data migrations with automated reconciliation.',
      'Automated regression and parity test suites to verify that modernised modules match legacy business rules.'
    ],
    exampleWorkflows: [
      { title: 'AI-Assisted Code Conversion', desc: 'Our Auto-Migrate AI Engine parses legacy modules, maps dependencies and generates clean target-version code for principal architect review.' },
      { title: 'Legacy-to-Cloud Re-Architecture', desc: 'Decouples tightly coupled monoliths into cloud-ready services with CI/CD pipelines, observability and modern security controls.' },
      { title: 'Governed Data Migration', desc: 'Migrates legacy relational or flat-file databases to modern cloud databases with row-level validation, checksum reconciliation and rollback plans.' }
    ],
    process: [
      { step: '1. Audit & Dependency Map', desc: 'Scan legacy codebase, database schemas and business-critical dependencies; select a low-risk pilot module.' },
      { step: '2. Auto-Migrate Pilot', desc: 'Run our in-house Auto-Migrate / Modernize AI Engine to convert the pilot module to the target version, followed by architect review.' },
      { step: '3. Parity & Data Validation', desc: 'Execute automated functional parity tests and trial data migration checks against agreed baselines.' },
      { step: '4. Phased Cloud Cutover', desc: 'Roll out modernised services incrementally into your cloud environment with full rollback safeguards and documentation.' }
    ],
    deliverables: [
      'Modernised target-version source code committed directly to client repositories',
      'Validated cloud deployment architecture and Infrastructure-as-Code templates',
      'Reconciled data migration scripts, validation reports and cutover runbook',
      'Automated parity test suite and 100% client IP ownership (subject to contract)'
    ],
    safeguards: [
      'Every AI-converted module is reviewed by senior principal architects and validated against automated parity tests',
      'Private, isolated processing—client source code and database schemas are never used to train public AI models',
      'Phased strangler-fig rollout and tested rollback plans to protect live operations',
      'Full audit trail of schema mappings and data reconciliation checks'
    ],
    ctaLabel: 'Book a Modernisation Review'
  },
  {
    route: '/services/senior-engineering-pods',
    slug: 'senior-engineering-pods',
    priorityTag: 'Delivery capacity',
    name: 'Dedicated Senior Engineering Pods',
    shortName: 'Senior Pods',
    h1: 'Senior engineering capacity, with clear accountability',
    summary: 'Add senior engineers with principal architect oversight, clear delivery cadence and direct accountability for product, modernisation and AI roadmaps.',
    intro: 'A TriovateAI pod pairs experienced software, cloud and AI engineers with direct principal architect oversight, transparent sprint governance and business-first communication.',
    whoItHelps: 'CTOs, product leaders and enterprise IT managers who need senior build capacity without long hiring cycles or junior-heavy agency layers.',
    typicalTimeline: 'Discovery, pod design and onboarding plan agreed based on role availability and system access.',
    engagementNote: 'Scoped after discovery',
    image: '/images/dashboard-senior-pod-delivery.webp',
    imageAlt: 'Illustrative senior engineering pod delivery dashboard with roadmap, reviews and release status',
    problems: [
      'Critical product, cloud, or automation roadmaps stalled by slow senior hiring.',
      'Traditional outsourcing teams staffed with junior developers requiring heavy rework.',
      'Poor overlap with US, UK, or global leadership teams causing multi-day delays.',
      'Unclear code ownership, weak architecture reviews and missing documentation.'
    ],
    whatWeBuild: [
      'AI workflow layers, document search systems and internal copilots.',
      'Modern web platforms and SaaS applications (React, Angular, Next.js, Node.js, Python).',
      'Data pipelines, Master Data Management (MDM) integrations and cloud APIs.',
      'Enterprise CRM/ERP extensions and automated testing pipelines.'
    ],
    exampleWorkflows: [
      { title: 'Embedded Feature Pod', desc: 'Joins your Jira, GitHub and standups with agreed daily working overlap and weekly architecture reviews.' },
      { title: 'AI & Cloud Acceleration Squad', desc: 'Dedicated pod focused on shipping internal AI tools and cloud upgrades alongside your core engineering team.' },
      { title: 'Fixed-Scope Milestone Delivery', desc: 'Defined deliverables with written scope, acceptance criteria and principal architect sign-off.' }
    ],
    process: [
      { step: '1. Scope & Role Fit', desc: 'Align on technical stack, roadmap priorities, overlap hours and governance.' },
      { step: '2. Onboarding Plan', desc: 'Provision repo access, security policies and first sprint milestones.' },
      { step: '3. Governed Delivery', desc: 'Weekly demos, principal architect code reviews and transparent progress tracking.' },
      { step: '4. Clean Handover', desc: 'Complete documentation, knowledge transfer and 100% client IP assignment per contract.' }
    ],
    deliverables: [
      'Dedicated senior engineering capacity aligned to your backlog',
      'Principal architect design and code review oversight',
      'Agreed working-hours overlap for India, US, UK, or EMEA teams',
      'Full repository ownership and documentation'
    ],
    safeguards: [
      'Code committed directly into client-owned repositories',
      'Signed Non-Disclosure Agreement (NDA) and role-based access control',
      'No use of client code or data to train external models',
      'Clear escalation path to principal leadership'
    ],
    ctaLabel: 'Book a Discovery Call'
  },
  {
    route: '/services/custom-ai-erp',
    slug: 'custom-ai-erp',
    priorityTag: 'Optional platform',
    name: 'Custom AI-ERP for Institutions',
    shortName: 'Custom AI-ERP',
    h1: 'Purpose-built AI-ERP when existing software can no longer keep up',
    summary: 'Offered as a phased option when disconnected spreadsheets or legacy tools cannot support your rules—one governed platform for enquiries, ledgers, scheduling and approvals.',
    intro: 'While our primary focus is automating and modernising the systems you already run, we also build modular AI-assisted ERP platforms when an institution genuinely needs a clean, purpose-built system.',
    whoItHelps: 'School/college directors, hospital administrators, construction principals and multi-branch business owners outgrowing spreadsheets.',
    typicalTimeline: 'Phased rollout beginning with discovery and priority module launch; timeline confirmed after workflow review.',
    engagementNote: 'Scoped after discovery',
    image: '/images/dashboard-custom-ai-erp.webp',
    imageAlt: 'Illustrative custom AI-ERP dashboard with ledgers, scheduling, approvals and reports',
    problems: [
      'Admissions, billing, attendance and approvals scattered across spreadsheets and chat groups.',
      'Off-the-shelf ERPs that force teams into rigid workflows or carry unused module bloat.',
      'Delayed management visibility across multiple campuses, project sites, or branches.',
      'Manual follow-ups for fees, vendor bills, or compliance documents.'
    ],
    whatWeBuild: [
      '24/7 enquiry and status assistants connected to official institutional records.',
      'Fee, billing, purchase order and subcontractor ledgers with reconciliation checks.',
      'Smart scheduling, attendance, inventory and multi-branch dashboards.',
      'Plain-English management reporting grounded strictly in your live database.'
    ],
    exampleWorkflows: [
      { title: 'Unified Campus Operations', desc: 'Connects admissions enquiries, fee reminders, timetables and parent updates in one governed portal.' },
      { title: 'Project & Site Control', desc: 'Links Bill of Quantities (BOQ), material logs, contractor bills and budget variance alerts.' },
      { title: 'Multi-Branch Executive View', desc: 'Leaders ask plain-language questions on branch collections, approvals, or pending tasks with audit trails.' }
    ],
    process: [
      { step: '1. Workflow Discovery', desc: 'Map roles, approval hierarchies, ledgers and reporting needs.' },
      { step: '2. Phased Architecture', desc: 'Prioritise high-impact modules first so staff adopt smoothly.' },
      { step: '3. Data Migration & Training', desc: 'Clean import of existing records paired with hands-on staff training.' },
      { step: '4. Ongoing Governance', desc: 'Role permissions, backups, audit logs and continuous module refinement.' }
    ],
    deliverables: [
      'Custom web-based AI-ERP tailored to your operational rules',
      'Role-based access controls and full approval audit logs',
      'Data migration plan and staff onboarding guides',
      'Client IP ownership for custom modules, subject to contract'
    ],
    safeguards: [
      'Strict role separation between front-desk, finance and leadership views',
      'Human approval gates for financial entries, fee waivers and sensitive notices',
      'Structured audit logs for every edit and approval',
      'Privacy-first data handling aligned to institutional requirements'
    ],
    ctaLabel: 'Book a Discovery Call'
  }
];

export const INDUSTRIES_DATA: IndustryDetail[] = [
  {
    route: '/industries/education',
    slug: 'education',
    name: 'Education',
    h1: 'Admissions, fees and campus operations with less manual follow-up',
    summary: 'Automate admission enquiries, fee reminders, timetables and parent communication while keeping staff in control.',
    intro: 'Schools, colleges and universities handle thousands of repeat parent and student queries every term. TriovateAI reduces administrative overload while keeping counselors and principals in full control.',
    image: '/images/industry-education.webp',
    imageAlt: 'Illustrative education operations dashboard for admissions, fees, timetable and parent enquiries',
    pains: [
      'Admissions teams answering repetitive fee, transport and eligibility questions across phone and WhatsApp.',
      'Manual fee reconciliation and delayed reminders across academic terms.',
      'Time-consuming faculty timetable creation and substitution adjustments.',
      'Fragmented communication across multiple campuses, hostels and transport routes.'
    ],
    workflows: [
      '24/7 WhatsApp and web admissions assistant grounded in the official prospectus',
      'Automated fee reminders, digital receipts and reconciliation flags',
      'Conflict-free faculty timetable and attendance summaries',
      'Escalation of fee waivers or sensitive student queries directly to counselors'
    ],
    modules: [
      'Admissions Enquiry Queue & Follow-Up Tracker',
      'Fee Ledger & Payment Reconciliation Dashboard',
      'Timetable, Attendance & Exam Report Module',
      'Transport, Hostel & Parent Notice Portal'
    ],
    safeguards: [
      'Strict student data privacy and role-based staff permissions',
      'Official prospectus grounding so assistants never invent fee or policy terms',
      'Mandatory counselor review for exceptions, scholarships, or sensitive cases'
    ],
    pilotStartingPoint: 'Begin with a focused 3–5 week Admissions & Fee Enquiry Assistant pilot on WhatsApp and web before expanding into additional modules.',
    targetBenchmarks: [
      { label: 'Routine Enquiry Load', value: 'Lower volume', note: 'Illustrative target benchmark, not guaranteed' },
      { label: 'Enquiry Coverage', value: 'Always-on', note: 'Automated first response with staff escalation' },
      { label: 'Fee Reconciliation', value: 'Streamlined', note: 'Automated ledger checks with finance approval' }
    ]
  },
  {
    route: '/industries/construction',
    slug: 'construction',
    name: 'Construction & Infrastructure',
    h1: 'Site, billing and document workflows with clearer control',
    summary: 'Streamline Bill of Quantities (BOQ) checks, site progress, contractor bills, vendor invoices and tender search.',
    intro: 'Construction and engineering firms lose margin when site material logs, subcontractor bills and vendor quotes sit in disconnected spreadsheets and chat threads.',
    image: '/images/industry-construction.webp',
    imageAlt: 'Illustrative construction operations dashboard for materials, site progress, bills and documents',
    pains: [
      'Slow manual preparation and vendor comparison for Bill of Quantities (BOQ) estimates.',
      'Contractor Running Account (RA) bills and vendor invoices delayed in email approvals.',
      'Limited live visibility into material consumption across multiple project sites.',
      'Hours spent searching tender documents, drawings and Goods and Services Tax (GST) or Tax Deducted at Source (TDS) support files.'
    ],
    workflows: [
      'AI-assisted BOQ takeoff and vendor quote comparison tables',
      'Contractor bill verification against milestone completion with finance approval',
      'Multi-site material inventory, equipment logs and variance alerts',
      'Cited search across tenders, contracts and compliance records'
    ],
    modules: [
      'BOQ & Vendor Quote Comparison Workspace',
      'Subcontractor Billing & Purchase Order Approvals',
      'Multi-Site Material & Equipment Inventory',
      'Budget vs. Actual Cost Variance Dashboard'
    ],
    safeguards: [
      'Multi-level human approval for purchase orders and contractor payouts',
      'Audit trail linking every bill to site progress records and supporting PDFs',
      'Role-based access separating site engineers, procurement and finance'
    ],
    pilotStartingPoint: 'Begin with a Vendor Invoice & Contractor Bill Verification pilot or Tender Document Search assistant.',
    targetBenchmarks: [
      { label: 'BOQ & Quote Review', value: 'Faster prep', note: 'Illustrative target benchmark with engineer sign-off' },
      { label: 'Approval Turnaround', value: 'Clearer routing', note: 'Target benchmark via automated PO tracking' },
      { label: 'Site Material View', value: 'Unified view', note: 'Consolidated across active project stores' }
    ]
  },
  {
    route: '/industries/healthcare',
    slug: 'healthcare',
    name: 'Hospitals & Healthcare',
    h1: 'Patient and hospital operations with privacy and human review',
    summary: 'Support patient enquiries, Outpatient/Inpatient Department (OPD/IPD) coordination, billing workflows and clinician-reviewed summaries.',
    intro: 'Hospitals and clinics require calm, reliable operational systems where patient privacy and clinician oversight are non-negotiable.',
    image: '/images/industry-healthcare.webp',
    imageAlt: 'Illustrative hospital operations dashboard for appointments, billing workflows and patient enquiries',
    pains: [
      'Front-desk staff overwhelmed by appointment scheduling, doctor availability and lab status calls.',
      'Insurance and Third Party Administrator (TPA) claims delayed by missing or mismatched documents.',
      'Manual tracking of pharmacy batch expiry dates and stock reorders.',
      'Time-consuming drafting of administrative summaries and operational reports.'
    ],
    workflows: [
      'Patient appointment and general enquiry routing (no automated medical advice)',
      'Insurance and TPA claim document completeness pre-checks before submission',
      'Pharmacy batch expiry alerts and low-stock reorder prompts',
      'Discharge summary drafting strictly for qualified clinician review and sign-off'
    ],
    modules: [
      'OPD / IPD Appointment & Queue Coordination',
      'Billing & Insurance / TPA Pre-Check Queue',
      'Pharmacy & Lab Inventory Alert Tracker',
      'Clinician-Reviewed Documentation Assistant'
    ],
    safeguards: [
      'Designed around healthcare privacy and Digital Personal Data Protection (DPDP) principles',
      'No autonomous clinical diagnosis or medical advice to patients',
      'Mandatory clinician or billing-officer review before any record is finalised'
    ],
    pilotStartingPoint: 'Begin with a Front-Desk Appointment Assistant or Insurance/TPA Document Pre-Check pilot.',
    targetBenchmarks: [
      { label: 'Front-Desk Load', value: 'Lower volume', note: 'Illustrative target benchmark, not guaranteed' },
      { label: 'Claim Pre-Checks', value: 'Automated', note: 'Flags missing documents before TPA submission' },
      { label: 'Pharmacy Alerts', value: 'Proactive', note: 'Batch expiry and reorder tracking' }
    ]
  },
  {
    route: '/industries/corporate-offices',
    slug: 'corporate-offices',
    name: 'Corporate Offices & Enterprise Operations',
    h1: 'Legacy upgrades, HR, finance and IT workflows without inbox chasing',
    summary: 'Modernise legacy enterprise apps to the cloud and automate HR queries, finance approvals, IT helpdesks and internal document search.',
    intro: 'Growing multi-branch enterprises often juggle ageing internal software alongside dozens of repetitive daily requests. TriovateAI modernises legacy stacks to the cloud and automates workflows across your existing tools.',
    image: '/images/industry-corporate-offices.webp',
    imageAlt: 'Illustrative corporate operations dashboard for HR, finance approvals and IT helpdesk workflows',
    pains: [
      'Legacy internal applications and on-premise databases slowing down new features and cloud integration.',
      'HR teams repeatedly answering leave policy, payroll and onboarding questions.',
      'Finance approvals and vendor purchase requests stuck in email threads.',
      'IT helpdesk teams manually triaging common access and software requests.'
    ],
    workflows: [
      'Auto-Migrate AI Engine code conversion and cloud database migration for legacy enterprise apps',
      'Internal HR & IT policy assistant with exact document citations',
      'Automated leave, expense and vendor approval routing with escalation reminders',
      'Plain-English executive reporting across branch databases'
    ],
    modules: [
      'Legacy-to-Cloud Code & Data Modernisation',
      'HR & IT Cited Policy Helpdesk',
      'Finance & Vendor Approval Router',
      'Multi-Branch Executive Reporting Assistant'
    ],
    safeguards: [
      'Role-based access so staff only search documents they are authorised to view',
      'Principal architect verification and parity testing on every modernised module',
      'Complete approval logs for finance and HR audits'
    ],
    pilotStartingPoint: 'Begin with a Legacy Module Auto-Migration pilot, a Cited Policy Helpdesk, or a Finance Approval Router.',
    targetBenchmarks: [
      { label: 'Code Modernisation', value: 'Accelerated', note: 'Auto-Migrate AI Engine + architect review' },
      { label: 'Approval Cycles', value: 'Faster routing', note: 'Illustrative target benchmark via automated reminders' },
      { label: 'Policy Lookups', value: 'Instant cited', note: 'Grounded in approved HR/IT handbooks' }
    ]
  }
];

export const PILOT_SCENARIOS: PilotScenario[] = [
  {
    id: 'legacy-code-cloud-migration',
    sector: 'Enterprise Ops',
    title: 'Legacy Module Auto-Migration & Cloud Data Upgrade',
    problem: 'An ageing enterprise application runs on an end-of-life framework and on-premise database, blocking cloud scaling and creating high maintenance overhead.',
    workflow: 'Our in-house Auto-Migrate AI Engine analyses dependencies, converts a priority module into clean target-version code, and migrates its schema and data to a cloud database with automated parity tests.',
    systems: ['Legacy Monolith / Older Stack', 'On-Premise SQL Database', 'AWS / Azure / GCP Cloud Target'],
    humanControls: 'Principal architect code review, automated functional parity tests, and staged cutover with rollback.',
    targetBenchmark: 'Illustrative target: significantly faster code conversion and validated data migration without multi-quarter rewrite risk.',
    typicalPilot: '3–5 weeks'
  },
  {
    id: 'admissions-whatsapp',
    sector: 'Education',
    title: 'Admissions & Fee Enquiry Assistant',
    problem: 'Admissions staff spend hours answering repeat parent questions on fees, transport routes and eligibility while missing after-hours enquiries.',
    workflow: 'A WhatsApp and web assistant answers common questions from the approved prospectus and routes scholarship or special-needs cases directly to counselors.',
    systems: ['WhatsApp Business', 'School Website', 'Prospectus PDFs', 'Admissions Sheet / ERP'],
    humanControls: 'Counselor escalation for fee waivers, exceptions and final admission confirmation.',
    targetBenchmark: 'Illustrative target: lower routine front-desk enquiry handling time (not guaranteed).',
    typicalPilot: '3–5 weeks'
  },
  {
    id: 'cited-knowledge-crm',
    sector: 'Enterprise Ops',
    title: 'Cited Internal Knowledge Search & CRM Sync',
    problem: 'Support and operations staff search manually across SOP PDFs, past tickets and CRM records to answer customer escalations.',
    workflow: 'Staff ask plain-language questions; the assistant returns cited answers from approved documents and drafts CRM summaries for one-click approval.',
    systems: ['Existing CRM', 'SOP & Policy PDFs', 'Ticketing System'],
    humanControls: 'Source citations shown on every answer; human review required before sending external replies.',
    targetBenchmark: 'Illustrative target: faster internal lookup and consistent ticket preparation.',
    typicalPilot: '3–5 weeks'
  },
  {
    id: 'contractor-bill-routing',
    sector: 'Construction',
    title: 'Contractor Bill & Vendor Invoice Approval',
    problem: 'Site bills and vendor invoices arrive as PDFs and WhatsApp images, causing manual entry delays and reconciliation errors.',
    workflow: 'Extracts line items, checks against Purchase Orders and BOQ milestones, flags variances and routes for finance approval.',
    systems: ['Email / WhatsApp', 'Accounting / ERP', 'BOQ Spreadsheets'],
    humanControls: 'Mandatory project manager and finance sign-off before payment release.',
    targetBenchmark: 'Illustrative target: faster bill verification with a complete audit trail.',
    typicalPilot: '4–5 weeks'
  },
  {
    id: 'patient-tpa-precheck',
    sector: 'Healthcare',
    title: 'Patient Enquiry & Insurance / TPA Pre-Check',
    problem: 'Front-desk queues back up with appointment questions while insurance claims face rework due to missing documents.',
    workflow: 'Routes operational patient enquiries and runs an automated document completeness check prior to TPA submission.',
    systems: ['Hospital Management System', 'Appointment Desk', 'Billing Documents'],
    humanControls: 'No automated medical advice; billing officers review all flagged claim exceptions.',
    targetBenchmark: 'Illustrative target: fewer preventable claim rejections and lower front-desk load.',
    typicalPilot: '4–6 weeks'
  },
  {
    id: 'hr-it-helpdesk',
    sector: 'Enterprise Ops',
    title: 'HR & IT Policy Helpdesk Assistant',
    problem: 'HR and IT teams repeatedly answer leave, payroll, onboarding and software access queries across email and chat.',
    workflow: 'Answers policy questions with handbook citations and logs structured IT/HR tickets for approval when action is needed.',
    systems: ['HR Policies', 'Email / Chat', 'IT Ticketing'],
    humanControls: 'Role-based document access; HR/IT approves all policy exceptions and access grants.',
    targetBenchmark: 'Illustrative target: faster employee response with complete ticket logs.',
    typicalPilot: '3–4 weeks'
  }
];

export const INSIGHT_GUIDES: InsightGuide[] = [
  {
    id: 'legacy-to-cloud-ai-engine',
    title: 'Modernising legacy code to the cloud without a risky big-bang rewrite',
    category: 'Modernisation',
    readingTime: '4 min read',
    publishedDate: 'January 2027',
    summary: 'How AI-assisted code conversion, dependency mapping and automated parity tests reduce the cost and risk of legacy-to-cloud upgrades.',
    sections: [
      {
        heading: '1. Start with a bounded module, not the entire monolith',
        body: 'Map dependencies first and isolate one self-contained module or service for pilot conversion. Proving parity on one slice removes guesswork before migrating the rest.'
      },
      {
        heading: '2. Pair Auto-Migrate AI Engines with architect verification',
        body: 'AI migration engines dramatically speed up boilerplate translation and target-version upgrades, while senior principal architects verify architecture boundaries, security and edge-case business logic.'
      },
      {
        heading: '3. Validate data migration before cutover',
        body: 'Run dry-run schema conversions, row-level checksum reconciliation and automated regression suites so production cutover is predictable and reversible.'
      }
    ]
  },
  {
    id: 'start-without-replacing-erp',
    title: 'Where to start with AI without replacing your ERP',
    category: 'AI Automation',
    readingTime: '4 min read',
    publishedDate: 'January 2027',
    summary: 'How to pick one repetitive workflow, baseline current effort, add human approval rules and prove value before scaling.',
    sections: [
      {
        heading: '1. Keep working core software intact',
        body: 'Replacing an ERP or CRM is slow, expensive and disruptive. Most repetitive bottlenecks actually sit around the edges: answering repeat enquiries, reading PDFs and copying updates between tools.'
      },
      {
        heading: '2. Choose one high-friction workflow',
        body: 'Pick a workflow that happens daily, follows clear business rules and has measurable time spent today — such as admissions enquiries, invoice verification, or internal policy lookups.'
      },
      {
        heading: '3. Design human approval and citations upfront',
        body: 'Require source citations for document answers and human sign-off for financial or sensitive actions. Measure exception rates during a focused pilot before expanding.'
      }
    ]
  },
  {
    id: 'how-to-judge-an-ai-pilot',
    title: 'How to judge an AI or modernisation pilot',
    category: 'Operations',
    readingTime: '4 min read',
    publishedDate: 'January 2027',
    summary: 'A practical checklist for evaluating accuracy, parity, exception rates, staff adoption, auditability and IP ownership.',
    sections: [
      {
        heading: 'Measure business outcome, not demo polish',
        body: 'A good pilot tracks time saved per task, code parity, response speed and how often staff actually use the tool during normal working weeks.'
      },
      {
        heading: 'Check exception rate and auditability',
        body: 'Verify that uncertain cases escalate cleanly to a human, citations point to the right source document and every action is recorded in an audit log.'
      },
      {
        heading: 'Confirm IP ownership and scale path',
        body: 'Before expanding, confirm who owns custom code, how ongoing support works and what the next adjacent workflow or module requires.'
      }
    ]
  }
];

export const HOME_FAQS = [
  {
    q: 'Do we need to replace our ERP or CRM?',
    a: 'No. Our first approach is to connect AI workflows to the systems you already use. When a legacy codebase genuinely needs upgrading to the cloud, we modernise it incrementally rather than forcing a disruptive big-bang replacement.'
  },
  {
    q: 'How does your Auto-Migrate / Modernize AI Engine work?',
    a: 'Our in-house Auto-Migrate AI Engine analyses legacy codebases and database schemas to accelerate conversion into modern target-version code. Every converted module is verified by principal architects and validated with automated parity and data reconciliation tests.'
  },
  {
    q: 'How quickly can a pilot start?',
    a: 'A focused AI automation or legacy module modernisation pilot typically runs 3–5 weeks after discovery, subject to scope, system access and approval rules.'
  },
  {
    q: 'Who controls sensitive decisions?',
    a: 'Your team does. Sensitive actions are routed for human approval, with context, source citations where relevant and an audit log.'
  },
  {
    q: 'Who owns the custom or modernised code?',
    a: 'Custom deliverables and modernised target codebases are built for 100% client IP ownership, subject to the signed agreement and any third-party or open-source components.'
  },
  {
    q: 'Can you work with our internal IT team?',
    a: 'Yes. We can lead delivery, work alongside internal teams, or provide a senior pod under agreed governance.'
  },
  {
    q: 'How is commercial scope decided?',
    a: 'Commercial terms and timelines are confirmed in writing after a short discovery call, based on workflow or codebase complexity, integrations, data readiness and security requirements.'
  },
  {
    q: 'What is Trio?',
    a: 'Trio is our multilingual voice assistant demo. It can answer questions about TriovateAI services and help you start a discovery conversation. Please do not share confidential information with the demo.'
  }
];
