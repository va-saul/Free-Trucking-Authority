/**
 * Responsive image helper. Every JPG under /images has pre-generated
 * -640.webp and -1200.webp siblings (see scripts/make-webp.py), so mobile
 * visitors download ~30 KB instead of ~200 KB. The original JPG stays as the
 * src fallback.
 */
export function imgSet(src: string, sizes = "100vw") {
  if (!/^\/images\/.+\.jpg$/.test(src)) return { src };
  const base = src.slice(0, -4);
  return {
    src,
    srcSet: `${base}-640.webp 640w, ${base}-1200.webp 1200w`,
    sizes,
  };
}
