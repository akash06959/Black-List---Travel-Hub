/**
 * Lists every image that already exists in `public/` and writes the result to
 * `public/images-manifest.json`.
 *
 * The admin Site Images screen reads that file so an editor can pick an image
 * that is already deployed instead of typing a path from memory. Adding a new
 * image still means committing it to `public/` and redeploying; this script
 * only tells the admin panel what is available.
 *
 * Usage:
 *   node scripts/generate-image-manifest.mjs           # write + print the list
 *   node scripts/generate-image-manifest.mjs --quiet   # write only (used by dev/build)
 */
import { readdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(projectRoot, "public");
const manifestPath = join(publicDir, "images-manifest.json");
const quiet = process.argv.includes("--quiet");

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".gif",
  ".svg",
]);

/**
 * Create Next App ships placeholder icons at the public root. They are not part
 * of the site, so they are hidden from the admin image picker.
 */
const IGNORED_ROOT_FILES = new Set([
  "file.svg",
  "globe.svg",
  "next.svg",
  "vercel.svg",
  "window.svg",
]);

function extensionOf(fileName) {
  const dot = fileName.lastIndexOf(".");
  return dot === -1 ? "" : fileName.slice(dot).toLowerCase();
}

/** Recursively collects image paths, skipping hidden files and folders. */
async function collectImages(directory) {
  const found = [];
  let entries;

  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch {
    return found;
  }

  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;

    const absolute = join(directory, entry.name);

    if (entry.isDirectory()) {
      found.push(...(await collectImages(absolute)));
      continue;
    }

    if (IMAGE_EXTENSIONS.has(extensionOf(entry.name))) {
      if (directory === publicDir && IGNORED_ROOT_FILES.has(entry.name)) continue;
      found.push(absolute);
    }
  }

  return found;
}

/** `images/hero` -> `Hero`, `images/travel-styles` -> `Travel Styles`. */
function labelFor(folderName) {
  if (!folderName) return "Site root";

  const lastSegment = folderName.split("/").pop() ?? folderName;
  return lastSegment
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function toPublicPath(absolutePath) {
  return "/" + relative(publicDir, absolutePath).split(sep).join("/");
}

if (!existsSync(publicDir)) {
  console.error("The public folder was not found. Run this script from the project root.");
  process.exit(1);
}

const images = await collectImages(publicDir);
images.sort((a, b) => a.localeCompare(b));

const folders = new Map();

for (const absolutePath of images) {
  const publicPath = toPublicPath(absolutePath);
  const folderName = publicPath.slice(1).split("/").slice(0, -1).join("/");

  if (!folders.has(folderName)) {
    folders.set(folderName, { name: folderName, label: labelFor(folderName), files: [] });
  }

  folders.get(folderName).files.push(publicPath);
}

const manifest = {
  generatedAt: new Date().toISOString(),
  count: images.length,
  folders: [...folders.values()].sort((a, b) => a.name.localeCompare(b.name)),
};

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

if (quiet) {
  console.log(`Website images manifest written (${manifest.count} images).`);
  process.exit(0);
}

console.log(`Website images (${manifest.count} files)\n`);

for (const folder of manifest.folders) {
  console.log(`${folder.label}  [${folder.name || "public"} — ${folder.files.length}]`);
  for (const file of folder.files) {
    console.log(`  ${file}`);
  }
  console.log("");
}

console.log("Paste any path above into Admin → Site Images (or a package/destination image field).");
console.log(`Manifest written to ${toPublicPath(manifestPath)}.`);
