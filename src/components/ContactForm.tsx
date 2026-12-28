import React, { useRef, useState } from 'react';
import { z } from 'zod';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { buildWhatsappUrl, companyConfig, hasConfiguredWhatsapp } from '../config/company';
import { servicesData } from '../data/services';

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Nama lengkap minimal terdiri dari 2 karakter.')
    .max(100, 'Nama lengkap maksimal 100 karakter.'),
  company: z.string().trim().max(120, 'Nama perusahaan maksimal 120 karakter.').optional(),
  whatsapp: z
    .string()
    .trim()
    .refine(
      (val) => val === '' || /^[0-9+\-\s()]{8,20}$/.test(val),
      'Format nomor WhatsApp tidak valid.'
    )
    .optional(),
  service: z.string().trim().min(1, 'Silakan pilih layanan yang dibutuhkan.'),
  location: z
    .string()
    .trim()
    .min(2, 'Silakan cantumkan lokasi atau kota Anda.')
    .max(120, 'Lokasi maksimal 120 karakter.'),
  description: z
    .string()
    .trim()
    .min(10, 'Deskripsi kebutuhan minimal terdiri dari 10 karakter.')
    .max(1500, 'Deskripsi maksimal 1.500 karakter.'),
});

type ContactFormValues = z.infer<typeof contactSchema>;
type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

interface ContactFormProps {
  initialService?: string;
  initialDescription?: string;
}

export function ContactForm({
  initialService = '',
  initialDescription = '',
}: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>({
    fullName: '',
    company: '',
    whatsapp: '',
    service: initialService,
    location: '',
    description: initialDescription,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const draftHeadingRef = useRef<HTMLHeadingElement>(null);

  const whatsappConfigured = hasConfiguredWhatsapp();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildMessage = (data: ContactFormValues) => {
    const lines = [
      `Halo ${companyConfig.brandName},`,
      '',
      'Saya ingin berkonsultasi mengenai kebutuhan IT berikut:',
      '',
      `Nama Lengkap: ${data.fullName}`,
    ];
    if (data.company) {
      lines.push(`Perusahaan / Instansi: ${data.company}`);
    }
    if (data.whatsapp) {
      lines.push(`Nomor WhatsApp: ${data.whatsapp}`);
    }
    lines.push(`Layanan: ${data.service}`);
    lines.push(`Lokasi: ${data.location}`);
    lines.push('');
    lines.push('Deskripsi Kebutuhan:');
    lines.push(data.description);
    lines.push('');
    lines.push('Mohon informasi lebih lanjut. Terima kasih.');
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCopied(false);

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const form = e.currentTarget;
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      setPreparedMessage(null);
      setWhatsappHref(null);
      const firstInvalid = form.elements.namedItem(Object.keys(nextErrors)[0]);
      if (firstInvalid instanceof HTMLElement) {
        requestAnimationFrame(() => firstInvalid.focus());
      }
      return;
    }

    setErrors({});
    const message = buildMessage(parsed.data);
    setPreparedMessage(message);

    const url = buildWhatsappUrl(message);
    setWhatsappHref(url);
    requestAnimationFrame(() => draftHeadingRef.current?.focus());

    // Note: Do not automatically send messages or store personal data in DB/localStorage.
    // Present a clear action link/preview for the user to open WhatsApp or copy the message.
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = preparedMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2600);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const inputBase =
    'min-h-12 w-full min-w-0 rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base text-[#0F172A] placeholder:text-slate-500 transition-colors hover:border-[#94A3B8] focus:border-[#008F83] focus:outline-none focus:ring-2 focus:ring-[#00BFA6]/30 aria-invalid:border-red-600 dark:border-slate-700 dark:bg-[#071521] dark:text-white dark:placeholder:text-slate-400 dark:hover:border-slate-500 dark:aria-invalid:border-red-400';

  const errorTextClass = 'mt-1.5 text-sm font-medium text-red-700 dark:text-red-400';

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-8 dark:border-slate-800 dark:bg-[#0B192C]">
      <h2 className="font-heading text-xl font-bold text-[#0F172A] sm:text-2xl dark:text-white">Mulai konsultasi</h2>
      <p className="mt-2 text-base leading-relaxed text-[#475569] dark:text-slate-300">
        Isi beberapa detail di bawah untuk menyiapkan pesan. Kolom bertanda * wajib diisi.
      </p>
      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
            >
              Nama Lengkap <span className="text-[#008F83] dark:text-[#5EEAD4]">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              value={values.fullName}
              onChange={handleChange}
              placeholder="Contoh: Budi Santoso"
              className={inputBase}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              required
            />
            {errors.fullName && <p id="fullName-error" className={errorTextClass}>{errors.fullName}</p>}
          </div>

          <div>
            <label
              htmlFor="company"
              className="block text-sm font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
            >
              Nama Perusahaan / Instansi{' '}
              <span className="text-xs font-normal text-[#64748B] dark:text-slate-400">
                (opsional)
              </span>
            </label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              value={values.company}
              onChange={handleChange}
              placeholder="Nama organisasi atau usaha"
              className={inputBase}
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? 'company-error' : undefined}
            />
            {errors.company && <p id="company-error" className={errorTextClass}>{errors.company}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="whatsapp"
              className="block text-sm font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
            >
              Nomor WhatsApp{' '}
              <span className="text-xs font-normal text-[#64748B] dark:text-slate-400">
                (opsional)
              </span>
            </label>
            <input
              id="whatsapp"
              name="whatsapp"
              type="tel"
              autoComplete="tel"
              value={values.whatsapp}
              onChange={handleChange}
              placeholder="08xx-xxxx-xxxx"
              className={inputBase}
              aria-invalid={Boolean(errors.whatsapp)}
              aria-describedby={errors.whatsapp ? 'whatsapp-error' : undefined}
            />
            {errors.whatsapp && <p id="whatsapp-error" className={errorTextClass}>{errors.whatsapp}</p>}
          </div>

          <div>
            <label
              htmlFor="service"
              className="block text-sm font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
            >
              Pilihan Layanan <span className="text-[#008F83] dark:text-[#5EEAD4]">*</span>
            </label>
            <select
              id="service"
              name="service"
              value={values.service}
              onChange={handleChange}
              className={inputBase}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? 'service-error' : undefined}
              required
            >
              <option value="">Pilih kategori layanan</option>
              {servicesData.map((srv) => (
                <option key={srv.slug} value={srv.title}>
                  {srv.title}
                </option>
              ))}
              <option value="Konsultasi Umum / Lainnya">Konsultasi Umum / Lainnya</option>
            </select>
            {errors.service && <p id="service-error" className={errorTextClass}>{errors.service}</p>}
          </div>
        </div>

        <div>
          <label
            htmlFor="location"
            className="block text-sm font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
          >
            Lokasi <span className="text-[#008F83] dark:text-[#5EEAD4]">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            value={values.location}
            onChange={handleChange}
            placeholder="Kota atau wilayah lokasi pekerjaan"
            className={inputBase}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? 'location-error' : undefined}
            required
          />
          {errors.location && <p id="location-error" className={errorTextClass}>{errors.location}</p>}
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
          >
            Deskripsi Kebutuhan <span className="text-[#008F83] dark:text-[#5EEAD4]">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={values.description}
            onChange={handleChange}
            placeholder="Ceritakan secara singkat kendala teknis, perangkat yang digunakan, atau solusi yang ingin Anda diskusikan."
            className={inputBase}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? 'description-error' : undefined}
            required
          />
          {errors.description && <p id="description-error" className={errorTextClass}>{errors.description}</p>}
        </div>

        <div className="flex flex-col items-stretch gap-3 pt-1 sm:items-start">
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#00BFA6] px-4 text-base font-bold text-[#071521] transition-colors hover:bg-[#5EEAD4]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2} />
            <span>Siapkan pesan konsultasi</span>
          </button>
          <p className="text-sm text-[#64748B] dark:text-slate-400">
            Data formulir tidak disimpan di browser maupun server.
          </p>
        </div>
      </form>

      {/* Prepared Message Output */}
      {preparedMessage && (
        <div
          className="mt-6 rounded-xl border border-[#00BFA6]/45 bg-[#F5F9FA] p-4 dark:border-[#00BFA6]/40 dark:bg-[#071521]"
        >
          <h3 ref={draftHeadingRef} tabIndex={-1} className="font-heading text-base font-bold text-[#0F172A] dark:text-white">
            Draf pesan Anda sudah siap
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-[#475569] dark:text-slate-400">
            {whatsappConfigured
              ? 'Pesan tidak dikirim otomatis. Klik tombol di bawah untuk membuka WhatsApp dan memeriksa kembali sebelum mengirim.'
              : 'Anda dapat menyalin draf ini untuk dikirimkan melalui kanal kontak ZDN.'}
          </p>

          <pre className="mt-3 max-h-56 overflow-y-auto whitespace-pre-wrap wrap-anywhere rounded-lg border border-[#E2E8F0] bg-white p-3 font-sans text-sm leading-relaxed text-[#334155] dark:border-slate-800 dark:bg-[#0B192C] dark:text-slate-300">
            {preparedMessage}
          </pre>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#00BFA6] px-5 text-sm font-semibold text-[#071521] transition-colors hover:bg-[#5EEAD4]"
              >
                <span>Buka WhatsApp</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#00BFA6] hover:bg-[#CCFBF1]/30 dark:border-slate-700 dark:bg-[#0B192C] dark:text-white dark:hover:border-[#00BFA6]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#008F83] dark:text-[#5EEAD4]" />
                  <span>Pesan Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Salin Pesan</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
