import { Component, signal, computed, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DemoComponent } from './demo/demo.component';
import {
  AppRoute,
  SITE_CONFIG,
  ROUTE_META,
  SERVICES_DATA,
  INDUSTRIES_DATA,
  PILOT_SCENARIOS,
  INSIGHT_GUIDES,
  HOME_FAQS,
  ServiceDetail,
  IndustryDetail,
  InsightGuide
} from './site-data';

export interface DiscoveryCallBooking {
  fullName: string;
  workEmail: string;
  company: string;
  interest: string;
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
  readonly site = SITE_CONFIG;
  readonly services = SERVICES_DATA;
  readonly industries = INDUSTRIES_DATA;
  readonly pilotScenarios = PILOT_SCENARIOS;
  readonly insightGuides = INSIGHT_GUIDES;
  readonly homeFaqs = HOME_FAQS;
  readonly currentYear = new Date().getFullYear();

  // Routing & Layout Signals
  currentRoute = signal<AppRoute>('/');
  mobileMenuOpen = signal<boolean>(false);
  headerScrolled = signal<boolean>(false);

  // Interactive Page States
  workFilter = signal<'All' | 'Education' | 'Enterprise Ops' | 'Construction' | 'Healthcare'>('All');
  insightFilter = signal<'All' | 'AI Automation' | 'Operations' | 'Engineering Pods' | 'AI-ERP'>('All');
  activeGuide = signal<InsightGuide | null>(null);
  openFaqIndex = signal<number | null>(0);
  heroWorkflowTab = signal<'overlay' | 'erp'>('overlay');

  // Lazy-Loaded Video State
  videoPlaying = signal<boolean>(false);
  videoTranscriptOpen = signal<boolean>(false);
  videoError = signal<boolean>(false);

  // Asset Fallback Tracking (never shows broken image icons if WebP not yet added)
  brokenImages = signal<Record<string, boolean>>({});

  // Illustrative Effort & Cost Estimator
  monthlySpend = signal<number>(50000);
  illustrativeAnnualSavings = computed(() => Math.round(this.monthlySpend() * 12 * 0.35));

  // Cookie Consent Banner (honest Accept / Reject)
  cookieConsent = signal<'unset' | 'accepted' | 'rejected'>('unset');

  // Compact Trio Launcher State
  trioQuickPanelOpen = signal<boolean>(false);

  // Discovery Call / Contact & Outlook Booking State
  booking: DiscoveryCallBooking = {
    fullName: '',
    workEmail: '',
    company: '',
    interest: 'AI Automation on Existing Systems',
    date: '',
    time: '15:00',
    durationMinutes: 30,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
    subject: 'TriovateAI Discovery Call — Workflow & Scope Review',
    purpose: ''
  };
  bookingStatus = signal<{ type: 'success' | 'error'; text: string } | null>(null);

  private readonly validRoutes = new Set<AppRoute>(Object.keys(ROUTE_META) as AppRoute[]);
  private popstateHandler = () => this.syncRouteFromLocation();

  @HostListener('window:scroll')
  onScroll() {
    this.headerScrolled.set(window.scrollY > 12);
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.mobileMenuOpen.set(false);
    this.trioQuickPanelOpen.set(false);
    this.activeGuide.set(null);
  }

  ngOnInit() {
    this.initDefaultDate();
    this.loadCookiePreference();
    this.handleLegacyHashRedirects();
    this.syncRouteFromLocation();
    window.addEventListener('popstate', this.popstateHandler);
  }

  ngOnDestroy() {
    window.removeEventListener('popstate', this.popstateHandler);
  }

  private initDefaultDate() {
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
    this.booking.date = tomorrow.toISOString().split('T')[0];
  }

  private loadCookiePreference() {
    try {
      const saved = localStorage.getItem('triovate_cookie_consent');
      if (saved === 'accepted' || saved === 'rejected') {
        this.cookieConsent.set(saved);
      }
    } catch {
      // ignore storage restrictions
    }
  }

  setCookieConsent(choice: 'accepted' | 'rejected') {
    this.cookieConsent.set(choice);
    try {
      localStorage.setItem('triovate_cookie_consent', choice);
    } catch {
      // ignore storage restrictions
    }
  }

  private handleLegacyHashRedirects() {
    const hash = window.location.hash.toLowerCase();
    const map: Record<string, AppRoute> = {
      '#services': '/services',
      '#offerings': '/services',
      '#industries': '/industries',
      '#erp-suite': '/services/custom-ai-erp',
      '#leadership': '/about',
      '#about': '/about',
      '#proof': '/work',
      '#book': '/contact',
      '#contact': '/contact'
    };
    if (map[hash]) {
      window.history.replaceState({}, '', map[hash]);
    }
  }

  private syncRouteFromLocation() {
    let path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
    const resolved: AppRoute = this.validRoutes.has(path as AppRoute) ? (path as AppRoute) : '/404';
    this.currentRoute.set(resolved);
    this.updateSeoMetadata(resolved);
  }

  navigate(route: AppRoute, event?: Event) {
    if (event) {
      event.preventDefault();
    }
    this.mobileMenuOpen.set(false);
    this.trioQuickPanelOpen.set(false);
    this.activeGuide.set(null);

    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    this.currentRoute.set(route);
    this.updateSeoMetadata(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  scrollToHomeVideo(event?: Event) {
    if (event) event.preventDefault();
    if (this.currentRoute() !== '/') {
      this.navigate('/');
      setTimeout(() => {
        document.getElementById('intro-video')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById('intro-video')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  getActiveMeta() {
    return ROUTE_META[this.currentRoute()] || ROUTE_META['/404'];
  }

  getActiveService(): ServiceDetail | undefined {
    return this.services.find(s => s.route === this.currentRoute());
  }

  getActiveIndustry(): IndustryDetail | undefined {
    return this.industries.find(i => i.route === this.currentRoute());
  }

  getFilteredScenarios() {
    const f = this.workFilter();
    return f === 'All' ? this.pilotScenarios : this.pilotScenarios.filter(s => s.sector === f);
  }

  getFilteredInsights() {
    const f = this.insightFilter();
    return f === 'All' ? this.insightGuides : this.insightGuides.filter(g => g.category === f);
  }

  toggleFaq(idx: number) {
    this.openFaqIndex.set(this.openFaqIndex() === idx ? null : idx);
  }

  markImageBroken(src: string) {
    this.brokenImages.update(prev => ({ ...prev, [src]: true }));
  }

  isImageAvailable(src: string): boolean {
    return !this.brokenImages()[src];
  }

  startIntroVideo() {
    this.videoError.set(false);
    this.videoPlaying.set(true);
  }

  // ================= OUTLOOK & .ICS DISCOVERY CALL BOOKING =================
  private validateBooking(): string | null {
    const b = this.booking;
    if (!b.fullName.trim()) return 'Please enter your name.';
    if (!b.workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.workEmail.trim())) {
      return 'Please enter a valid work email address.';
    }
    if (!b.company.trim()) return 'Please enter your company or institution name.';
    if (!b.purpose.trim()) return 'Please share a brief note on how we can help.';
    return null;
  }

  private buildCalendarWindow() {
    const dateStr = this.booking.date || new Date(Date.now() + 86400000).toISOString().split('T')[0];
    const timeStr = this.booking.time || '15:00';
    const start = new Date(`${dateStr}T${timeStr}:00`);
    const safeStart = isNaN(start.getTime()) ? new Date(Date.now() + 86400000) : start;
    const end = new Date(safeStart.getTime() + this.booking.durationMinutes * 60000);
    const compact = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    return {
      startIso: safeStart.toISOString(),
      endIso: end.toISOString(),
      icsStart: compact(safeStart),
      icsEnd: compact(end),
      icsStamp: compact(new Date())
    };
  }

  submitOutlookDiscoveryBooking() {
    const err = this.validateBooking();
    if (err) {
      this.bookingStatus.set({ type: 'error', text: err });
      return;
    }

    const b = this.booking;
    const { startIso, endIso } = this.buildCalendarWindow();
    const subject = b.subject.trim() || `TriovateAI Discovery Call — ${b.interest}`;
    const bodyText = [
      `Organizer: ${this.site.email}`,
      `Attendee: ${b.fullName.trim()} <${b.workEmail.trim()}>`,
      `Organisation: ${b.company.trim()}`,
      `Area of Interest: ${b.interest}`,
      `Timezone: ${b.timezone}`,
      '',
      'How we can help:',
      b.purpose.trim()
    ].join('\n');

    const outlookUrl = new URL('https://outlook.office.com/calendar/0/deeplink/compose');
    outlookUrl.searchParams.set('path', '/calendar/action/compose');
    outlookUrl.searchParams.set('rru', 'addevent');
    outlookUrl.searchParams.set('to', `${this.site.email}; ${b.workEmail.trim()}`);
    outlookUrl.searchParams.set('subject', subject);
    outlookUrl.searchParams.set('body', bodyText);
    outlookUrl.searchParams.set('startdt', startIso);
    outlookUrl.searchParams.set('enddt', endIso);

    window.open(outlookUrl.toString(), '_blank', 'noopener,noreferrer');
    this.bookingStatus.set({
      type: 'success',
      text: `Outlook event draft opened for ${this.site.email} and ${b.workEmail.trim()}. You can also download the .ICS file below or email ${this.site.email} directly.`
    });
  }

  downloadIcsInvite() {
    const err = this.validateBooking();
    if (err) {
      this.bookingStatus.set({ type: 'error', text: err });
      return;
    }

    const b = this.booking;
    const { icsStart, icsEnd, icsStamp } = this.buildCalendarWindow();
    const uid = `triovate-discovery-${Date.now()}@triovateai.com`;
    const esc = (v: string) =>
      v.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

    const subject = b.subject.trim() || `TriovateAI Discovery Call — ${b.interest}`;
    const desc = [
      `Area of Interest: ${b.interest}`,
      `Organisation: ${b.company.trim()}`,
      `Notes: ${b.purpose.trim()}`,
      `Host: ${this.site.email}`
    ].join('\n');

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//TriovateAI//Discovery Scheduler//EN',
      'METHOD:REQUEST',
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${icsStamp}`,
      `DTSTART:${icsStart}`,
      `DTEND:${icsEnd}`,
      `SUMMARY:${esc(subject)}`,
      `DESCRIPTION:${esc(desc)}`,
      `ORGANIZER;CN="TriovateAI":mailto:${this.site.email}`,
      `ATTENDEE;CN="TriovateAI":mailto:${this.site.email}`,
      `ATTENDEE;CN="${esc(b.fullName.trim())}";RSVP=TRUE:mailto:${b.workEmail.trim()}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TriovateAI-Discovery-Call-${b.date || 'invite'}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    this.bookingStatus.set({
      type: 'success',
      text: `Calendar invite (.ics) downloaded for ${this.site.email} and ${b.workEmail.trim()}.`
    });
  }

  // ================= DYNAMIC SEO, CANONICAL & JSON-LD =================
  private updateSeoMetadata(route: AppRoute) {
    const meta = ROUTE_META[route] || ROUTE_META['/404'];
    document.title = meta.title;

    this.upsertMeta('name', 'description', meta.description);
    this.upsertMeta('property', 'og:title', meta.title);
    this.upsertMeta('property', 'og:description', meta.description);
    this.upsertMeta('property', 'og:url', `${this.site.domain}${route === '/' ? '' : route}`);
    this.upsertMeta('property', 'og:image', `${this.site.domain}${this.site.ogImage}`);
    this.upsertMeta('name', 'twitter:card', 'summary_large_image');
    this.upsertMeta('name', 'twitter:title', meta.title);
    this.upsertMeta('name', 'twitter:description', meta.description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${this.site.domain}${route === '/' ? '/' : route}`;

    this.injectStructuredData(route, meta);
  }

  private upsertMeta(attr: 'name' | 'property', key: string, content: string) {
    let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.content = content;
  }

  private injectStructuredData(route: AppRoute, meta: { breadcrumb?: { label: string; path?: AppRoute }[] }) {
    const existing = document.getElementById('triovate-jsonld');
    if (existing) existing.remove();

    const graph: any[] = [
      {
        '@type': 'Organization',
        name: this.site.companyName,
        url: this.site.domain,
        email: this.site.email,
        sameAs: [this.site.linkedinHref],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Plot #901, Flat #302, DSR Tranquil, Ayyappa Society Main Road, Madhapur',
          addressLocality: 'Hyderabad',
          addressRegion: 'Telangana',
          postalCode: '500081',
          addressCountry: 'IN'
        }
      },
      {
        '@type': 'WebSite',
        name: this.site.shortName,
        url: this.site.domain
      }
    ];

    if (meta.breadcrumb?.length) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: meta.breadcrumb.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.label,
          item: b.path ? `${this.site.domain}${b.path}` : `${this.site.domain}${route}`
        }))
      });
    }

    if (route === '/') {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: this.homeFaqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      });
    }

    const script = document.createElement('script');
    script.id = 'triovate-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
    document.head.appendChild(script);
  }
}
