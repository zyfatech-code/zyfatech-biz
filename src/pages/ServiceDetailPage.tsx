import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { PortfolioCard } from '../components/PortfolioCard';
import { ServiceIcon, ServiceMiniIllustration } from '../components/ServiceIllustrations';
import { FinalCta } from '../components/FinalCta';
import { getServiceBySlug, servicesData } from '../data/services';
import { portfolioData } from '../data/portfolio';
import { useDocumentSeo } from '../lib/seo';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  useDocumentSeo({
    title: service?.seoTitle ?? 'Layanan Tidak Ditemukan — Zyfatech Digital Nusantara',
    description:
      service?.seoDescription ??
      'Halaman layanan yang Anda cari tidak tersedia di Zyfatech Digital Nusantara.',
    canonicalPath: service ? `/layanan/${service.slug}` : '/404',
  });

  if (!service) {
    return <NotFoundPage />;
  }

  const relatedPortfolio = portfolioData.filter((p) =>
    service.relatedPortfolioSlugs.includes(p.slug)
  );
  const otherServices = servicesData.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <Layout hasDarkHero>
      <PageHeader
        eyebrow={`Layanan ${service.number}`}
        title={service.title}
        description={service.shortDescription}
        breadcrumbs={[
          { label: 'Beranda', to: '/' },
          { label: 'Layanan', to: '/layanan' },
          { label: service.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={`/kontak?layanan=${encodeURIComponent(service.title)}`}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#00BFA6] px-6 text-sm font-semibold text-[#071521] transition-colors hover:bg-[#5EEAD4]"
          >
            <span>Konsultasikan Layanan Ini</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/layanan"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:border-[#5EEAD4]/60 hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Semua Layanan</span>
          </Link>
        </div>
      </PageHeader>

      <section className="bg-white py-11 sm:py-24 dark:bg-[#071521]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Main Content */}
            <div className="lg:col-span-7 space-y-12">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#0F172A] dark:text-white">
                  Gambaran Layanan
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#334155] dark:text-slate-300">
                  {service.fullDescription}
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-[#0F172A] dark:text-white">
                  Cakupan Kemampuan Utama
                </h2>
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-3 rounded-lg border border-[#E2E8F0] bg-[#F5F9FA] px-4 py-3 text-sm font-medium text-[#0F172A] dark:border-slate-800 dark:bg-[#0B192C] dark:text-slate-200"
                    >
                      <Check
                        className="h-4 w-4 mt-0.5 shrink-0 text-[#008F83] dark:text-[#5EEAD4]"
                        strokeWidth={2.2}
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-[#0F172A] dark:text-white">
                  Hasil Pekerjaan &amp; Dokumentasi
                </h2>
                <ul className="mt-4 space-y-3 border-t border-[#E2E8F0] pt-4 dark:border-slate-800">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[#334155] dark:text-slate-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00BFA6]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F5F9FA] p-6 dark:border-slate-800 dark:bg-[#0B192C]">
                <div className="flex items-center gap-3 mb-5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#008F83] dark:border-slate-700 dark:bg-[#071521] dark:text-[#5EEAD4]">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                      Kategori {service.number}
                    </p>
                    <p className="font-heading text-sm font-bold text-[#0F172A] dark:text-white">
                      {service.shortTitle}
                    </p>
                  </div>
                </div>
                <div className="rounded-lg border border-[#E2E8F0] bg-white p-4 dark:border-slate-800 dark:bg-[#071521]">
                  <ServiceMiniIllustration icon={service.icon} />
                </div>

                <h3 className="mt-6 font-heading text-base font-bold text-[#0F172A] dark:text-white">
                  Cocok untuk
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#475569] dark:text-slate-300">
                  {service.suitableFor.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#00BFA6]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-[#E2E8F0] dark:border-slate-800">
                  <Link
                    to={`/kontak?layanan=${encodeURIComponent(service.title)}`}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#00BFA6] px-5 text-sm font-semibold text-[#071521] transition-colors hover:bg-[#5EEAD4]"
                  >
                    <span>Minta Diskusi Awal</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Portfolio */}
          {relatedPortfolio.length > 0 && (
            <div className="mt-20 border-t border-[#E2E8F0] pt-16 dark:border-slate-800">
              <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#008F83] dark:text-[#5EEAD4]">
                    Konsep Terkait
                  </p>
                  <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">
                    Referensi Konsep Solusi &amp; Demo
                  </h2>
                </div>
                <Link
                  to="/portofolio"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#006B62] hover:text-[#008F83] dark:text-[#5EEAD4]"
                >
                  <span>Lihat Semua Portofolio</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
                {relatedPortfolio.map((item) => (
                  <PortfolioCard key={item.slug} item={item} />
                ))}
              </div>
            </div>
          )}

          {/* Other Services */}
          <div className="mt-20 border-t border-[#E2E8F0] pt-14 dark:border-slate-800">
            <h2 className="font-heading text-xl font-bold text-[#0F172A] dark:text-white mb-6">
              Layanan Lainnya
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  to={`/layanan/${other.slug}`}
                  className="group rounded-xl border border-[#E2E8F0] bg-[#F5F9FA] p-5 transition-colors hover:border-[#00BFA6] dark:border-slate-800 dark:bg-[#0B192C]"
                >
                  <span className="font-mono text-xs text-[#64748B] tabular-nums dark:text-slate-400">
                    {other.number}
                  </span>
                  <h3 className="mt-2 font-heading text-base font-bold text-[#0F172A] group-hover:text-[#006B62] dark:text-white dark:group-hover:text-[#5EEAD4]">
                    {other.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-slate-400 line-clamp-2">
                    {other.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </Layout>
  );
}
