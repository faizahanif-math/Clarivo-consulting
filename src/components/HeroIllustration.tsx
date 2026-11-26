import { CheckCircle2, FileCheck2, Landmark, ShieldCheck } from 'lucide-react';

/**
 * Clean, institutional financial & regulatory advisory illustration card
 * designed for the right column of the Hero section.
 */
export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[500px] animate-fade-up">
      {/* Main Executive Compliance Dossier Panel */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.14)]">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-5">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              Compliance &amp; Advisory Overview
            </p>
            <h2 className="mt-1 text-[18px] font-bold text-[#111827]">
              Corporate Governance Posture
            </h2>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F172A] text-white">
            <Landmark className="h-5 w-5" strokeWidth={1.75} />
          </div>
        </div>

        {/* Structured Financial Ledger Bars (Clean Vector Representation) */}
        <div className="mt-6 rounded-xl border border-slate-100 bg-[#F8FAFC] p-5">
          <div className="flex items-center justify-between text-[13px]">
            <span className="font-medium text-[#475569]">Statutory Filing Readiness</span>
            <span className="font-semibold text-[#059669] tabular-nums">100% Compliant</span>
          </div>

          {/* Crisp minimalist bar chart */}
          <div className="mt-4 flex items-end gap-2.5 h-24" aria-hidden="true">
            {[46, 62, 54, 74, 68, 86, 94].map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <div
                  style={{ height: `${height}%` }}
                  className={`w-full rounded-t-md transition-all duration-500 ${
                    idx === 6
                      ? 'bg-[#0F172A]'
                      : idx >= 4
                      ? 'bg-[#14B8A6]'
                      : 'bg-slate-200'
                  }`}
                />
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-slate-400">
            <span>Q1</span>
            <span>Q2</span>
            <span>Q3</span>
            <span>Q4</span>
            <span>Audit</span>
            <span>SECP</span>
            <span className="text-[#0F172A] font-semibold">FBR ATL</span>
          </div>
        </div>

        {/* Regulatory Pillars */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-lg border border-slate-100 bg-white p-3.5">
            <FileCheck2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#059669]" strokeWidth={1.75} />
            <div>
              <p className="text-[13.5px] font-semibold text-[#111827]">FBR &amp; IRIS Filings</p>
              <p className="mt-0.5 text-[12px] text-[#64748B]">Income, Sales &amp; Wealth</p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-slate-100 bg-white p-3.5">
            <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0F172A]" strokeWidth={1.75} />
            <div>
              <p className="text-[13.5px] font-semibold text-[#111827]">SECP Secretarial</p>
              <p className="mt-0.5 text-[12px] text-[#64748B]">Incorporation &amp; Form A/29</p>
            </div>
          </div>
        </div>

        {/* Bottom Assurance Footer */}
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-[12.5px] text-[#475569]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#0F172A]">
            <CheckCircle2 className="h-4 w-4 text-[#059669]" />
            CA Finalist Reviewed
          </span>
          <span className="text-slate-400">Strict Confidentiality</span>
        </div>
      </div>
    </div>
  );
}
