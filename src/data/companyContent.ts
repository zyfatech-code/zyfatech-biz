export interface TechItem {
  name: string;
  hoverColor: string;
  category: string;
  monogram: string;
}

export const technologiesData: TechItem[] = [
  { name: 'Microsoft 365', hoverColor: '#D83B01', category: 'Produktivitas', monogram: 'M3' },
  { name: 'MikroTik', hoverColor: '#293239', category: 'Jaringan', monogram: 'MT' },
  { name: 'Linux', hoverColor: '#E95420', category: 'Sistem Operasi', monogram: 'LX' },
  { name: 'Proxmox', hoverColor: '#E57000', category: 'Virtualisasi', monogram: 'PX' },
  { name: 'Docker', hoverColor: '#2496ED', category: 'Container', monogram: 'DK' },
  { name: 'Cloudflare', hoverColor: '#F38020', category: 'Edge & DNS', monogram: 'CF' },
  { name: 'Nextcloud', hoverColor: '#0082C9', category: 'Private Cloud', monogram: 'NC' },
  { name: 'Laravel', hoverColor: '#FF2D20', category: 'Backend', monogram: 'LV' },
  { name: 'React', hoverColor: '#087EA4', category: 'Frontend', monogram: 'RC' },
  { name: 'Next.js', hoverColor: '#0F172A', category: 'Web Framework', monogram: 'NX' },
  { name: 'Flutter', hoverColor: '#02569B', category: 'Mobile', monogram: 'FL' },
  { name: 'PostgreSQL', hoverColor: '#336791', category: 'Database', monogram: 'PG' },
  { name: 'MySQL', hoverColor: '#00758F', category: 'Database', monogram: 'MY' },
];

export interface CoreValue {
  title: string;
  description: string;
}

export const coreValuesData: CoreValue[] = [
  {
    title: 'Profesional',
    description:
      'Setiap pekerjaan dilaksanakan mengikuti prosedur teknis yang rapi, komunikasi yang santun, dan tanggung jawab yang jelas.',
  },
  {
    title: 'Adaptif',
    description:
      'Teknologi disesuaikan dengan kondisi perangkat, kebiasaan pengguna, dan skala operasional bisnis Anda saat ini.',
  },
  {
    title: 'Transparan',
    description:
      'Ruang lingkup pekerjaan, estimasi waktu, serta rincian biaya disampaikan di awal sebelum implementasi dimulai.',
  },
  {
    title: 'Berorientasi pada Solusi',
    description:
      'Fokus pada penyelesaian kendala yang nyata dan keberlanjutan sistem, bukan sekadar penggunaan teknologi yang rumit.',
  },
];

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  icon: 'target' | 'ruler' | 'receipt' | 'laptop' | 'file' | 'handshake';
}

export const whyChooseData: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Solusi Sesuai Kebutuhan',
    description:
      'Rekomendasi perangkat dan sistem disusun berdasarkan alur kerja nyata agar tidak membebani operasional maupun anggaran.',
    icon: 'target',
  },
  {
    number: '02',
    title: 'Pendekatan Teknis yang Terukur',
    description:
      'Setiap kendala ditelusuri dari akar masalah melalui tahapan analisis, implementasi terarah, dan pengujian fungsi.',
    icon: 'ruler',
  },
  {
    number: '03',
    title: 'Biaya yang Transparan',
    description:
      'Estimasi dan komponen pekerjaan dijelaskan secara terbuka sejak tahap penawaran untuk mencegah kesalahpahaman.',
    icon: 'receipt',
  },
  {
    number: '04',
    title: 'Dukungan Remote dan On-Site',
    description:
      'Penanganan dapat dilakukan secara jarak jauh untuk kendala perangkat lunak maupun kunjungan langsung bila diperlukan.',
    icon: 'laptop',
  },
  {
    number: '05',
    title: 'Dokumentasi Pekerjaan',
    description:
      'Hasil konfigurasi, daftar perbaikan, dan informasi dasar sistem dirangkum agar mudah dikelola di kemudian hari.',
    icon: 'file',
  },
  {
    number: '06',
    title: 'Pendampingan Setelah Implementasi',
    description:
      'Tersedia ruang diskusi dan dukungan lanjutan sesuai kesepakatan agar pengguna dapat mengoperasikan sistem dengan nyaman.',
    icon: 'handshake',
  },
];

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export const workflowStepsData: WorkflowStep[] = [
  {
    number: '01',
    title: 'Konsultasi',
    description: 'Memahami kebutuhan dan kendala pelanggan.',
  },
  {
    number: '02',
    title: 'Analisis',
    description: 'Melakukan pemeriksaan serta identifikasi kebutuhan teknis.',
  },
  {
    number: '03',
    title: 'Penawaran',
    description: 'Menyusun ruang lingkup pekerjaan, biaya, dan estimasi waktu.',
  },
  {
    number: '04',
    title: 'Implementasi',
    description: 'Melaksanakan pekerjaan sesuai kesepakatan.',
  },
  {
    number: '05',
    title: 'Pengujian',
    description: 'Memastikan fungsi sistem sesuai kebutuhan.',
  },
  {
    number: '06',
    title: 'Serah Terima',
    description: 'Menyerahkan hasil pekerjaan dan dokumentasi.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    question: 'Apakah ZDN melayani perorangan dan perusahaan?',
    answer:
      'Ya. Zyfatech Digital Nusantara dapat membantu kebutuhan teknologi bagi pengguna perorangan, pelaku usaha, kantor, maupun instansi sesuai ruang lingkup layanan yang tersedia.',
  },
  {
    question: 'Apakah tersedia layanan kunjungan ke lokasi?',
    answer:
      'Kunjungan ke lokasi dapat dijadwalkan untuk pekerjaan yang memerlukan penanganan langsung seperti instalasi jaringan, server, atau pemeriksaan perangkat. Ketersediaan jadwal dan jangkauan lokasi akan dikonfirmasi saat konsultasi awal.',
  },
  {
    question: 'Apakah konsultasi awal dikenakan biaya?',
    answer:
      'Diskusi awal untuk menyampaikan kebutuhan atau kendala dasar tidak dikenakan biaya. Apabila diperlukan survei lokasi mendalam atau audit teknis tertulis, hal tersebut akan diinformasikan terlebih dahulu sebelum pekerjaan dijalankan.',
  },
  {
    question: 'Apakah bisa melakukan troubleshooting secara remote?',
    answer:
      'Ya, untuk kendala perangkat lunak, konfigurasi sistem, atau penyesuaian jaringan yang dapat diakses dari jarak jauh. Dukungan remote dilakukan dengan persetujuan dan pendampingan pengguna.',
  },
  {
    question: 'Apakah ZDN menerima kontrak maintenance bulanan?',
    answer:
      'Kami dapat menyusun skema pemeliharaan berkala sesuai kebutuhan jumlah perangkat, jenis infrastruktur, dan kesepakatan ruang lingkup kerja. Rincian jadwal serta cakupan layanan disepakati bersama dalam penawaran.',
  },
  {
    question: 'Apakah bisa membuat aplikasi sesuai kebutuhan?',
    answer:
      'Bisa. Kami mengembangkan aplikasi web dan mobile berbasis kebutuhan operasional seperti dashboard internal, sistem informasi, formulir digital, hingga integrasi API setelah melalui tahap diskusi dan perancangan alur.',
  },
  {
    question: 'Apakah melayani pemasangan Starlink?',
    answer:
      'Ya, kami melayani penataan fisik, pemasangan jalur kabel, dan integrasi perangkat Starlink ke router maupun jaringan Wi-Fi internal. Ketersediaan perangkat keras dan paket langganan mengikuti kebijakan penyedia resmi.',
  },
  {
    question: 'Bagaimana cara mendapatkan penawaran harga?',
    answer:
      'Anda dapat mengisi formulir pada halaman Kontak untuk menyampaikan kebutuhan, lokasi, dan jenis layanan. Setelah dilakukan analisis kebutuhan awal, kami akan menyiapkan penawaran yang memuat ruang lingkup serta estimasi biaya.',
  },
  {
    question: 'Bagaimana mekanisme pembayaran?',
    answer:
      'Mekanisme pembayaran disesuaikan dengan jenis dan skala pekerjaan serta dicantumkan secara jelas dalam dokumen penawaran atau kesepakatan kerja sebelum implementasi dimulai.',
  },
  {
    question: 'Apakah tersedia dukungan setelah pekerjaan selesai?',
    answer:
      'Tersedia. Kami menyerahkan dokumentasi dasar pekerjaan dan siap berdiskusi untuk dukungan lanjutan. Cakupan serta durasi pendampingan pasca-implementasi ditetapkan sesuai kesepakatan masing-masing proyek.',
  },
];
