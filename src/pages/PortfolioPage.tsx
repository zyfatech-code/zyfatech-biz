import { useState } from 'react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { PortfolioCard } from '../components/PortfolioCard';
import { FinalCta } from '../components/FinalCta';
import { portfolioCategories, portfolioData, PortfolioCategory } from '../data/portfolio';
import { useDocumentSeo } from '../lib/seo';

export function PortfolioPage() {
  useDocumentSeo({
    title: 'Portofolio & Konsep Solusi — Zyfatech Digital Nusantara',
    description:
      'Jelajahi konsep solusi dan demo antarmuka infrastruktur IT, jaringan, server, aplikasi web, mobile, dan otomatisasi dari Zyfatech Digital Nusantara.',
    canonicalPath: '/portofolio',
  });

  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('Semua');

  const filtered =
    selectedCategory === 'Semua'
      ? portfolioData
      : portfolioData.filter((item) => item.category === selectedCategory);

  return (
    <Layout hasDarkHero>
      <PageHeader
        eyebrow="Portofolio"
        title="Jelajahi Solusi yang Kami Kembangkan."
        description="Seluruh proyek di bawah ini ditampilkan sebagai Konsep Solusi atau Demo dalam status draf dengan data sintetis. Tidak ada nama klien, alamat IP internal, maupun dokumen rahasia yang dipublikasikan."
        breadcrumbs={[
          { label: 'Beranda', to: '/' },
          { label: 'Portofolio' },
        ]}
      />

      <section className="bg-white py-20 sm:py-24 dark:bg-[#071521]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#E2E8F0] pb-6 dark:border-slate-800">
            <div
              role="tablist"
              aria-label="Filter kategori portofolio"
              className="flex flex-wrap items-center gap-1.5"
            >
              {portfolioCategories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`h-9 rounded-lg px-4 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                      active
                        ? 'bg-[#0B192C] text-white dark:bg-[#00BFA6] dark:text-[#071521]'
                        : 'text-[#475569] hover:bg-[#F5F9FA] hover:text-[#0F172A] dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-mono text-[#64748B] tabular-nums dark:text-slate-400 shrink-0">
              {filtered.length} konsep ditampilkan
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
            {filtered.map((item, idx) => (
              <div
                key={item.slug}
                className={
                  selectedCategory === 'Semua' && idx === 0
                    ? 'md:col-span-2'
                    : ''
                }
              >
                <PortfolioCard
                  item={item}
                  featured={selectedCategory === 'Semua' && idx === 0}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </Layout>
  );
}
