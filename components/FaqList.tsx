import type { FaqItem } from '@/lib/seo';

interface FaqListProps {
  items: FaqItem[];
  className?: string;
  /** Reveal the questions one after another on scroll. */
  stagger?: boolean;
}

export function FaqList({ items, className, stagger }: FaqListProps) {
  return (
    <div className={className} data-stagger={stagger ? '' : undefined}>
      {items.map(({ question, answer }) => (
        <details className="faq" key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
