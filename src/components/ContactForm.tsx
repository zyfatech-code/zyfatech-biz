import React, { useState } from 'react';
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
      return;
    }

    setErrors({});
    const message = buildMessage(parsed.data);
    setPreparedMessage(message);

    const url = buildWhatsappUrl(message);
    setWhatsappHref(url);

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
    'w-full rounded-lg border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-all duration-150 hover:border-[#94A3B8] focus:border-[#00BFA6] focus:outline-none focus:ring-2 focus:ring-[#00BFA6]/25 dark:border-slate-700 dark:bg-[#071521] dark:text-white dark:placeholder:text-slate-500 dark:hover:border-slate-500';

  const errorTextClass = 'mt-1.5 text-xs font-medium text-red-700 dark:text-red-400';

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-9 dark:border-slate-800 dark:bg-[#0B192C]">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
            />
            {errors.fullName && <p className={errorTextClass}>{errors.fullName}</p>}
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
            />
            {errors.company && <p className={errorTextClass}>{errors.company}</p>}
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
            />
            {errors.whatsapp && <p className={errorTextClass}>{errors.whatsapp}</p>}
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
            >
              <option value="">Pilih kategori layanan</option>
              {servicesData.map((srv) => (
                <option key={srv.slug} value={srv.title}>
                  {srv.title}
                </option>
              ))}
              <option value="Konsultasi Umum / Lainnya">Konsultasi Umum / Lainnya</option>
            </select>
            {errors.service && <p className={errorTextClass}>{errors.service}</p>}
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
          />
          {errors.location && <p className={errorTextClass}>{errors.location}</p>}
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
          />
          {errors.description && <p className={errorTextClass}>{errors.description}</p>}
        </div>

        <div className="pt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#00BFA6] px-7 text-sm font-semibold text-[#071521] whitespace-nowrap transition-colors duration-150 hover:bg-[#5EEAD4]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2} />
            <span>Konsultasi via WhatsApp</span>
          </button>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Data formulir tidak disimpan di browser maupun server.
          </p>
        </div>
      </form>

      {/* Prepared Message Output */}
      {preparedMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-lg border border-[#00BFA6]/45 bg-[#F5F9FA] p-5 dark:border-[#00BFA6]/40 dark:bg-[#071521]"
        >
          <p className="font-heading text-sm font-bold text-[#0F172A] dark:text-white">
            Draf Pesan Konsultasi Siap Digunakan
          </p>
          <p className="mt-1 text-xs text-[#475569] dark:text-slate-400">
            {whatsappConfigured
              ? 'Pesan tidak dikirim otomatis. Klik tombol di bawah untuk membuka WhatsApp dan memeriksa kembali sebelum mengirim.'
              : 'Nomor WhatsApp resmi belum dikonfigurasi pada situs ini. Anda dapat menyalin draf pesan berikut untuk dikirimkan melalui kanal kontak ZDN.'}
          </p>

          <pre className="mt-3 max-h-56 overflow-y-auto whitespace-pre-wrap rounded-md border border-[#E2E8F0] bg-white p-3.5 font-mono text-xs leading-relaxed text-[#334155] dark:border-slate-800 dark:bg-[#0B192C] dark:text-slate-300">
            {preparedMessage}
          </pre>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#00BFA6] px-5 text-sm font-semibold text-[#071521] transition-colors hover:bg-[#5EEAD4]"
              >
                <span>Buka WhatsApp</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#00BFA6] hover:bg-[#CCFBF1]/30 dark:border-slate-700 dark:bg-[#0B192C] dark:text-white dark:hover:border-[#00BFA6]"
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
