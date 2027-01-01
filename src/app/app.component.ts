import { Component, signal, computed, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DemoComponent } from './demo/demo.component';

export type ErpVertical = 'education' | 'construction' | 'hospital' | 'corporate';

interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  linkText?: string;
  targetSection?: string;
}

interface KnowledgeEntry {
  id: string;
  keywords: string[];
  answer: string;
  linkText: string;
  targetSection: string;
}

export interface DiscoveryCallBooking {
  fullName: string;
  workEmail: string;
  company: string;
  date: string;
  time: string;
  durationMinutes: number;
  timezone: string;
  subject: string;
  purpose: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, DemoComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  isDemoRoute = signal<boolean>(window.location.pathname.toLowerCase().startsWith('/demo'));
  mobileMenuOpen = signal<boolean>(false);
  launcherMenuOpen = signal<boolean>(false);
  heroTab = signal<'automation' | 'erp'>('automation');
  activeErpTab = signal<ErpVertical>('education');

  // Discovery Call & Outlook Calendar Booking State
  readonly discoveryOrganizerEmail = 'contact@triovateai.com';
  isDiscoveryModalOpen = signal<boolean>(false);
  discoveryStatusMessage = signal<string>('');
  discoveryBooking: DiscoveryCallBooking = {
    fullName: '',
    workEmail: '',
    company: '',
    date: '',
    time: '15:00',
    durationMinutes: 30,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
    subject: 'TriovateAI Discovery Call — AI Automation, Pods & Engagement Scope',
    purpose: ''
  };

  erpModules: Record<ErpVertical, {
    badge: string;
    title: string;
    subtitle: string;
    kpis: { label: string; value: string; delta: string; color: string }[];
    aiFeatures: string[];
  }> = {
    education: {
      badge: 'INSTITUTIONS & CAMPUSES',
      title: 'Schools, Colleges & Universities AI-ERP',
      subtitle: 'Automate admission enquiries 24/7, generate conflict-free faculty timetables, reconcile fee ledgers, and keep parents updated automatically.',
      kpis: [
        { label: 'Admin Effort Saved', value: '45–60%', delta: 'Target Pilot Benchmark', color: 'text-cyan-300' },
        { label: 'Fee Reconciliation', value: 'Automated', delta: 'Real-Time Ledger Sync', color: 'text-emerald-300' },
        { label: 'Enquiry Response', value: '24/7', delta: 'WhatsApp & Web Copilot', color: 'text-sky-300' }
      ],
      aiFeatures: [
        '24/7 Admission Enquiry Assistant on WhatsApp & Web',
        'Conflict-Free Smart Timetable & Faculty Load Scheduling',
        'Automated Fee Reminders, Receipts & Exam Report Cards',
        'Multi-Campus Attendance, Hostel & Transport Tracking'
      ]
    },
    construction: {
      badge: 'BUILDERS & ENGINEERING FIRMS',
      title: 'Construction & Project Operations ERP',
      subtitle: 'Control project margins with faster BOQ estimation, subcontractor billing workflows, and multi-site material tracking.',
      kpis: [
        { label: 'BOQ Estimation Speed', value: '3–4x', delta: 'AI-Assisted Takeoff', color: 'text-amber-300' },
        { label: 'Material Tracking', value: 'Live', delta: 'Multi-Site Store Sync', color: 'text-cyan-300' },
        { label: 'Approval Turnaround', value: '-50%', delta: 'Automated PO Workflows', color: 'text-emerald-300' }
      ],
      aiFeatures: [
        'AI-Assisted BOQ Costing & Vendor Quote Comparison',
        'Subcontractor RA Billing & Milestone Progress Tracking',
        'Multi-Site Material Inventory & Equipment Logs',
        'Project Budget vs. Actual Cost Variance Alerts'
      ]
    },
    hospital: {
      badge: 'HOSPITALS & CLINICS',
      title: 'Healthcare & Clinical Operations ERP',
      subtitle: 'Designed around healthcare & DPDP privacy requirements to streamline OPD scheduling, pharmacy stock alerts, and insurance claim checks.',
      kpis: [
        { label: 'Front-Desk Load', value: '-40%', delta: 'Automated OPD Queues', color: 'text-emerald-300' },
        { label: 'Claim Pre-Checks', value: 'Automated', delta: 'Missing-Doc Alerts', color: 'text-cyan-300' },
        { label: 'Pharmacy Reorders', value: 'Predictive', delta: 'Batch & Expiry Tracking', color: 'text-sky-300' }
      ],
      aiFeatures: [
        'Smart OPD Appointment Routing & Bed Occupancy View',
        'Doctor Note Summarization Grounded in Patient Records',
        'Automated Pharmacy Batch Expiry & Low-Stock Alerts',
        'Insurance Claim Document Completeness Pre-Checks'
      ]
    },
    corporate: {
      badge: 'GROWING OFFICES & ENTERPRISES',
      title: 'Multi-Branch Corporate Operations ERP',
      subtitle: 'Unify HR, payroll, vendor approvals, and plain-English management reporting across branches.',
      kpis: [
        { label: 'Approval Cycles', value: '-55%', delta: 'Automated Routing', color: 'text-sky-300' },
        { label: 'Management Reports', value: 'Instant', delta: 'Plain-English Queries', color: 'text-cyan-300' },
        { label: 'Cost Visibility', value: 'Unified', delta: 'Branch-Level P&L', color: 'text-emerald-300' }
      ],
      aiFeatures: [
        'Ask-Your-Data Executive Reporting Assistant',
        'Automated Attendance, Leave & Payroll Processing',
        'Vendor Purchase Orders & Asset Lifecycle Tracking',
        'Role-Based Access & Full Audit Logs'
      ]
    }
  };

  monthlySpend = signal<number>(50000);
  projectedSavings = computed(() => Math.round(this.monthlySpend() * 12 * 0.4));
  velocityMultiplier = computed(() => {
    const val = this.monthlySpend();
    return val > 150000 ? '3.5x' : val > 75000 ? '3.0x' : '2.5x';
  });

  phrases = [
    'AI Agents on Your Existing ERP & CRM — Live in Weeks',
    'Cut Repetitive Manual Effort by 40–60% Without Rip-and-Replace',
    'Deploy Senior Engineering Pods in 5 Business Days',
    'Custom AI-ERP Platforms for Schools, Hospitals & Enterprises'
  ];
  displayedTypingText = signal<string>('');
  private phraseIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private typeTimeout: any;

  isChatOpen = signal<boolean>(false);
  isBotTyping = signal<boolean>(false);
  chatInput = '';
  chatMessages = signal<ChatMessage[]>([]);
  greeting = signal<string>('Welcome');

  private readonly siteKnowledgeBase: KnowledgeEntry[] = [
    {
      id: 'automation',
      keywords: ['automate', 'automation', 'existing', 'legacy', 'manual', 'workflow', 'rag', 'document', 'whatsapp'],
      answer: 'We connect AI workflow assistants and private document search directly onto your existing ERP, CRM, and databases—with source citations and zero rip-and-replace—cutting repetitive manual work by 40–60%.',
      linkText: 'See Core Offerings →',
      targetSection: 'offerings'
    },
    {
      id: 'pods',
      keywords: ['pod', 'pods', 'engineer', 'developer', 'hire', 'staff', '5 day', 'overlap', 'react', 'python', 'node', 'angular', 'salesforce', 'mdm'],
      answer: 'We onboard pre-vetted senior engineers (6+ years experience) in 5 business days with 4+ hours daily US/UK overlap across React, Angular, Next.js, Node.js, Python, AI/LLMs, MDM, and Salesforce—with 100% client IP ownership.',
      linkText: 'Explore Senior Pods →',
      targetSection: 'offerings'
    },
    {
      id: 'erp',
      keywords: ['erp', 'school', 'college', 'education', 'hospital', 'clinic', 'construction', 'office', 'institution'],
      answer: 'We build custom AI-ERP platforms tailored for Educational Institutions, Construction firms, Hospitals, and Multi-Branch Offices—with 24/7 WhatsApp enquiry handling, automated billing, and plain-English management reports.',
      linkText: 'Inspect AI-ERP Modules →',
      targetSection: 'erp-suite'
    },
    {
      id: 'pricing',
      keywords: ['price', 'pricing', 'cost', 'quote', 'budget', 'roi', 'saving', 'estimate'],
      answer: 'Pilot AI workflow automations typically start around $3,500 (₹3L), dedicated senior engineers start around $3,800/month (saving ~40% vs. traditional IT vendors), and institutional AI-ERPs vary by campus/branch size. Book a 15-minute call with our Principal Architects for an exact quote.',
      linkText: 'Calculate Savings & Book Call →',
      targetSection: 'calculator'
    },
    {
      id: 'about-contact',
      keywords: ['about', 'founder', 'leadership', 'leader', 'experience', 'who', 'address', 'location', 'hyderabad', 'contact', 'email', 'whatsapp', 'trio'],
      answer: 'TriovateAI Technologies Pvt. Ltd. was established by senior IT industry leaders with 25+ years of enterprise architecture and global delivery experience at top-tier global organizations. Based in Madhapur, Hyderabad—reach us at contact@triovateai.com, WhatsApp +91 8309350392, or talk live with Trio.',
      linkText: 'View Leadership & Contact →',
      targetSection: 'about'
    }
  ];

  ngOnInit() {
    this.updateGreeting();
    this.startTypewriter();
    this.ensureDefaultBookingDate();
    this.chatMessages.set([
      {
        sender: 'bot',
        text: `${this.greeting()}! Welcome to TriovateAI Technologies. Ask me about adding AI automation onto your existing software, hiring Senior Engineering Pods in 5 days, or our custom AI-ERP platforms.`
      }
    ]);
  }

  ngOnDestroy() {
    if (this.typeTimeout) clearTimeout(this.typeTimeout);
  }

  openVoiceDemo() {
    window.history.pushState({}, '', '/demo');
    this.isDemoRoute.set(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  setHeroTab(tab: 'automation' | 'erp') {
    this.heroTab.set(tab);
  }

  setErpTab(tab: ErpVertical) {
    this.activeErpTab.set(tab);
  }

  smoothNavigateTo(sectionId: string) {
    this.mobileMenuOpen.set(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // ================= DISCOVERY CALL & OUTLOOK CALENDAR FLOW =================
  private ensureDefaultBookingDate() {
    if (!this.discoveryBooking.date) {
      const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
      this.discoveryBooking.date = tomorrow.toISOString().split('T')[0];
    }
  }

  openDiscoveryCallModal(customSubject?: string, event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    this.launcherMenuOpen.set(false);
    this.ensureDefaultBookingDate();
    if (customSubject?.trim()) {
      this.discoveryBooking.subject = customSubject.trim();
    }
    this.discoveryStatusMessage.set('');
    this.isDiscoveryModalOpen.set(true);
  }

  closeDiscoveryCallModal() {
    this.isDiscoveryModalOpen.set(false);
  }

  private buildCalendarWindow() {
    const { date, time, durationMinutes } = this.discoveryBooking;
    const start = new Date(`${date}T${time}:00`);
    const safeStart = isNaN(start.getTime()) ? new Date(Date.now() + 24 * 60 * 60 * 1000) : start;
    const end = new Date(safeStart.getTime() + durationMinutes * 60000);

    const compact = (d: Date) =>
      d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

    return {
      startIso: safeStart.toISOString(),
      endIso: end.toISOString(),
      icsStart: compact(safeStart),
      icsEnd: compact(end),
      icsStamp: compact(new Date())
    };
  }

  private validateDiscoveryBooking(): string | null {
    const b = this.discoveryBooking;
    if (!b.workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.workEmail.trim())) {
      return 'Please enter a valid corporate work email address.';
    }
    if (!b.subject.trim()) {
      return 'Please enter a meeting subject.';
    }
    if (!b.date || !b.time) {
      return 'Please select both a date and time for the discovery call.';
    }
    return null;
  }

  scheduleOutlookCalendarEvent() {
    const error = this.validateDiscoveryBooking();
    if (error) {
      this.discoveryStatusMessage.set(error);
      return;
    }

    const b = this.discoveryBooking;
    const { startIso, endIso } = this.buildCalendarWindow();
    const bodyText = [
      `Organizer: ${this.discoveryOrganizerEmail}`,
      `Attendee: ${b.fullName || 'Client'} <${b.workEmail.trim()}>`,
      `Organization: ${b.company || 'Not specified'}`,
      `Timezone: ${b.timezone}`,
      `Active ERP Focus: ${this.erpModules[this.activeErpTab()].title}`,
      '',
      'Purpose of Meeting:',
      b.purpose.trim() || 'Discovery call regarding TriovateAI automation, pods, or fixed-bid SOW.'
    ].join('\n');

    const outlookUrl = new URL('https://outlook.office.com/calendar/0/deeplink/compose');
    outlookUrl.searchParams.set('path', '/calendar/action/compose');
    outlookUrl.searchParams.set('rru', 'addevent');
    outlookUrl.searchParams.set('to', `${this.discoveryOrganizerEmail}; ${b.workEmail.trim()}`);
    outlookUrl.searchParams.set('subject', b.subject.trim());
    outlookUrl.searchParams.set('body', bodyText);
    outlookUrl.searchParams.set('startdt', startIso);
    outlookUrl.searchParams.set('enddt', endIso);

    window.open(outlookUrl.toString(), '_blank', 'noopener,noreferrer');
    this.discoveryStatusMessage.set(
      `Outlook event draft opened with ${this.discoveryOrganizerEmail} and ${b.workEmail.trim()}.`
    );
  }

  downloadDiscoveryIcsInvite() {
    const error = this.validateDiscoveryBooking();
    if (error) {
      this.discoveryStatusMessage.set(error);
      return;
    }

    const b = this.discoveryBooking;
    const { icsStart, icsEnd, icsStamp } = this.buildCalendarWindow();
    const uid = `triovate-discovery-${Date.now()}@triovateai.com`;
    const escapeIcs = (val: string) =>
      val.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

    const description = [
      `Purpose: ${b.purpose.trim() || 'Discovery Call'}`,
      `Organization: ${b.company.trim() || 'N/A'}`,
      `Timezone: ${b.timezone}`,
      `Host: ${this.discoveryOrganizerEmail}`
    ].join('\n');

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//TriovateAI//Discovery Scheduler//EN',
      'METHOD:REQUEST',
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${icsStamp}`,
      `DTSTART:${icsStart}`,
      `DTEND:${icsEnd}`,
      `SUMMARY:${escapeIcs(b.subject.trim())}`,
      `DESCRIPTION:${escapeIcs(description)}`,
      `ORGANIZER;CN="TriovateAI":mailto:${this.discoveryOrganizerEmail}`,
      `ATTENDEE;CN="TriovateAI":mailto:${this.discoveryOrganizerEmail}`,
      `ATTENDEE;CN="${escapeIcs(b.fullName.trim() || b.workEmail.trim())}";RSVP=TRUE:mailto:${b.workEmail.trim()}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `TriovateAI-Discovery-Call-${b.date}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    this.discoveryStatusMessage.set(
      `Calendar invite (.ics) downloaded for ${this.discoveryOrganizerEmail} and ${b.workEmail.trim()}.`
    );
  }

  private updateGreeting() {
    const hr = new Date().getHours();
    if (hr >= 4 && hr < 12) this.greeting.set('Good morning');
    else if (hr >= 12 && hr < 17) this.greeting.set('Good afternoon');
    else this.greeting.set('Good evening');
  }

  toggleChat() {
    this.launcherMenuOpen.set(false);
    this.isChatOpen.update(v => !v);
  }

  handleQuickChip(chipText: string) {
    this.chatInput = chipText;
    this.sendChatMessage();
  }

  sendChatMessage() {
    const rawText = this.chatInput.trim();
    if (!rawText) return;

    this.chatMessages.update(msgs => [...msgs, { sender: 'user', text: rawText }]);
    this.chatInput = '';
    this.isBotTyping.set(true);

    setTimeout(() => {
      this.isBotTyping.set(false);
      const reply = this.answerFromWebsiteKnowledge(rawText);
      this.chatMessages.update(msgs => [...msgs, reply]);
    }, 280);
  }

  private answerFromWebsiteKnowledge(input: string): ChatMessage {
    const clean = input.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();
    const words = clean.split(' ');

    const greetingTokens = ['hi', 'hello', 'hey', 'hii', 'namaste', 'hola'];
    if (words.length <= 3 && words.some(w => greetingTokens.includes(w))) {
      return {
        sender: 'bot',
        text: `${this.greeting()}! How can TriovateAI help—are you looking to automate workflows on your existing software, add senior engineers in 5 days, or explore an AI-ERP for your organization?`,
        linkText: 'Explore Core Offerings →',
        targetSection: 'offerings'
      };
    }

    let bestMatch: KnowledgeEntry | null = null;
    let highestScore = 0;

    for (const entry of this.siteKnowledgeBase) {
      let score = 0;
      for (const kw of entry.keywords) {
        if (clean.includes(kw)) score += kw.includes(' ') ? 3 : 1.5;
      }
      if (score > highestScore) {
        highestScore = score;
        bestMatch = entry;
      }
    }

    if (bestMatch && highestScore > 0) {
      return {
        sender: 'bot',
        text: bestMatch.answer,
        linkText: bestMatch.linkText,
        targetSection: bestMatch.targetSection
      };
    }

    return {
      sender: 'bot',
      text: `We focus on three areas: (1) AI automation on top of your existing ERP/CRM with zero rip-and-replace, (2) 5-day Senior Engineering Pods, and (3) Custom AI-ERPs for institutions and enterprises. Which would you like to discuss?`,
      linkText: 'Book a Discovery Call →',
      targetSection: 'contact'
    };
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

      let speed = this.isDeleting ? 22 : 42;
      if (!this.isDeleting && this.charIndex === current.length) {
        speed = 2400;
        this.isDeleting = true;
      } else if (this.isDeleting && this.charIndex === 0) {
        this.isDeleting = false;
        this.phraseIndex = (this.phraseIndex + 1) % this.phrases.length;
        speed = 320;
      }
      this.typeTimeout = setTimeout(loop, speed);
    };
    loop();
  }
}
