import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { faqData } from '../data/companyContent';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#CBD5E1]/80 border-t border-b border-[#CBD5E1]/80 dark:divide-slate-800 dark:border-slate-800">
      {faqData.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="group flex w-full items-center justify-between gap-3 py-4 sm:gap-6 sm:py-6 text-left transition-colors"
              >
                <span className="font-heading text-base sm:text-[17px] font-semibold text-[#0F172A] transition-colors group-hover:text-[#006B62] dark:text-white dark:group-hover:text-[#5EEAD4]">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ${
                    isOpen
                      ? 'border-[#00BFA6] bg-[#00BFA6] text-[#071521]'
                      : 'border-[#CBD5E1] text-[#475569] group-hover:border-[#00BFA6] group-hover:text-[#006B62] dark:border-slate-700 dark:text-slate-400 dark:group-hover:border-[#00BFA6] dark:group-hover:text-[#5EEAD4]'
                  }`}
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4" strokeWidth={2} />
                  ) : (
                    <Plus className="h-4 w-4" strokeWidth={2} />
                  )}
                </span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="pb-5 text-base leading-relaxed text-[#475569] dark:text-slate-300 sm:pb-6 sm:pr-12"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
