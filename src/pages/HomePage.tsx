import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  FileText,
  Handshake,
  Laptop,
  Receipt,
  Ruler,
  Target,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { HeroInfrastructureVisual } from '../components/HeroInfrastructureVisual';
import { TechStrip } from '../components/TechStrip';
import { ServiceCard } from '../components/ServiceCard';
import { PortfolioCard } from '../components/PortfolioCard';
import { WorkflowTimeline } from '../components/WorkflowTimeline';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalCta } from '../components/FinalCta';
import { ScrollReveal } from '../components/ScrollReveal';
import { servicesData } from '../data/services';
import { portfolioCategories, portfolioData, PortfolioCategory } from '../data/portfolio';
import { coreValuesData, whyChooseData, WhyChooseItem } from '../data/companyContent';
import { useDocumentSeo } from '../lib/seo';

function WhyIcon({ icon }: { icon: WhyChooseItem['icon'] }) {
  const cls = 'h-5 w-5 text-[#008F83] dark:text-[#5EEAD4]';
  switch (icon) {
    case 'target':
      return <Target className={cls} strokeWidth={1.7} />;
    case 'ruler':
      return <Ruler className={cls} strokeWidth={1.7} />;
    case 'receipt':
      return <Receipt className={cls} strokeWidth={1.7} />;
    case 'laptop':
      return <Laptop className={cls} strokeWidth={1.7} />;
    case 'file':
      return <FileText className={cls} strokeWidth={1.7} />;
    case 'handshake':
      return <Handshake className={cls} strokeWidth={1.7} />;
  }
}

export function HomePage() {
  useDocumentSeo({
    title: 'Zyfatech Digital Nusantara — Solusi Infrastruktur IT & Aplikasi',
    description:
      'Zyfatech Digital Nusantara (ZDN) membantu bisnis mengelola infrastruktur IT, jaringan MikroTik, server & cloud, pengembangan aplikasi, serta otomatisasi proses bisnis.',
    canonicalPath: '/',
  });

  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('Semua');

  const filteredPortfolio =
    selectedCategory === 'Semua'
      ? portfolioData
      : portfolioData.filter((item) => item.category === selectedCategory);

  const bentoConfig = (slug: string): { span: string; featured: boolean } => {
    switch (slug) {
      case 'network-infrastructure':
      case 'server-cloud-infrastructure':
      case 'ai-business-automation':
        return { span: 'lg:col-span-7', featured: true };
      case 'it-support-maintenance':
      case 'web-application-development':
      case 'it-consulting-managed-services':
        return { span: 'lg:col-span-5', featured: false };
      case 'mobile-application-development':
      case 'cybersecurity-it-audit':
      default:
        return { span: 'lg:col-span-6', featured: false };
    }
  };

  return (
    <Layout hasDarkHero>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#071521] pt-28 pb-0 sm:pt-32 lg:min-h-[86vh] flex flex-col justify-between">
        {/* Masked Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-navy hero-grid-mask"
        />

        {/* Subtle Atmospheric Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 58% 50% at 72% 46%, rgba(0, 191, 166, 0.16), rgba(11, 25, 44, 0) 70%), radial-gradient(ellipse 46% 42% at 14% 16%, rgba(0, 107, 98, 0.14), rgba(7, 21, 33, 0) 72%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1280px] w-full flex-1 flex items-center px-5 sm:px-6 lg:px-8 pb-16 sm:pb-20 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 w-full">
            {/* Left Copy */}
            <div className="lg:col-span-6 text-left">
              <p className="font-mono text-xs font-medium tracking-[0.18em] uppercase text-[#5EEAD4]">
                Zyfatech Digital Nusantara
              </p>
              <h1 className="text-hero mt-5 font-heading font-extrabold text-white">
                Solusi Teknologi untuk Bisnis yang{' '}
                <span className="text-[#00BFA6]">Terus Berkembang.</span>
              </h1>
              <p className="mt-6 text-base sm:text-lg leading-[1.68] text-slate-300 max-w-[520px]">
                Kami membantu bisnis dan instansi mengelola infrastruktur IT, menjaga sistem tetap
                berjalan, serta mengembangkan aplikasi yang sesuai dengan kebutuhan operasional.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/kontak"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#00BFA6] px-7 text-sm font-semibold text-[#071521] whitespace-nowrap transition-all duration-150 hover:bg-[#5EEAD4] active:scale-[0.98]"
                >
                  <span>Konsultasi Gratis</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/portofolio"
                  className="inline-flex h-12 items-center justify-center rounded-lg border border-white/20 bg-white/[0.03] px-7 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-[#5EEAD4]/60 hover:bg-white/10"
                >
                  Lihat Portofolio
                </Link>
              </div>
            </div>

            {/* Right Interactive 3D Isometric Infrastructure Illustration */}
            <div className="lg:col-span-6">
              <HeroInfrastructureVisual />
            </div>
          </div>
        </div>

        {/* Quiet Architectural Capability Strip at Base of Hero */}
        <div className="relative z-10 border-t border-white/[0.08] bg-[#0B192C]/45 backdrop-blur-[2px]">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap items-center justify-center lg:justify-between gap-x-8 gap-y-2 text-xs font-mono tracking-[0.06em] text-slate-300/90">
              <span>01. Infrastruktur IT</span>
              <span className="hidden sm:inline text-slate-600" aria-hidden="true">/</span>
              <span>02. Jaringan &amp; Cloud</span>
              <span className="hidden sm:inline text-slate-600" aria-hidden="true">/</span>
              <span>03. Pengembangan Aplikasi</span>
              <span className="hidden sm:inline text-slate-600" aria-hidden="true">/</span>
              <span>04. Otomatisasi Bisnis</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TECHNOLOGY STRIP */}
      <TechStrip />

      {/* 3. SERVICES SECTION — Architectural Hairline Bento Grid */}
      <section className="bg-white py-24 sm:py-28 dark:bg-[#071521]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <ScrollReveal className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.15em] uppercase text-[#008F83] dark:text-[#5EEAD4]">
                Layanan Kami
              </p>
              <h2 className="text-section mt-3.5 font-heading font-bold text-[#0F172A] dark:text-white">
                Satu Mitra untuk Berbagai Kebutuhan IT Anda.
              </h2>
            </ScrollReveal>

            <ScrollReveal delayMs={60} className="max-w-sm">
              <p className="text-[15px] leading-relaxed text-[#475569] dark:text-slate-300">
                Dari dukungan teknis sehari-hari hingga pengembangan aplikasi dan pengelolaan
                infrastruktur perusahaan.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal className="mt-14">
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#E2E8F0] dark:border-slate-800 dark:bg-slate-800">
              <div className="grid grid-cols-1 gap-px md:grid-cols-2 lg:grid-cols-12">
                {servicesData.map((service) => {
                  const cfg = bentoConfig(service.slug);
                  return (
                    <div key={service.slug} className={cfg.span}>
                      <ServiceCard
                        service={service}
                        featured={cfg.featured}
                        className="h-full"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. ABOUT COMPANY SECTION — Open Editorial Split */}
      <section className="border-y border-[#E2E8F0] bg-[#F5F9FA] py-24 sm:py-28 dark:border-slate-800 dark:bg-[#091826]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Image Frame */}
            <ScrollReveal className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[340px] overflow-hidden rounded-2xl bg-[#0B192C]">
                <img
                  src="/src/assets/images/about_infrastructure_1798433847835.jpg"
                  alt="Koridor ruang server modern dan tertata rapi sebagai gambaran infrastruktur IT"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071521]/55 via-transparent to-transparent"
                />
              </div>
              <p className="mt-4 font-mono text-[11px] tracking-[0.08em] text-[#64748B] dark:text-slate-400">
                Infrastruktur IT · Rekayasa Jaringan · Sistem Terkelola
              </p>
            </ScrollReveal>

            {/* Right Editorial Narrative */}
            <ScrollReveal delayMs={80} className="lg:col-span-6 flex flex-col justify-center">
              <p className="font-mono text-xs font-medium tracking-[0.15em] uppercase text-[#008F83] dark:text-[#5EEAD4]">
                Tentang ZDN
              </p>
              <h2 className="text-section mt-3.5 font-heading font-bold text-[#0F172A] dark:text-white">
                Teknologi yang Tepat untuk Kebutuhan yang Nyata.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-[1.7] text-[#334155] dark:text-slate-300">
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
              </div>

              {/* Four Core Values — Hairline Editorial List */}
              <div className="mt-9 border-t border-[#CBD5E1] dark:border-slate-800 divide-y divide-[#E2E8F0] dark:divide-slate-800/90">
                {coreValuesData.map((val, idx) => (
                  <div
                    key={val.title}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                  >
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="font-mono text-[11px] text-[#008F83] tabular-nums dark:text-[#5EEAD4]">
                        0{idx + 1}
                      </span>
                      <h3 className="font-heading text-[15px] font-bold text-[#0F172A] dark:text-white">
                        {val.title}
                      </h3>
                    </div>
                    <p className="sm:col-span-7 text-sm leading-relaxed text-[#475569] dark:text-slate-400">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-9">
                <Link
                  to="/tentang-kami"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0B192C] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#132A45] dark:bg-[#00BFA6] dark:text-[#071521] dark:hover:bg-[#5EEAD4]"
                >
                  <span>Kenali ZDN Lebih Dekat</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. PORTFOLIO SECTION — Editorial 2-Column Gallery */}
      <section className="bg-white py-24 sm:py-28 dark:bg-[#071521]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <ScrollReveal className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.15em] uppercase text-[#008F83] dark:text-[#5EEAD4]">
                Portofolio
              </p>
              <h2 className="text-section mt-3.5 font-heading font-bold text-[#0F172A] dark:text-white">
                Jelajahi Solusi yang Kami Kembangkan.
              </h2>
              <p className="mt-3.5 text-[15px] leading-relaxed text-[#475569] dark:text-slate-300">
                Daftar berikut menampilkan konsep solusi dan demo antarmuka menggunakan data
                sintetis sebagai gambaran pendekatan teknis kami.
              </p>
            </ScrollReveal>

            <Link
              to="/portofolio"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#006B62] transition-colors hover:text-[#0F172A] dark:text-[#5EEAD4] dark:hover:text-white whitespace-nowrap shrink-0"
            >
              <span className="zdn-link-underline">Buka Galeri Lengkap</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Interactive Category Filters */}
          <div className="mt-10 border-b border-[#E2E8F0] pb-5 dark:border-slate-800">
            <div
              role="tablist"
              aria-label="Filter kategori portofolio"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
            >
              {portfolioCategories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`h-9 rounded-lg px-4 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      active
                        ? 'bg-[#0B192C] text-white dark:bg-[#00BFA6] dark:text-[#071521]'
                        : 'text-[#475569] hover:bg-[#F5F9FA] hover:text-[#0F172A] dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Spacious Editorial 2-Column Magazine Grid */}
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
            {filteredPortfolio.map((item) => (
              <PortfolioCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US — Asymmetric Editorial Index */}
      <section className="border-y border-[#E2E8F0] bg-[#F5F9FA] py-24 sm:py-28 dark:border-slate-800 dark:bg-[#091826]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-xs font-medium tracking-[0.15em] uppercase text-[#008F83] dark:text-[#5EEAD4]">
                Keunggulan Pendekatan
              </p>
              <h2 className="text-section mt-3.5 font-heading font-bold text-[#0F172A] dark:text-white">
                Mengapa Memilih ZDN?
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#475569] dark:text-slate-300">
                Prinsip kerja yang dirancang agar setiap solusi tetap rasional, terdokumentasi, dan
                mudah dirawat dalam jangka panjang.
              </p>
            </ScrollReveal>

            <div className="lg:col-span-8 divide-y divide-[#CBD5E1] border-t border-b border-[#CBD5E1] dark:divide-slate-800 dark:border-slate-800">
              {whyChooseData.map((item, idx) => (
                <ScrollReveal
                  key={item.number}
                  delayMs={idx * 40}
                  className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
                >
                  <div className="sm:col-span-1 flex items-center gap-3">
                    <span className="font-mono text-xs text-[#64748B] tabular-nums dark:text-slate-500">
                      {item.number}
                    </span>
                  </div>
                  <div className="sm:col-span-5 flex items-center gap-3">
                    <WhyIcon icon={item.icon} />
                    <h3 className="font-heading text-lg font-bold text-[#0F172A] dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-6 text-sm sm:text-[15px] leading-relaxed text-[#475569] dark:text-slate-300">
                    {item.description}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. WORKFLOW SECTION */}
      <section className="bg-white py-24 sm:py-28 dark:bg-[#071521]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-16">
            <p className="font-mono text-xs font-medium tracking-[0.15em] uppercase text-[#008F83] dark:text-[#5EEAD4]">
              Alur Kerja
            </p>
            <h2 className="text-section mt-3.5 font-heading font-bold text-[#0F172A] dark:text-white">
              Bagaimana Kami Bekerja?
            </h2>
          </ScrollReveal>

          <WorkflowTimeline />
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="border-t border-[#E2E8F0] bg-[#F5F9FA] py-24 sm:py-28 dark:border-slate-800 dark:bg-[#091826]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-xs font-medium tracking-[0.15em] uppercase text-[#008F83] dark:text-[#5EEAD4]">
                Pertanyaan Umum
              </p>
              <h2 className="text-section mt-3.5 font-heading font-bold text-[#0F172A] dark:text-white">
                Informasi yang Sering Ditanyakan.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#475569] dark:text-slate-300">
                Belum menemukan jawaban yang Anda cari? Sampaikan pertanyaan Anda secara langsung
                melalui halaman Kontak.
              </p>
              <Link
                to="/kontak"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#006B62] hover:text-[#0F172A] dark:text-[#5EEAD4] dark:hover:text-white"
              >
                <Compass className="h-4 w-4" />
                <span className="zdn-link-underline">Ajukan Pertanyaan</span>
              </Link>
            </ScrollReveal>

            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <FinalCta />
    </Layout>
  );
}
