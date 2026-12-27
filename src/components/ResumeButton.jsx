import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, Info, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function ResumeButton({
  variant = 'secondary',
  size = 'md',
  className = '',
  label = 'Download Resume',
}) {
  const [notice, setNotice] = useState(null);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(null), 5500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleDownload = async () => {
    if (checking) return;
    setChecking(true);
    setNotice(null);

    try {
      const response = await fetch(PERSONAL_INFO.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      const isPdf = response.ok && contentType.toLowerCase().includes('pdf');

      if (!isPdf) {
        setNotice({
          title: 'Resume file not uploaded yet',
          message:
            'Place your PDF at public/resume.pdf to enable direct downloads. No placeholder file is served.',
        });
        return;
      }

      const link = document.createElement('a');
      link.href = PERSONAL_INFO.resumePath;
      link.download = 'Singireddy_Sahasra_Reddy_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      setNotice({
        title: 'Unable to access resume right now',
        message: 'Ensure public/resume.pdf is available and try again.',
      });
    } finally {
      setChecking(false);
    }
  };

  const sizeStyles =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs gap-1.5'
      : 'px-5 py-3 text-sm gap-2';

  const variantMap = {
    primary:
      'bg-[#2563EB] text-white shadow-[0_10px_24px_-10px_rgba(37,99,235,0.55)] hover:bg-[#102D59]',
    secondary:
      'border border-[#BFDBFE] bg-white text-[#102D59] shadow-[0_2px_8px_rgba(16,45,89,0.05)] hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB]',
    glass:
      'border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:border-[#93C5FD] hover:bg-white/20',
  };

  const variantStyles = variantMap[variant] || variantMap.secondary;

  return (
    <>
      <button
        type="button"
        onClick={handleDownload}
        disabled={checking}
        className={`inline-flex cursor-pointer items-center justify-center rounded-xl font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-wait disabled:opacity-75 ${sizeStyles} ${variantStyles} ${className}`}
      >
        {checking ? (
          <FileText className="h-4 w-4 animate-pulse" aria-hidden="true" />
        ) : (
          <Download className="h-4 w-4" aria-hidden="true" />
        )}
        <span>{checking ? 'Checking…' : label}</span>
      </button>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {notice && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="fixed bottom-5 right-5 z-50 w-[min(92vw,380px)] rounded-2xl border border-[#BFDBFE] bg-white p-4 text-left shadow-[0_20px_44px_-16px_rgba(16,45,89,0.28)]"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Info className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#102D59]">{notice.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                      {notice.message}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNotice(null)}
                    aria-label="Dismiss notification"
                    className="cursor-pointer rounded-lg p-1 text-[#64748B] transition-colors hover:bg-[#EFF6FF] hover:text-[#102D59]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
