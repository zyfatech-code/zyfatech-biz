import { faqData } from './companyContent';
import { servicesData } from './services';

export const assistantQuestionLimit = 300;

interface AssistantTopic {
  id: string;
  label: string;
  answer: string;
  servicePath?: string;
}

const faqTopics: AssistantTopic[] = faqData.map(({ question, answer }, index) => ({
  id: `F${index + 1}`,
  label: question,
  answer,
}));

export const assistantTopics: AssistantTopic[] = [
  ...faqTopics,
  ...servicesData.map((service, index) => ({
    id: `S${index + 1}`,
    label: service.title,
    answer: service.shortDescription,
    servicePath: `/layanan/${service.slug}`,
  })),
];

export const assistantSuggestions = faqTopics.filter(({ label }) =>
  /konsultasi awal|Starlink|penawaran harga/i.test(label)
);

export function findAssistantTopic(id: string) {
  return assistantTopics.find((topic) => topic.id === id);
}

export function matchAssistantQuestion(question: string) {
  const normalize = (value: string) => value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const normalized = normalize(question);
  const exact = assistantTopics.find(({ label }) => normalize(label) === normalized);
  if (exact) return exact;

  const commonQuestions: Array<[RegExp, RegExp]> = [
    [/\bkonsultasi\b.*\b(gratis|biaya|bayar)\b|\b(gratis|biaya|bayar)\b.*\bkonsultasi\b/, /konsultasi awal/i],
    [/\b(penawaran|harga|tarif|biaya|quotation|budget)\b/, /penawaran harga/i],
    [/\b(starlink)\b.*\b(pasang|pemasangan|instalasi)\b|\b(pasang|pemasangan|instalasi)\b.*\bstarlink\b/, /pemasangan Starlink/i],
  ];
  const match = commonQuestions.find(([intent]) => intent.test(normalized));
  return match ? faqTopics.find(({ label }) => match[1].test(label)) : undefined;
}
