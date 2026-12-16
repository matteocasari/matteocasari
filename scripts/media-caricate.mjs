// Foto caricate dal pannello (/admin): il pannello le salva in public/media/originali/ già ridotte (WebP, max 2000 px).
// Prima di ogni build questo script ne prepara le versioni responsive come per le altre immagini del sito:
// public/media/caricate/<nome>-<larghezza>.webp|.avif + src/data/media-caricate.json (placeholder, colore, testo alternativo).
// I file generati non vanno su git: su Netlify si rigenerano a ogni build, con una cache in node_modules/.cache
// (Netlify la conserva tra un build e l'altro), così le foto già lavorate non si rifanno.
import sharp from "sharp";
import { readdir, readFile, writeFile, mkdir, copyFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, parse } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SRC = join(ROOT, "public/media/originali");
const OUT = join(ROOT, "public/media/caricate");
const CACHE = join(ROOT, "node_modules/.cache/media-caricate");
const MANIFEST = join(ROOT, "src/data/media-caricate.json");
const WIDTHS = [480, 800, 1200, 1600, 2000];
const ESTENSIONI = /\.(webp|jpe?g|png|avif|tiff?)$/i;

// testo alternativo: titolo del progetto o dell'articolo che usa la foto, altrimenti il nome del file
async function testiAlternativi() {
  const alt = {};
  const leggi = async (dir, campoTitolo, campoLuogo) => {
    if (!existsSync(dir)) return;
    for (const f of await readdir(dir)) {
      if (!f.endsWith(".md")) continue;
      const txt = await readFile(join(dir, f), "utf8");
      const fm = txt.split(/^---\s*$/m)[1] ?? "";
      const titolo = fm.match(new RegExp(`^${campoTitolo}:\\s*["']?(.+?)["']?\\s*$`, "m"))?.[1];
      const luogo = campoLuogo && fm.match(new RegExp(`^${campoLuogo}:\\s*["']?(.+?)["']?\\s*$`, "m"))?.[1];
      if (!titolo) continue;
      const foto = [...fm.matchAll(/\/media\/originali\/([^\s"']+)/g)].map((m) => m[1]);
      foto.forEach((file, i) => {
        alt[parse(file).name] ??= `${titolo}${luogo && !titolo.includes(luogo) ? `, ${luogo}` : ""}: foto ${i + 1}`;
      });
    }
  };
  await leggi(join(ROOT, "src/content/progetti"), "titolo", "luogo");
  await leggi(join(ROOT, "src/content/blog"), "title");
  return alt;
}

const umano = (nome) => nome.replace(/[-_]+/g, " ").replace(/\s+\d+$/, "").trim().replace(/^./, (c) => c.toUpperCase());

async function prepara(file, alt) {
  const nome = parse(file).name;
  const origine = join(SRC, file);
  const info = await stat(origine);
  const firma = `${info.size}-${Math.round(info.mtimeMs)}`;
  const cacheJson = join(CACHE, `${nome}.json`);
  await mkdir(OUT, { recursive: true });

  // già lavorata (stessa dimensione del file): copia dalla cache
  if (existsSync(cacheJson)) {
    const voce = JSON.parse(await readFile(cacheJson, "utf8"));
    if (voce.firma === firma || voce.size === info.size) {
      for (const w of voce.widths) for (const ext of ["webp", "avif"]) {
        const f = `${nome}-${w}.${ext}`;
        if (!existsSync(join(OUT, f))) await copyFile(join(CACHE, f), join(OUT, f));
      }
      return { ...voce.media, alt };
    }
  }

  await mkdir(CACHE, { recursive: true });
  const img = sharp(origine, { failOn: "none" }).rotate();
  const { width, height } = await img.metadata();
  // dopo la rotazione EXIF larghezza e altezza possono scambiarsi
  const meta = await sharp(await img.clone().toBuffer()).metadata();
  const W = meta.width ?? width, H = meta.height ?? height;
  const widths = WIDTHS.filter((w) => w < W);
  if (W <= WIDTHS.at(-1)) widths.push(W);
  for (const w of widths) {
    const r = img.clone().resize({ width: w, withoutEnlargement: true, kernel: "lanczos3" });
    await r.clone().webp({ quality: 86, effort: 5, smartSubsample: true }).toFile(join(CACHE, `${nome}-${w}.webp`));
    await r.clone().avif({ quality: 58, effort: 4, chromaSubsampling: "4:2:0" }).toFile(join(CACHE, `${nome}-${w}.avif`));
    for (const ext of ["webp", "avif"]) await copyFile(join(CACHE, `${nome}-${w}.${ext}`), join(OUT, `${nome}-${w}.${ext}`));
  }
  const lqip = await img.clone().resize({ width: 24 }).webp({ quality: 40 }).toBuffer();
  const { dominant: { r, g, b } } = await img.clone().stats();
  const media = { w: W, h: H, widths, alt, src: `originali/${file}`, lqip: `data:image/webp;base64,${lqip.toString("base64")}`, color: `rgb(${r},${g},${b})`, avif: true };
  await writeFile(cacheJson, JSON.stringify({ firma, size: info.size, widths, media }));
  return media;
}

const files = existsSync(SRC) ? (await readdir(SRC)).filter((f) => ESTENSIONI.test(f)) : [];
const alt = await testiAlternativi();
const manifest = {};
let n = 0;
for (const file of files) {
  const nome = parse(file).name;
  try {
    manifest[`caricate/${nome}`] = await prepara(file, alt[nome] ?? umano(nome));
    n++;
  } catch (e) {
    console.warn(`[media-caricate] ${file} non lavorata: ${e.message}`);
  }
}
await writeFile(MANIFEST, JSON.stringify(manifest, null, 1));
console.log(`[media-caricate] ${n} foto caricate dal pannello pronte`);
