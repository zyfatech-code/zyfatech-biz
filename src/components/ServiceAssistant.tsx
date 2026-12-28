import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Send, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assistantQuestionLimit, assistantSuggestions, findAssistantTopic, matchAssistantQuestion } from '../data/assistant';

interface ServiceAssistantProps {
  open: boolean;
  onClose: () => void;
}

interface AssistantResult {
  question: string;
  topic: ReturnType<typeof findAssistantTopic>;
  unavailable?: boolean;
}

export default function ServiceAssistant({ open, onClose }: ServiceAssistantProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [question, setQuestion] = useState('');
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<AssistantResult>();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) dialog.showModal();
  }, [open]);

  async function ask(value: string) {
    const question = value.trim();
    if (!question || pending) return;

    setQuestion('');
    const localTopic = matchAssistantQuestion(question);
    if (localTopic) {
      setResult({ question, topic: localTopic });
      return;
    }

    setResult(undefined);
    setPending(true);
    try {
      const response = await fetch('/api/asisten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) throw new Error('Assistant unavailable');
      const data = await response.json() as { topic?: unknown };
      const topic = typeof data.topic === 'string' ? findAssistantTopic(data.topic) : undefined;
      setResult({ question, topic });
    } catch {
      setResult({ question, topic: undefined, unavailable: true });
    } finally {
      setPending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(question);
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="assistant-title"
      className="zdn-service-assistant overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white text-[#0F172A] shadow-2xl backdrop:bg-[#071521]/60 dark:border-slate-700 dark:bg-[#0B192C] dark:text-white"
    >
      <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-4 dark:border-slate-700 sm:p-5">
        <div>
          <h2 id="assistant-title" className="text-xl font-extrabold">Tanya asisten layanan</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Cari informasi layanan dan konsultasi ZDN.</p>
        </div>
        <button type="button" onClick={close} aria-label="Tutup asisten" className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Contoh pertanyaan">
          {assistantSuggestions.map((topic) => (
            <button
              key={topic.id}
              type="button"
              disabled={pending}
              onClick={() => void ask(topic.label)}
              className="min-h-11 rounded-xl bg-[#E5F8F4] px-3 py-2 text-left text-sm font-semibold text-[#006B62] hover:bg-[#CCFBF1] disabled:opacity-50 dark:bg-[#133238] dark:text-[#A5F3E7] dark:hover:bg-[#18454B]"
            >
              {topic.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-2">
          <label htmlFor="assistant-question" className="block text-sm font-bold">Pertanyaan Anda</label>
          <div className="flex items-end gap-2">
            <textarea
              id="assistant-question"
              aria-describedby="assistant-privacy"
              maxLength={assistantQuestionLimit}
              rows={2}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              readOnly={pending}
              placeholder="Contoh: Bisa bantu jaringan kantor?"
              className="min-w-0 flex-1 resize-y rounded-xl border border-slate-300 bg-white px-3 py-2 text-base placeholder:text-slate-500 dark:border-slate-600 dark:bg-[#071521] dark:placeholder:text-slate-400"
            />
            <button type="submit" aria-label="Kirim pertanyaan" disabled={pending || !question.trim()} className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#00BFA6] text-[#071521] hover:bg-[#5EEAD4] disabled:opacity-50">
              <Send aria-hidden="true" className="size-5" />
            </button>
          </div>
          <p id="assistant-privacy" className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">Pertanyaan bebas dapat diproses oleh Cloudflare Workers AI. Hindari membagikan data pribadi.</p>
        </form>

        <div role="status" aria-atomic="true">
          {pending && <p className="text-sm text-slate-600 dark:text-slate-300">Mencari informasi yang sesuai…</p>}
          {result && (
            <div className="rounded-xl bg-slate-50 p-3.5 text-sm leading-relaxed dark:bg-[#102338]">
              <p className="wrap-anywhere font-bold">{result.question}</p>
              <p className="mt-2">
                {result.topic?.answer ?? (result.unavailable
                  ? 'Pencarian otomatis sedang tidak tersedia. Pilih salah satu contoh pertanyaan atau hubungi tim ZDN.'
                  : 'Saya belum menemukan topik yang sesuai. Coba sebutkan jenis layanan atau hubungi tim ZDN.')}
              </p>
            </div>
          )}
        </div>

        <Link
          to={result?.topic?.servicePath ?? '/kontak'}
          onClick={close}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#006B62] hover:underline dark:text-[#5EEAD4]"
        >
          {result?.topic?.servicePath ? 'Lihat detail layanan' : 'Hubungi tim ZDN'}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </dialog>
  );
}
