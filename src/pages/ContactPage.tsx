import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { ContactForm } from '../components/ContactForm';
import {
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsappUrl,
  companyConfig,
} from '../config/company';
import { useDocumentSeo } from '../lib/seo';

export function ContactPage() {
  useDocumentSeo({
    title: 'Kontak & Konsultasi — Zyfatech Digital Nusantara',
    description:
      'Diskusikan kebutuhan infrastruktur IT, jaringan, server, aplikasi, atau pemeliharaan perangkat Anda bersama Zyfatech Digital Nusantara.',
    canonicalPath: '/kontak',
  });

  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('layanan') || '';
  const kebutuhanParam = searchParams.get('kebutuhan') || '';
  const initialDescription =
    kebutuhanParam === 'penawaran'
      ? 'Saya ingin meminta penawaran harga dan estimasi waktu untuk kebutuhan IT kami.'
      : kebutuhanParam
        ? `Saya tertarik mendiskusikan kebutuhan yang serupa dengan konsep "${kebutuhanParam}".`
        : '';

  const whatsappUrl = buildWhatsappUrl(
    'Halo Zyfatech Digital Nusantara, saya ingin berkonsultasi mengenai kebutuhan IT.'
  );
  const telUrl = buildTelUrl();
  const mailtoUrl = buildMailtoUrl();

  return (
    <Layout hasDarkHero>
      <PageHeader
        eyebrow="Hubungi Kami"
        title="Mari Diskusikan Kebutuhan IT Anda."
        description="Ceritakan kebutuhan atau kendala teknologi yang sedang Anda hadapi. Kami siap membantu menemukan solusi yang sesuai."
        breadcrumbs={[
          { label: 'Beranda', to: '/' },
          { label: 'Kontak' },
        ]}
      />

      <section className="bg-[#F5F9FA] py-16 sm:py-24 dark:bg-[#071521]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info Panel */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#0F172A] dark:text-white">
                  Kanal Informasi &amp; Lokasi
                </h2>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-slate-300">
                  Isi formulir konsultasi untuk menyiapkan pesan WhatsApp terstruktur, atau gunakan
                  tautan lokasi resmi {companyConfig.brandName} di bawah ini.
                </p>
              </div>

              <div className="space-y-3">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#00BFA6] dark:border-slate-800 dark:bg-[#0B192C]"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#CCFBF1]/70 text-[#006B62] dark:bg-[#006B62]/30 dark:text-[#5EEAD4]">
                        <MessageCircle className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs text-[#64748B] dark:text-slate-400">WhatsApp</p>
                        <p className="font-heading text-sm font-bold text-[#0F172A] dark:text-white">
                          Mulai Percakapan
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#008F83] dark:text-[#5EEAD4]" />
                  </a>
                )}

                {telUrl && (
                  <a
                    href={telUrl}
                    className="flex items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#00BFA6] dark:border-slate-800 dark:bg-[#0B192C]"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F9FA] text-[#008F83] dark:bg-[#071521] dark:text-[#5EEAD4]">
                        <Phone className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs text-[#64748B] dark:text-slate-400">Telepon</p>
                        <p className="font-heading text-sm font-bold text-[#0F172A] dark:text-white">
                          {companyConfig.phone}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>
                )}

                {mailtoUrl && (
                  <a
                    href={mailtoUrl}
                    className="flex items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#00BFA6] dark:border-slate-800 dark:bg-[#0B192C]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F9FA] text-[#008F83] dark:bg-[#071521] dark:text-[#5EEAD4]">
                        <Mail className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-[#64748B] dark:text-slate-400">Email Bisnis</p>
                        <p className="font-heading text-sm font-bold text-[#0F172A] dark:text-white truncate">
                          {companyConfig.email}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </a>
                )}

                {companyConfig.address && (
                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 dark:border-slate-800 dark:bg-[#0B192C]">
                    <div className="flex items-start gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F9FA] text-[#008F83] dark:bg-[#071521] dark:text-[#5EEAD4]">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs text-[#64748B] dark:text-slate-400">Alamat</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-[#0F172A] dark:text-white">
                          {companyConfig.address}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {companyConfig.businessHours && (
                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 dark:border-slate-800 dark:bg-[#0B192C]">
                    <div className="flex items-start gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F9FA] text-[#008F83] dark:bg-[#071521] dark:text-[#5EEAD4]">
                        <Clock className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs text-[#64748B] dark:text-slate-400">
                          Jam Operasional
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-[#0F172A] dark:text-white">
                          {companyConfig.businessHours}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Exact Google Business Location Link */}
                <a
                  href={companyConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#00BFA6] dark:border-slate-800 dark:bg-[#0B192C]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#CCFBF1]/70 text-[#006B62] dark:bg-[#006B62]/30 dark:text-[#5EEAD4]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs text-[#64748B] dark:text-slate-400">
                        Profil Lokasi Google
                      </p>
                      <p className="font-heading text-sm font-bold text-[#0F172A] dark:text-white">
                        Lihat Lokasi
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#008F83] dark:text-[#5EEAD4]" />
                </a>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <ContactForm
                key={`${initialService}-${kebutuhanParam}`}
                initialService={initialService}
                initialDescription={initialDescription}
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
