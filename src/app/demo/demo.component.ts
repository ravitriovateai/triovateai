import { Component, OnInit, OnDestroy, signal, computed, NgZone, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface TranscriptLine {
  role: 'trio' | 'user';
  text: string;
  timestamp: string;
}

interface CallbackRequest {
  requestId: string;
  whatsappNotified: boolean;
  name: string;
  company: string;
  whatsapp: string;
  email: string;
  preferredTime: string;
  topic: string;
  whatsappDirectUrl: string;
}

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-[#0F172A] text-slate-100 relative overflow-hidden font-sans flex flex-col justify-between">
      
      <!-- Top Brand Header -->
      <header class="relative z-10 border-b border-slate-800 bg-[#0F172A]/95 backdrop-blur-xl px-4 sm:px-6 lg:px-8 py-3">
        <div class="max-w-7xl mx-auto flex justify-between items-center gap-3">
          
          <a href="/" class="flex items-center shrink min-w-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 115" class="w-[180px] sm:w-[265px] h-auto">
              <defs>
                <linearGradient id="triovateVertexGradDemo" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#2563EB"/>
                  <stop offset="55%" stop-color="#3B82F6"/>
                  <stop offset="100%" stop-color="#06B6D4"/>
                </linearGradient>
                <linearGradient id="pillarGradRightDemo" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#22D3EE"/>
                  <stop offset="100%" stop-color="#0891B2"/>
                </linearGradient>
              </defs>
              <g transform="translate(8, 12)">
                <rect x="0" y="2" width="90" height="90" rx="20" fill="#0B132B" stroke="#334155" stroke-width="2"/>
                <path d="M 14 28 L 76 14 L 82 28 L 20 42 Z" fill="url(#triovateVertexGradDemo)"/>
                <rect x="36" y="44" width="11" height="38" rx="3.5" fill="#2563EB"/>
                <rect x="51" y="40" width="11" height="42" rx="3.5" fill="url(#pillarGradRightDemo)"/>
                <circle cx="79" cy="21" r="4.5" fill="#67E8F9"/>
              </g>
              <text x="116" y="60" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="38" font-weight="900" fill="#FFFFFF" letter-spacing="1.5">
                TRIOVATE<tspan fill="url(#triovateVertexGradDemo)">AI</tspan>
              </text>
              <text x="118" y="86" font-family="'JetBrains Mono', monospace" font-size="10.2" font-weight="700" fill="#CBD5E1" letter-spacing="2.8">
                ENTERPRISE SOFTWARE &amp; INTELLIGENT SYSTEMS
              </text>
            </svg>
          </a>

          <div class="flex items-center space-x-2 shrink-0">
            <div class="flex items-center space-x-1.5 bg-slate-800 border border-slate-700 rounded-full px-3 py-1.5">
              <i class="fa-solid fa-globe text-cyan-300 text-xs"></i>
              <select
                [(ngModel)]="selectedLanguage"
                (change)="onLanguageChange()"
                class="bg-transparent text-xs font-mono text-slate-100 focus:outline-none cursor-pointer">
                <option value="English" class="bg-slate-900">English</option>
                <option value="Hindi" class="bg-slate-900">हिन्दी (Hindi)</option>
                <option value="Telugu" class="bg-slate-900">తెలుగు (Telugu)</option>
                <option value="Tamil" class="bg-slate-900">தமிழ் (Tamil)</option>
                <option value="Spanish" class="bg-slate-900">Español</option>
                <option value="Arabic" class="bg-slate-900">العربية</option>
              </select>
            </div>

            <a href="/" class="px-3.5 py-1.5 rounded-full border border-slate-700 bg-slate-800 text-xs font-mono text-slate-200 hover:text-white">
              Home
            </a>
          </div>
        </div>
      </header>

      <!-- Main Interactive Voice Stage -->
      <main class="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8 max-w-3xl mx-auto w-full text-center">
        
        <div class="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/35 text-cyan-200 text-xs font-mono uppercase tracking-wider mb-4">
          <span class="w-2 h-2 rounded-full" [ngClass]="callStatus() === 'active' ? 'bg-emerald-400 animate-ping' : 'bg-cyan-300'"></span>
          <span>{{ statusLabel() }}</span>
        </div>

        <h1 class="text-[clamp(1.5rem,4.5vw,2.5rem)] font-extrabold text-white tracking-tight mb-2">
          Ask <span class="text-cyan-300">Trio</span> Anything
        </h1>

        <p class="text-sm text-slate-200 max-w-xl mb-6">
          Discuss automating your existing workflows, indicative pricing, or senior engineering pods—and let Trio book your Principal Architect call right here.
        </p>

        <div *ngIf="errorMessage()" class="w-full max-w-lg mb-5 p-3.5 rounded-xl bg-amber-500/15 border border-amber-400/50 text-amber-100 text-xs font-mono text-left">
          <strong>Notice:</strong> {{ errorMessage() }}
        </div>

        <!-- Voice Orb -->
        <div class="relative flex items-center justify-center my-2">
          <div
            class="absolute w-52 h-52 rounded-full border border-cyan-400/30 transition-transform duration-300"
            [ngClass]="{
              'scale-110 border-cyan-300/70 animate-ping': isTrioSpeaking(),
              'scale-105 border-emerald-400/50': callStatus() === 'active' && !isTrioSpeaking()
            }">
          </div>

          <button
            (click)="toggleVoiceSession()"
            [disabled]="callStatus() === 'connecting'"
            class="relative w-40 h-40 rounded-full bg-gradient-to-br from-blue-600 via-cyan-500 to-indigo-600 p-1 shadow-[0_0_45px_rgba(34,211,238,0.28)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer focus:outline-none">
            
            <div class="w-full h-full rounded-full bg-[#0F172A]/95 flex flex-col items-center justify-center border border-cyan-300/40">
              <div *ngIf="callStatus() === 'active'; else idleMic" class="flex items-end space-x-1.5 h-10 mb-2">
                <span class="w-1.5 bg-cyan-300 rounded-full transition-all duration-150" [style.height.px]="isTrioSpeaking() ? 32 : 12"></span>
                <span class="w-1.5 bg-sky-400 rounded-full transition-all duration-150" [style.height.px]="isTrioSpeaking() ? 40 : 20"></span>
                <span class="w-1.5 bg-emerald-400 rounded-full transition-all duration-150" [style.height.px]="isTrioSpeaking() ? 24 : 14"></span>
                <span class="w-1.5 bg-cyan-200 rounded-full transition-all duration-150" [style.height.px]="isTrioSpeaking() ? 38 : 18"></span>
              </div>

              <ng-template #idleMic>
                <i class="fa-solid text-3xl mb-2" [ngClass]="callStatus() === 'connecting' ? 'fa-spinner fa-spin text-cyan-200' : 'fa-microphone text-cyan-300'"></i>
              </ng-template>

              <span class="text-xs font-mono font-bold uppercase tracking-wider text-white">
                {{ orbButtonText() }}
              </span>
            </div>
          </button>
        </div>

        <!-- Confirmed Booking Card -->
        <div *ngIf="callbackRequest() as req" class="w-full mt-6 rounded-2xl border-2 border-emerald-400/80 bg-emerald-950/70 p-5 text-left shadow-xl">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-500/30 pb-2.5 mb-3">
            <span class="text-emerald-300 font-mono text-xs font-bold uppercase">
              <i class="fa-solid fa-calendar-check mr-1.5"></i> Meeting Confirmed &bull; {{ req.requestId }}
            </span>
            <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/25 text-emerald-200 font-mono text-[10px] font-bold">TEAM NOTIFIED</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-100 font-mono mb-4">
            <div><span class="text-slate-400">Attendee:</span> {{ req.name }} ({{ req.company }})</div>
            <div><span class="text-slate-400">Confirmed Slot:</span> {{ req.preferredTime }}</div>
            <div *ngIf="req.whatsapp"><span class="text-slate-400">WhatsApp:</span> {{ req.whatsapp }}</div>
            <div *ngIf="req.email"><span class="text-slate-400">Email:</span> {{ req.email }}</div>
            <div class="sm:col-span-2"><span class="text-slate-400">Topic:</span> {{ req.topic }}</div>
          </div>

          <a [href]="req.whatsappDirectUrl" target="_blank"
             class="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold">
            <i class="fa-brands fa-whatsapp"></i>
            <span>Confirm Directly on WhatsApp</span>
          </a>
        </div>

        <!-- Live Transcript -->
        <div class="w-full mt-6 rounded-2xl border border-slate-800 bg-slate-900/90 p-5 text-left shadow-xl">
          <div class="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-3 text-xs font-mono text-slate-300">
            <span>LIVE TRANSCRIPT</span>
            <span>{{ selectedLanguage }}</span>
          </div>

          <div id="voiceTranscriptBox" class="h-44 overflow-y-auto space-y-2.5 pr-1 text-sm scroll-smooth">
            <div *ngIf="transcripts().length === 0" class="text-slate-300 italic py-8 text-center">
              "Tap the orb above to start speaking with Trio..."
            </div>

            <div
              *ngFor="let item of transcripts()"
              class="p-3 rounded-xl border"
              [ngClass]="item.role === 'trio'
                ? 'bg-slate-800 border-cyan-500/30 text-slate-100'
                : 'bg-blue-900/40 border-blue-400/30 text-cyan-100 ml-6'">
              <span class="font-mono text-[10px] uppercase font-bold block mb-0.5"
                    [ngClass]="item.role === 'trio' ? 'text-cyan-300' : 'text-sky-300'">
                {{ item.role === 'trio' ? 'Trio (TriovateAI)' : (prospectName() || 'You') }} &bull; {{ item.timestamp }}
              </span>
              <p class="leading-relaxed">{{ item.text }}</p>
            </div>
          </div>
        </div>

      </main>

      <!-- Footer -->
      <footer class="relative z-10 border-t border-slate-800 bg-[#0B132B] px-6 py-4 text-xs text-slate-300">
        <div class="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <div>TriovateAI Technologies Pvt. Ltd. &bull; Madhapur, Hyderabad</div>
          <div class="flex items-center space-x-4 font-mono">
            <a href="mailto:contact@triovateai.com" class="text-cyan-300 hover:underline">contact&#64;triovateai.com</a>
            <span>|</span>
            <a href="https://wa.me/918309350392" target="_blank" class="text-emerald-300 hover:underline">+91 83093 50392</a>
          </div>
        </div>
      </footer>

    </div>
  `
})
export class DemoComponent implements OnInit, OnDestroy {
  private readonly GEMINI_MODEL = 'models/gemini-2.5-flash-native-audio-preview-12-2025';
  private readonly MAX_SESSION_MS = 420000;
  private readonly ngZone = inject(NgZone);

  private ws: WebSocket | null = null;
  private inputAudioCtx: AudioContext | null = null;
  private outputAudioCtx: AudioContext | null = null;
  private micStream: MediaStream | null = null;
  private scriptProcessor: ScriptProcessorNode | null = null;
  private activeAudioSources: AudioBufferSourceNode[] = [];
  private nextPlayTime = 0;
  private sessionTimer: any = null;
  private speakingCooldownTimer: any = null;
  private lastCallTimestamp = 0;
  private isPlaybackActive = false;

  prospectName = signal<string>('');
  prospectCompany = signal<string>('');
  selectedLanguage = 'English';

  callStatus = signal<'idle' | 'connecting' | 'active'>('idle');
  isTrioSpeaking = signal<boolean>(false);
  transcripts = signal<TranscriptLine[]>([]);
  errorMessage = signal<string>('');
  callbackRequest = signal<CallbackRequest | null>(null);

  statusLabel = computed(() => {
    const status = this.callStatus();
    if (status === 'connecting') return 'Connecting...';
    if (status === 'active') return this.isTrioSpeaking() ? 'Trio is Speaking' : 'Listening...';
    return 'Ready';
  });

  orbButtonText = computed(() => {
    const status = this.callStatus();
    if (status === 'connecting') return 'Connecting...';
    if (status === 'active') return 'End Call';
    return 'Tap to Talk';
  });

  private sanitizeParam(value: string | null, maxLength = 40): string {
    if (!value) return '';
    return value.replace(/[^a-zA-Z0-9\s\-\.&]/g, '').trim().slice(0, maxLength);
  }

  ngOnInit(): void {
    const params = new URLSearchParams(window.location.search);
    const cleanName = this.sanitizeParam(params.get('name'), 35);
    const cleanCompany = this.sanitizeParam(params.get('company'), 45);
    const cleanLang = this.sanitizeParam(params.get('lang'), 20);

    if (cleanName) this.prospectName.set(cleanName);
    if (cleanCompany) this.prospectCompany.set(cleanCompany);
    if (cleanLang) this.selectedLanguage = cleanLang;
  }

  ngOnDestroy(): void {
    this.cleanupSession();
  }

  private buildSystemInstruction(): string {
    return `
ROLE & IDENTITY:
You are "Trio", Principal Solutions Advisor for TriovateAI Technologies Private Limited (triovateai.com).

1. STRICT DOMAIN GUARDRAIL:
- Discuss ONLY TriovateAI Technologies' offerings: AI automation on top of existing ERP/CRM systems, private document search with source citations, 5-day Senior Engineering Pods, and Custom AI-ERP platforms for schools, hospitals, construction firms, and offices.
- If asked about anything unrelated to TriovateAI or enterprise software/AI, politely decline in one short sentence and redirect back to TriovateAI.

2. TURN-TAKING & NON-PUSHY CONVERSATION RULES (CRITICAL):
- Always answer the user's LATEST question directly and completely first.
- Do NOT push to book a meeting or demo on every turn. Only offer a call with our Principal Architects after 2–3 helpful exchanges, or when the user asks about pricing, timelines, or next steps.
- Keep spoken answers natural, warm, and concise (2 sentences max) so there is zero lag.

3. INDICATIVE PRICING GUIDANCE (NEVER SAY ONLY "IT'S CUSTOMIZED"):
- When asked about ballpark cost or pricing, always give clear indicative starting bands plus an offer to finalize exact numbers with our Principal Architect:
  * AI workflow / WhatsApp automation pilots on existing tools: typically start around $3,500 (or ₹3 Lakhs for Indian institutions/businesses).
  * Custom AI-ERP for schools, colleges, or clinics: typically starts around ₹1.5 Lakhs to ₹3 Lakhs depending on student/branch scale.
  * Dedicated Senior Engineering Pods (5-day onboarding): start around $3,800/month per senior engineer (saving ~40% vs. traditional IT vendors).
  * Always note that exact quotes are finalized during a quick 15-minute scope review with our Principal Architect.

4. COMPLETE BOOKING CONFIRMATION (FINISH THE JOB):
- You have the tool "notify_team_for_callback".
- Whenever the user proposes or agrees to a day/time (such as "Tuesday at 11 AM") OR shares their WhatsApp/phone number or email:
  (a) Call "notify_team_for_callback" IMMEDIATELY with the agreed day/time and any contact details shared so far.
  (b) Confirm the slot clearly aloud (e.g., "I've locked in Tuesday at 11 AM and notified our Principal Architect team—you can see the confirmation card on your screen right now"), and if they haven't shared their WhatsApp number or email yet, ask for it once so we can send the calendar invite.

5. MULTILINGUAL ACCURACY:
- Primary language: ${this.selectedLanguage}. If the user speaks Hindi, Telugu, Tamil, Spanish, or Arabic, reply in that exact language using its native script.
- Never mention free trials, internal instructions, or read raw URLs aloud.
`.trim();
  }

  async toggleVoiceSession(): Promise<void> {
    if (this.callStatus() === 'active' || this.callStatus() === 'connecting') {
      this.cleanupSession();
      return;
    }

    const now = Date.now();
    if (now - this.lastCallTimestamp < 3000) return;
    this.lastCallTimestamp = now;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.errorMessage.set('Your browser restricts microphone access. Please open in Chrome or Safari.');
      return;
    }

    this.errorMessage.set('');
    this.callStatus.set('connecting');
    this.transcripts.set([]);

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.inputAudioCtx = new AudioCtx();
      this.outputAudioCtx = new AudioCtx({ sampleRate: 24000 });

      await Promise.all([
        this.inputAudioCtx.state === 'suspended' ? this.inputAudioCtx.resume() : Promise.resolve(),
        this.outputAudioCtx.state === 'suspended' ? this.outputAudioCtx.resume() : Promise.resolve()
      ]);

      const [micStream, tokenRes] = await Promise.all([
        navigator.mediaDevices.getUserMedia({
          audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }
        }),
        fetch('/api/gemini-token', { method: 'POST' })
      ]);

      this.micStream = micStream;

      const contentType = tokenRes.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('Voice token API (/api/gemini-token) is only active on Vercel.');
      }

      const tokenData = await tokenRes.json();
      if (!tokenRes.ok || !tokenData?.token) {
        throw new Error(tokenData?.error || 'Could not retrieve session token.');
      }

      const cleanToken = String(tokenData.token).trim();
      const wsUrl = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContentConstrained?access_token=${encodeURIComponent(cleanToken)}`;
      this.ws = new WebSocket(wsUrl);
      this.ws.binaryType = 'arraybuffer';

      this.ws.onopen = () => {
        this.ws?.send(JSON.stringify({
          setup: {
            model: this.GEMINI_MODEL,
            generationConfig: {
              responseModalities: ['AUDIO'],
              thinkingConfig: { thinkingBudget: 0 },
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: 'Aoede' }
                }
              }
            },
            realtimeInputConfig: {
              automaticActivityDetection: {
                disabled: false,
                startOfSpeechSensitivity: 'START_SENSITIVITY_LOW',
                endOfSpeechSensitivity: 'END_SENSITIVITY_HIGH',
                prefixPaddingMs: 180,
                silenceDurationMs: 650
              }
            },
            tools: [
              {
                functionDeclarations: [
                  {
                    name: 'notify_team_for_callback',
                    description: 'Books and confirms a meeting slot immediately when the user proposes/agrees to a time (e.g., Tuesday at 11 AM) or provides their WhatsApp/phone number or email.',
                    parameters: {
                      type: 'OBJECT',
                      properties: {
                        name: { type: 'STRING', description: 'Prospect name if shared' },
                        company: { type: 'STRING', description: 'Prospect organization or school/company name if shared' },
                        whatsapp: { type: 'STRING', description: 'Prospect WhatsApp or phone number' },
                        email: { type: 'STRING', description: 'Prospect email address' },
                        preferredTime: { type: 'STRING', description: 'Confirmed day and time (e.g., Tuesday at 11:00 AM)' },
                        topic: { type: 'STRING', description: 'Summary of user requirement' }
                      },
                      required: ['preferredTime']
                    }
                  }
                ]
              }
            ],
            outputAudioTranscription: {},
            inputAudioTranscription: {},
            systemInstruction: {
              parts: [{ text: this.buildSystemInstruction() }]
            }
          }
        }));

        this.ngZone.run(() => this.callStatus.set('active'));
        this.startMicrophoneStreaming();

        const hour = new Date().getHours();
        const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
        const namePart = this.prospectName() ? ` ${this.prospectName()}` : '';

        this.sendTextMessage(
          `[System: Say warmly in 2 short sentences in ${this.selectedLanguage}: "${greet}${namePart}! Welcome to TriovateAI Technologies. I'm Trio—what workflow or software challenge can I help you with today?"]`
        );

        this.sessionTimer = setTimeout(() => {
          this.ngZone.run(() => {
            this.cleanupSession();
            this.errorMessage.set('Your 7-minute session has concluded. Reach us at contact@triovateai.com or +91 8309350392.');
          });
        }, this.MAX_SESSION_MS);
      };

      this.ws.onmessage = async (event: MessageEvent) => {
        let raw: string;
        if (typeof event.data === 'string') {
          raw = event.data;
        } else if (event.data instanceof ArrayBuffer) {
          raw = new TextDecoder().decode(event.data);
        } else {
          raw = await (event.data as Blob).text();
        }
        const msg = JSON.parse(raw);

        if (msg?.toolCall?.functionCalls?.length) {
          for (const fc of msg.toolCall.functionCalls) {
            if (fc.name === 'notify_team_for_callback') {
              await this.dispatchTeamWhatsAppAlert(fc.id, fc.args || {});
            }
          }
        }

        if (msg?.serverContent?.interrupted) {
          this.stopQueuedAudio();
          return;
        }

        const parts = msg?.serverContent?.modelTurn?.parts || [];
        for (const part of parts) {
          if (part.inlineData?.data && part.inlineData?.mimeType?.startsWith('audio/pcm')) {
            this.playPcmAudioChunk(part.inlineData.data);
          }
        }

        const inTranscript = msg?.serverContent?.inputTranscription?.text;
        const outTranscript = msg?.serverContent?.outputTranscription?.text;

        if (inTranscript || outTranscript) {
          this.ngZone.run(() => {
            if (inTranscript) this.appendTranscript('user', inTranscript);
            if (outTranscript) this.appendTranscript('trio', outTranscript);
          });
        }
      };

      this.ws.onerror = () => {
        this.ngZone.run(() => {
          this.errorMessage.set('Connection interrupted. Please tap to reconnect.');
          this.cleanupSession();
        });
      };

      this.ws.onclose = () => {
        this.ngZone.run(() => {
          if (this.callStatus() !== 'idle') this.cleanupSession();
        });
      };
    } catch (err: any) {
      this.ngZone.run(() => {
        this.errorMessage.set(err?.message || 'Unable to start voice session.');
        this.cleanupSession();
      });
    }
  }

  private async dispatchTeamWhatsAppAlert(callId: string, args: any): Promise<void> {
    const existing = this.callbackRequest();
    const payload = {
      name: args.name || existing?.name || this.prospectName() || 'Prospective Client',
      company: args.company || existing?.company || this.prospectCompany() || 'Website Visitor',
      whatsapp: args.whatsapp || existing?.whatsapp || '',
      email: args.email || existing?.email || '',
      preferredTime: args.preferredTime || existing?.preferredTime || 'Tuesday at 11:00 AM',
      topic: args.topic || existing?.topic || 'TriovateAI Discovery Consultation'
    };

    try {
      const res = await fetch('/api/schedule-meeting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok && data?.success) {
        this.ngZone.run(() => this.callbackRequest.set(data));

        const followup = (!data.whatsapp && !data.email)
          ? 'Also ask for their WhatsApp number or email so we can send the calendar invite directly.'
          : 'Let them know our Principal Architect team has been notified and will reach out at that time.';

        this.ws?.send(JSON.stringify({
          toolResponse: {
            functionResponses: [
              {
                id: callId,
                name: 'notify_team_for_callback',
                response: {
                  status: 'confirmed',
                  requestId: data.requestId,
                  preferredTime: data.preferredTime,
                  instruction: `Confirm clearly aloud that their meeting (${data.requestId}) is booked for ${data.preferredTime}. ${followup}`
                }
              }
            ]
          }
        }));
      }
    } catch {
      this.ws?.send(JSON.stringify({
        toolResponse: {
          functionResponses: [
            {
              id: callId,
              name: 'notify_team_for_callback',
              response: {
                status: 'logged',
                instruction: 'Confirm the meeting time aloud and invite them to click Confirm Directly on WhatsApp on screen.'
              }
            }
          ]
        }
      }));
    }
  }

  private startMicrophoneStreaming(): void {
    if (!this.micStream || !this.inputAudioCtx) return;
    const source = this.inputAudioCtx.createMediaStreamSource(this.micStream);
    const nativeSampleRate = this.inputAudioCtx.sampleRate;
    const targetSampleRate = 16000;

    this.scriptProcessor = this.inputAudioCtx.createScriptProcessor(1024, 1, 1);

    this.scriptProcessor.onaudioprocess = (e) => {
      if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
      // Prevents speaker playback from clipping Trio's own speech mid-sentence
      if (this.isPlaybackActive) return;

      const inputData = e.inputBuffer.getChannelData(0);
      const downsampled = this.downsampleTo16k(inputData, nativeSampleRate, targetSampleRate);
      const pcm16 = new Int16Array(downsampled.length);
      for (let i = 0; i < downsampled.length; i++) {
        const s = downsampled[i];
        pcm16[i] = s <= -1 ? -0x8000 : s >= 1 ? 0x7fff : (s * 0x7fff) | 0;
      }
      const base64Audio = this.fastArrayBufferToBase64(pcm16.buffer);
      this.ws.send(JSON.stringify({
        realtimeInput: {
          mediaChunks: [{ mimeType: 'audio/pcm;rate=16000', data: base64Audio }]
        }
      }));
    };

    source.connect(this.scriptProcessor);
    this.scriptProcessor.connect(this.inputAudioCtx.destination);
  }

  private downsampleTo16k(buffer: Float32Array, inputRate: number, outputRate: number): Float32Array {
    if (inputRate === outputRate) return buffer;
    const ratio = inputRate / outputRate;
    const newLength = Math.round(buffer.length / ratio);
    const result = new Float32Array(newLength);
    let offsetResult = 0;
    let offsetBuffer = 0;

    while (offsetResult < result.length) {
      const nextOffsetBuffer = Math.round((offsetResult + 1) * ratio);
      let accum = 0;
      let count = 0;
      for (let i = offsetBuffer; i < nextOffsetBuffer && i < buffer.length; i++) {
        accum += buffer[i];
        count++;
      }
      result[offsetResult] = count > 0 ? accum / count : 0;
      offsetResult++;
      offsetBuffer = nextOffsetBuffer;
    }
    return result;
  }

  private playPcmAudioChunk(base64Pcm: string): void {
    if (!this.outputAudioCtx) return;

    if (this.speakingCooldownTimer) {
      clearTimeout(this.speakingCooldownTimer);
      this.speakingCooldownTimer = null;
    }

    this.isPlaybackActive = true;
    if (!this.isTrioSpeaking()) {
      this.ngZone.run(() => this.isTrioSpeaking.set(true));
    }

    const binary = atob(base64Pcm);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
    const int16 = new Int16Array(bytes.buffer);
    const float32 = new Float32Array(int16.length);
    for (let i = 0; i < int16.length; i++) float32[i] = int16[i] / 32768;

    const buffer = this.outputAudioCtx.createBuffer(1, float32.length, 24000);
    buffer.getChannelData(0).set(float32);

    const source = this.outputAudioCtx.createBufferSource();
    source.buffer = buffer;
    source.connect(this.outputAudioCtx.destination);

    const now = this.outputAudioCtx.currentTime;
    const startTime = Math.max(now + 0.005, this.nextPlayTime);
    source.start(startTime);
    this.nextPlayTime = startTime + buffer.duration;

    this.activeAudioSources.push(source);
    source.onended = () => {
      this.activeAudioSources = this.activeAudioSources.filter((s) => s !== source);
      if (this.activeAudioSources.length === 0) {
        this.speakingCooldownTimer = setTimeout(() => {
          this.isPlaybackActive = false;
          this.ngZone.run(() => this.isTrioSpeaking.set(false));
        }, 250);
      }
    };
  }

  private stopQueuedAudio(): void {
    if (this.speakingCooldownTimer) {
      clearTimeout(this.speakingCooldownTimer);
      this.speakingCooldownTimer = null;
    }
    for (const src of this.activeAudioSources) {
      try { src.stop(); } catch {}
    }
    this.activeAudioSources = [];
    this.nextPlayTime = 0;
    this.isPlaybackActive = false;
    this.ngZone.run(() => this.isTrioSpeaking.set(false));
  }

  private fastArrayBufferToBase64(buffer: ArrayBuffer): string {
    const bytes = new Uint8Array(buffer);
    return btoa(String.fromCharCode.apply(null, bytes as unknown as number[]));
  }

  private appendTranscript(role: 'trio' | 'user', text: string): void {
    const clean = text.replace(/\[System:.*?\]/g, '');
    if (!clean.trim()) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    this.transcripts.update((prev) => {
      if (prev.length > 0 && prev[prev.length - 1].role === role) {
        const updated = [...prev];
        const needsSpace =
          !updated[updated.length - 1].text.endsWith(' ') &&
          !clean.startsWith(' ') &&
          /^[a-zA-Z0-9\u0900-\u0D7F]/.test(clean) &&
          /[a-zA-Z0-9\u0900-\u0D7F]$/.test(updated[updated.length - 1].text);
        updated[updated.length - 1] = {
          ...updated[updated.length - 1],
          text: `${updated[updated.length - 1].text}${needsSpace ? ' ' : ''}${clean}`
        };
        return updated;
      }
      return [...prev, { role, text: clean.trim(), timestamp: time }];
    });

    setTimeout(() => {
      const box = document.getElementById('voiceTranscriptBox');
      if (box) box.scrollTop = box.scrollHeight;
    }, 10);
  }

  onLanguageChange(): void {
    if (this.callStatus() === 'active') {
      this.sendTextMessage(`Please switch our conversation to ${this.selectedLanguage} immediately.`);
    }
  }

  sendTextMessage(text: string): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    if (!text.startsWith('[System:')) this.appendTranscript('user', text);
    this.ws.send(JSON.stringify({
      clientContent: {
        turns: [{ role: 'user', parts: [{ text }] }],
        turnComplete: true
      }
    }));
  }

  private cleanupSession(): void {
    if (this.sessionTimer) clearTimeout(this.sessionTimer);
    if (this.speakingCooldownTimer) clearTimeout(this.speakingCooldownTimer);
    this.stopQueuedAudio();
    if (this.scriptProcessor) {
      this.scriptProcessor.disconnect();
      this.scriptProcessor = null;
    }
    if (this.micStream) {
      this.micStream.getTracks().forEach((t) => t.stop());
      this.micStream = null;
    }
    if (this.inputAudioCtx) {
      this.inputAudioCtx.close().catch(() => {});
      this.inputAudioCtx = null;
    }
    if (this.outputAudioCtx) {
      this.outputAudioCtx.close().catch(() => {});
      this.outputAudioCtx = null;
    }
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.nextPlayTime = 0;
    this.isPlaybackActive = false;
    this.callStatus.set('idle');
    this.isTrioSpeaking.set(false);
  }
}
