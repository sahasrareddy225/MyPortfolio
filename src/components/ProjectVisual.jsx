import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Database,
  HelpCircle,
  Network,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';

function ProjectPulsePreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between p-5 text-white">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#93C5FD]/35 bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#DBEAFE] backdrop-blur-sm">
          <Network className="h-3 w-3 text-[#93C5FD]" aria-hidden="true" />
          Spring Cloud · Eureka
        </span>
        <span className="font-mono text-[10px] text-[#93C5FD]">Microservices</span>
      </div>

      <div className="my-auto py-3">
        <div className="mx-auto flex w-fit items-center gap-2 rounded-xl border border-[#93C5FD]/50 bg-[#2563EB]/35 px-4 py-2 shadow-lg backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-[#93C5FD]" />
          <span className="font-mono text-[11px] font-semibold text-white">
            Eureka Discovery Server
          </span>
        </div>

        <div className="mx-auto grid max-w-[290px] grid-cols-3 gap-2.5 pt-3">
          {[
            { name: 'Projects', sub: 'REST API' },
            { name: 'Tasks', sub: 'Tracking' },
            { name: 'Teams', sub: 'Collab' },
          ].map((svc) => (
            <div key={svc.name} className="flex flex-col items-center">
              <div className="h-3.5 w-px bg-[#93C5FD]/55" />
              <div className="w-full rounded-xl border border-white/15 bg-white/10 px-2 py-2.5 text-center backdrop-blur-sm">
                <p className="font-mono text-[10px] font-semibold text-white">{svc.name}</p>
                <p className="mt-0.5 text-[9px] text-[#BFDBFE]">{svc.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/12 pt-3">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-medium text-[#DBEAFE]">
          <Database className="h-3 w-3 text-[#93C5FD]" aria-hidden="true" />
          MySQL Storage
        </div>
        <span className="rounded-md border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[#DBEAFE]">
          Maven · Postman
        </span>
      </div>
    </div>
  );
}

function CulinaryConnectPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[#2563EB]">
          <UtensilsCrossed className="h-3 w-3" aria-hidden="true" />
          Recipe Hub
        </span>
        <span className="font-mono text-[10px] font-medium text-[#102D59]/70">
          Role-Based Access
        </span>
      </div>

      <div className="my-auto grid grid-cols-5 gap-3 py-3">
        <div className="col-span-3 flex flex-col gap-2 rounded-xl border border-[#DBEAFE] bg-white p-3 shadow-[0_6px_18px_-10px_rgba(16,45,89,0.2)]">
          <div className="h-12 w-full rounded-lg bg-gradient-to-br from-[#102D59] via-[#2563EB] to-[#60A5FA] p-2">
            <span className="inline-block rounded bg-white/95 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#102D59]">
              Featured Recipe
            </span>
          </div>
          <div className="h-2 w-4/5 rounded-full bg-[#102D59]/20" />
          <div className="h-1.5 w-3/5 rounded-full bg-[#64748B]/25" />
          <div className="mt-1 flex gap-1.5">
            <span className="rounded-md bg-[#DBEAFE] px-1.5 py-0.5 text-[9px] font-semibold text-[#102D59]">
              Share
            </span>
            <span className="rounded-md bg-[#EFF6FF] px-1.5 py-0.5 text-[9px] font-semibold text-[#2563EB]">
              Discover
            </span>
          </div>
        </div>

        <div className="col-span-2 flex flex-col justify-between rounded-xl border border-[#DBEAFE] bg-white p-3 shadow-[0_6px_18px_-10px_rgba(16,45,89,0.2)]">
          <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#2563EB]">
            Leaderboard
          </p>
          <div className="space-y-1.5 py-2">
            {['01', '02', '03'].map((rank, i) => (
              <div
                key={rank}
                className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 ${
                  i === 0 ? 'bg-[#DBEAFE]' : 'bg-[#EFF6FF]'
                }`}
              >
                <span className="font-mono text-[9px] font-bold text-[#102D59]">
                  {rank}
                </span>
                <div className="h-1.5 flex-1 rounded-full bg-[#2563EB]/30" />
              </div>
            ))}
          </div>
          <p className="text-[9px] font-semibold text-[#64748B]">RBAC Enabled</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#BFDBFE]/70 pt-3">
        <span className="text-[10px] font-semibold text-[#102D59]">
          Spring Boot REST APIs
        </span>
        <span className="rounded-md border border-[#BFDBFE] bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#2563EB]">
          MySQL
        </span>
      </div>
    </div>
  );
}

function PaySimPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[#102D59]">
          <ShieldCheck className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
          PaySim Dataset
        </span>
        <span className="font-mono text-[10px] font-medium text-[#2563EB]">
          TensorFlow
        </span>
      </div>

      <div className="my-auto py-3">
        <div className="rounded-xl border border-[#BFDBFE] bg-white p-3.5 shadow-[0_8px_22px_-12px_rgba(16,45,89,0.2)]">
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#102D59]">
              <Activity className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
              Transaction Anomaly Pipeline
            </span>
          </div>

          <svg viewBox="0 0 260 56" className="h-12 w-full" aria-hidden="true">
            <defs>
              <linearGradient id="paysimBlueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 44 C26 42, 42 38, 68 39 C92 40, 108 16, 130 18 C152 20, 168 41, 194 37 C216 34, 236 28, 260 30 L260 56 L0 56 Z"
              fill="url(#paysimBlueFill)"
            />
            <path
              d="M0 44 C26 42, 42 38, 68 39 C92 40, 108 16, 130 18 C152 20, 168 41, 194 37 C216 34, 236 28, 260 30"
              fill="none"
              stroke="#2563EB"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="130" cy="18" r="4.2" fill="#FFFFFF" stroke="#102D59" strokeWidth="2.2" />
          </svg>

          <div className="mt-2 grid grid-cols-3 gap-1.5 text-center">
            {['Preprocess', 'DL Model', 'Predict'].map((step, index) => (
              <div
                key={step}
                className={`rounded-md px-1.5 py-1 font-mono text-[9px] font-semibold ${
                  index === 1
                    ? 'bg-[#102D59] text-white'
                    : 'bg-[#EFF6FF] text-[#2563EB]'
                }`}
              >
                {step}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#BFDBFE]/70 pt-3">
        <span className="text-[10px] font-semibold text-[#102D59]">
          Deep Learning Inference
        </span>
        <span className="rounded-md border border-[#BFDBFE] bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#2563EB]">
          FastAPI · Streamlit
        </span>
      </div>
    </div>
  );
}

function BriefReadyPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between p-5 text-white">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#93C5FD]/40 bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-sm">
          <Sparkles className="h-3 w-3 text-[#93C5FD]" aria-hidden="true" />
          Gemini API
        </span>
        <span className="font-mono text-[10px] text-[#DBEAFE]">Zod Validated</span>
      </div>

      <div className="my-auto space-y-2 py-3">
        {[
          { icon: CheckCircle2, label: 'Confirmed Requirements', pill: 'Structured', accent: 'bg-[#2563EB] text-white' },
          { icon: HelpCircle, label: 'Unclear Items', pill: 'Clarify', accent: 'bg-[#93C5FD]/25 text-[#DBEAFE]' },
          { icon: AlertTriangle, label: 'Missing Details', pill: 'Questions', accent: 'bg-white/15 text-white' },
        ].map(({ icon: Icon, label, pill, accent }) => (
          <div
            key={label}
            className="flex items-center justify-between rounded-xl border border-white/18 bg-white/10 px-3 py-2.5 backdrop-blur-sm"
          >
            <div className="flex items-center gap-2">
              <Icon className="h-3.5 w-3.5 text-[#93C5FD]" aria-hidden="true" />
              <span className="text-[11px] font-semibold text-white">{label}</span>
            </div>
            <span className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold ${accent}`}>
              {pill}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-white/15 pt-3">
        <span className="text-[10px] font-medium text-[#DBEAFE]">
          Node.js · Express.js
        </span>
        <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#102D59]">
          Live Demo
        </span>
      </div>
    </div>
  );
}

const PREVIEW_MAP = {
  projectpulse: {
    Component: ProjectPulsePreview,
    bgClass: 'bg-navy-blueprint',
  },
  culinaryconnect: {
    Component: CulinaryConnectPreview,
    bgClass: 'bg-gradient-to-br from-[#EFF6FF] via-[#DBEAFE]/70 to-[#BFDBFE]/60',
  },
  paysim: {
    Component: PaySimPreview,
    bgClass: 'bg-gradient-to-br from-[#DBEAFE]/70 via-[#EFF6FF] to-[#DBEAFE]',
  },
  briefready: {
    Component: BriefReadyPreview,
    bgClass: 'bg-gradient-to-br from-[#102D59] via-[#1E40AF] to-[#2563EB]',
  },
};

export function ProjectVisual({ project }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.screenshot && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[24px] border-b border-[#E5EAF2] bg-[#EFF6FF]">
        <img
          src={project.screenshot}
          alt={`Screenshot of ${project.title}`}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  const config = PREVIEW_MAP[project.visualType] || PREVIEW_MAP.projectpulse;
  const Preview = config.Component;
  const isDark =
    project.visualType === 'projectpulse' || project.visualType === 'briefready';

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-t-[24px] border-b border-[#E5EAF2] ${config.bgClass}`}
    >
      {!isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-blue-dots opacity-45"
        />
      )}
      <div className="relative h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        <Preview />
      </div>
    </div>
  );
}
