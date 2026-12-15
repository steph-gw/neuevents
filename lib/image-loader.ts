// Serves the pre-made WebP copies from scripts/build-image-variants.mjs instead of
// Vercel's paid image service. Anything outside /images is used as-is.
const WIDTHS = [640, 1280];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/images/") || !/\.(jpe?g|png|webp)$/i.test(src)) return src;
  const w = WIDTHS.find((v) => v >= width);
  // Bigger than our largest copy (full-screen photos): the original file.
  return w ? `/_img/${w}${src}.webp` : src;
}
