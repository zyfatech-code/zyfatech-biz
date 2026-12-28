import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PortfolioItem } from '../data/portfolio';
import { PortfolioVisual } from './PortfolioVisual';

interface PortfolioCardProps {
  item: PortfolioItem;
  featured?: boolean;
}

export function PortfolioCard({ item, featured = false }: PortfolioCardProps) {
  return (
    <Link
      to={`/portofolio/${item.slug}`}
      className="group flex flex-col focus-visible:outline-offset-4"
    >
      {/* Crisp Editorial Media Frame (No redundant card wrapper) */}
      <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0]/90 bg-[#0B192C] transition-all duration-300 group-hover:border-[#00BFA6]/60 group-hover:shadow-[0_18px_40px_rgba(11,25,44,0.1)] dark:border-slate-800 dark:group-hover:border-[#00BFA6]/55 dark:group-hover:shadow-[0_18px_40px_rgba(0,0,0,0.42)]">
        <PortfolioVisual
          visual={item.visual}
          title={item.title}
          aspectClass={featured ? 'aspect-[16/9]' : 'aspect-[16/10]'}
        />
      </div>

      {/* Editorial Unboxed Metadata & Typography */}
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-center justify-between gap-4 text-xs">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[#64748B] dark:text-slate-400">
            <span className="font-mono text-[11px] tabular-nums text-[#64748B] dark:text-slate-500">
              {item.number}
            </span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#006B62] dark:text-[#5EEAD4]">
              {item.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.statusLabel}</span>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#64748B] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#008F83] dark:text-slate-400 dark:group-hover:text-[#5EEAD4]" />
        </div>

        <h3
          className={`mt-2.5 font-heading font-bold tracking-[-0.02em] text-[#0F172A] transition-colors duration-150 group-hover:text-[#006B62] dark:text-white dark:group-hover:text-[#5EEAD4] ${
            featured ? 'text-2xl sm:text-[1.65rem] leading-tight' : 'text-xl leading-snug'
          }`}
        >
          {item.title}
        </h3>

        <p className="mt-2 text-[15px] leading-relaxed text-[#475569] dark:text-slate-300 max-w-2xl">
          {item.shortDescription}
        </p>

        <div className="mt-4 pt-3.5 border-t border-[#E2E8F0] dark:border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] text-[#64748B] dark:text-slate-400">
            {item.techStack.join(' · ')}
          </p>
          <span className="zdn-link-underline text-xs font-semibold text-[#006B62] dark:text-[#5EEAD4] whitespace-nowrap">
            Detail Konsep
          </span>
        </div>
      </div>
    </Link>
  );
}
