import { useEffect, useRef, useState } from 'react';
import { workflowStepsData } from '../data/companyContent';

export function WorkflowTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.88;
      const end = vh * 0.28;
      const ratio = (start - rect.top) / (start - end + rect.height * 0.2);
      setProgress(Math.max(0, Math.min(1, ratio)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={sectionRef} className="relative">
      {/* Desktop Horizontal Timeline */}
      <div className="hidden lg:block relative">
        <div
          aria-hidden="true"
          className="absolute top-[22px] left-6 right-6 h-[1.5px] bg-[#E2E8F0] dark:bg-slate-800"
        >
          <div
            className="h-full bg-[#00BFA6] origin-left transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        <ol className="relative grid grid-cols-6 gap-6">
          {workflowStepsData.map((step, idx) => {
            const activeThreshold = idx / Math.max(workflowStepsData.length - 1, 1);
            const isActive = progress >= activeThreshold * 0.85;
            return (
              <li key={step.number} className="group flex flex-col">
                <div
                  className={`relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border font-mono text-xs font-semibold tabular-nums transition-all duration-200 ${
                    isActive
                      ? 'border-[#00BFA6] bg-[#0B192C] text-[#5EEAD4] shadow-[0_6px_18px_rgba(0,191,166,0.16)] dark:bg-[#00BFA6] dark:text-[#071521]'
                      : 'border-[#CBD5E1] bg-white text-[#64748B] dark:border-slate-700 dark:bg-[#0B192C] dark:text-slate-400'
                  }`}
                >
                  {step.number}
                </div>
                <h3 className="mt-6 font-heading text-base font-bold text-[#0F172A] dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-400">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Mobile / Tablet Vertical Timeline */}
      <div className="lg:hidden relative pl-14">
        <div
          aria-hidden="true"
          className="absolute top-4 bottom-4 left-[19px] w-[1.5px] bg-[#E2E8F0] dark:bg-slate-800"
        >
          <div
            className="w-full h-full bg-[#00BFA6] origin-top transition-transform duration-150 ease-out"
            style={{ transform: `scaleY(${progress})` }}
          />
        </div>

        <ol className="space-y-9">
          {workflowStepsData.map((step, idx) => {
            const activeThreshold = idx / Math.max(workflowStepsData.length - 1, 1);
            const isActive = progress >= activeThreshold * 0.85;
            return (
              <li key={step.number} className="relative">
                <div
                  className={`absolute -left-14 top-0 inline-flex h-10 w-10 items-center justify-center rounded-lg border font-mono text-xs font-semibold tabular-nums transition-all duration-200 ${
                    isActive
                      ? 'border-[#00BFA6] bg-[#0B192C] text-[#5EEAD4] dark:bg-[#00BFA6] dark:text-[#071521]'
                      : 'border-[#CBD5E1] bg-white text-[#64748B] dark:border-slate-700 dark:bg-[#0B192C] dark:text-slate-400'
                  }`}
                >
                  {step.number}
                </div>
                <h3 className="font-heading text-base font-bold text-[#0F172A] dark:text-white pt-1.5">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-slate-400">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
