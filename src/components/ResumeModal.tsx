import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface ResumeModalProps {
  open: boolean;
  data: PortfolioData;
  onClose: () => void;
}

export function ResumeModal({ open, data, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D11]/70 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FFFFFF] dark:bg-[#12151C] text-[#0F1115] dark:text-[#F1F3F6] border border-[#E2E5EB] dark:border-[#232833] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FFFFFF]/95 dark:bg-[#12151C]/95 backdrop-blur-sm border-b border-[#E2E5EB] dark:border-[#232833]">
          <span className="text-sm font-medium text-[#5B6472] dark:text-[#9AA3B2]">
            Curriculum Vitae
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#3D4552] dark:text-[#C4CBD6] hover:bg-[#F2F4F7] dark:hover:bg-[#1E232D] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div id="printable-resume" className="p-8 sm:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E5EB] dark:border-[#232833]">
            <div>
              <h2
                id="resume-modal-title"
                className="font-display text-3xl font-semibold tracking-tight"
              >
                {data.fullName}
              </h2>
              <p className="text-sm text-[#5B6472] dark:text-[#9AA3B2] mt-1">
                {data.roleLine}
              </p>
            </div>
            <div className="text-sm text-[#5B6472] dark:text-[#9AA3B2] sm:text-right space-y-0.5">
              <div>{data.location}</div>
              <div>{data.email}</div>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#374151] dark:text-[#C4CBD6]">
            {data.aboutBio}
          </p>

          <section className="space-y-4">
            <h3 className="font-display text-base font-semibold">Experience</h3>
            <div className="divide-y divide-[#E2E5EB] dark:divide-[#232833]">
              {data.experience.map((item) => (
                <div key={item.id} className="py-4 first:pt-0 grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-4">
                  <div className="text-xs font-mono-tabular text-[#646E7D] dark:text-[#8E98A8] pt-0.5">
                    {item.period}
                  </div>
                  <div className="sm:col-span-3 space-y-1">
                    <div className="text-sm font-semibold">
                      {item.role} · {item.company}
                    </div>
                    <div className="text-xs text-[#646E7D] dark:text-[#8E98A8]">{item.location}</div>
                    <p className="text-sm text-[#4B5563] dark:text-[#B4BCC9] leading-relaxed">
                      {item.impact}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-base font-semibold">Core Capabilities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.capabilities.map((cap) => (
                <div key={cap.index} className="space-y-1">
                  <div className="text-sm font-medium">{cap.title}</div>
                  <div className="text-xs text-[#5B6472] dark:text-[#9AA3B2]">{cap.tools}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3 pt-2 border-t border-[#E2E5EB] dark:border-[#232833]">
            <h3 className="font-display text-base font-semibold">Selected Recognition</h3>
            <div className="space-y-2">
              {data.recognition.map((rec) => (
                <div key={`${rec.year}-${rec.title}`} className="flex items-baseline justify-between gap-4 text-sm">
                  <span>
                    {rec.title} <span className="text-[#646E7D] dark:text-[#8E98A8]">· {rec.issuer}</span>
                  </span>
                  <span className="font-mono-tabular text-xs text-[#646E7D] dark:text-[#8E98A8] shrink-0">
                    {rec.year}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
