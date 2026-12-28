import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface Breadcrumb {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: Breadcrumb[];
  children?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#071521] pt-32 pb-16 sm:pt-36 sm:pb-20 text-white border-b border-slate-800/80">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-navy hero-grid-mask"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-[380px] w-[580px] rounded-full blur-3xl opacity-22"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 191, 166, 0.55) 0%, rgba(7, 21, 33, 0) 72%)',
        }}
      />
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-600" />}
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="transition-colors hover:text-[#5EEAD4]"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-slate-200">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <p className="font-mono text-xs font-medium tracking-[0.15em] uppercase text-[#5EEAD4]">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[3.25rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-white max-w-3xl">
          {title}
        </h1>
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl">
          {description}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
