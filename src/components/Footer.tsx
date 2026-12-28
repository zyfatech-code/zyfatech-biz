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
      <div className="mx-auto max-w-[1280px] px-5 pt-11 pb-24 sm:px-6 sm:pt-16 sm:pb-28 lg:px-8">
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-10 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="col-span-2 space-y-3 sm:col-span-1 lg:col-span-4">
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
            <ul>
              {footerCompanyLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-11 items-center text-sm text-slate-300 transition-colors hover:text-[#5EEAD4] sm:min-h-8"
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
            <ul>
              {footerServiceLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-11 items-center text-sm text-slate-300 transition-colors hover:text-[#5EEAD4] sm:min-h-8"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Kontak */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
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
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#5EEAD4] transition-colors hover:text-white sm:min-h-8"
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
        <div className="mt-7 flex flex-col gap-1 border-t border-slate-800/90 pt-5 text-xs text-slate-400 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-6">
          <p>
            &copy; {year} {companyConfig.brandName}. Hak cipta dilindungi.
          </p>
          <div className="flex flex-wrap items-center gap-x-5">
            <Link
              to="/kebijakan-privasi"
              className="inline-flex min-h-11 items-center transition-colors hover:text-[#5EEAD4] sm:min-h-0"
            >
              Kebijakan Privasi
            </Link>
            <a
              href={companyConfig.domain}
              className="inline-flex min-h-11 items-center text-slate-400 transition-colors hover:text-slate-300 sm:min-h-0"
            >
              zyfatech.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
