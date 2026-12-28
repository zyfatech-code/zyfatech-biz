export type PortfolioCategory =
  | 'Semua'
  | 'Infrastruktur'
  | 'Jaringan'
  | 'Web Application'
  | 'Mobile Application'
  | 'AI & Automation'
  | 'IT Support';

export type PortfolioVisualType =
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'demo-ocr-mobile' }
  | { kind: 'demo-monitoring' }
  | { kind: 'demo-it-support' };

export interface PortfolioItem {
  number: string;
  slug: string;
  title: string;
  category: Exclude<PortfolioCategory, 'Semua'>;
  status: 'draft';
  statusLabel: 'Konsep Solusi' | 'Demo';
  shortDescription: string;
  techStack: string[];
  visual: PortfolioVisualType;
  overview: string;
  challenges: string[];
  technicalSolution: string[];
  implementationProcess: { step: string; detail: string }[];
  testingValidation: string[];
  resultsNote: string;
  galleryCaptions: string[];
  relatedServiceSlugs: string[];
  seoTitle: string;
  seoDescription: string;
}

export const portfolioCategories: PortfolioCategory[] = [
  'Semua',
  'Infrastruktur',
  'Jaringan',
  'Web Application',
  'Mobile Application',
  'AI & Automation',
  'IT Support',
];

export const portfolioData: PortfolioItem[] = [
  {
    number: '01',
    slug: 'sistem-digitalisasi-register-dokumen',
    title: 'Sistem Digitalisasi dan Register Dokumen',
    category: 'AI & Automation',
    status: 'draft',
    statusLabel: 'Konsep Solusi',
    shortDescription:
      'Konsep alur digitalisasi arsip fisik menjadi register digital terstruktur dengan pembacaan OCR dan penyimpanan SharePoint.',
    techStack: ['Microsoft 365', 'SharePoint', 'Power Automate', 'OCR'],
    visual: {
      kind: 'image',
      src: '/src/assets/images/portfolio_document_ocr_1798433848661.jpg',
      alt: 'Ilustrasi konseptual pemindaian dan digitalisasi arsip dokumen terstruktur',
    },
    overview:
      'Rancangan solusi ini memvisualisasikan cara mengubah alur pencatatan surat dan dokumen fisik menjadi arsip digital yang mudah dicari. Seluruh contoh data yang ditampilkan bersifat sintetis untuk keperluan demonstrasi konsep alur kerja.',
    challenges: [
      'Pencatatan nomor dan lokasi penyimpanan arsip masih tersebar di beberapa file terpisah.',
      'Pencarian kembali dokumen lama membutuhkan waktu karena penamaan file tidak seragam.',
      'Proses pemeriksaan ulang oleh bagian administrasi sering dilakukan secara manual berulang kali.',
    ],
    technicalSolution: [
      'Menyusun pustaka dokumen terpusat di SharePoint dengan kolom metadata seragam (kategori, tanggal, status verifikasi).',
      'Menghubungkan unggahan hasil pindai ke alur Microsoft Power Automate untuk ekstraksi teks dasar berbasis OCR.',
      'Menambahkan tahap tinjauan manual agar hasil pembacaan tetap diverifikasi petugas sebelum tercatat sebagai arsip final.',
    ],
    implementationProcess: [
      {
        step: 'Pemetaan Jenis Dokumen',
        detail: 'Mengelompokkan tipe berkas serta menentukan atribut metadata wajib untuk keperluan pencarian.',
      },
      {
        step: 'Strukturisasi SharePoint',
        detail: 'Menyiapkan struktur daftar register, folder penyimpanan, dan pembatasan hak akses pengguna.',
      },
      {
        step: 'Otomasi Power Automate',
        detail: 'Merancang alur penamaan file otomatis, pencatatan register, dan notifikasi tinjauan dokumen.',
      },
      {
        step: 'Uji Coba Sampel',
        detail: 'Menguji pembacaan menggunakan berkas simulasi dengan variasi kualitas hasil pemindaian.',
      },
    ],
    testingValidation: [
      'Validasi penamaan otomatis menggunakan sampel dokumen sintetis tanpa data sensitif.',
      'Pemeriksaan hak akses antara peran pengunggah, pemeriksa, dan pembaca arsip.',
      'Simulasi koreksi manual ketika hasil pembacaan OCR memerlukan penyesuaian.',
    ],
    resultsNote:
      'Konsep solusi ini berada dalam status draf demonstrasi untuk menunjukkan pendekatan teknis ZDN. Hasil implementasi nyata akan disesuaikan dan diuji bersama kebutuhan masing-masing organisasi.',
    galleryCaptions: [
      'Ilustrasi konseptual lapisan arsip fisik ke struktur digital.',
      'Skema alur kerja dari unggahan hasil pindai hingga register SharePoint.',
    ],
    relatedServiceSlugs: ['ai-business-automation', 'it-consulting-managed-services'],
    seoTitle: 'Sistem Digitalisasi & Register Dokumen (Konsep Solusi) — ZDN',
    seoDescription:
      'Konsep solusi digitalisasi dokumen dan register otomatis berbasis Microsoft 365, SharePoint, Power Automate, dan OCR oleh Zyfatech Digital Nusantara.',
  },
  {
    number: '02',
    slug: 'private-cloud-file-sharing',
    title: 'Private Cloud & File Sharing',
    category: 'Infrastruktur',
    status: 'draft',
    statusLabel: 'Konsep Solusi',
    shortDescription:
      'Rancangan server penyimpanan berkas internal berbasis Nextcloud di atas Linux dan Proxmox dengan pengelolaan akses terpisah.',
    techStack: ['Nextcloud', 'Linux', 'Proxmox'],
    visual: {
      kind: 'image',
      src: '/src/assets/images/portfolio_cloud_storage_1798433848198.jpg',
      alt: 'Perangkat penyimpanan jaringan dan server internal dalam ruang kantor modern',
    },
    overview:
      'Konsep solusi penyimpanan terpusat ini ditujukan bagi organisasi yang ingin mengelola dokumen kerja secara internal tanpa ketergantungan penuh pada layanan berbagi berkas publik. Data demo tidak memuat berkas asli pelanggan.',
    challenges: [
      'Berkas operasional tersimpan tersebar di komputer masing-masing pengguna sehingga sulit disinkronkan.',
      'Riwayat perubahan dokumen tidak tercatat secara konsisten ketika dikerjakan bersama.',
      'Diperlukan pemisahan hak akses antar divisi serta pencadangan terjadwal.',
    ],
    technicalSolution: [
      'Menempatkan layanan Nextcloud pada mesin virtual Linux terisolasi di atas hypervisor Proxmox.',
      'Mengatur struktur direktori per divisi dengan pembagian hak akses berbasis grup pengguna.',
      'Menyiapkan koneksi aman HTTPS serta jadwal pencadangan data rutin ke media penyimpanan terpisah.',
    ],
    implementationProcess: [
      {
        step: 'Perencanaan Kapasitas',
        detail: 'Menentukan kebutuhan ruang penyimpanan awal, pertumbuhan data, dan skema folder divisi.',
      },
      {
        step: 'Instalasi Linux & Nextcloud',
        detail: 'Menyiapkan layanan web, basis data, dan konfigurasi cache dasar pada lingkungan virtual.',
      },
      {
        step: 'Konfigurasi Akses',
        detail: 'Membuat akun simulasi, grup pengguna, dan aturan berbagi berkas internal maupun eksternal.',
      },
      {
        step: 'Penataan Backup',
        detail: 'Menyusun skenario pencadangan berkala serta panduan pemulihan file.',
      },
    ],
    testingValidation: [
      'Pengujian sinkronisasi berkas simulasi lintas perangkat desktop dan peramban web.',
      'Verifikasi pembatasan akses folder antar akun pengujian berbeda divisi.',
      'Simulasi pemulihan berkas dari arsip pencadangan lokal.',
    ],
    resultsNote:
      'Halaman ini menyajikan konsep arsitektur dalam status draf. Detail kapasitas, topologi jaringan, dan jadwal backup ditetapkan setelah analisis kebutuhan di lokasi.',
    galleryCaptions: [
      'Gambaran perangkat penyimpanan lokal untuk layanan private cloud.',
      'Ilustrasi pembagian folder dan akses pengguna per unit kerja.',
    ],
    relatedServiceSlugs: ['server-cloud-infrastructure', 'cybersecurity-it-audit'],
    seoTitle: 'Private Cloud & File Sharing (Konsep Solusi) — ZDN',
    seoDescription:
      'Konsep solusi private cloud dan file sharing internal berbasis Nextcloud, Linux, dan Proxmox dari Zyfatech Digital Nusantara.',
  },
  {
    number: '03',
    slug: 'virtualisasi-server-proxmox',
    title: 'Virtualisasi Server',
    category: 'Infrastruktur',
    status: 'draft',
    statusLabel: 'Konsep Solusi',
    shortDescription:
      'Rancangan konsolidasi beberapa layanan internal ke dalam satu host virtualisasi Proxmox VE dengan penyimpanan ZFS.',
    techStack: ['Proxmox VE', 'Linux', 'ZFS'],
    visual: {
      kind: 'image',
      src: '/src/assets/images/portfolio_server_virtualization_1798433846033.jpg',
      alt: 'Rak server enterprise dengan modul komputasi tersusun rapi',
    },
    overview:
      'Konsep ini memaparkan pendekatan konsolidasi beban kerja server menggunakan Proxmox VE dan sistem berkas ZFS. Seluruh konfigurasi pada tampilan ini bersifat ilustrasi arsitektur tanpa mengungkap alamat jaringan atau data nyata.',
    challenges: [
      'Penggunaan beberapa unit fisik terpisah meningkatkan kebutuhan daya dan perawatan.',
      'Pemulihan layanan ketika terjadi gangguan sistem operasi membutuhkan waktu lebih lama.',
      'Diperlukan pemisahan yang jelas antara server aplikasi, basis data, dan lingkungan uji coba.',
    ],
    technicalSolution: [
      'Menerapkan Proxmox VE sebagai platform manajemen mesin virtual dan container terpusat.',
      'Memanfaatkan struktur penyimpanan ZFS untuk snapshot berkala dan pemeriksaan integritas data.',
      'Memisahkan layanan ke dalam segmen virtual terstruktur sesuai fungsi operasional.',
    ],
    implementationProcess: [
      {
        step: 'Audit Beban Kerja',
        detail: 'Mendata kebutuhan CPU, memori, ruang disk, serta ketergantungan antar layanan.',
      },
      {
        step: 'Penyiapan Host & ZFS',
        detail: 'Instalasi Proxmox VE dan penataan pool penyimpanan dengan konfigurasi redundansi yang sesuai.',
      },
      {
        step: 'Pembuatan VM & Snapshot',
        detail: 'Menyiapkan template Linux, pengalokasian sumber daya, serta jadwal snapshot rutin.',
      },
      {
        step: 'Dokumentasi Operasi',
        detail: 'Menyusun catatan prosedur start/stop layanan dan langkah pemulihan dasar.',
      },
    ],
    testingValidation: [
      'Uji coba pembuatan snapshot dan rollback pada mesin virtual simulasi.',
      'Pemeriksaan stabilitas alokasi memori dan I/O disk pada beban pengujian ringan.',
      'Verifikasi prosedur pencadangan otomatis ke media penyimpanan sekunder.',
    ],
    resultsNote:
      'Dokumen ini berstatus draf konsep solusi. Desain final disesuaikan dengan perangkat keras yang tersedia dan kebutuhan kontinuitas operasional pengguna.',
    galleryCaptions: [
      'Visual perangkat server rack untuk lingkungan virtualisasi.',
      'Pembagian lingkungan mesin virtual dan penyimpanan ZFS secara konseptual.',
    ],
    relatedServiceSlugs: ['server-cloud-infrastructure', 'cybersecurity-it-audit'],
    seoTitle: 'Virtualisasi Server Proxmox VE & ZFS (Konsep Solusi) — ZDN',
    seoDescription:
      'Konsep solusi konsolidasi dan virtualisasi server menggunakan Proxmox VE, Linux, dan ZFS dari Zyfatech Digital Nusantara.',
  },
  {
    number: '04',
    slug: 'network-infrastructure-vpn',
    title: 'Network Infrastructure & VPN',
    category: 'Jaringan',
    status: 'draft',
    statusLabel: 'Konsep Solusi',
    shortDescription:
      'Konsep segmentasi jaringan kantor menggunakan MikroTik, VLAN, aturan firewall terukur, serta koneksi VPN antar lokasi.',
    techStack: ['MikroTik', 'VLAN', 'VPN', 'Firewall'],
    visual: {
      kind: 'image',
      src: '/src/assets/images/portfolio_network_fiber_1798433846346.jpg',
      alt: 'Panel patch jaringan fiber optik tertata rapi dengan aksen warna tosca',
    },
    overview:
      'Rancangan topologi ini menunjukkan prinsip penataan jaringan lokal dan konektivitas antar lokasi secara rapi. Tidak ada alamat IP internal, kredensial, maupun identitas jaringan pelanggan yang ditampilkan.',
    challenges: [
      'Trafik perangkat kantor, tamu, dan peralatan operasional bercampur dalam satu segmen jaringan.',
      'Akses antar lokasi kerja masih mengandalkan pengiriman berkas manual yang tidak efisien.',
      'Penelusuran gangguan jaringan sulit dilakukan tanpa dokumentasi jalur dan aturan firewall.',
    ],
    technicalSolution: [
      'Memisahkan segmen jaringan kerja, jaringan tamu, dan perangkat khusus menggunakan VLAN.',
      'Menerapkan aturan firewall MikroTik dasar dengan prinsip pembatasan akses seperlunya.',
      'Membangun jalur VPN terenkripsi untuk kebutuhan akses sumber daya antar lokasi yang terotorisasi.',
    ],
    implementationProcess: [
      {
        step: 'Survei & Skema Segmentasi',
        detail: 'Memetakan jumlah pengguna, titik akses Wi-Fi, dan pengelompokan segmen jaringan.',
      },
      {
        step: 'Konfigurasi Router & VLAN',
        detail: 'Menyiapkan antarmuka VLAN, DHCP per segmen, serta manajemen bandwidth dasar.',
      },
      {
        step: 'Penerapan VPN & Firewall',
        detail: 'Menghubungkan jalur VPN antar lokasi uji dan menata filter akses lintas segmen.',
      },
      {
        step: 'Dokumentasi Topologi',
        detail: 'Menyerahkan diagram logis jaringan tanpa mengekspos informasi sensitif ke publik.',
      },
    ],
    testingValidation: [
      'Pengujian isolasi trafik antara jaringan tamu dan jaringan operasional simulasi.',
      'Pemeriksaan konektivitas VPN antar titik pengujian dan failover jalur koneksi.',
      'Verifikasi pembagian bandwidth pada skenario pemakaian bersamaan.',
    ],
    resultsNote:
      'Proyek ini ditampilkan sebagai konsep solusi dalam status draf. Arsitektur final disusun setelah pemeriksaan kondisi lapangan dan perangkat yang digunakan.',
    galleryCaptions: [
      'Ilustrasi penataan kabel jaringan terstruktur pada rak switch.',
      'Gambaran umum segmentasi VLAN dan koneksi VPN terenkripsi.',
    ],
    relatedServiceSlugs: ['network-infrastructure', 'cybersecurity-it-audit'],
    seoTitle: 'Network Infrastructure & VPN MikroTik (Konsep Solusi) — ZDN',
    seoDescription:
      'Konsep solusi jaringan kantor terstruktur dengan MikroTik, VLAN, VPN antar kantor, dan firewall dari Zyfatech Digital Nusantara.',
  },
  {
    number: '05',
    slug: 'instalasi-internet-satelit',
    title: 'Instalasi Internet Satelit',
    category: 'Jaringan',
    status: 'draft',
    statusLabel: 'Konsep Solusi',
    shortDescription:
      'Konsep pemasangan perangkat Starlink dengan penataan jalur kabel terlindungi dan integrasi ke router serta jaringan Wi-Fi.',
    techStack: ['Starlink', 'Wi-Fi', 'Router'],
    visual: {
      kind: 'image',
      src: '/src/assets/images/portfolio_satellite_internet_1798433848689.jpg',
      alt: 'Antena internet satelit terpasang rapi di atap gedung perkantoran modern',
    },
    overview:
      'Rancangan ini menggambarkan alur pemasangan perangkat internet satelit untuk lokasi yang memerlukan konektivitas utama maupun jalur cadangan. Konfigurasi diintegrasikan ke router dan distribusi Wi-Fi ruangan.',
    challenges: [
      'Penempatan antena tanpa peninjauan penghalang dapat mengganggu kestabilan sinyal.',
      'Jalur kabel luar ruangan berisiko mengalami gangguan bila tidak dilindungi conduit.',
      'Jangkauan Wi-Fi standar sering belum merata di seluruh area kerja.',
    ],
    technicalSolution: [
      'Melakukan peninjauan titik pasang dengan bidang pandang langit yang optimal.',
      'Menata jalur kabel menggunakan pelindung cuaca serta braket pemasangan yang kokoh.',
      'Menghubungkan perangkat ke router manajemen dan titik akses Wi-Fi untuk distribusi merata.',
    ],
    implementationProcess: [
      {
        step: 'Peninjauan Titik Pasang',
        detail: 'Memeriksa posisi atap atau dinding, potensi penghalang, serta rute kabel menuju ruang server.',
      },
      {
        step: 'Pemasangan Fisik',
        detail: 'Memasang dudukan antena, perangkat penerima, dan jalur conduit pelindung kabel.',
      },
      {
        step: 'Integrasi Router & Wi-Fi',
        detail: 'Mengatur mode koneksi ke router internal dan menata SSID sesuai kebutuhan pengguna.',
      },
      {
        step: 'Pengujian Koneksi',
        detail: 'Melakukan pengecekan konektivitas dan kestabilan sinyal pada beberapa titik ruangan.',
      },
    ],
    testingValidation: [
      'Pemeriksaan kekuatan sambungan fisik dan kerapian perlindungan jalur kabel.',
      'Pengujian konektivitas dari perangkat kerja di area berbeda dalam bangunan.',
      'Validasi perpindahan koneksi dasar apabila digunakan sebagai jalur cadangan.',
    ],
    resultsNote:
      'Ditampilkan sebagai konsep solusi berstatus draf. Ketersediaan layanan, perangkat, serta spesifikasi teknis mengikuti kondisi lokasi dan paket layanan terkait.',
    galleryCaptions: [
      'Ilustrasi pemasangan antena satelit dengan braket dan pelindung kabel rapi.',
      'Integrasi jaringan satelit menuju router distribusi internal.',
    ],
    relatedServiceSlugs: ['network-infrastructure', 'it-support-maintenance'],
    seoTitle: 'Instalasi Internet Satelit Starlink (Konsep Solusi) — ZDN',
    seoDescription:
      'Konsep solusi instalasi dan integrasi internet satelit Starlink dengan router serta jaringan Wi-Fi dari Zyfatech Digital Nusantara.',
  },
  {
    number: '06',
    slug: 'aplikasi-ocr-tulisan-tangan',
    title: 'Aplikasi OCR Tulisan Tangan',
    category: 'Mobile Application',
    status: 'draft',
    statusLabel: 'Demo',
    shortDescription:
      'Prototipe konsep aplikasi Flutter untuk memindai catatan tertulis, meninjau hasil teks OCR, dan mengekspornya ke PDF atau Excel.',
    techStack: ['Flutter', 'OCR', 'Export PDF', 'Excel'],
    visual: {
      kind: 'demo-ocr-mobile',
    },
    overview:
      'Demonstrasi antarmuka ini menampilkan rancangan aplikasi mobile cross-platform untuk membantu penyalinan catatan tulisan tangan menjadi dokumen digital. Seluruh contoh catatan dan tabel di dalam preview merupakan data sintetis.',
    challenges: [
      'Penyalinan ulang catatan lapangan ke dalam lembar kerja memakan waktu cukup lama.',
      'Variasi kerapian tulisan tangan menuntut adanya tahap verifikasi sebelum ekspor.',
      'Format laporan perlu disiapkan cepat dalam bentuk PDF maupun spreadsheet Excel.',
    ],
    technicalSolution: [
      'Membangun alur mobile ringkas berbasis Flutter: ambil foto, rapikan area pindai, lalu baca teks.',
      'Menyediakan layar koreksi berdampingan agar pengguna dapat memeriksa teks hasil ekstraksi.',
      'Menambahkan modul pembuatan file PDF rapi dan ekspor baris data ke format Excel.',
    ],
    implementationProcess: [
      {
        step: 'Perancangan Antarmuka',
        detail: 'Membuat alur pengambilan gambar dan pemeriksaan hasil teks yang nyaman di layar ponsel.',
      },
      {
        step: 'Integrasi Kamera & OCR',
        detail: 'Menghubungkan pemotongan gambar dengan mesin pengenalan karakter untuk teks simulasi.',
      },
      {
        step: 'Modul Ekspor Dokumen',
        detail: 'Menyiapkan format keluaran PDF dan Excel sesuai struktur tabel yang dibutuhkan.',
      },
      {
        step: 'Evaluasi Sampel',
        detail: 'Menguji pembacaan menggunakan beragam contoh catatan sintetis dengan pencahayaan berbeda.',
      },
    ],
    testingValidation: [
      'Pengujian alur koreksi teks manual sebelum proses ekspor dilakukan.',
      'Verifikasi kerapian tata letak berkas PDF dan pemisahan kolom pada file Excel.',
      'Pengecekan keterbacaan antarmuka pada berbagai ukuran layar ponsel Android.',
    ],
    resultsNote:
      'Tampilan ini merupakan demo antarmuka berstatus draf menggunakan data sintetis. Tingkat akurasi OCR sangat bergantung pada kejelasan tulisan, pencahayaan foto, serta jenis formulir.',
    galleryCaptions: [
      'Preview demo antarmuka pemindaian dan validasi teks tulisan tangan sintetis.',
      'Alur ekspor data hasil verifikasi ke format PDF dan Excel.',
    ],
    relatedServiceSlugs: ['mobile-application-development', 'ai-business-automation'],
    seoTitle: 'Aplikasi OCR Tulisan Tangan (Demo Konsep) — ZDN',
    seoDescription:
      'Demo konsep aplikasi mobile Flutter untuk pemindaian catatan tulisan tangan OCR dan ekspor ke PDF atau Excel dari Zyfatech Digital Nusantara.',
  },
  {
    number: '07',
    slug: 'dashboard-monitoring-infrastruktur',
    title: 'Dashboard Monitoring Infrastruktur',
    category: 'Web Application',
    status: 'draft',
    statusLabel: 'Demo',
    shortDescription:
      'Prototipe dashboard berbasis React dan TypeScript untuk merangkum kondisi perangkat, penggunaan sumber daya, dan catatan insiden.',
    techStack: ['React', 'TypeScript', 'Monitoring API'],
    visual: {
      kind: 'demo-monitoring',
    },
    overview:
      'Demo antarmuka ini menyajikan rancangan visual panel pemantauan infrastruktur IT. Semua label node, persentase pemakaian, dan log aktivitas yang tampil merupakan data sintetis murni untuk ilustrasi produk.',
    challenges: [
      'Pemeriksaan kondisi server dan jaringan satu per satu memakan waktu tim operasional.',
      'Informasi peringatan dini belum terangkum dalam satu layar yang mudah dibaca.',
      'Riwayat perubahan kapasitas sulit dibandingkan untuk perencanaan perawatan.',
    ],
    technicalSolution: [
      'Merancang antarmuka dashboard minimalis berbasis React dan TypeScript yang responsif.',
      'Mengelompokkan indikator utama seperti status node, pemakaian memori, dan log kejadian.',
      'Menyiapkan struktur integrasi API yang fleksibel agar dapat dihubungkan ke sumber monitoring yang dipilih.',
    ],
    implementationProcess: [
      {
        step: 'Penentuan Indikator',
        detail: 'Menyusun metrik esensial yang benar-benar membantu tim teknis mengambil keputusan.',
      },
      {
        step: 'Desain Tata Letak',
        detail: 'Membangun struktur kartu dan grafik yang bersih agar mudah dipindai sekilas.',
      },
      {
        step: 'Pengembangan Frontend',
        detail: 'Mengimplementasikan komponen modular berbasis React dan TypeScript dengan data simulasi.',
      },
      {
        step: 'Skema Integrasi API',
        detail: 'Mendefinisikan format data standar agar siap dihubungkan ke endpoint monitoring internal.',
      },
    ],
    testingValidation: [
      'Pengujian keterbacaan visual pada mode terang dan mode gelap di desktop serta tablet.',
      'Pemeriksaan responsivitas tabel dan ringkasan metrik sintetis tanpa overflow horizontal.',
      'Validasi konsistensi kontras warna pada setiap label informasi.',
    ],
    resultsNote:
      'Dashboard ini adalah demo antarmuka berstatus draf dengan data sintetis (bukan telemetri produksi nyata). Integrasi monitoring aktual disesuaikan dengan sistem yang digunakan pelanggan.',
    galleryCaptions: [
      'Preview demo dashboard pemantauan dengan data node sintetis.',
      'Tampilan ringkasan sumber daya dan catatan pemeriksaan perangkat.',
    ],
    relatedServiceSlugs: [
      'web-application-development',
      'server-cloud-infrastructure',
      'it-consulting-managed-services',
    ],
    seoTitle: 'Dashboard Monitoring Infrastruktur (Demo Konsep) — ZDN',
    seoDescription:
      'Demo konsep dashboard monitoring infrastruktur IT berbasis React, TypeScript, dan Monitoring API oleh Zyfatech Digital Nusantara.',
  },
  {
    number: '08',
    slug: 'pemeliharaan-perangkat-printer',
    title: 'Pemeliharaan Perangkat dan Printer',
    category: 'IT Support',
    status: 'draft',
    statusLabel: 'Konsep Solusi',
    shortDescription:
      'Kerangka kerja pemeliharaan preventif komputer Windows, penataan sharing printer jaringan, serta konfigurasi scanner kantor.',
    techStack: ['Windows', 'Network Printing', 'Scanner'],
    visual: {
      kind: 'demo-it-support',
    },
    overview:
      'Konsep layanan ini memperlihatkan pendekatan terstruktur dalam merawat perangkat kerja harian. Daftar pemeriksaan pada preview bersifat ilustratif tanpa menampilkan data aset atau nama instansi nyata.',
    challenges: [
      'Gangguan driver printer dan berbagi perangkat sering menghambat pekerjaan administrasi.',
      'Perangkat kerja jarang dibersihkan atau diperiksa pembaruan sistem operasinya secara berkala.',
      'Tidak adanya daftar riwayat perbaikan menyulitkan evaluasi kondisi perangkat.',
    ],
    technicalSolution: [
      'Menyusun checklist pemeliharaan berkala mencakup kesehatan penyimpanan, pembaruan sistem, dan keamanan dasar.',
      'Menata konfigurasi printer dan scanner jaringan dengan penamaan yang seragam dan mudah diakses.',
      'Membuat catatan pekerjaan sederhana untuk setiap perangkat agar tindak lanjut lebih terarah.',
    ],
    implementationProcess: [
      {
        step: 'Pendataan Awal',
        detail: 'Mencatat jenis perangkat, sistem operasi, serta keluhan operasional yang sering muncul.',
      },
      {
        step: 'Penanganan & Optimasi',
        detail: 'Membersihkan masalah driver, menata ulang spooler, dan memastikan konektivitas jaringan lokal.',
      },
      {
        step: 'Konfigurasi Sharing',
        detail: 'Menghubungkan perangkat printer dan scanner ke komputer pengguna yang membutuhkan.',
      },
      {
        step: 'Checklist Dokumentasi',
        detail: 'Menyerahkan ringkasan pemeriksaan dan rekomendasi perawatan berikutnya.',
      },
    ],
    testingValidation: [
      'Uji cetak dan pindai bersama dari beberapa komputer simulasi dalam satu segmen lokal.',
      'Pemeriksaan stabilitas driver setelah perangkat dimulai ulang.',
      'Verifikasi kerapian catatan hasil pemeriksaan dan status penyelesaian.',
    ],
    resultsNote:
      'Ditampilkan sebagai konsep kerangka layanan berstatus draf. Ruang lingkup dan frekuensi pemeliharaan ditetapkan berdasarkan jumlah perangkat dan kesepakatan kerja.',
    galleryCaptions: [
      'Ilustrasi checklist pemeliharaan perangkat kerja dan printer jaringan.',
      'Skema berbagi perangkat printer dan scanner dalam ruang kantor.',
    ],
    relatedServiceSlugs: ['it-support-maintenance', 'it-consulting-managed-services'],
    seoTitle: 'Pemeliharaan Perangkat & Printer (Konsep Solusi) — ZDN',
    seoDescription:
      'Konsep solusi pemeliharaan komputer Windows, troubleshooting printer, network printing, dan scanner dari Zyfatech Digital Nusantara.',
  },
];

export function getPortfolioBySlug(slug: string): PortfolioItem | undefined {
  return portfolioData.find((item) => item.slug === slug);
}
