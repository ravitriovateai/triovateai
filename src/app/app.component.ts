import { Component, signal, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DemoComponent } from './demo/demo.component';
import {
  AppRoute,
  ServiceSlug,
  SITE_CONFIG,
  ROUTE_META,
  SERVICES_DATA,
  INDUSTRIES_DATA,
  PILOT_SCENARIOS,
  INSIGHT_GUIDES,
  HOME_FAQS,
  HERO_DIAGRAM_TABS,
  INTEREST_MAP,
  ServiceDetail,
  IndustryDetail,
  InsightGuide,
  HeroDiagramTab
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
  readonly heroTabs = HERO_DIAGRAM_TABS;
  readonly currentYear = new Date().getFullYear();

  currentRoute = signal<AppRoute>('/');
  mobileMenuOpen = signal<boolean>(false);
  headerScrolled = signal<boolean>(false);

  activeHeroTabSlug = signal<ServiceSlug>('ai-automation');
  workFilter = signal<'All' | 'Enterprise Ops' | 'Education' | 'Construction' | 'Healthcare'>('All');
  insightFilter = signal<'All' | 'Modernisation' | 'AI Automation' | 'Operations'>('All');
  openFaqIndex = signal<number | null>(0);

  videoAvailable = signal<boolean>(false);
  videoPlaying = signal<boolean>(false);
  videoTranscriptOpen = signal<boolean>(false);

  brokenImages = signal<Record<string, boolean>>({});
  cookieConsent = signal<'unset' | 'accepted' | 'rejected'>('unset');
  trioQuickPanelOpen = signal<boolean>(false);

  booking: DiscoveryCallBooking = {
    fullName: '',
    workEmail: '',
    company: '',
    interest: 'AI Automation on Existing Systems',
    date: '',
    time: '',
    durationMinutes: 30,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
    subject: 'TriovateAI Discovery Call — Workflow & Scope Review',
    purpose: ''
  };
  bookingStatus = signal<{ type: 'success' | 'error'; text: string } | null>(null);

  private readonly validRoutes = new Set<AppRoute>(Object.keys(ROUTE_META) as AppRoute[]);
  private popstateHandler = () => this.syncRouteFromLocation(false);

  @HostListener('window:scroll')
  onScroll() {
    this.headerScrolled.set(window.scrollY > 12);
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.mobileMenuOpen.set(false);
    this.trioQuickPanelOpen.set(false);
  }

  ngOnInit() {
    this.loadCookiePreference();
    this.handleLegacyHashRedirects();
    this.syncRouteFromLocation(false);
    this.checkVideoAvailability();
    window.addEventListener('popstate', this.popstateHandler);
  }

  ngOnDestroy() {
    window.removeEventListener('popstate', this.popstateHandler);
  }

  private async checkVideoAvailability() {
    try {
      const res = await fetch(this.site.videoSrc, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      this.videoAvailable.set(res.ok && contentType.includes('video'));
    } catch {
      this.videoAvailable.set(false);
    }
  }

  onVideoPlaybackError() {
    this.videoPlaying.set(false);
    this.videoAvailable.set(false);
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
    const map: Record<string, string> = {
      '#services': '/services',
      '#offerings': '/services',
      '#industries': '/industries',
      '#erp-suite': '/services/custom-ai-erp',
      '#leadership': '/about',
      '#about': '/about',
      '#proof': '/pilots',
      '#work': '/pilots',
      '#book': '/contact#book-form',
      '#contact': '/contact#book-form'
    };
    if (map[hash]) {
      window.history.replaceState({}, '', map[hash]);
    }
  }

  private applyQueryParams(search: string) {
    const params = new URLSearchParams(search);
    const interestParam = params.get('interest') as ServiceSlug | null;
    if (interestParam && INTEREST_MAP[interestParam]) {
      this.booking.interest = INTEREST_MAP[interestParam];
    }
  }

  private scrollToTopInstant() {
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    html.scrollTop = 0;
    document.body.scrollTop = 0;
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      html.scrollTop = 0;
      document.body.scrollTop = 0;
      html.style.scrollBehavior = prevBehavior;
    });
  }

  private scrollToHashOrTop(hash: string) {
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          this.scrollToTopInstant();
        }
      }, 40);
    } else {
      this.scrollToTopInstant();
    }
  }

  private syncRouteFromLocation(forceScroll: boolean) {
    let path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
    if (path === '/work') {
      path = '/pilots';
      window.history.replaceState({}, '', '/pilots');
    }
    const resolved: AppRoute = this.validRoutes.has(path as AppRoute) ? (path as AppRoute) : '/404';
    this.currentRoute.set(resolved);
    this.applyQueryParams(window.location.search);
    this.updateSeoMetadata(resolved);

    if (forceScroll) {
      this.scrollToHashOrTop(window.location.hash);
    } else if (window.location.hash) {
      this.scrollToHashOrTop(window.location.hash);
    }
  }

  navigate(target: string, event?: Event) {
    if (event) event.preventDefault();
    this.mobileMenuOpen.set(false);
    this.trioQuickPanelOpen.set(false);

    const parsed = new URL(target, window.location.origin);
    let path = parsed.pathname.toLowerCase().replace(/\/+$/, '') || '/';
    if (path === '/work') path = '/pilots';

    const resolved: AppRoute = this.validRoutes.has(path as AppRoute) ? (path as AppRoute) : '/404';
    const nextUrl = `${resolved}${parsed.search}${parsed.hash}`;

    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

    this.currentRoute.set(resolved);
    this.applyQueryParams(parsed.search);
    this.updateSeoMetadata(resolved);
    this.scrollToHashOrTop(parsed.hash);
  }

  scrollToHomeVideo(event?: Event) {
    if (event) event.preventDefault();
    if (!this.videoAvailable()) return;
    if (this.currentRoute() !== '/') {
      this.navigate('/#intro-video');
    } else {
      document.getElementById('intro-video')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  getActiveHeroTab(): HeroDiagramTab {
    return this.heroTabs.find(t => t.slug === this.activeHeroTabSlug()) || this.heroTabs[0];
  }

  onHeroTabKeydown(event: KeyboardEvent, index: number) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (index + delta + this.heroTabs.length) % this.heroTabs.length;
    this.activeHeroTabSlug.set(this.heroTabs[nextIdx].slug);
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

  getActiveInsight(): InsightGuide | undefined {
    return this.insightGuides.find(g => g.route === this.currentRoute());
  }

  getRelatedInsights(currentSlug: string): InsightGuide[] {
    return this.insightGuides.filter(g => g.slug !== currentSlug);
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
    return Boolean(src) && !this.brokenImages()[src];
  }

  // ================= OUTLOOK / .ICS CALENDAR-INVITE BOOKING =================
  private validateBooking(): string | null {
    const b = this.booking;
    if (!b.fullName.trim()) return 'Please enter your name.';
    if (!b.workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.workEmail.trim())) {
      return 'Please enter a valid work email address.';
    }
    if (!b.company.trim()) return 'Please enter your company or institution name.';
    if (!b.purpose.trim()) return 'Please share a brief note on how we can help.';
    if (!b.date || !b.time) return 'Please choose a preferred date and time to generate the calendar invite.';
    return null;
  }

  private buildCalendarWindow() {
    const start = new Date(`${this.booking.date}T${this.booking.time}:00`);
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
      text: `Outlook calendar invite draft opened for ${this.site.email} and ${b.workEmail.trim()}. Click Send in Outlook to confirm, or download the .ICS file below.`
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
      'STATUS:TENTATIVE',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TriovateAI-Discovery-Call-${b.date}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    this.bookingStatus.set({
      type: 'success',
      text: `Calendar invite (.ics) downloaded for ${this.site.email} and ${b.workEmail.trim()}.`
    });
  }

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
