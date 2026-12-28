import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { FinalCta } from '../components/FinalCta';
import { WorkflowTimeline } from '../components/WorkflowTimeline';
import { coreValuesData, whyChooseData } from '../data/companyContent';
import { useDocumentSeo } from '../lib/seo';

export function AboutPage() {
  useDocumentSeo({
    title: 'Tentang Kami — Zyfatech Digital Nusantara',
    description:
      'Kenali Zyfatech Digital Nusantara (ZDN), nilai kerja kami, serta pendekatan teknis dalam membantu bisnis mengelola infrastruktur IT dan aplikasi.',
    canonicalPath: '/tentang-kami',
  });

  return (
    <Layout hasDarkHero>
      <PageHeader
        eyebrow="Tentang ZDN"
        title="Teknologi yang Tepat untuk Kebutuhan yang Nyata."
        description="Zyfatech Digital Nusantara membantu organisasi menata infrastruktur IT, menjaga kestabilan perangkat kerja, dan merancang aplikasi yang sesuai dengan proses operasional."
        breadcrumbs={[
          { label: 'Beranda', to: '/' },
          { label: 'Tentang Kami' },
        ]}
      />

      {/* Profile Narrative */}
      <section className="bg-white py-14 sm:py-20 lg:py-28 dark:bg-[#071521]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[240px] sm:min-h-[340px] overflow-hidden rounded-2xl bg-[#0B192C]">
                <img
                  src="/src/assets/images/about_infrastructure_1798433847835.jpg"
                  alt="Infrastruktur server modern dengan penataan rapi"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5 text-base leading-[1.72] text-[#334155] dark:text-slate-300">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0F172A] dark:text-white">
                Fokus pada Keandalan dan Kejelasan Teknis
              </h2>
              <p>
                Zyfatech Digital Nusantara merupakan penyedia layanan teknologi informasi yang
                berfokus pada pengelolaan infrastruktur IT, pengembangan aplikasi, pemeliharaan
                sistem, serta otomatisasi proses bisnis.
              </p>
              <p>
                Kami memahami bahwa setiap organisasi memiliki kebutuhan teknologi yang berbeda.
                Karena itu, setiap solusi dirancang berdasarkan kondisi operasional, kebutuhan
                pengguna, dan tujuan bisnis pelanggan.
              </p>
              <p>
                Pendekatan kami menghindari kerumitan yang tidak diperlukan. Sebelum menyarankan
                perangkat atau arsitektur baru, kami meninjau terlebih dahulu aset yang sudah
                tersedia agar investasi teknologi tetap efisien dan terukur.
              </p>
              <div className="pt-3">
                <Link
                  to="/layanan"
                  className="group inline-flex h-11 items-center gap-2 rounded-lg bg-[#00BFA6] px-6 text-sm font-semibold text-[#071521] transition-colors hover:bg-[#5EEAD4]"
                >
                  <span>Jelajahi Layanan Kami</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values — Open Architectural Grid */}
      <section className="border-y border-[#E2E8F0] bg-[#F5F9FA] py-14 sm:py-20 lg:py-28 dark:border-slate-800 dark:bg-[#091826]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-xs font-medium tracking-[0.15em] uppercase text-[#008F83] dark:text-[#5EEAD4]">
              Nilai Kerja
            </p>
            <h2 className="text-section mt-3.5 font-heading font-bold text-[#0F172A] dark:text-white">
              Empat Prinsip Utama dalam Setiap Pekerjaan.
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#E2E8F0] dark:border-slate-800 dark:bg-slate-800">
            <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
              {coreValuesData.map((value, idx) => (
                <div
                  key={value.title}
                  className="bg-white p-7 sm:p-8 dark:bg-[#0B192C]"
                >
                  <span className="font-mono text-xs text-[#008F83] tabular-nums dark:text-[#5EEAD4]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0F172A] dark:text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="bg-white py-14 sm:py-20 lg:py-28 dark:bg-[#071521]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <p className="font-mono text-xs font-medium tracking-[0.15em] uppercase text-[#008F83] dark:text-[#5EEAD4]">
              Alur Kerja
            </p>
            <h2 className="text-section mt-3.5 font-heading font-bold text-[#0F172A] dark:text-white">
              Bagaimana Kami Bekerja?
            </h2>
          </div>
          <WorkflowTimeline />
        </div>
      </section>

      {/* Why ZDN Summary — Open Index Rows */}
      <section className="border-t border-[#E2E8F0] bg-[#F5F9FA] py-14 sm:py-20 lg:py-28 dark:border-slate-800 dark:bg-[#091826]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-section font-heading font-bold text-[#0F172A] dark:text-white">
              Komitmen Layanan Kami
            </h2>
          </div>
          <div className="divide-y divide-[#CBD5E1] border-t border-b border-[#CBD5E1] dark:divide-slate-800 dark:border-slate-800">
            {whyChooseData.map((item) => (
              <div
                key={item.number}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-1 font-mono text-xs text-[#64748B] tabular-nums dark:text-slate-500">
                  {item.number}
                </span>
                <h3 className="sm:col-span-4 font-heading text-base font-bold text-[#0F172A] dark:text-white">
                  {item.title}
                </h3>
                <p className="sm:col-span-7 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </Layout>
  );
}
