export type ServiceIconKey =
  | 'headset'
  | 'network'
  | 'server'
  | 'globe'
  | 'smartphone'
  | 'shield'
  | 'workflow'
  | 'compass';

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  fullDescription: string;
  icon: ServiceIconKey;
  bentoSpan: 'wide' | 'normal';
  capabilities: string[];
  deliverables: string[];
  suitableFor: string[];
  relatedPortfolioSlugs: string[];
  seoTitle: string;
  seoDescription: string;
}

export const servicesData: ServiceItem[] = [
  {
    number: '01',
    slug: 'it-support-maintenance',
    title: 'IT Support & Maintenance',
    shortTitle: 'IT Support',
    shortDescription:
      'Pemeliharaan perangkat kerja, penanganan kendala harian, dan dukungan teknis terencana agar aktivitas operasional tetap berjalan lancar.',
    fullDescription:
      'Kami menangani pemeliharaan komputer, laptop, printer, scanner, dan sistem operasi melalui kunjungan lokasi maupun dukungan jarak jauh. Setiap penanganan dilakukan secara terstruktur disertai catatan pekerjaan agar riwayat perangkat mudah ditelusuri.',
    icon: 'headset',
    bentoSpan: 'normal',
    capabilities: [
      'Pemeliharaan komputer dan laptop',
      'Troubleshooting hardware dan software',
      'Instalasi sistem operasi',
      'Troubleshooting printer dan scanner',
      'Sharing printer',
      'Remote support',
      'Preventive maintenance',
    ],
    deliverables: [
      'Pemeriksaan kondisi perangkat dan identifikasi sumber gangguan',
      'Perbaikan konfigurasi sistem operasi, driver, dan aplikasi kerja',
      'Penataan ulang sharing printer dan scanner di jaringan lokal',
      'Catatan ringkas hasil pekerjaan dan rekomendasi perawatan',
    ],
    suitableFor: [
      'Kantor dan pelaku usaha dengan banyak perangkat kerja',
      'Lembaga pendidikan atau instansi layanan publik',
      'Pengguna perorangan yang membutuhkan penanganan teknis rapi',
    ],
    relatedPortfolioSlugs: ['pemeliharaan-perangkat-printer'],
    seoTitle: 'IT Support & Maintenance — Zyfatech Digital Nusantara',
    seoDescription:
      'Layanan IT support, maintenance komputer dan laptop, troubleshooting printer, scanner, serta remote support dari Zyfatech Digital Nusantara.',
  },
  {
    number: '02',
    slug: 'network-infrastructure',
    title: 'Network Infrastructure',
    shortTitle: 'Network Infrastructure',
    shortDescription:
      'Perancangan dan penataan jaringan kabel, Wi-Fi, routing MikroTik, VLAN, VPN antar kantor, hingga instalasi Starlink yang stabil.',
    fullDescription:
      'Kami membantu merancang, memasang, dan menata ulang infrastruktur jaringan agar koneksi internal maupun akses internet berjalan tertib, aman, dan mudah dikelola. Konfigurasi disesuaikan dengan tata letak ruangan serta pola pemakaian pengguna.',
    icon: 'network',
    bentoSpan: 'wide',
    capabilities: [
      'Instalasi jaringan LAN dan Wi-Fi',
      'Konfigurasi MikroTik',
      'VLAN dan routing',
      'VPN antar kantor',
      'Bandwidth management',
      'Load balancing',
      'Network monitoring',
      'Instalasi dan konfigurasi Starlink',
    ],
    deliverables: [
      'Skema topologi jaringan dasar dan segmentasi VLAN',
      'Konfigurasi router, switch, dan titik akses Wi-Fi',
      'Pengaturan pembagian bandwidth dan jalur failover bila diperlukan',
      'Dokumentasi dasar konfigurasi serta panduan pemeliharaan',
    ],
    suitableFor: [
      'Kantor multi-ruangan atau gedung bertingkat',
      'Bisnis dengan beberapa cabang yang membutuhkan VPN',
      'Area operasional yang memerlukan koneksi satelit Starlink',
    ],
    relatedPortfolioSlugs: ['network-infrastructure-vpn', 'instalasi-internet-satelit'],
    seoTitle: 'Network Infrastructure & MikroTik — Zyfatech Digital Nusantara',
    seoDescription:
      'Jasa instalasi jaringan LAN, Wi-Fi, konfigurasi MikroTik, VLAN, VPN antar kantor, load balancing, dan instalasi Starlink dari ZDN.',
  },
  {
    number: '03',
    slug: 'server-cloud-infrastructure',
    title: 'Server & Cloud Infrastructure',
    shortTitle: 'Server & Cloud',
    shortDescription:
      'Instalasi server Linux dan Windows, virtualisasi Proxmox, deployment Docker, private cloud Nextcloud, serta strategi backup teratur.',
    fullDescription:
      'Kami membangun dan mengelola fondasi server lokal maupun VPS secara efisien menggunakan pendekatan virtualisasi dan kontainerisasi. Fokus utama kami adalah kemudahan pemulihan data, keteraturan layanan, dan pemantauan kondisi sumber daya.',
    icon: 'server',
    bentoSpan: 'wide',
    capabilities: [
      'Instalasi Windows Server dan Linux',
      'Virtualisasi Proxmox',
      'Docker deployment',
      'Cloud infrastructure',
      'File sharing dan Nextcloud',
      'Backup dan recovery',
      'Server monitoring',
      'Pengelolaan VPS',
    ],
    deliverables: [
      'Penyiapan lingkungan host virtualisasi atau server produksi',
      'Pengaturan penyimpanan terpusat dan hak akses file sharing',
      'Jadwal pencadangan data serta prosedur pemulihan dasar',
      'Dokumentasi arsitektur server dan daftar layanan aktif',
    ],
    suitableFor: [
      'Perusahaan yang ingin menyatukan beberapa server fisik',
      'Tim yang memerlukan ruang penyimpanan berkas internal (private cloud)',
      'Pengelola aplikasi yang membutuhkan penataan VPS dan container',
    ],
    relatedPortfolioSlugs: [
      'virtualisasi-server-proxmox',
      'private-cloud-file-sharing',
      'dashboard-monitoring-infrastruktur',
    ],
    seoTitle: 'Server & Cloud Infrastructure — Zyfatech Digital Nusantara',
    seoDescription:
      'Layanan instalasi server Linux dan Windows, virtualisasi Proxmox, Docker, Nextcloud, backup, dan pengelolaan VPS oleh Zyfatech Digital Nusantara.',
  },
  {
    number: '04',
    slug: 'web-application-development',
    title: 'Web Application Development',
    shortTitle: 'Web Development',
    shortDescription:
      'Pembuatan situs profil perusahaan, landing page, dan aplikasi berbasis web yang dirancang sesuai alur kerja operasional.',
    fullDescription:
      'Kami mengembangkan website dan aplikasi web dengan struktur kode yang rapi, tampilan responsif, serta performa yang baik di berbagai perangkat. Mulai dari kebutuhan publikasi perusahaan hingga sistem informasi dan dashboard manajemen.',
    icon: 'globe',
    bentoSpan: 'normal',
    capabilities: [
      'Company profile website',
      'Landing page',
      'Custom web application',
      'Dashboard management',
      'Sistem informasi perusahaan',
      'REST API integration',
      'Database management',
    ],
    deliverables: [
      'Rancangan antarmuka responsif untuk desktop dan perangkat seluler',
      'Pengembangan frontend, logika aplikasi, dan integrasi basis data',
      'Pengujian fungsi utama dan penyiapan publikasi ke domain',
      'Panduan penggunaan dasar untuk pengelola konten atau admin',
    ],
    suitableFor: [
      'Perusahaan yang membutuhkan kehadiran digital profesional',
      'Unit usaha yang ingin menggantikan pencatatan manual dengan web app',
      'Tim operasional yang membutuhkan panel monitoring atau pelaporan',
    ],
    relatedPortfolioSlugs: ['dashboard-monitoring-infrastruktur'],
    seoTitle: 'Web Application Development — Zyfatech Digital Nusantara',
    seoDescription:
      'Jasa pembuatan website company profile, landing page, dashboard manajemen, dan aplikasi web custom dari Zyfatech Digital Nusantara.',
  },
  {
    number: '05',
    slug: 'mobile-application-development',
    title: 'Mobile Application Development',
    shortTitle: 'Mobile Development',
    shortDescription:
      'Pengembangan aplikasi Android dan cross-platform berbasis Flutter untuk mendukung mobilitas dan pencatatan kerja di lapangan.',
    fullDescription:
      'Kami merancang aplikasi mobile yang ringan, jelas, dan mudah digunakan oleh tim di lapangan maupun pelanggan. Aplikasi dapat diintegrasikan dengan REST API, kamera perangkat, pemindai dokumen, atau sistem internal yang sudah tersedia.',
    icon: 'smartphone',
    bentoSpan: 'normal',
    capabilities: [
      'Aplikasi Android',
      'Cross-platform application',
      'Flutter development',
      'Mobile dashboard',
      'Integrasi API',
      'Aplikasi operasional bisnis',
    ],
    deliverables: [
      'Alur layar aplikasi yang ringkas dan ramah sentuhan',
      'Pengembangan kode cross-platform berbasis Flutter',
      'Integrasi dengan layanan API atau fitur ekspor dokumen',
      'Pengujian pada perangkat Android dan dokumentasi build',
    ],
    suitableFor: [
      'Tim lapangan yang membutuhkan pencatatan data cepat melalui ponsel',
      'Operasional yang memerlukan pemindaian dan ekspor dokumen seluler',
      'Bisnis yang ingin memperluas akses layanan ke aplikasi mobile',
    ],
    relatedPortfolioSlugs: ['aplikasi-ocr-tulisan-tangan'],
    seoTitle: 'Mobile Application Development — Zyfatech Digital Nusantara',
    seoDescription:
      'Jasa pembuatan aplikasi Android dan cross-platform Flutter untuk operasional bisnis serta integrasi API oleh Zyfatech Digital Nusantara.',
  },
  {
    number: '06',
    slug: 'cybersecurity-it-audit',
    title: 'Cybersecurity & IT Audit',
    shortTitle: 'Cybersecurity & Audit',
    shortDescription:
      'Evaluasi konfigurasi jaringan, penguatan server, kontrol akses pengguna, serta peninjauan kesiapan backup secara menyeluruh.',
    fullDescription:
      'Kami membantu mengidentifikasi celah konfigurasi dasar pada jaringan dan server agar risiko gangguan maupun akses tidak sah dapat ditekan. Hasil pemeriksaan disampaikan dalam laporan tertulis yang mudah dipahami beserta langkah perbaikannya.',
    icon: 'shield',
    bentoSpan: 'normal',
    capabilities: [
      'Evaluasi keamanan jaringan',
      'Firewall configuration',
      'Server hardening',
      'Access control',
      'Security monitoring',
      'Backup assessment',
      'Laporan audit keamanan',
    ],
    deliverables: [
      'Daftar temuan konfigurasi jaringan, firewall, dan layanan server',
      'Rekomendasi perbaikan bertahap berdasarkan tingkat prioritas',
      'Penataan ulang aturan firewall dan pembatasan hak akses',
      'Ringkasan kesiapan prosedur pencadangan dan pemulihan data',
    ],
    suitableFor: [
      'Organisasi yang ingin meninjau ulang keamanan infrastruktur eksisting',
      'Pengelola server internal atau VPS sebelum go-live layanan penting',
      'Perusahaan yang memerlukan dokumentasi evaluasi teknis berkala',
    ],
    relatedPortfolioSlugs: ['network-infrastructure-vpn', 'virtualisasi-server-proxmox'],
    seoTitle: 'Cybersecurity & IT Audit — Zyfatech Digital Nusantara',
    seoDescription:
      'Layanan evaluasi keamanan jaringan, konfigurasi firewall, server hardening, kontrol akses, dan backup assessment dari ZDN.',
  },
  {
    number: '07',
    slug: 'ai-business-automation',
    title: 'AI & Business Automation',
    shortTitle: 'AI & Automation',
    shortDescription:
      'Digitalisasi arsip, ekstraksi data OCR, serta otomatisasi alur kerja berbasis Microsoft 365, Power Automate, dan SharePoint.',
    fullDescription:
      'Kami membantu mengurangi pekerjaan administrasi berulang dengan membangun alur pemrosesan dokumen dan integrasi data yang terstruktur. Solusi difokuskan pada keterlacakan arsip, konsistensi format data, dan kemudahan pemeriksaan ulang.',
    icon: 'workflow',
    bentoSpan: 'wide',
    capabilities: [
      'OCR document processing',
      'Digitalisasi dokumen',
      'Ekstraksi data otomatis',
      'Microsoft Power Automate',
      'SharePoint integration',
      'Workflow automation',
      'AI-assisted document validation',
    ],
    deliverables: [
      'Pemetaan alur dokumen dari penerimaan hingga pengarsipan digital',
      'Pembangunan skema metadata dan daftar register pada SharePoint',
      'Alur otomasi Power Automate atau modul pembacaan teks OCR',
      'Uji coba sampel dokumen dan panduan validasi bagi admin',
    ],
    suitableFor: [
      'Bagian administrasi yang mengelola banyak surat atau arsip fisik',
      'Perusahaan pengguna Microsoft 365 yang ingin mengoptimalkan alur kerja',
      'Tim operasional yang membutuhkan ekstraksi data ke PDF atau Excel',
    ],
    relatedPortfolioSlugs: [
      'sistem-digitalisasi-register-dokumen',
      'aplikasi-ocr-tulisan-tangan',
    ],
    seoTitle: 'AI & Business Automation — Zyfatech Digital Nusantara',
    seoDescription:
      'Layanan digitalisasi dokumen, OCR processing, integrasi SharePoint, dan otomatisasi alur kerja Power Automate dari Zyfatech Digital Nusantara.',
  },
  {
    number: '08',
    slug: 'it-consulting-managed-services',
    title: 'IT Consulting & Managed Services',
    shortTitle: 'IT Consulting',
    shortDescription:
      'Pendampingan perencanaan teknologi, pemeliharaan rutin, pemantauan sistem, serta penyusunan dokumentasi infrastruktur IT.',
    fullDescription:
      'Kami mendampingi bisnis dalam menentukan arah pengembangan teknologi secara rasional sesuai kebutuhan dan kapasitas anggaran. Layanan mencakup perencanaan pengadaan, jadwal pemeliharaan berkala, serta dukungan teknis berdasarkan kesepakatan.',
    icon: 'compass',
    bentoSpan: 'normal',
    capabilities: [
      'Konsultasi infrastruktur IT',
      'Perencanaan kebutuhan teknologi',
      'IT maintenance berkala',
      'Monitoring sistem',
      'Pendampingan transformasi digital',
      'Dokumentasi infrastruktur',
      'Dukungan teknis berdasarkan kesepakatan',
    ],
    deliverables: [
      'Kajian kondisi infrastruktur dan peta kebutuhan perangkat',
      'Rencana kerja bertahap dengan prioritas operasional yang jelas',
      'Jadwal kunjungan atau pemeriksaan rutin sesuai kesepakatan',
      'Dokumentasi aset, topologi, dan catatan perubahan konfigurasi',
    ],
    suitableFor: [
      'Usaha berkembang yang belum memiliki tim IT internal penuh',
      'Instansi yang membutuhkan mitra teknis pendamping jangka panjang',
      'Manajemen yang memerlukan masukan objektif sebelum investasi perangkat',
    ],
    relatedPortfolioSlugs: [
      'dashboard-monitoring-infrastruktur',
      'private-cloud-file-sharing',
    ],
    seoTitle: 'IT Consulting & Managed Services — Zyfatech Digital Nusantara',
    seoDescription:
      'Konsultasi infrastruktur IT, perencanaan teknologi, IT maintenance berkala, dan dokumentasi sistem bersama Zyfatech Digital Nusantara.',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((service) => service.slug === slug);
}
