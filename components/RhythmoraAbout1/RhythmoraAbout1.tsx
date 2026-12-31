"use client";
import { mapThemeUploadAssetsInData, rhythmoraAsset , useRhythmoraReveal } from "../../../lib/rhythmoraAssets";
import { WebsiteIcon } from "../../../lib/websiteIcons";

const DEFAULT_CONTENT = {
  "eyebrow": "ABOUT US",
  "title": "Your Creative Home for",
  "titleHighlight": "Dance & Performance",
  "description": "Rhythmora is a dance studio for children, teens and adults. From first-time beginners to stage performers, our instructors build technique, fitness and confidence in a warm and encouraging space.",
  "image": "assets/img/about-main.webp",
  "imageAlt": "Group of dancers silhouetted against a sunset",
  "imageSecondary": "assets/img/about-side.webp",
  "imageSecondaryAlt": "Hip hop dancer in a red hoodie mid-move",
  "stats": [
    {
      "icon": "Award",
      "value": "10+",
      "label": "Years Experience"
    },
    {
      "icon": "Users",
      "value": "800+",
      "label": "Students Trained"
    },
    {
      "icon": "Star",
      "value": "120+",
      "label": "Stage Shows"
    }
  ]
};

export default function RhythmoraAbout1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData({ ...DEFAULT_CONTENT, ...data }) as Record<string, unknown>;
  const image = rhythmoraAsset(String(data.image || ""));
  const imageSecondary = rhythmoraAsset(String(data.imageSecondary || ""));
  const stats = Array.isArray(data.stats) ? (data.stats as Record<string, string>[]) : [];
  const reveal = useRhythmoraReveal<HTMLDivElement>(0, 28);
  return (
    <section id="about" className="relative overflow-hidden bg-white pt-10 pb-8 lg:pt-16" style={{ fontFamily: "var(--font-body)", color: "var(--secondary-text)" }}>
      <div ref={reveal.ref} style={reveal.style} className="mx-auto grid w-full max-w-[1800px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[44%_1fr] lg:px-[3.5%]">
        <div className="relative mx-auto aspect-[1.12] w-full max-w-[760px]">
          <div className="absolute left-[9%] top-0 h-[91%] w-[80%]">
            <div className="relative h-full w-full overflow-hidden rounded-[40px] border-[7px] border-white bg-slate-100 shadow-[0_12px_30px_rgba(0,0,0,0.12)]" style={{ transform: "skewX(-12deg)" }}>
              <div className="absolute inset-y-0 -left-[15%] w-[130%]" style={{ transform: "skewX(12deg)" }}>
                <img src={image} alt={String(data.imageAlt || "")} className="h-full w-full object-cover" data-editor-media data-editor-media-type="image" data-editor-media-overlay="show" data-editor-media-src={image} />
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 right-[5%] z-10 h-[57%] w-[53%]">
            <div className="relative h-full w-full overflow-hidden rounded-[32px] border-[7px] border-white bg-slate-100 shadow-[0_14px_35px_rgba(0,0,0,0.16)]" style={{ transform: "skewX(-12deg)" }}>
              <div className="absolute inset-y-0 -left-[15%] w-[130%]" style={{ transform: "skewX(12deg)" }}>
                <img src={imageSecondary} alt={String(data.imageSecondaryAlt || "")} className="h-full w-full object-cover object-[55%_center]" data-editor-media data-editor-media-type="image" data-editor-media-overlay="show" data-editor-media-src={imageSecondary} />
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="mb-4 flex items-center gap-4">
            <span className="h-1 w-12 shrink-0" style={{ background: "var(--primary-bg)" }} />
            <span data-editor-inline-format-key="eyebrow" className="text-sm font-extrabold uppercase tracking-[0.18em]">{String(data.eyebrow ?? "")}</span>
          </div>
          <h2 className="text-[30px] font-extrabold leading-[1.15] sm:text-[40px] lg:text-[clamp(28px,3.3vw,64px)]" style={{ fontFamily: "var(--font-heading)" }}>
            <span data-editor-inline-format-key="title" className="block">{String(data.title ?? "")}</span>
            <span data-editor-inline-format-key="titleHighlight" className="mt-1 block" style={{ color: "var(--primary-bg)" }}>{String(data.titleHighlight ?? "")}</span>
          </h2>
          <p data-editor-inline-format-key="description" className="mt-5 max-w-[920px] text-[17px] leading-snug lg:text-[22px]" style={{ color: "var(--secondary-text)" }}>{String(data.description ?? "")}</p>
          <div className="mt-6 grid grid-cols-3">
            {stats.map((stat, index) => (
              <div key={index} className={`flex flex-col items-center gap-2 px-1 text-center sm:flex-row sm:text-left ${index > 0 ? "border-l border-slate-200 sm:pl-3" : ""}`}>
                <WebsiteIcon name={String(stat.icon || "Award")} className="h-11 w-11 shrink-0 xl:h-14 xl:w-14" style={{ color: "var(--hero-bg)" }} />
                <div>
                  <span className="block text-[22px] font-extrabold leading-none lg:text-[clamp(22px,2.2vw,40px)]">{stat.value}</span>
                  <span className="mt-1 block text-[11px] font-medium leading-tight lg:text-[clamp(11px,1vw,18px)]">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
(RhythmoraAbout1 as typeof RhythmoraAbout1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["eyebrow","title","titleHighlight","description","image","imageAlt","imageSecondary","imageSecondaryAlt","stats"];
(RhythmoraAbout1 as typeof RhythmoraAbout1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = DEFAULT_CONTENT;
