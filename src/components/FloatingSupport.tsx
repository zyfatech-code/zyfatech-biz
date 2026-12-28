import { lazy, Suspense, useState } from 'react';
import { MessageCircle, MessagesSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildWhatsappUrl } from '../config/company';

const ServiceAssistant = lazy(() => import('./ServiceAssistant'));
const whatsappUrl = buildWhatsappUrl('Halo Zyfatech Digital Nusantara, saya ingin bertanya tentang layanan IT.');

export function FloatingSupport() {
  const [activated, setActivated] = useState(false);
  const [open, setOpen] = useState(false);
  const contactClass = 'inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 text-sm font-bold text-[#071521] shadow-lg hover:bg-[#5EE493] sm:px-4';

  return (
    <>
      <div className="zdn-floating-support fixed z-40 flex items-center gap-2">
        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => {
            setActivated(true);
            setOpen(true);
          }}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-sky-300/35 bg-[#0B192C] px-3.5 text-sm font-bold text-white shadow-lg hover:bg-[#173451] sm:px-4"
        >
          <MessagesSquare aria-hidden="true" className="size-4 shrink-0 text-[#5EEAD4]" />
          Tanya asisten
        </button>
        {whatsappUrl ? (
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={contactClass}>
            <MessageCircle aria-hidden="true" className="size-4 shrink-0" />
            WhatsApp
          </a>
        ) : (
          <Link to="/kontak" className={contactClass}>
            <MessageCircle aria-hidden="true" className="size-4 shrink-0" />
            Kontak
          </Link>
        )}
      </div>
      {activated && (
        <Suspense fallback={null}>
          <ServiceAssistant open={open} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
