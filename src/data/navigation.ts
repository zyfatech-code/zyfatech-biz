export interface NavItem {
  label: string;
  to: string;
}

export const primaryNavItems: NavItem[] = [
  { label: 'Beranda', to: '/' },
  { label: 'Tentang Kami', to: '/tentang-kami' },
  { label: 'Layanan', to: '/layanan' },
  { label: 'Portofolio', to: '/portofolio' },
  { label: 'Kontak', to: '/kontak' },
];

export const footerCompanyLinks: NavItem[] = [
  { label: 'Beranda', to: '/' },
  { label: 'Tentang Kami', to: '/tentang-kami' },
  { label: 'Portofolio', to: '/portofolio' },
  { label: 'Kontak', to: '/kontak' },
];

export const footerServiceLinks: NavItem[] = [
  { label: 'IT Support', to: '/layanan/it-support-maintenance' },
  { label: 'Network Infrastructure', to: '/layanan/network-infrastructure' },
  { label: 'Server & Cloud', to: '/layanan/server-cloud-infrastructure' },
  { label: 'Software Development', to: '/layanan/web-application-development' },
  { label: 'AI & Automation', to: '/layanan/ai-business-automation' },
];
