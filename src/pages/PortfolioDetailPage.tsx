import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Info } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { PortfolioVisual } from '../components/PortfolioVisual';
import { FinalCta } from '../components/FinalCta';
import { getPortfolioBySlug } from '../data/portfolio';
import { servicesData } from '../data/services';
import { useDocumentSeo } from '../lib/seo';
import { NotFoundPage } from './NotFoundPage';

export function PortfolioDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const item = getPortfolioBySlug(slug);

  useDocumentSeo({
    title: item?.seoTitle ?? 'Proyek Tidak Ditemukan — Zyfatech Digital Nusantara',
    description:
      item?.seoDescription ??
      'Halaman portofolio yang Anda cari tidak tersedia di Zyfatech Digital Nusantara.',
    canonicalPath: item ? `/portofolio/${item.slug}` : '/404',
    type: 'article',
  });

  if (!item) {
    return <NotFoundPage />;
  }

  const relatedServices = servicesData.filter((s) =>
    item.relatedServiceSlugs.includes(s.slug)
  );

  return (
    <Layout hasDarkHero>
      <PageHeader
        eyebrow={`${item.category} · ${item.statusLabel} · Draf`}
        title={item.title}
        description={item.shortDescription}
        breadcrumbs={[
          { label: 'Beranda', to: '/' },
          { label: 'Portofolio', to: '/portofolio' },
          { label: item.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={`/kontak?kebutuhan=${encodeURIComponent(item.title)}`}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#00BFA6] px-6 text-sm font-semibold text-[#071521] transition-colors hover:bg-[#5EEAD4]"
          >
            <span>Diskusikan Konsep Ini</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/portofolio"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:border-[#5EEAD4]/60 hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Portofolio</span>
          </Link>
        </div>
      </PageHeader>

      <section className="bg-white py-11 sm:py-24 dark:bg-[#071521]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          {/* Transparent Draft Disclaimer */}
          <div className="mb-12 flex items-start gap-3.5 rounded-xl border border-[#00BFA6]/35 bg-[#F5F9FA] p-5 text-sm text-[#334155] dark:border-[#00BFA6]/30 dark:bg-[#0B192C] dark:text-slate-300">
            <Info className="h-5 w-5 shrink-0 text-[#008F83] dark:text-[#5EEAD4] mt-0.5" />
            <p className="leading-relaxed">
              <strong className="font-semibold text-[#0F172A] dark:text-white">
                Catatan Status ({item.statusLabel}):
              </strong>{' '}
              Proyek ini disajikan sebagai kandidat portofolio dalam status draf menggunakan
              ilustrasi orisinal dan data sintetis. Konsep ini bukan publikasi klaim proyek klien
              yang memuat data rahasia, nama pelanggan, alamat IP internal, maupun kredensial.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Main Column */}
            <div className="lg:col-span-8 space-y-12">
              {/* Primary Visual */}
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-slate-800">
                <PortfolioVisual
                  visual={item.visual}
                  title={item.title}
                  aspectClass="aspect-[16/10]"
                />
                {item.galleryCaptions[0] && (
                  <div className="border-t border-[#E2E8F0] bg-[#F5F9FA] px-5 py-3 text-xs text-[#64748B] dark:border-slate-800 dark:bg-[#0B192C] dark:text-slate-400">
                    {item.galleryCaptions[0]}
                  </div>
                )}
              </div>

              {/* Overview */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#0F172A] dark:text-white">
                  Ringkasan Proyek
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#334155] dark:text-slate-300">
                  {item.overview}
                </p>
              </div>

              {/* Challenges & Technical Solution */}
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 border-t border-[#E2E8F0] pt-10 dark:border-slate-800">
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#0F172A] dark:text-white">
                    Tantangan Bisnis
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                    {item.challenges.map((ch) => (
                      <li key={ch} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500"
                        />
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="font-heading text-xl font-bold text-[#0F172A] dark:text-white">
                    Solusi Teknis
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                    {item.technicalSolution.map((sol) => (
                      <li key={sol} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#008F83] dark:text-[#5EEAD4]"
                          strokeWidth={2.2}
                        />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Implementation Process */}
              <div className="border-t border-[#E2E8F0] pt-10 dark:border-slate-800">
                <h2 className="font-heading text-2xl font-bold text-[#0F172A] dark:text-white">
                  Proses Implementasi
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {item.implementationProcess.map((proc, idx) => (
                    <div
                      key={proc.step}
                      className="rounded-xl border border-[#E2E8F0] bg-[#F5F9FA] p-5 dark:border-slate-800 dark:bg-[#0B192C]"
                    >
                      <span className="font-mono text-xs text-[#008F83] tabular-nums dark:text-[#5EEAD4]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-2 font-heading text-base font-bold text-[#0F172A] dark:text-white">
                        {proc.step}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                        {proc.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testing & Validation */}
              <div className="border-t border-[#E2E8F0] pt-10 dark:border-slate-800">
                <h2 className="font-heading text-2xl font-bold text-[#0F172A] dark:text-white">
                  Pengujian &amp; Validasi
                </h2>
                <ul className="mt-4 space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#334155] dark:text-slate-300">
                  {item.testingValidation.map((val) => (
                    <li key={val} className="flex items-start gap-3">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#008F83] dark:text-[#5EEAD4]"
                        strokeWidth={2.2}
                      />
                      <span>{val}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Verified Results Note */}
              <div className="border-t border-[#E2E8F0] pt-10 dark:border-slate-800">
                <h2 className="font-heading text-2xl font-bold text-[#0F172A] dark:text-white">
                  Hasil &amp; Status Verifikasi
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#334155] dark:text-slate-300">
                  {item.resultsNote}
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F5F9FA] p-6 dark:border-slate-800 dark:bg-[#0B192C]">
                <dl className="space-y-4 text-sm">
                  <div className="border-b border-[#E2E8F0] pb-3 dark:border-slate-800">
                    <dt className="text-xs text-[#64748B] dark:text-slate-400">Kategori</dt>
                    <dd className="mt-1 font-semibold text-[#0F172A] dark:text-white">
                      {item.category}
                    </dd>
                  </div>
                  <div className="border-b border-[#E2E8F0] pb-3 dark:border-slate-800">
                    <dt className="text-xs text-[#64748B] dark:text-slate-400">Label Publikasi</dt>
                    <dd className="mt-1 font-semibold text-[#006B62] dark:text-[#5EEAD4]">
                      {item.statusLabel} (Draf)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#64748B] dark:text-slate-400">Teknologi</dt>
                    <dd className="mt-1.5 font-mono text-xs leading-relaxed text-[#334155] dark:text-slate-300">
                      {item.techStack.join(' · ')}
                    </dd>
                  </div>
                </dl>

                {relatedServices.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-[#E2E8F0] dark:border-slate-800">
                    <h3 className="font-heading text-sm font-bold text-[#0F172A] dark:text-white mb-3">
                      Layanan Terkait
                    </h3>
                    <ul className="space-y-2">
                      {relatedServices.map((srv) => (
                        <li key={srv.slug}>
                          <Link
                            to={`/layanan/${srv.slug}`}
                            className="inline-flex items-center justify-between w-full text-sm text-[#006B62] hover:text-[#008F83] dark:text-[#5EEAD4] py-1"
                          >
                            <span>{srv.title}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-6 pt-5 border-t border-[#E2E8F0] dark:border-slate-800">
                  <Link
                    to={`/kontak?kebutuhan=${encodeURIComponent(item.title)}`}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#00BFA6] px-5 text-sm font-semibold text-[#071521] transition-colors hover:bg-[#5EEAD4]"
                  >
                    <span>Konsultasi Kebutuhan Serupa</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FinalCta />
    </Layout>
  );
}
