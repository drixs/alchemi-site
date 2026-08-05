import { copyFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, "..");
const sourceRoot = path.join(projectRoot, "globe-embed");
const outputRoot = path.join(projectRoot, "public", "globe-embed");

const previewFiles = [
  "index.html",
  "globe-base.js",
  "assets/globe-ref.svg",
  "assets/map-texture-4k.png",
  "assets/market-mask-4k.png",
];

await rm(outputRoot, { recursive: true, force: true });

for (const relativePath of previewFiles) {
  const sourcePath = path.join(sourceRoot, relativePath);
  const outputPath = path.join(outputRoot, relativePath);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await copyFile(sourcePath, outputPath);
}

console.log(`Synced ${previewFiles.length} globe preview files to public/globe-embed.`);
