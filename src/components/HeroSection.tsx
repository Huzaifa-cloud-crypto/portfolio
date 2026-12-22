import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-20">
      <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Typographic Hierarchy */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-sm font-medium text-[#22D3EE]">
              {PROFILE.shortRole} · {PROFILE.location}
            </p>
            <h1 className="mt-4 text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#F1F5F9]">
              {PROFILE.headline}
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-[1.68] text-[#B7C3D4]">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#22D3EE] px-5 py-2.5 text-sm font-semibold text-[#090B0E] whitespace-nowrap transition-colors hover:bg-[#67E8F9]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#263140] bg-[#10141A] px-5 py-2.5 text-sm font-medium text-[#F1F5F9] whitespace-nowrap transition-colors hover:border-[#22D3EE]/50 hover:bg-[#151B23]"
              >
                <FileText className="h-4 w-4 text-[#22D3EE]" />
                <span>Resume PDF</span>
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#8E9BAD]">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#F1F5F9]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#F1F5F9]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-colors hover:text-[#F1F5F9]"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>

        {/* Right Column: Crisp Geometric Systems Schematic */}
        <div className="flex lg:col-span-5">
          <div className="flex w-full flex-col justify-between rounded-xl border border-[#1F2833] bg-[#0D1117] p-5 sm:p-6 lg:h-full">
            <div className="flex items-center justify-between text-xs text-[#8E9BAD]">
              <span className="font-medium text-[#CBD5E1]">Engineering Focus</span>
              <span className="font-mono">AWS · Azure · GCP</span>
            </div>

            <svg
              viewBox="0 0 420 270"
              className="my-5 block h-auto w-full select-none"
              role="img"
              aria-label="Layered schematic showing Multi-Cloud Infrastructure, Distributed Backends, and Agentic AI Evaluation"
            >
              <defs>
                <pattern id="hero-grid" width="22" height="22" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="0.85" fill="#1F2833" />
                </pattern>
                <marker
                  id="hero-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5.5"
                  markerHeight="5.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#22D3EE" />
                </marker>
              </defs>

              <rect x="0" y="0" width="420" height="270" rx="8" fill="url(#hero-grid)" />

              {/* Vertical connector arrows */}
              <line x1="210" y1="76" x2="210" y2="100" stroke="#22D3EE" strokeWidth="1.4" markerEnd="url(#hero-arrow)" />
              <line x1="210" y1="162" x2="210" y2="186" stroke="#22D3EE" strokeWidth="1.4" markerEnd="url(#hero-arrow)" />

              {/* Feedback loop arc */}
              <path
                d="M 384 50 C 406 50, 406 218, 384 218"
                fill="none"
                stroke="#334155"
                strokeWidth="1.3"
                strokeDasharray="4 4"
                markerEnd="url(#hero-arrow)"
              />

              {/* Layer 1: Agentic AI & Evaluation */}
              <rect x="34" y="18" width="350" height="58" rx="8" fill="#10212B" stroke="#1E4E5F" strokeWidth="1.4" />
              <text x="52" y="42" fill="#F1F5F9" className="font-display text-[13px] font-semibold">
                Agentic AI &amp; Evaluation
              </text>
              <text x="52" y="61" fill="#67E8F9" className="font-mono text-[10px]">
                Multi-Stage Pipelines · RAGAS · Claude &amp; Gemini APIs
              </text>

              {/* Layer 2: Backend & Distributed Systems */}
              <rect x="34" y="102" width="350" height="60" rx="8" fill="#121820" stroke="#263140" strokeWidth="1.2" />
              <text x="52" y="127" fill="#F1F5F9" className="font-display text-[13px] font-semibold">
                Distributed Backends &amp; APIs
              </text>
              <text x="52" y="146" fill="#8E9BAD" className="font-mono text-[10px]">
                Python · TypeScript · Node.js · FastAPI · Docker / K8s
              </text>

              {/* Layer 3: Multi-Cloud Infrastructure */}
              <rect x="34" y="188" width="350" height="60" rx="8" fill="#121820" stroke="#263140" strokeWidth="1.2" />
              <text x="52" y="213" fill="#F1F5F9" className="font-display text-[13px] font-semibold">
                Multi-Cloud &amp; Security
              </text>
              <text x="52" y="232" fill="#8E9BAD" className="font-mono text-[10px]">
                Cloud Run · Lambda · VPC · IAM · WAF · CI/CD
              </text>
            </svg>

            <p className="text-xs leading-relaxed text-[#8E9BAD]">
              Select any project card below to inspect its interactive system architecture diagram
              and verified GitHub implementation.
            </p>
          </div>
        </div>
      </div>

      {/* Full-Width Key Metrics Strip */}
      <div className="mt-14 grid grid-cols-2 gap-6 border-y border-[#1F2833] py-7 sm:grid-cols-4 sm:gap-8">
        {PROFILE.metrics.map((metric) => (
          <div key={metric.label}>
            <div className="font-display text-2xl font-bold tracking-tight text-[#F1F5F9] tabular-nums sm:text-[28px]">
              {metric.value}
            </div>
            <div className="mt-1 text-xs text-[#8E9BAD] sm:text-[13px]">{metric.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
