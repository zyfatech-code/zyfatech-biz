import { technologiesData } from '../data/companyContent';

export function TechStrip() {
  const repeated = [...technologiesData, ...technologiesData];

  return (
    <section
      aria-label="Teknologi yang kami gunakan"
      className="border-b border-[#E2E8F0] bg-[#F5F9FA] dark:border-slate-800/90 dark:bg-[#091826]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8 py-7 sm:py-8">
          <div className="shrink-0 lg:border-r lg:border-[#CBD5E1] lg:pr-8 dark:lg:border-slate-800">
            <p className="text-sm font-semibold text-[#475569] dark:text-slate-300 lg:whitespace-nowrap">
              Teknologi yang kami gunakan
            </p>
          </div>

          <div className="zdn-marquee-wrapper relative flex-1 min-w-0 overflow-hidden">
            <div
              aria-hidden="true"
              className="zdn-marquee-fade pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#F5F9FA] to-transparent dark:from-[#091826]"
            />
            <div
              aria-hidden="true"
              className="zdn-marquee-fade pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#F5F9FA] to-transparent dark:from-[#091826]"
            />

            <div className="zdn-marquee-track items-center gap-9 sm:gap-12 pr-9 sm:pr-12">
              {repeated.map((tech, idx) => (
                <div
                  key={`${tech.name}-${idx}`}
                  aria-hidden={idx >= technologiesData.length || undefined}
                  className="group flex items-center gap-2.5 shrink-0 select-none transition-colors duration-200"
                >
                  <span
                    aria-hidden="true"
                    className="relative inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#CBD5E1]/90 bg-white font-mono text-[10px] font-semibold tracking-tight text-[#475569] transition-all duration-200 group-hover:border-transparent dark:border-slate-700/80 dark:bg-[#0B192C] dark:text-slate-300"
                  >
                    <span className="transition-opacity duration-200 group-hover:opacity-0">
                      {tech.monogram}
                    </span>
                    <span
                      className="absolute inset-0 inline-flex items-center justify-center rounded-md text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      style={{ backgroundColor: tech.hoverColor }}
                    >
                      {tech.monogram}
                    </span>
                  </span>
                  <span className="font-heading text-sm font-semibold whitespace-nowrap text-[#475569] transition-colors duration-200 group-hover:text-[#0F172A] dark:text-slate-300 dark:group-hover:text-white">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
