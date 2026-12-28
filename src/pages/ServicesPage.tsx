import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { ServiceCard } from '../components/ServiceCard';
import { TechStrip } from '../components/TechStrip';
import { FinalCta } from '../components/FinalCta';
import { servicesData } from '../data/services';
import { useDocumentSeo } from '../lib/seo';

export function ServicesPage() {
  useDocumentSeo({
    title: 'Layanan IT — Zyfatech Digital Nusantara',
    description:
      'Jelajahi 8 kategori layanan Zyfatech Digital Nusantara: IT Support, Jaringan MikroTik & Starlink, Server & Cloud, Web, Mobile, Cybersecurity, Otomatisasi, dan Konsultasi IT.',
    canonicalPath: '/layanan',
  });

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
      <PageHeader
        eyebrow="Layanan Kami"
        title="Satu Mitra untuk Berbagai Kebutuhan IT Anda."
        description="Dari dukungan teknis sehari-hari hingga pengembangan aplikasi, penataan jaringan, dan pengelolaan infrastruktur perusahaan."
        breadcrumbs={[
          { label: 'Beranda', to: '/' },
          { label: 'Layanan' },
        ]}
      />

      <section className="bg-white py-11 sm:py-24 dark:bg-[#071521]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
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
        </div>
      </section>

      <TechStrip />
      <FinalCta />
    </Layout>
  );
}
