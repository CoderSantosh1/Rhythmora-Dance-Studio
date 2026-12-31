"use client";
import { mapThemeUploadAssetsInData, useRhythmoraReveal } from "../../../lib/rhythmoraAssets";
import { WebsiteIcon } from "../../../lib/websiteIcons";

function DancerIcon() {
  return (
    <svg viewBox="0 0 64 72" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="h-[54px] w-[48px] shrink-0 lg:h-[62px] lg:w-[54px]" aria-hidden="true">
      <circle cx="35" cy="11" r="6" />
      <path d="M8 16C18 30 24 29 33 25C42 21 49 18 56 8" />
      <path d="M33 25L30 43" />
      <path d="M30 43C24 52 18 58 8 62" />
      <path d="M30 43C40 46 44 55 40 68" />
      <path d="M17 44C24 39 37 39 46 45" />
    </svg>
  );
}

const DEFAULT_CONTENT = {
  "icon": "Dancer",
  "title": "Learn to Move",
  "items": [
    {
      "icon": "Users",
      "title": "Expert",
      "text": "Choreographers"
    },
    {
      "icon": "Calendar",
      "title": "Flexible",
      "text": "Class Timings"
    },
    {
      "icon": "Star",
      "title": "Stage",
      "text": "Performances"
    },
    {
      "icon": "Sparkles",
      "title": "Every",
      "text": "Dance Style"
    }
  ]
};

export default function RhythmoraFeatures1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData({ ...DEFAULT_CONTENT, ...data }) as Record<string, unknown>;
  const items = Array.isArray(data.items) ? (data.items as Record<string, string>[]) : [];
  const reveal = useRhythmoraReveal<HTMLDivElement>(100, 24);
  return (
    <section className="relative z-20 -mt-12 w-full px-3 sm:-mt-16 sm:px-5 lg:-mt-20 lg:px-4" style={{ fontFamily: "var(--font-body)" }}>
      <div ref={reveal.ref} style={reveal.style} className="relative mx-auto w-full max-w-[1900px] drop-shadow-[0_10px_18px_rgba(40,5,28,0.18)]">
        <div
          className="relative flex flex-col overflow-hidden rounded-xl text-white lg:flex-row lg:rounded-none lg:[clip-path:polygon(2.7%_0,100%_0,97.3%_100%,0_100%)]"
          style={{ background: "var(--hero-bg)" }}
        >
          <div className="relative z-10 flex shrink-0 items-center justify-center gap-3.5 px-5 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:w-[27%] lg:justify-start lg:py-5 lg:pl-[5%] lg:pr-[3%]" style={{ background: "linear-gradient(180deg, var(--primary-bg), color-mix(in srgb, var(--primary-bg) 70%, #5c0a24))" }}>
            {!data.icon || String(data.icon) === "Dancer" ? <DancerIcon /> : <WebsiteIcon name={String(data.icon)} className="h-12 w-12 shrink-0 text-white lg:h-14 lg:w-14" strokeWidth={1.8} />}
            <h2 className="text-[20px] font-extrabold leading-[1.15] text-white sm:text-[24px] lg:text-[clamp(18px,1.9vw,32px)]" style={{ fontFamily: "var(--font-heading)" }}>{String(data.title || "")}</h2>
          </div>
          <div className="relative z-10 grid min-w-0 flex-1 grid-cols-2 sm:grid-cols-4">
            {items.map((item, index) => {
              const iconName = String(item.icon || "Star").trim();
              return (
                <div key={index} className="relative flex min-h-[104px] flex-col items-center justify-center px-2 py-3.5 text-center lg:min-h-[136px] lg:py-4">
                  <div className="relative mb-1.5 flex h-12 w-12 items-center justify-center text-white lg:mb-2">
                    <WebsiteIcon name={iconName} className="h-10 w-10 lg:h-11 lg:w-11" strokeWidth={1.7} />
                  </div>
                  <h3 className="text-sm font-extrabold leading-tight sm:text-base lg:text-[clamp(15px,1.35vw,24px)]">{item.title}</h3>
                  <p className="mt-0.5 text-xs font-medium leading-tight text-white/85 sm:text-[13px] lg:text-[clamp(12px,1.1vw,19px)]">{item.text}</p>
                  {index < items.length - 1 ? <span className="absolute right-0 top-1/2 hidden h-[65%] w-px -translate-y-1/2 -skew-x-[8deg] bg-white/30 sm:block" /> : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
(RhythmoraFeatures1 as typeof RhythmoraFeatures1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["icon","title","items"];
(RhythmoraFeatures1 as typeof RhythmoraFeatures1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = DEFAULT_CONTENT;
