import { Component, signal, computed, OnInit, AfterViewInit, ElementRef, ViewChild, OnDestroy, HostListener, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export type AppPage = 
  | 'home' 
  | 'healthcare' 
  | 'fintech' 
  | 'ecommerce' 
  | 'realestate' 
  | 'cybercrime' 
  | 'talent' 
  | 'calculator' 
  | 'contact';

interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  linkText?: string;
  targetPage?: AppPage;
}

export interface TechStackItem {
  title: string;
  subtitle: string;
  category: string;
  badgeColor: string;
  iconType: string;
}

export interface SectorMediaShowcase {
  mainImage: string;
  secondaryImage: string;
  nodeStreamCode: string;
  hudTitle: string;
  hudMetricLabel: string;
  hudMetricValue: string;
  liveFeedTag: string;
  telemetryNodes: Array<{ label: string; status: string; value: string }>;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('neuralCanvas') neuralCanvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('pipNodeCanvas') pipNodeCanvasRef!: ElementRef<HTMLCanvasElement>;

  private cdr = inject(ChangeDetectorRef);

  // Multi-Page Navigation & History Tracking Signals
  currentPage = signal<AppPage>('home');
  previousPage = signal<AppPage | null>(null);
  isSolutionsMenuOpen = signal<boolean>(false);
  isMobileMenuOpen = signal<boolean>(false);

  // Human-Readable Page Titles for Stateful Back Button
  private pageNames: Record<AppPage, string> = {
    home: 'Executive Overview',
    healthcare: 'Healthcare Clinical AI',
    fintech: 'FinTech & Fraud Swarms',
    ecommerce: 'E-Commerce, Logistics & MDM',
    realestate: 'Real Estate & High-Rise BMS',
    cybercrime: 'Cybercrime & Digital Forensics',
    talent: 'Solution Engineering & Talent Matrix',
    calculator: 'Financial Yield ROI Engine',
    contact: 'Custom Architecture SOW'
  };

  // Pre-selected Domain in SOW Form based on Origin Page
  selectedSOWDomain = signal<string>('Healthcare Clinical AI & EHR RAG');

  // High-Definition Cinematic Media & Live Telemetry Showcase per Sector
  sectorMedia: Record<'healthcare' | 'fintech' | 'ecommerce' | 'realestate' | 'cybercrime', SectorMediaShowcase> = {
    healthcare: {
      mainImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85',
      secondaryImage: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=900&q=80',
      nodeStreamCode: 'FHIR_RAG_NODE_01 // 60FPS',
      hudTitle: 'CLINICAL RAG & AMBIENT FHIR ENGINE v4.8',
      hudMetricLabel: 'EHR Chart Compression',
      hudMetricValue: '-52% Clinician Time',
      liveFeedTag: 'HIPAA ZERO-EGRESS VPC',
      telemetryNodes: [
        { label: 'Epic / Cerner FHIR Sync', status: 'VERIFIED', value: '18ms Latency' },
        { label: 'Patient Triage Precision', status: 'OPTIMAL', value: '98.6% Accuracy' },
        { label: 'Polypharmacy Sentinel', status: 'ACTIVE', value: '0 Contraindications' }
      ]
    },
    fintech: {
      mainImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1600&q=85',
      secondaryImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80',
      nodeStreamCode: 'KAFKA_SWARM_NODE // 60FPS',
      hudTitle: 'KAFKA MULTI-AGENT FRAUD & LEDGER SWARM',
      hudMetricLabel: 'Anomaly Quarantine Speed',
      hudMetricValue: '< 14ms Interception',
      liveFeedTag: 'PCI-DSS LEVEL 1 ENFORCED',
      telemetryNodes: [
        { label: 'Payment Stream Velocity', status: 'STREAMING', value: '42,800 tx/sec' },
        { label: '3-Way Ledger Reconciler', status: 'BALANCED', value: '99.99% Match' },
        { label: 'Dispute Deflection Rate', status: 'LOCKED', value: '78% Prevented' }
      ]
    },
    ecommerce: {
      mainImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=85',
      secondaryImage: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=80',
      nodeStreamCode: 'MDM_3PL_NODE // 60FPS',
      hudTitle: 'OMNICHANNEL MDM & LOGISTICS FLEET SWARM',
      hudMetricLabel: 'Fulfillment & Checkout Lift',
      hudMetricValue: '+28% Velocity',
      liveFeedTag: 'GLOBAL 3PL & MDM SYNC',
      telemetryNodes: [
        { label: 'Informatica Golden SKUs', status: 'HARMONIZED', value: '450,000+ Active' },
        { label: 'Last-Mile Route AI', status: 'OPTIMIZED', value: '-24% Transit Fuel' },
        { label: 'Tier-1 Support Bot', status: 'AUTONOMOUS', value: '64% Deflected' }
      ]
    },
    realestate: {
      mainImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
      secondaryImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
      nodeStreamCode: 'BIM_BMS_TWIN // 60FPS',
      hudTitle: '4D/5D BIM CLASH & HIGH-RISE BMS DIGITAL TWIN',
      hudMetricLabel: 'Tower Energy Reduction',
      hudMetricValue: '-34% Peak HVAC Load',
      liveFeedTag: 'AUTODESK APS & BACNET IOT',
      telemetryNodes: [
        { label: 'MEP Structural Clash Scan', status: 'RESOLVED', value: '99.9% Pre-Pour' },
        { label: 'Smart Elevator Dispatch', status: 'ADAPTIVE', value: '-41% Wait Time' },
        { label: 'Site Drone Vision PPE', status: 'MONITORING', value: '100% Compliant' }
      ]
    },
    cybercrime: {
      mainImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=85',
      secondaryImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80',
      nodeStreamCode: 'SOC_KERNEL_TRAP // 60FPS',
      hudTitle: 'ZERO-DAY FORENSICS & THREAT QUARANTINE SWARM',
      hudMetricLabel: 'Lateral Breach Isolation',
      hudMetricValue: '< 12ms Containment',
      liveFeedTag: 'SANDBOX KERNEL FORENSICS',
      telemetryNodes: [
        { label: 'Memory Artifact Decompiler', status: 'SCANNING', value: 'Zero-Trust Active' },
        { label: 'Dark-Web Credential Hunt', status: 'SHIELDED', value: '0 Leaked Tokens' },
        { label: 'Ransomware Kill-Switch', status: 'ARMED', value: '100% Immunity' }
      ]
    }
  };

  // 18-Card Visual Enterprise Tech Stack Grid
  visualTechStack: TechStackItem[] = [
    {
      title: 'Python',
      subtitle: 'Programming, Automation & Autonomous AI',
      category: 'CORE AI & BACKEND',
      badgeColor: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
      iconType: 'python'
    },
    {
      title: 'SQL & Vector DBs',
      subtitle: 'Databases, Analytics, Pinecone & Data Engineering',
      category: 'DATA PERSISTENCE',
      badgeColor: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
      iconType: 'sql'
    },
    {
      title: 'Control-M',
      subtitle: 'Enterprise Job Scheduling & Batch Orchestration',
      category: 'WORKFLOW AUTOMATION',
      badgeColor: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
      iconType: 'controlm'
    },
    {
      title: 'Databricks',
      subtitle: 'Unified Lakehouse, Apache Spark & Medallion AI',
      category: 'LAKEHOUSE ENGINE',
      badgeColor: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
      iconType: 'databricks'
    },
    {
      title: 'Data Engineering',
      subtitle: 'High-Throughput ETL/ELT Pipelines, Kafka & Warehouses',
      category: 'DATA PIPELINES',
      badgeColor: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
      iconType: 'dataeng'
    },
    {
      title: 'GCP | AWS | Azure',
      subtitle: 'Multi-Cloud Architecture & Distributed Data Engineering',
      category: 'HYPERSCALE CLOUD',
      badgeColor: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
      iconType: 'multicloud'
    },
    {
      title: 'DevOps & SRE',
      subtitle: 'CI/CD Pipelines, Kubernetes, Docker & Terraform IaC',
      category: 'CLOUD DEPLOYMENT',
      badgeColor: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10',
      iconType: 'devops'
    },
    {
      title: 'SAP Enterprise',
      subtitle: 'S/4HANA ERP Integration, BTP & Business Solutions',
      category: 'ENTERPRISE ERP',
      badgeColor: 'text-blue-300 border-blue-400/30 bg-blue-400/10',
      iconType: 'sap'
    },
    {
      title: 'AI / GenAI Swarms',
      subtitle: 'LLMs, LangGraph, CrewAI, RAG & Cognitive Automation',
      category: 'AGENTIC INTELLIGENCE',
      badgeColor: 'text-cyan-300 border-cyan-400/30 bg-cyan-400/10',
      iconType: 'genai'
    },
    {
      title: 'Power BI',
      subtitle: 'Executive Dashboards, DAX Reporting & Business Intelligence',
      category: 'DECISION ANALYTICS',
      badgeColor: 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10',
      iconType: 'powerbi'
    },
    {
      title: 'Tableau',
      subtitle: 'Interactive Enterprise Data Visualization & Predictive BI',
      category: 'VISUAL ANALYTICS',
      badgeColor: 'text-orange-400 border-orange-500/30 bg-orange-500/10',
      iconType: 'tableau'
    },
    {
      title: 'Amazon QuickSight',
      subtitle: 'Serverless Cloud BI, ML Insights & Embedded Analytics',
      category: 'CLOUD BI',
      badgeColor: 'text-sky-300 border-sky-400/30 bg-sky-400/10',
      iconType: 'quicksight'
    },
    {
      title: 'Workday HCM',
      subtitle: 'Enterprise HR, Recruiting, Payroll & Workforce Systems',
      category: 'HUMAN CAPITAL',
      badgeColor: 'text-amber-300 border-amber-400/30 bg-amber-400/10',
      iconType: 'workday'
    },
    {
      title: 'Cyber Security',
      subtitle: 'Zero-Trust IAM, Threat Forensics & Data Protection',
      category: 'DEFENSE & FORENSICS',
      badgeColor: 'text-red-400 border-red-500/30 bg-red-500/10',
      iconType: 'cyber'
    },
    {
      title: 'Salesforce CRM',
      subtitle: 'Apex, Lightning Web Components (LWC) & Revenue Cloud',
      category: 'CRM ARCHITECTURE',
      badgeColor: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
      iconType: 'salesforce'
    },
    {
      title: 'Azure Cloud & Identity',
      subtitle: 'Enterprise Identity, Compute, Storage, Networking & Governance',
      category: 'CLOUD INFRASTRUCTURE',
      badgeColor: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
      iconType: 'azureadmin'
    },
    {
      title: 'Next.js, React & Angular',
      subtitle: 'Reactive Enterprise Web Portals, Micro-Frontends & SaaS UI',
      category: 'MODERN FRONTEND',
      badgeColor: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
      iconType: 'frontend'
    },
    {
      title: 'Informatica MDM & Snowflake',
      subtitle: 'Golden Record Consolidation, IICS & Data Cloud Sync',
      category: 'MASTER DATA GOVERNANCE',
      badgeColor: 'text-teal-400 border-teal-500/30 bg-teal-500/10',
      iconType: 'mdm'
    }
  ];

  // Dynamic ROI Calculator Signals
  monthlySpend = signal<number>(65000);
  projectedSavings = computed(() => Math.round(this.monthlySpend() * 12 * 0.58));
  revenueLiftEstimate = computed(() => Math.round(this.monthlySpend() * 12 * 0.85));
  velocityMultiplier = computed(() => {
    const val = this.monthlySpend();
    return val > 150000 ? '4.8x' : val > 75000 ? '3.9x' : '3.4x';
  });

  // Hero Animated Typewriter
  phrases = [
    'Healthcare Clinical RAG & EHR Intelligence',
    'FinTech Sub-15ms Fraud & Ledger Swarms',
    'E-Commerce, 3PL Logistics & Catalog MDM',
    'Real Estate, Construction & High-Rise BMS',
    'Cybercrime Defense & Digital Forensics',
    'Elite Solution Architects & Deployable Talent'
  ];
  displayedTypingText = signal<string>('');
  private phraseIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private typeTimeout: any;

  // Real-Time High-Definition HUD Stream Tokens
  activeVectorTokens = signal<number>(28450);
  quarantinedThreats = signal<number>(342);
  ehrParsingThroughput = signal<number>(920);
  bimClashSyncRate = signal<number>(99.9);
  private hudMetricTimer: any;

  // Floating AI Copilot State
  isChatOpen = signal<boolean>(false);
  chatInput = '';
  chatMessages = signal<ChatMessage[]>([
    {
      sender: 'bot',
      text: 'Welcome to TriovateAI Technologies! Explore our 5 Core AI Solution Lines (Healthcare, FinTech, E-Commerce & Logistics, High-Rise BMS, Cybercrime) or our Visual Tech Stack & Deployable Talent Matrix. How can I assist you?'
    }
  ]);

  private animationFrameId: number | null = null;
  private pipAnimFrameId: number | null = null;

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('#solutionsDropdownContainer')) {
      this.isSolutionsMenuOpen.set(false);
    }
  }

  ngOnInit() {
    this.startTypewriter();
    this.startHUDMetrics();
  }

  ngAfterViewInit() {
    this.initGlobalNeuralCanvas();
  }

  ngOnDestroy() {
    if (this.typeTimeout) clearTimeout(this.typeTimeout);
    if (this.hudMetricTimer) clearInterval(this.hudMetricTimer);
    if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
    if (this.pipAnimFrameId) cancelAnimationFrame(this.pipAnimFrameId);
  }

  toggleSolutionsMenu(event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    this.isSolutionsMenuOpen.update(v => !v);
    this.cdr.detectChanges();
  }

  toggleMobileMenu(event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    this.isMobileMenuOpen.update(v => !v);
    this.cdr.detectChanges();
  }

  // Ultra-Responsive 0ms Menu Navigation
  navigateTo(page: AppPage, fromMenu: boolean = true, event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (fromMenu) {
      this.previousPage.set(null);
    }
    this.currentPage.set(page);
    this.isSolutionsMenuOpen.set(false);
    this.isMobileMenuOpen.set(false);
    this.cdr.detectChanges();

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    if (this.isSectorActive()) {
      setTimeout(() => this.initPipNodeVideoCanvas(page), 20);
    } else if (this.pipAnimFrameId) {
      cancelAnimationFrame(this.pipAnimFrameId);
    }
  }

  // Contextual Navigation (Preserves origin page for 1-click return)
  navigateWithReturn(destination: 'calculator' | 'contact', originPage: AppPage, event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    this.previousPage.set(originPage);

    if (destination === 'contact') {
      const domainMap: Partial<Record<AppPage, string>> = {
        healthcare: 'Healthcare Clinical AI & EHR RAG',
        fintech: 'FinTech Fraud Swarms & Ledger Reconciliation',
        ecommerce: 'E-Commerce, Logistics & Omnichannel MDM',
        realestate: 'Real Estate, Construction & High-Rise BMS',
        cybercrime: 'Cybercrime Defense & Digital Forensics',
        talent: 'Elite Solution Engineering & Talent Deployment'
      };
      if (domainMap[originPage]) {
        this.selectedSOWDomain.set(domainMap[originPage]!);
      }
    }

    this.navigateTo(destination, false);
  }

  returnToOriginPage(event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const origin = this.previousPage();
    if (origin) {
      this.previousPage.set(null);
      this.navigateTo(origin, false);
    } else {
      this.navigateTo('home', true);
    }
  }

  getPageTitle(page: AppPage | null): string {
    return page ? this.pageNames[page] : 'Previous Page';
  }

  isSectorActive(): boolean {
    const p = this.currentPage();
    return ['healthcare', 'fintech', 'ecommerce', 'realestate', 'cybercrime'].includes(p);
  }

  getActiveSectorMedia(): SectorMediaShowcase {
    const p = this.currentPage();
    if (p === 'healthcare' || p === 'fintech' || p === 'ecommerce' || p === 'realestate' || p === 'cybercrime') {
      return this.sectorMedia[p];
    }
    return this.sectorMedia.healthcare;
  }

  private startHUDMetrics() {
    this.hudMetricTimer = setInterval(() => {
      this.activeVectorTokens.update(v => v + Math.floor(Math.random() * 45) - 20);
      this.ehrParsingThroughput.update(v => v + Math.floor(Math.random() * 7) - 3);
      if (Math.random() > 0.65) {
        this.quarantinedThreats.update(v => v + 1);
      }
    }, 2000);
  }

  toggleChat() {
    this.isChatOpen.update(v => !v);
    this.cdr.detectChanges();
  }

  handleQuickChip(chipText: string) {
    this.chatInput = chipText;
    this.sendChatMessage();
  }

  sendChatMessage() {
    const text = this.chatInput.trim();
    if (!text) return;

    this.chatMessages.update(msgs => [...msgs, { sender: 'user', text }]);
    this.chatInput = '';

    setTimeout(() => {
      const lower = text.toLowerCase();
      let botReply = '';
      let linkText: string | undefined;
      let targetPage: AppPage | undefined;

      if (lower.includes('health') || lower.includes('ehr') || lower.includes('clinic')) {
        botReply = 'Our Healthcare Clinical AI has helped hospital networks cut physician documentation by 52% and generate $4.2M+ in annual operational gains.';
        linkText = 'Open Healthcare Clinical AI Home →';
        targetPage = 'healthcare';
      } else if (lower.includes('fintech') || lower.includes('fraud') || lower.includes('ledger')) {
        botReply = 'Our FinTech Anomaly Swarms & Multi-Gateway Ledger Reconcilers intercept 96.4% of fraud in <14ms, protecting over $18M+ in client capital.';
        linkText = 'Open FinTech Solutions Home →';
        targetPage = 'fintech';
      } else if (lower.includes('ecomm') || lower.includes('logistic') || lower.includes('supply') || lower.includes('catalog')) {
        botReply = 'Our E-Commerce & Logistics AI unifies 450k+ SKUs in Informatica MDM, optimizes 3PL fleet routing (-24% fuel/transit cost), and deflects 64% of support tickets.';
        linkText = 'Open E-Commerce & Logistics Home →';
        targetPage = 'ecommerce';
      } else if (lower.includes('real estate') || lower.includes('construction') || lower.includes('bim') || lower.includes('high rise')) {
        botReply = 'Our Real Estate & High-Rise BMS AI automates 4D/5D BIM clash resolution and cuts commercial tower HVAC/elevator energy costs by 34%.';
        linkText = 'Open Real Estate & BMS Home →';
        targetPage = 'realestate';
      } else if (lower.includes('cyber') || lower.includes('threat') || lower.includes('forensic')) {
        botReply = 'Our Cybercrime Defense Swarms isolate zero-day payloads in sub-12ms and automate memory artifact forensics for zero-trust enterprises.';
        linkText = 'Open Cybercrime Defense Home →';
        targetPage = 'cybercrime';
      } else if (lower.includes('talent') || lower.includes('stack') || lower.includes('python') || lower.includes('databricks') || lower.includes('sap')) {
        botReply = 'Our Engineering & Talent Matrix features verified specialists in Python, SQL, Control-M, Databricks, SAP, Workday, Salesforce, Multi-Cloud, and GenAI.';
        linkText = 'Explore Visual Tech Stack Matrix →';
        targetPage = 'talent';
      } else if (lower.includes('roi') || lower.includes('saving') || lower.includes('yield')) {
        botReply = 'Model your projected operational cost avoidance and revenue lift with our interactive Financial Yield Estimator.';
        linkText = 'Launch Financial Yield Engine →';
        targetPage = 'calculator';
      } else {
        botReply = `Thank you for sharing your requirements regarding "${text}". Our principal architects can design a tailored blueprint for your team.`;
        linkText = 'Request Custom Architecture →';
        targetPage = 'contact';
      }

      this.chatMessages.update(msgs => [
        ...msgs,
        { sender: 'bot', text: botReply, linkText, targetPage }
      ]);
      this.cdr.detectChanges();
    }, 350);
  }

  private startTypewriter() {
    const loop = () => {
      const current = this.phrases[this.phraseIndex];
      if (this.isDeleting) {
        this.displayedTypingText.set(current.substring(0, this.charIndex - 1));
        this.charIndex--;
      } else {
        this.displayedTypingText.set(current.substring(0, this.charIndex + 1));
        this.charIndex++;
      }

      let speed = this.isDeleting ? 25 : 50;
      if (!this.isDeleting && this.charIndex === current.length) {
        speed = 2000;
        this.isDeleting = true;
      } else if (this.isDeleting && this.charIndex === 0) {
        this.isDeleting = false;
        this.phraseIndex = (this.phraseIndex + 1) % this.phrases.length;
        speed = 350;
      }
      this.typeTimeout = setTimeout(loop, speed);
    };
    loop();
  }

  // Global Full-Viewport AI Neural Background Canvas (Runs across ALL pages & shifts color per page)
  private initGlobalNeuralCanvas() {
    if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
    const canvas = this.neuralCanvasRef?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const nodes = Array.from({ length: Math.min(Math.floor(window.innerWidth / 15), 90) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9,
      radius: Math.random() * 2.2 + 1.1,
      pulse: Math.random() * Math.PI * 2
    }));

    const getThemePalette = (): { dot: string; lineRgb: string } => {
      switch (this.currentPage()) {
        case 'healthcare': return { dot: '#10B981', lineRgb: '16, 185, 129' };
        case 'fintech':    return { dot: '#22D3EE', lineRgb: '34, 211, 238' };
        case 'ecommerce':  return { dot: '#A855F7', lineRgb: '168, 85, 247' };
        case 'realestate': return { dot: '#F59E0B', lineRgb: '245, 158, 11' };
        case 'cybercrime': return { dot: '#F43F5E', lineRgb: '244, 63, 94' };
        default:           return { dot: '#22D3EE', lineRgb: '56, 189, 248' };
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      const palette = getThemePalette();

      nodes.forEach(node => {
        node.x += node.vx;
        node.y += node.vy;
        node.pulse += 0.03;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + Math.sin(node.pulse) * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = palette.dot;
        ctx.shadowBlur = 10;
        ctx.shadowColor = palette.dot;
        ctx.fill();
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(${palette.lineRgb}, ${(1 - dist / 140) * 0.28})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }
      this.animationFrameId = requestAnimationFrame(animate);
    };
    animate();
  }

  // Real-Time 60FPS Animated Video Simulation inside "Active Node View" Small Window
  private initPipNodeVideoCanvas(page: AppPage) {
    if (this.pipAnimFrameId) cancelAnimationFrame(this.pipAnimFrameId);
    const canvas = this.pipNodeCanvasRef?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width = 240;
    const height = canvas.height = 140;
    let t = 0;

    const renderPip = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(2, 6, 23, 0.55)';
      ctx.fillRect(0, 0, width, height);
      t += 0.055;

      if (page === 'healthcare') {
        // Live Biometric ECG Waveform + Neural Synapse Nodes
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 2.2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#10B981';
        ctx.beginPath();
        for (let x = 0; x < width; x += 2) {
          const spike = (x % 65 > 45 && x % 65 < 56) ? Math.sin((x % 65) * 1.4) * 32 : 0;
          const y = height / 2 + Math.sin(x * 0.05 + t * 2) * 8 + spike;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.fillStyle = '#34D399';
        ctx.beginPath();
        ctx.arc(width - 35, 32, 4 + Math.sin(t * 3) * 2, 0, Math.PI * 2);
        ctx.fill();

      } else if (page === 'fintech') {
        // High-Speed Kafka Payment Streams & Sub-14ms Anomaly Interception
        for (let i = 0; i < 4; i++) {
          const y = 26 + i * 26;
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.35)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();

          const bx = (t * 95 + i * 55) % width;
          const isThreat = i === 2;
          ctx.fillStyle = isThreat ? '#F43F5E' : '#22D3EE';
          ctx.shadowBlur = 8;
          ctx.shadowColor = ctx.fillStyle;
          ctx.beginPath();
          ctx.arc(bx, y, isThreat ? 5 : 3.5, 0, Math.PI * 2);
          ctx.fill();
        }

      } else if (page === 'ecommerce') {
        // 3PL Autonomous Fleet Route Nodes & MDM Golden Record Sync
        ctx.strokeStyle = '#A855F7';
        ctx.lineWidth = 1.4;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#A855F7';
        for (let x = 22; x < width - 15; x += 42) {
          for (let y = 22; y < height - 20; y += 34) {
            const dy = Math.sin(t + x * 0.03) * 6;
            ctx.strokeRect(x, y + dy, 12, 12);
            ctx.fillStyle = '#22D3EE';
            ctx.fillRect(x + 3, y + dy + 3, 6, 6);
          }
        }

      } else if (page === 'realestate') {
        // 3D High-Rise Digital Twin Wireframe + Active Laser BIM Scanner
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#F59E0B';
        const cx = width / 2;
        for (let f = 0; f < 6; f++) {
          const fy = height - 22 - f * 17;
          const fw = 95 - f * 8;
          ctx.strokeRect(cx - fw / 2, fy, fw, 13);
        }
        const scanY = ((Math.sin(t * 1.4) + 1) / 2) * (height - 30) + 12;
        ctx.strokeStyle = '#22D3EE';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(20, scanY);
        ctx.lineTo(width - 20, scanY);
        ctx.stroke();

      } else if (page === 'cybercrime') {
        // Zero-Day Kernel Radar Sweep & Live Hex Memory Forensics
        const rx = width / 2;
        const ry = height / 2;
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(rx, ry, 42, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(rx, ry, 22, 0, Math.PI * 2);
        ctx.stroke();

        // Rotating Radar Sweep Line
        ctx.strokeStyle = '#22D3EE';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + Math.cos(t * 2.2) * 42, ry + Math.sin(t * 2.2) * 42);
        ctx.stroke();

        // Quarantined Threat Blip
        ctx.fillStyle = '#F43F5E';
        ctx.beginPath();
        ctx.arc(rx + 18, ry - 14, 4 + Math.sin(t * 6) * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      this.pipAnimFrameId = requestAnimationFrame(renderPip);
    };
    renderPip();
  }
}
