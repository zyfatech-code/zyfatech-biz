import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ServiceItem } from '../data/services';
import { ServiceIcon, ServiceMiniIllustration } from './ServiceIllustrations';

interface ServiceCardProps {
  service: ServiceItem;
  featured?: boolean;
  className?: string;
}

export function ServiceCard({
  service,
  featured = false,
  className = '',
}: ServiceCardProps) {
  return (
    <Link
      to={`/layanan/${service.slug}`}
      className={`group relative flex min-w-0 flex-col justify-between bg-white p-5 sm:p-8 lg:p-9 transition-colors duration-200 hover:bg-[#F5F9FA]/85 focus-visible:z-10 dark:bg-[#071521] dark:hover:bg-[#0B192C] ${className}`}
    >
      {/* Signature Tosca Top Hairline Accent on Hover / Focus */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] origin-left scale-x-0 bg-[#00BFA6] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />

      <div className={featured ? 'grid grid-cols-1 gap-7 xl:grid-cols-12 xl:items-start' : 'space-y-6'}>
        {/* Copy Column */}
        <div className={featured ? 'xl:col-span-7 flex flex-col h-full' : ''}>
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#CCFBF1]/55 text-[#006B62] transition-colors duration-200 group-hover:bg-[#00BFA6] group-hover:text-[#071521] dark:bg-[#006B62]/25 dark:text-[#5EEAD4] dark:group-hover:bg-[#00BFA6] dark:group-hover:text-[#071521]">
              <ServiceIcon icon={service.icon} className="h-5 w-5" />
            </div>
            <span className="font-mono text-xs font-medium text-[#64748B] tabular-nums dark:text-slate-500">
              {service.number}
            </span>
          </div>

          <h3 className="mt-4 font-heading text-xl sm:mt-6 sm:text-[1.35rem] font-bold tracking-[-0.02em] text-[#0F172A] transition-colors duration-150 group-hover:text-[#006B62] dark:text-white dark:group-hover:text-[#5EEAD4]">
            {service.title}
          </h3>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569] dark:text-slate-300">
            {service.shortDescription}
          </p>

          <ul
            className={`mt-6 grid grid-cols-1 ${
              featured ? 'sm:grid-cols-2' : 'sm:grid-cols-2 xl:grid-cols-1'
            } gap-x-5 gap-y-2 border-t border-[#E2E8F0] pt-4 text-sm leading-relaxed text-[#334155] dark:border-slate-800/90 dark:text-slate-300`}
          >
            {service.capabilities.slice(0, featured ? 6 : 4).map((cap) => (
              <li key={cap} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#00BFA6]"
                />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technical Blueprint Illustration (no heavy nested border box) */}
        <div
          className={`${
            featured
              ? 'xl:col-span-5 xl:self-center rounded-xl bg-[#F5F9FA] p-5 transition-colors duration-200 group-hover:bg-white dark:bg-[#0B192C] dark:group-hover:bg-[#0E2238]'
              : 'rounded-xl bg-[#F5F9FA] p-4 transition-colors duration-200 group-hover:bg-white dark:bg-[#0B192C] dark:group-hover:bg-[#0E2238]'
          }`}
        >
          <ServiceMiniIllustration icon={service.icon} />
        </div>
      </div>

      <div className="mt-8 pt-4 flex items-center justify-between border-t border-[#E2E8F0]/70 dark:border-slate-800/80">
        <span className="text-sm font-semibold text-[#006B62] transition-colors group-hover:text-[#0F172A] dark:text-[#5EEAD4] dark:group-hover:text-white">
          Pelajari Selengkapnya
        </span>
        <ArrowUpRight className="h-4 w-4 text-[#008F83] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#5EEAD4]" />
      </div>
    </Link>
  );
}
