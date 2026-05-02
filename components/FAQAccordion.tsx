"use client";
import { useState } from "react";

interface FAQ {
  question: string;
  answer: string;
}

export default function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [open, setOpen] = useState<number | null>(null);

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden"
          >
            <button
              className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 hover:bg-zinc-800 transition-colors min-h-[48px]"
              onClick={() => setOpen(open === index ? null : index)}
              aria-expanded={open === index}
            >
              <span className="font-medium text-white">{faq.question}</span>
              <svg
                className={`w-5 h-5 text-brand-blue flex-shrink-0 transition-transform ${open === index ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {open === index && (
              <div className="px-6 pb-4 text-gray-400 leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
