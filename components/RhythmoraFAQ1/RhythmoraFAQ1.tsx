"use client";
import { mapThemeUploadAssetsInData , useRhythmoraReveal } from "../../../lib/rhythmoraAssets";

const DEFAULT_CONTENT = {
  "eyebrow": "FAQS",
  "title": "Frequently Asked",
  "titleHighlight": "Questions",
  "items": [
    {
      "question": "Which dance styles do you teach?",
      "answer": "We teach ballet, hip hop, salsa and ballroom, contemporary, and creative dance for young children."
    },
    {
      "question": "Do I need any dance experience?",
      "answer": "No. We run beginner batches for every style, and our instructors help you find the right level in your first class."
    },
    {
      "question": "What age groups can join?",
      "answer": "Children from 4 years, teenagers and adults can all join. Batches are grouped by age and level."
    },
    {
      "question": "What should I wear to class?",
      "answer": "Wear comfortable clothes that let you move freely. We will tell you which shoes suit your style before you start."
    },
    {
      "question": "Can I book a trial class?",
      "answer": "Yes. Fill out the contact form with your preferred style and we will reserve a trial slot for you."
    }
  ]
};

export default function RhythmoraFAQ1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData({ ...DEFAULT_CONTENT, ...data }) as Record<string, unknown>;
  const items = Array.isArray(data.items) ? (data.items as Record<string, string>[]) : [];
  const reveal = useRhythmoraReveal<HTMLDivElement>(0, 28);
  return (
    <section id="faq" className="bg-[#fdf5f7] px-4 py-16 sm:px-6 sm:py-20" style={{ fontFamily: "var(--font-body)" }}>
      <div ref={reveal.ref} style={reveal.style} className="mx-auto max-w-6xl">
        <div className="mb-10 text-center sm:mb-14">
          <p className="flex items-center justify-center gap-3 text-xs font-extrabold tracking-[0.2em]" style={{ color: "var(--secondary-text)" }}>
            <span className="h-[3px] w-8" style={{ background: "var(--primary-bg)" }} />
            {String(data.eyebrow || "")}
            <span className="h-[3px] w-8" style={{ background: "var(--primary-bg)" }} />
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-heading)", color: "var(--secondary-text)" }}>
            <span data-editor-inline-format-key="title">{String(data.title ?? "")}</span> <span data-editor-inline-format-key="titleHighlight" style={{ color: "var(--primary-bg)" }}>{String(data.titleHighlight ?? "")}</span>
          </h2>
        </div>
        <div className="border-t border-slate-200">
          {items.map((item, index) => (
            <div key={index} className="grid gap-2 border-b border-slate-200 py-6 sm:grid-cols-2 sm:gap-10 sm:py-7">
              <h3 className="text-base font-extrabold sm:text-lg" style={{ color: "var(--secondary-text)" }}>{item.question}</h3>
              <p className="text-sm leading-7 sm:text-[15px]" style={{ color: "var(--secondary-text)" }}>{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
(RhythmoraFAQ1 as typeof RhythmoraFAQ1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["eyebrow","title","titleHighlight","items"];
(RhythmoraFAQ1 as typeof RhythmoraFAQ1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = DEFAULT_CONTENT;
