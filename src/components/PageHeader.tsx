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
    <section className="relative overflow-hidden bg-[#071521] pt-22 pb-10 sm:pt-36 sm:pb-20 text-white border-b border-slate-800/80">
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
          <nav aria-label="Jejak navigasi" className="mb-4 sm:mb-6">
            <ol className="flex flex-wrap items-center gap-x-1.5 text-sm text-slate-300">
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.label} className="inline-flex min-w-0 items-center gap-1.5">
                  {idx > 0 && <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 text-slate-400" />}
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="inline-flex min-h-11 items-center transition-colors hover:text-[#5EEAD4] sm:min-h-0"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-slate-200">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <p className="text-sm font-semibold tracking-wide text-[#5EEAD4]">
          {eyebrow}
        </p>
        <h1 className="text-page-title mt-3 font-heading font-extrabold tracking-[-0.03em] text-white max-w-3xl sm:mt-4">
          {title}
        </h1>
        <p className="mt-4 text-base sm:mt-5 sm:text-lg leading-relaxed text-slate-200 max-w-2xl">
          {description}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
