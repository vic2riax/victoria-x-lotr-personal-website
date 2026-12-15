import fs from "node:fs";
import path from "node:path";

const IMAGE_FILE = /\.(jpe?g|png|webp|avif|gif)$/i;

/**
 * Lists the images in public/images/<folder>, as URLs the browser can load
 * (for example "/images/ate/IMG_5137.jpg"), sorted by filename.
 *
 * Runs on the server only. Drop a new photo into the folder and it shows up
 * the next time the page is built (or reloaded, in `npm run dev`).
 */
export function getGalleryImages(folder: string): string[] {
  const dir = path.join(process.cwd(), "public", "images", folder);

  if (!fs.existsSync(dir)) {
    return [];
  }

  return fs
    .readdirSync(dir)
    .filter((file) => IMAGE_FILE.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => `/images/${folder}/${encodeURIComponent(file)}`);
}
