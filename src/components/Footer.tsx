import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsappUrl,
  companyConfig,
} from '../config/company';
import { footerCompanyLinks, footerServiceLinks } from '../data/navigation';
import { ZdnLogo } from './ZdnLogo';

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsappUrl(
    'Halo Zyfatech Digital Nusantara, saya ingin berkonsultasi mengenai kebutuhan IT.'
  );
  const telUrl = buildTelUrl();
  const mailtoUrl = buildMailtoUrl();

  return (
    <footer className="bg-[#071521] text-slate-300 border-t border-slate-800/80">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex" aria-label="Zyfatech Digital Nusantara">
              <ZdnLogo variant="light" />
            </Link>
            <p className="font-heading text-sm font-semibold text-white">
              {companyConfig.brandName}
            </p>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {companyConfig.description}
            </p>
          </div>

          {/* Column 2: Navigasi */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold text-white mb-4">
              Navigasi
            </h3>
            <ul className="space-y-2.5">
              {footerCompanyLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-slate-400 transition-colors hover:text-[#5EEAD4]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Layanan */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold text-white mb-4">
              Layanan
            </h3>
            <ul className="space-y-2.5">
              {footerServiceLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-slate-400 transition-colors hover:text-[#5EEAD4]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Kontak */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold text-white mb-4">
              Kontak
            </h3>
            <ul className="space-y-3 text-sm">
              {whatsappUrl && (
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-[#5EEAD4]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#00BFA6] shrink-0" strokeWidth={1.8} />
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                  </a>
                </li>
              )}
              {telUrl && (
                <li>
                  <a
                    href={telUrl}
                    className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-[#5EEAD4]"
                  >
                    <Phone className="h-4 w-4 text-[#00BFA6] shrink-0" strokeWidth={1.8} />
                    <span>{companyConfig.phone}</span>
                  </a>
                </li>
              )}
              {mailtoUrl && (
                <li>
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-[#5EEAD4] break-all"
                  >
                    <Mail className="h-4 w-4 text-[#00BFA6] shrink-0" strokeWidth={1.8} />
                    <span>{companyConfig.email}</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href={companyConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-[#5EEAD4]"
                >
                  <MapPin className="h-4 w-4 text-[#00BFA6] shrink-0" strokeWidth={1.8} />
                  <span>Lokasi Google</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </li>
              {companyConfig.address && (
                <li className="text-slate-400 leading-relaxed pl-6">
                  {companyConfig.address}
                </li>
              )}
              {companyConfig.businessHours && (
                <li className="text-slate-400 leading-relaxed pl-6">
                  {companyConfig.businessHours}
                </li>
              )}
              {!whatsappUrl && !telUrl && !mailtoUrl && (
                <li className="pt-1">
                  <Link
                    to="/kontak"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5EEAD4] transition-colors hover:text-white"
                  >
                    <span>Kirim Pesan melalui Formulir</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 pt-6 border-t border-slate-800/90 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p>
            &copy; {year} {companyConfig.brandName}. Hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="/kebijakan-privasi"
              className="transition-colors hover:text-[#5EEAD4]"
            >
              Kebijakan Privasi
            </Link>
            <a
              href={companyConfig.domain}
              className="font-mono text-slate-500 transition-colors hover:text-slate-300"
            >
              zyfatech.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
