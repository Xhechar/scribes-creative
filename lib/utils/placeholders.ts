/**
 * Placeholder photography (Picsum). Every place in the site that shows a
 * photo falls back to one of these until a real Cloudinary URL is uploaded
 * through the admin panel (or set in the files noted in the TODOs).
 *
 * Landscape by default: the studio's work photographs best in landscape.
 */
export function placeholderImage(seed: string, width = 1600, height = 1067): string {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`;
}
