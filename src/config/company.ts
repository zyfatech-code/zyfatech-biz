export interface SocialLink {
  label: string;
  url: string;
}

export interface CompanyConfig {
  brandName: string;
  shortName: string;
  domain: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string; // Digits only with country code, e.g., "6281234567890"
  email: string;
  address: string;
  googleMapsUrl: string;
  businessHours: string;
  socialLinks: SocialLink[];
}

/**
 * Konfigurasi pusat informasi Zyfatech Digital Nusantara (ZDN).
 * Biarkan bernilai string kosong ("") untuk informasi yang belum dikonfirmasi;
 * antarmuka akan menyembunyikan field kosong secara otomatis hingga diisi.
 */
export const companyConfig: CompanyConfig = {
  brandName: 'Zyfatech Digital Nusantara',
  shortName: 'ZDN',
  domain: 'https://zyfatech.com',
  tagline: 'Solusi Teknologi untuk Bisnis yang Terus Berkembang.',
  description:
    'Penyedia layanan teknologi informasi yang berfokus pada pengelolaan infrastruktur IT, pengembangan aplikasi, pemeliharaan sistem, serta otomatisasi proses bisnis.',
  phone: '',
  whatsapp: '625175131454',
  email: '',
  address: '',
  googleMapsUrl: 'https://share.google/qTjNfsABtOc7sXmMf',
  businessHours: '',
  socialLinks: [],
};

export function hasConfiguredWhatsapp(): boolean {
  return companyConfig.whatsapp.replace(/\D/g, '').length >= 8;
}

export function buildWhatsappUrl(message: string): string | null {
  const digits = companyConfig.whatsapp.replace(/\D/g, '');
  if (digits.length < 8) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(): string | null {
  const cleaned = companyConfig.phone.replace(/[^\d+]/g, '');
  if (cleaned.replace(/\D/g, '').length < 6) {
    return null;
  }
  return `tel:${cleaned}`;
}

export function buildMailtoUrl(): string | null {
  const trimmed = companyConfig.email.trim();
  if (!trimmed || !trimmed.includes('@')) {
    return null;
  }
  return `mailto:${trimmed}`;
}
