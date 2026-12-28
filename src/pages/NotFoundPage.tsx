import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useDocumentSeo } from '../lib/seo';

export function NotFoundPage() {
  useDocumentSeo({
    title: 'Halaman Tidak Ditemukan (404) — Zyfatech Digital Nusantara',
    description: 'Halaman yang Anda tuju tidak ditemukan atau telah dipindahkan.',
    canonicalPath: '/404',
  });

  return (
    <Layout>
      <section className="flex min-h-[75vh] items-center justify-center bg-[#F5F9FA] px-5 py-28 dark:bg-[#071521]">
        <div className="mx-auto max-w-lg text-center">
          <p className="font-mono text-sm font-semibold tracking-[0.14em] text-[#008F83] dark:text-[#5EEAD4]">
            ERROR 404
          </p>
          <h1 className="mt-4 font-heading text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0F172A] dark:text-white">
            Halaman Tidak Ditemukan
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-slate-300">
            Tautan yang Anda akses mungkin sudah berubah, dihapus, atau alamatnya belum tepat.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#00BFA6] px-6 text-sm font-semibold text-[#071521] transition-colors hover:bg-[#5EEAD4]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Beranda</span>
            </Link>
            <Link
              to="/layanan"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-6 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#00BFA6] dark:border-slate-700 dark:bg-[#0B192C] dark:text-white"
            >
              <Compass className="h-4 w-4" />
              <span>Lihat Layanan</span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
