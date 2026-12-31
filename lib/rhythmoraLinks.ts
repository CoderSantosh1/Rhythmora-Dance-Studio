/** Turn page-style menu links (/about, /contact-us) into section anchors on this one-page theme. */
export function toRhythmoraHref(url?: string | null) {
  const raw = String(url || "").trim();
  const path = raw.split(/[?#]/, 1)[0].replace(/^\/+|\/+$/g, "");
  if (!path || path === "home") return "#home";
  const slug = path.split("/")[0].toLowerCase().replace(/-us$/, "");
  return slug === "classes" ? "#services" : `#${slug}`;
}
