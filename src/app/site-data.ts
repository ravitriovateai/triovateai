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
  | '/insights/legacy-to-cloud-guide'
  | '/insights/start-without-replacing-erp'
  | '/insights/how-to-judge-an-ai-pilot'
  | '/careers'
  | '/contact'
  | '/demo'
  | '/privacy'
  | '/terms'
  | '/cookies'
  | '/404';

export type ServiceSlug =
  | 'ai-automation'
  | 'legacy-modernisation'
  | 'senior-engineering-pods'
  | 'custom-ai-erp';

export interface RouteMeta {
  title: string;
  description: string;
  breadcrumb?: { label: string; path?: AppRoute }[];
}

export interface ServiceDetail {
  route: AppRoute;
  slug: ServiceSlug;
  priorityTag: string;
  name: string;
  shortName: string;
  h1: string;
  summary: string;
  intro: string;
  whoItHelps: string;
  typicalTimeline: string;
  engagementNote: string;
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
  targetOutcome: string;
  typicalPilot: string;
  serviceRoute: AppRoute;
  serviceLabel: string;
  interestKey: ServiceSlug;
}

export interface InsightGuide {
  slug: string;
  route: AppRoute;
  title: string;
  category: 'Modernisation' | 'AI Automation' | 'Operations';
  readingTime: string;
  publishedDate: string;
  author: string;
  summary: string;
  sections: { heading: string; body: string }[];
}

export interface HeroDiagramTab {
  slug: ServiceSlug;
  label: string;
  route: AppRoute;
  nodes: { step: string; title: string; detail: string; accent?: boolean }[];
  outcome: string;
  ctaLabel: string;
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
  modernisationDiagram: '/images/modernisation-model.svg',
  videoSrc: '/media/triovateai-intro-2min.mp4',
  videoPoster: '/media/triovateai-intro-poster.jpg',
  videoCaptions: '/media/triovateai-intro-captions-en.vtt',
  pilotDisclaimer:
    'Scenarios show typical first pilots. Outcomes are targets agreed after discovery, not guaranteed results. Client names are shared only with permission.'
};

export const INTEREST_MAP: Record<ServiceSlug, string> = {
  'ai-automation': 'AI Automation on Existing Systems',
  'legacy-modernisation': 'Legacy Modernisation & Cloud Migration',
  'senior-engineering-pods': 'Dedicated Senior Engineering Pod',
  'custom-ai-erp': 'Custom AI-ERP'
};

export const HERO_DIAGRAM_TABS: HeroDiagramTab[] = [
  {
    slug: 'ai-automation',
    label: 'AI Automation',
    route: '/services/ai-automation',
    nodes: [
      { step: '01 Inputs', title: 'Existing ERP, CRM & Email', detail: 'WhatsApp, PDFs, tickets' },
      { step: '02 TriovateAI', title: 'Grounded AI Layer', detail: 'Cited search & triage', accent: true },
      { step: '03 Control', title: 'Human Approval', detail: 'Exceptions & sign-off' },
      { step: '04 Outcome', title: 'Updated Records', detail: 'Audit log & faster cycles' }
    ],
    outcome: 'Cuts repetitive manual work across existing tools without replacing your core software.',
    ctaLabel: 'Explore AI Automation'
  },
  {
    slug: 'legacy-modernisation',
    label: 'Legacy Modernisation',
    route: '/services/legacy-modernisation',
    nodes: [
      { step: '01 Before', title: 'Ageing ERP / CRM + Excel', detail: 'On-premise code & DBs' },
      { step: '02 Transition', title: 'Phased Migration', detail: 'Parallel run & AI upgrade', accent: true },
      { step: '03 Control', title: 'Reconciliation', detail: 'Counts, checks & rollback' },
      { step: '04 After', title: 'Modern Cloud System', detail: 'Cloud APIs + AI ready' }
    ],
    outcome: 'Upgrades ageing applications and data to the cloud safely through phased parallel runs.',
    ctaLabel: 'Explore Legacy Modernisation & Cloud Migration'
  },
  {
    slug: 'senior-engineering-pods',
    label: 'Senior Pods',
    route: '/services/senior-engineering-pods',
    nodes: [
      { step: '01 Inputs', title: 'Product & IT Backlog', detail: 'Architecture & priorities' },
      { step: '02 TriovateAI', title: 'Senior Engineering Pod', detail: 'Principal architect lead', accent: true },
      { step: '03 Control', title: 'Weekly Demos & Reviews', detail: 'Direct repo commits' },
      { step: '04 Outcome', title: 'Predictable Releases', detail: '100% client IP ownership' }
    ],
    outcome: 'Adds accountable senior build capacity with agreed working-hours overlap.',
    ctaLabel: 'Explore Senior Pods'
  },
  {
    slug: 'custom-ai-erp',
    label: 'Custom AI-ERP',
    route: '/services/custom-ai-erp',
    nodes: [
      { step: '01 Inputs', title: 'Enquiries & Ledgers', detail: 'Multi-branch operations' },
      { step: '02 TriovateAI', title: 'Modular AI-ERP', detail: 'Built around your rules', accent: true },
      { step: '03 Control', title: 'Role Permissions', detail: 'Finance & staff gates' },
      { step: '04 Outcome', title: 'Unified Visibility', detail: 'Live reports & audit trail' }
    ],
    outcome: 'Replaces spreadsheet sprawl when the underlying operational process needs redesign.',
    ctaLabel: 'Explore Custom AI-ERP'
  }
];

export const ROUTE_META: Record<AppRoute, RouteMeta> = {
  '/': {
    title: 'TriovateAI | AI Automation, Legacy Modernisation & Cloud Migration',
    description: 'TriovateAI helps organisations automate repetitive work on existing systems, deliver Legacy Modernisation & Cloud Migration, add Dedicated Senior Engineering Pods, and build Custom AI-ERP.'
  },
  '/services': {
    title: 'Services | AI Automation, Legacy Modernisation & Cloud Migration — TriovateAI',
    description: 'Primary services in AI automation on existing systems and Legacy Modernisation & Cloud Migration, alongside Dedicated Senior Engineering Pods and Custom AI-ERP.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Services' }]
  },
  '/services/ai-automation': {
    title: 'AI Automation on Existing Systems | TriovateAI',
    description: 'Connect practical AI assistants to your ERP, CRM, documents, email and WhatsApp to cut repetitive work with human approval and audit logs.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Services', path: '/services' }, { label: 'AI Automation' }]
  },
  '/services/legacy-modernisation': {
    title: 'Legacy Modernisation & Cloud Migration | TriovateAI',
    description: 'Upgrade ageing ERP, CRM and custom software to modern cloud systems through phased migration, parallel runs and agreed data reconciliation.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Services', path: '/services' }, { label: 'Legacy Modernisation & Cloud Migration' }]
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
    description: 'AI automation, Legacy Modernisation & Cloud Migration and custom operational platforms tailored to real sector workflows.',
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
    description: 'Legacy Modernisation & Cloud Migration, HR queries, finance approvals, IT helpdesk and cited internal document search for multi-branch corporate offices.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Industries', path: '/industries' }, { label: 'Corporate Offices' }]
  },
  '/pilots': {
    title: 'Pilot Scenarios | Practical AI & Cloud Migration Pilots — TriovateAI',
    description: 'Explore typical first pilot scenarios covering AI automation, Legacy Modernisation & Cloud Migration, admissions, document search, approvals and helpdesks.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Pilots' }]
  },
  '/about': {
    title: 'About TriovateAI | Enterprise-Grade Delivery, Without Enterprise Delays',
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
    description: 'Plain-language guides on AI automation, Legacy Modernisation & Cloud Migration, senior engineering pods and AI-ERP.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Insights' }]
  },
  '/insights/legacy-to-cloud-guide': {
    title: 'Legacy Modernisation & Cloud Migration Without a Risky Rewrite | TriovateAI',
    description: 'How phased module upgrades, parallel runs and agreed data reconciliation reduce the risk of moving ageing systems to the cloud.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Insights', path: '/insights' }, { label: 'Legacy Modernisation & Cloud Migration' }]
  },
  '/insights/start-without-replacing-erp': {
    title: 'Where to Start with AI Without Replacing Your ERP | TriovateAI',
    description: 'How to pick one repetitive workflow, baseline current effort, add human approval rules and prove value before scaling.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Insights', path: '/insights' }, { label: 'Where to Start with AI' }]
  },
  '/insights/how-to-judge-an-ai-pilot': {
    title: 'How to Judge an AI or Modernisation Pilot | TriovateAI',
    description: 'A practical checklist for evaluating accuracy, side-by-side results, exception rates, staff adoption, auditability and IP ownership.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Insights', path: '/insights' }, { label: 'How to Judge a Pilot' }]
  },
  '/careers': {
    title: 'Careers | TriovateAI',
    description: 'Join TriovateAI to build practical AI automation, Legacy Modernisation & Cloud Migration and senior engineering solutions.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Careers' }]
  },
  '/contact': {
    title: 'Contact & Book a Discovery Call | TriovateAI',
    description: 'Book a TriovateAI discovery call to scope an AI workflow pilot, Legacy Modernisation & Cloud Migration, or senior engineering pod.',
    breadcrumb: [{ label: 'Home', path: '/' }, { label: 'Contact' }]
  },
  '/demo': {
    title: 'Try Trio Voice Assistant | TriovateAI Demo',
    description: 'Try Trio, TriovateAI\'s multilingual voice assistant, and ask about AI automation, Legacy Modernisation & Cloud Migration and senior engineering pods.',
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
    shortName: 'Legacy Modernisation & Cloud Migration',
    h1: 'Legacy Modernisation & Cloud Migration',
    summary: 'Upgrade ageing software and databases into modern cloud systems through phased migration, parallel runs and agreed data reconciliation—without risky big-bang rewrites.',
    intro: 'We use internal AI-assisted code conversion tools alongside principal architect review to upgrade ageing ERP, CRM, custom applications and databases into modern cloud systems through phased migration and parallel running.',
    whoItHelps: 'CTOs, IT heads and business leaders running ageing ERP, CRM, custom applications, or spreadsheet-heavy databases that need safe cloud upgrades.',
    typicalTimeline: 'Initial system assessment and pilot module upgrade in 3–5 weeks; phased rollout scoped after discovery.',
    engagementNote: 'Scoped after discovery',
    problems: [
      'Ageing frameworks and monolithic applications creating security, hiring and maintenance bottlenecks.',
      'Manual line-by-line rewrites that stall for quarters and risk breaking undocumented business rules.',
      'Database migrations where schema mismatches or unverified transfers threaten live operations.',
      'Older systems that cannot connect cleanly to modern cloud tools or AI workflow automation.'
    ],
    whatWeBuild: [
      'AI-assisted code conversion to modern target versions, reviewed line-by-line by senior principal architects.',
      'Cloud-based application upgrades (AWS, Azure, or GCP) with modern APIs and role-based access.',
      'Structured data migration with record counts, checksums/sample verification, exception reports and a rollback plan agreed in discovery.',
      'Side-by-side comparison testing during a parallel run to confirm the upgraded system matches current business rules.'
    ],
    exampleWorkflows: [
      { title: 'AI-Assisted Code Upgrade', desc: 'Internal conversion tools accelerate translating ageing modules into clean target-version code, followed by principal architect review.' },
      { title: 'Phased Cloud Migration & Parallel Run', desc: 'Moves one module at a time and runs the upgraded service alongside the existing system before cutover.' },
      { title: 'Reconciled Data Migration', desc: 'Transfers legacy databases to cloud targets with agreed record counts, checksum/sample verification, exception reports and rollback steps.' }
    ],
    process: [
      { step: '1. Audit & Dependency Map', desc: 'Map ageing software, spreadsheets, database schemas and business rules; select a safe pilot module.' },
      { step: '2. Pilot Module Upgrade', desc: 'Convert the pilot module to the target cloud version using internal AI-assisted tools and principal architect review.' },
      { step: '3. Parallel Run & Reconciliation', desc: 'Run old and new modules side by side; verify record counts, checksums/samples and exception reports.' },
      { step: '4. Phased Cutover', desc: 'Switch users over incrementally with a tested rollback plan and complete handover documentation.' }
    ],
    deliverables: [
      'Upgraded target-version source code committed directly to client repositories',
      'Cloud deployment setup and operational handover documentation',
      'Data reconciliation report (record counts, checksum/sample checks, exception log) and rollback plan',
      '100% client IP ownership for custom and upgraded code (subject to contract)'
    ],
    safeguards: [
      'Every AI-assisted code conversion is reviewed by senior principal architects and tested side by side against current business rules',
      'Private, isolated processing—client source code and database schemas are never used to train public AI models',
      'Phased module-by-module rollout with parallel run and a tested rollback plan agreed in discovery',
      'Full audit trail of schema mappings and data reconciliation checks'
    ],
    ctaLabel: 'Book a Discovery Call'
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
    intro: 'Migrate when the current system can be upgraded safely; rebuild with Custom AI-ERP when the process itself needs redesign. We build modular AI-assisted ERP platforms when an institution genuinely needs a clean, purpose-built system.',
    whoItHelps: 'School/college directors, hospital administrators, construction principals and multi-branch business owners outgrowing spreadsheets.',
    typicalTimeline: 'Phased rollout beginning with discovery and priority module launch; timeline confirmed after workflow review.',
    engagementNote: 'Scoped after discovery',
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
      { label: 'Routine Enquiry Load', value: 'Lower volume', note: 'Pilot goal agreed after discovery' },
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
      { label: 'BOQ & Quote Review', value: 'Faster prep', note: 'Target outcome with engineer sign-off' },
      { label: 'Approval Turnaround', value: 'Clearer routing', note: 'Pilot goal via automated PO tracking' },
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
      { label: 'Front-Desk Load', value: 'Lower volume', note: 'Pilot goal agreed after discovery' },
      { label: 'Claim Pre-Checks', value: 'Automated', note: 'Flags missing documents before TPA submission' },
      { label: 'Pharmacy Alerts', value: 'Proactive', note: 'Batch expiry and reorder tracking' }
    ]
  },
  {
    route: '/industries/corporate-offices',
    slug: 'corporate-offices',
    name: 'Corporate Offices & Enterprise Operations',
    h1: 'Legacy upgrades, HR, finance and IT workflows without inbox chasing',
    summary: 'Deliver Legacy Modernisation & Cloud Migration alongside HR queries, finance approvals, IT helpdesks and internal document search.',
    intro: 'Growing multi-branch enterprises often juggle ageing internal software alongside dozens of repetitive daily requests. TriovateAI upgrades ageing systems to the cloud and automates workflows across your existing tools.',
    pains: [
      'Ageing internal applications and on-premise databases slowing down new features and cloud integration.',
      'HR teams repeatedly answering leave policy, payroll and onboarding questions.',
      'Finance approvals and vendor purchase requests stuck in email threads.',
      'IT helpdesk teams manually triaging common access and software requests.'
    ],
    workflows: [
      'Legacy Modernisation & Cloud Migration with phased parallel runs and agreed data reconciliation',
      'Internal HR & IT policy assistant with exact document citations',
      'Automated leave, expense and vendor approval routing with escalation reminders',
      'Plain-English executive reporting across branch databases'
    ],
    modules: [
      'Legacy Modernisation & Cloud Migration',
      'HR & IT Cited Policy Helpdesk',
      'Finance & Vendor Approval Router',
      'Multi-Branch Executive Reporting Assistant'
    ],
    safeguards: [
      'Role-based access so staff only search documents they are authorised to view',
      'Principal architect review and side-by-side testing on every upgraded module',
      'Complete approval logs for finance and HR audits'
    ],
    pilotStartingPoint: 'Begin with a Legacy Modernisation & Cloud Migration pilot module, a Cited Policy Helpdesk, or a Finance Approval Router.',
    targetBenchmarks: [
      { label: 'System Modernisation', value: 'Phased & safe', note: 'Parallel run + agreed data reconciliation' },
      { label: 'Approval Cycles', value: 'Faster routing', note: 'Target outcome via automated reminders' },
      { label: 'Policy Lookups', value: 'Instant cited', note: 'Grounded in approved HR/IT handbooks' }
    ]
  }
];

export const PILOT_SCENARIOS: PilotScenario[] = [
  {
    id: 'legacy-code-cloud-migration',
    sector: 'Enterprise Ops',
    title: 'Legacy Modernisation & Cloud Migration — Pilot Module',
    problem: 'An ageing enterprise application runs on an outdated framework and on-premise database, blocking cloud scaling and creating high maintenance overhead.',
    workflow: 'We isolate one priority module, upgrade its code using internal AI-assisted conversion tools and architect review, and migrate its data to a cloud database with a parallel run.',
    systems: ['Ageing ERP / CRM + Excel', 'On-Premise SQL Database', 'AWS / Azure / GCP Cloud Target'],
    humanControls: 'Principal architect code review, side-by-side parallel run, agreed record counts, checksums/sample verification, exception report and rollback plan.',
    targetOutcome: 'Target outcome: faster, lower-risk cloud upgrade without a multi-quarter big-bang rewrite.',
    typicalPilot: '3–5 weeks',
    serviceRoute: '/services/legacy-modernisation',
    serviceLabel: 'Legacy Modernisation & Cloud Migration',
    interestKey: 'legacy-modernisation'
  },
  {
    id: 'admissions-whatsapp',
    sector: 'Education',
    title: 'Admissions & Fee Enquiry Assistant',
    problem: 'Admissions staff spend hours answering repeat parent questions on fees, transport routes and eligibility while missing after-hours enquiries.',
    workflow: 'A WhatsApp and web assistant answers common questions from the approved prospectus and routes scholarship or special-needs cases directly to counselors.',
    systems: ['WhatsApp Business', 'School Website', 'Prospectus PDFs', 'Admissions Sheet / ERP'],
    humanControls: 'Counselor escalation for fee waivers, exceptions and final admission confirmation.',
    targetOutcome: 'Pilot goal: lower routine front-desk enquiry handling time.',
    typicalPilot: '3–5 weeks',
    serviceRoute: '/services/ai-automation',
    serviceLabel: 'AI Automation on Existing Systems',
    interestKey: 'ai-automation'
  },
  {
    id: 'cited-knowledge-crm',
    sector: 'Enterprise Ops',
    title: 'Cited Internal Knowledge Search & CRM Sync',
    problem: 'Support and operations staff search manually across SOP PDFs, past tickets and CRM records to answer customer escalations.',
    workflow: 'Staff ask plain-language questions; the assistant returns cited answers from approved documents and drafts CRM summaries for one-click approval.',
    systems: ['Existing CRM', 'SOP & Policy PDFs', 'Ticketing System'],
    humanControls: 'Source citations shown on every answer; human review required before sending external replies.',
    targetOutcome: 'Pilot goal: faster internal lookup and consistent ticket preparation.',
    typicalPilot: '3–5 weeks',
    serviceRoute: '/services/ai-automation',
    serviceLabel: 'AI Automation on Existing Systems',
    interestKey: 'ai-automation'
  },
  {
    id: 'contractor-bill-routing',
    sector: 'Construction',
    title: 'Contractor Bill & Vendor Invoice Approval',
    problem: 'Site bills and vendor invoices arrive as PDFs and WhatsApp images, causing manual entry delays and reconciliation errors.',
    workflow: 'Extracts line items, checks against Purchase Orders and BOQ milestones, flags variances and routes for finance approval.',
    systems: ['Email / WhatsApp', 'Accounting / ERP', 'BOQ Spreadsheets'],
    humanControls: 'Mandatory project manager and finance sign-off before payment release.',
    targetOutcome: 'Target outcome: faster bill verification with a complete audit trail.',
    typicalPilot: '4–5 weeks',
    serviceRoute: '/services/ai-automation',
    serviceLabel: 'AI Automation on Existing Systems',
    interestKey: 'ai-automation'
  },
  {
    id: 'patient-tpa-precheck',
    sector: 'Healthcare',
    title: 'Patient Enquiry & Insurance / TPA Pre-Check',
    problem: 'Front-desk queues back up with appointment questions while insurance claims face rework due to missing documents.',
    workflow: 'Routes operational patient enquiries and runs an automated document completeness check prior to TPA submission.',
    systems: ['Hospital Management System', 'Appointment Desk', 'Billing Documents'],
    humanControls: 'No automated medical advice; billing officers review all flagged claim exceptions.',
    targetOutcome: 'Pilot goal: fewer preventable claim rejections and lower front-desk load.',
    typicalPilot: '4–6 weeks',
    serviceRoute: '/services/ai-automation',
    serviceLabel: 'AI Automation on Existing Systems',
    interestKey: 'ai-automation'
  },
  {
    id: 'hr-it-helpdesk',
    sector: 'Enterprise Ops',
    title: 'HR & IT Policy Helpdesk Assistant',
    problem: 'HR and IT teams repeatedly answer leave, payroll, onboarding and software access queries across email and chat.',
    workflow: 'Answers policy questions with handbook citations and logs structured IT/HR tickets for approval when action is needed.',
    systems: ['HR Policies', 'Email / Chat', 'IT Ticketing'],
    humanControls: 'Role-based document access; HR/IT approves all policy exceptions and access grants.',
    targetOutcome: 'Target outcome: faster employee response with complete ticket logs.',
    typicalPilot: '3–4 weeks',
    serviceRoute: '/services/ai-automation',
    serviceLabel: 'AI Automation on Existing Systems',
    interestKey: 'ai-automation'
  }
];

export const INSIGHT_GUIDES: InsightGuide[] = [
  {
    slug: 'legacy-to-cloud-guide',
    route: '/insights/legacy-to-cloud-guide',
    title: 'Legacy Modernisation & Cloud Migration without a risky big-bang rewrite',
    category: 'Modernisation',
    readingTime: '4 min read',
    publishedDate: 'January 2027',
    author: 'TriovateAI Team',
    summary: 'How phased module upgrades, parallel runs and agreed data reconciliation reduce the risk of moving ageing systems to the cloud.',
    sections: [
      {
        heading: '1. Decide whether to migrate or rebuild',
        body: 'Migrate when the current system can be upgraded safely; rebuild with Custom AI-ERP when the process itself needs redesign. Starting with that distinction prevents expensive rewrites of business logic that already works.'
      },
      {
        heading: '2. Upgrade one bounded module first',
        body: 'Map dependencies and isolate one self-contained module for pilot conversion. Combining internal AI-assisted conversion tools with principal architect review speeds up translation while protecting business rules.'
      },
      {
        heading: '3. Reconcile data and run in parallel before cutover',
        body: 'Agree on record counts, checksums/sample verification, an exception report and a rollback plan in discovery, then run the upgraded module side by side before switching users over.'
      }
    ]
  },
  {
    slug: 'start-without-replacing-erp',
    route: '/insights/start-without-replacing-erp',
    title: 'Where to start with AI without replacing your ERP',
    category: 'AI Automation',
    readingTime: '4 min read',
    publishedDate: 'January 2027',
    author: 'TriovateAI Team',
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
    slug: 'how-to-judge-an-ai-pilot',
    route: '/insights/how-to-judge-an-ai-pilot',
    title: 'How to judge an AI or modernisation pilot',
    category: 'Operations',
    readingTime: '4 min read',
    publishedDate: 'January 2027',
    author: 'TriovateAI Team',
    summary: 'A practical checklist for evaluating accuracy, side-by-side results, exception rates, staff adoption, auditability and IP ownership.',
    sections: [
      {
        heading: '1. Measure business outcome, not demo polish',
        body: 'A good pilot tracks time saved per task, side-by-side comparison accuracy, response speed and how often staff actually use the tool during normal working weeks.'
      },
      {
        heading: '2. Check exception rate and auditability',
        body: 'Verify that uncertain cases escalate cleanly to a human, citations point to the right source document and every action is recorded in an audit log.'
      },
      {
        heading: '3. Confirm IP ownership and scale path',
        body: 'Before expanding, confirm who owns custom code, how ongoing support works and what the next adjacent workflow or module requires.'
      }
    ]
  }
];

export const HOME_FAQS = [
  {
    q: 'Do we need to replace our ERP or CRM?',
    a: 'No. Our first approach is to connect AI workflows to the systems you already use. When an ageing codebase needs upgrading to the cloud, we modernise it incrementally rather than forcing a disruptive big-bang replacement.'
  },
  {
    q: 'When should we choose Legacy Modernisation & Cloud Migration vs. Custom AI-ERP?',
    a: 'Migrate when the current system can be upgraded safely; rebuild with Custom AI-ERP when the process itself needs redesign. For Legacy Modernisation & Cloud Migration, we use internal AI-assisted code conversion tools alongside principal architect review, parallel runs, and a data reconciliation plan (record counts, checksums/sample verification, exception report and rollback plan) agreed in discovery.'
  },
  {
    q: 'How quickly can a pilot start?',
    a: 'A focused AI automation or Legacy Modernisation & Cloud Migration pilot typically runs 3–5 weeks after discovery, subject to scope, system access and approval rules.'
  },
  {
    q: 'Who controls sensitive decisions?',
    a: 'Your team does. Sensitive actions are routed for human approval, with context, source citations where relevant and an audit log.'
  },
  {
    q: 'Who owns the custom or upgraded code?',
    a: 'Custom deliverables and upgraded target codebases are built for 100% client IP ownership, subject to the signed agreement and any third-party or open-source components.'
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
