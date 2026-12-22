import { useEffect } from 'react';
import { ArrowUpRight, Download, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#263140] bg-[#0D1117]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F2833] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h2
              id="resume-modal-title"
              className="text-lg font-semibold tracking-tight text-[#F1F5F9]"
            >
              {PROFILE.name} — Resume
            </h2>
            <p className="mt-0.5 text-xs text-[#8E9BAD]">PDF preview · Updated 2026</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#1F2833] px-3 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#2D3A4B] hover:bg-[#151B23] hover:text-[#F1F5F9] whitespace-nowrap"
            >
              <span className="hidden sm:inline">Open in Tab</span>
              <span className="sm:hidden">Open</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#22D3EE] px-4 text-xs font-semibold text-[#090B0E] transition-colors hover:bg-[#67E8F9] whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2833] text-[#B7C3D4] transition-colors hover:border-[#2D3A4B] hover:bg-[#151B23] hover:text-[#F1F5F9]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="relative flex-1 bg-[#10141A]">
          <object
            data={`${PROFILE.resumePath}#view=FitH`}
            type="application/pdf"
            className="h-full w-full"
            aria-label="Muhammad Huzaifa Resume PDF"
          >
            <iframe
              src={`${PROFILE.resumePath}#view=FitH`}
              title="Muhammad Huzaifa Resume PDF"
              className="h-full w-full border-0"
            />
            <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
              <p className="max-w-md text-sm leading-relaxed text-[#CBD5E1]">
                Inline PDF preview isn&apos;t supported in this browser. Download the file or open it
                directly in a new tab.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#22D3EE] px-4 py-2 text-sm font-semibold text-[#090B0E] transition-colors hover:bg-[#67E8F9]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#2D3A4B] px-4 py-2 text-sm font-medium text-[#E2E8F0] transition-colors hover:bg-[#151B23]"
                >
                  <span>Open in New Tab</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
}
