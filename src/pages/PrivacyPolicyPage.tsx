import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { companyConfig } from '../config/company';
import { useDocumentSeo } from '../lib/seo';

export function PrivacyPolicyPage() {
  useDocumentSeo({
    title: 'Kebijakan Privasi — Zyfatech Digital Nusantara',
    description:
      'Penjelasan kebijakan privasi penggunaan situs Zyfatech Digital Nusantara (ZDN), termasuk formulir kontak dan asisten layanan.',
    canonicalPath: '/kebijakan-privasi',
  });

  const sections = [
    {
      title: '1. Informasi Umum',
      content: `${companyConfig.brandName} (${companyConfig.shortName}) menghormati privasi pengunjung situs ${companyConfig.domain}. Situs profil perusahaan ini tidak memakai akun atau basis data pengguna. Fitur kontak dan asisten layanan memproses informasi sebagaimana dijelaskan di bawah.`,
    },
    {
      title: '2. Formulir Kontak',
      content:
        'Informasi yang Anda ketik pada formulir halaman Kontak hanya diproses sementara di dalam perangkat Anda untuk menyusun draf pesan WhatsApp. Kami tidak menyimpan isi formulir tersebut ke basis data, tidak mengirimkannya secara otomatis, dan tidak menyimpannya pada localStorage browser.',
    },
    {
      title: '3. Asisten Layanan',
      content:
        'Pertanyaan umum dapat dijawab langsung di perangkat Anda. Pertanyaan lain yang Anda kirim melalui asisten dapat diproses oleh Cloudflare Workers AI untuk mencocokkannya dengan informasi layanan kami. Situs tidak menyimpan riwayat percakapan dalam basis data atau penyimpanan browser. Hindari memasukkan data pribadi, kata sandi, atau informasi rahasia ke asisten.',
    },
    {
      title: '4. Preferensi Tampilan',
      content:
        'Situs ini hanya menyimpan preferensi tema antarmuka (Mode Terang atau Mode Gelap) secara lokal di browser Anda agar tampilan tetap konsisten saat Anda kembali berkunjung. Data tersebut tidak memuat informasi pribadi.',
    },
    {
      title: '5. Tautan ke Layanan Pihak Ketiga',
      content:
        'Halaman ini memuat tautan menuju layanan pihak ketiga seperti Google Maps / Profil Lokasi Google dan WhatsApp (wa.me) apabila Anda memilih untuk membukanya. Penggunaan layanan pihak ketiga tersebut tunduk pada kebijakan privasi masing-masing penyedia.',
    },
    {
      title: '6. Pembaruan Kebijakan',
      content:
        'Kebijakan privasi ini dapat diperbarui sewaktu-waktu apabila terjadi penambahan fitur atau perubahan mekanisme kontak resmi. Versi terbaru akan selalu ditampilkan pada halaman ini.',
    },
  ];

  return (
    <Layout hasDarkHero>
      <PageHeader
        eyebrow="Dokumen Legal"
        title="Kebijakan Privasi"
        description={`Komitmen ${companyConfig.brandName} dalam menjaga keamanan dan kejelasan penggunaan informasi pada situs web ini.`}
        breadcrumbs={[
          { label: 'Beranda', to: '/' },
          { label: 'Kebijakan Privasi' },
        ]}
      />

      <section className="bg-white py-11 sm:py-24 dark:bg-[#071521]">
        <div className="mx-auto max-w-[780px] px-5 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {sections.map((sec) => (
              <article
                key={sec.title}
                className="border-b border-[#E2E8F0] pb-8 last:border-0 dark:border-slate-800"
              >
                <h2 className="font-heading text-xl font-bold text-[#0F172A] dark:text-white">
                  {sec.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#334155] dark:text-slate-300">
                  {sec.content}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
