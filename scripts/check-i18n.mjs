#!/usr/bin/env node
// Проверка на преводите: еднакви ключове във всички messages/*.json,
// пълни продуктови и категорийни текстове за включените езици.
// Пуска се автоматично преди build (npm run build) и ръчно: npm run check:i18n
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const rj = (p) => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const cfg = rj("data/i18n.config.json");
const errors = [];
const err = (m) => errors.push(m);

const flat = (o, pre = "") =>
  Object.entries(o).flatMap(([k, v]) =>
    v && typeof v === "object" && !Array.isArray(v) ? flat(v, `${pre}${k}.`) : [[`${pre}${k}`, v]],
  );

// 1) messages: идентични ключове във всички езици спрямо bg
const base = new Map(flat(rj("messages/bg.json")));
for (const l of cfg.locales) {
  const file = `messages/${l}.json`;
  if (!fs.existsSync(path.join(root, file))) { err(`${file}: липсва файл`); continue; }
  const m = new Map(flat(rj(file)));
  for (const k of base.keys()) if (!m.has(k)) err(`${file}: липсва ключ „${k}“`);
  for (const k of m.keys()) if (!base.has(k)) err(`${file}: излишен ключ „${k}“`);
  for (const [k, v] of m) if (base.has(k) && (v === "" || v == null)) err(`${file}: празна стойност „${k}“`);
}

// 2) продукти и категории за включените езици
const products = rj("data/products.json");
const cats = rj("data/categories.json");
const bgP = rj("data/products.i18n/bg.json");
const bgC = rj("data/categories.i18n/bg.json");
for (const p of products) if (!bgP[p.id]) err(`products.i18n/bg.json: липсва ${p.id}`);
for (const l of cfg.enabled) {
  const f = `data/products.i18n/${l}.json`;
  if (!fs.existsSync(path.join(root, f))) { err(`${f}: липсва файл (език е включен)`); continue; }
  const t = rj(f);
  for (const p of products) {
    const x = t[p.id], b = bgP[p.id];
    if (!x) { err(`${f}: липсва продукт ${p.id}`); continue; }
    for (const k of ["name", "summary"]) if (!x[k]) err(`${f}: ${p.id}.${k} е празно`);
    if ((x.highlights?.length ?? 0) !== (b.highlights?.length ?? 0)) err(`${f}: ${p.id}.highlights – различен брой`);
    for (const k of ["specs", "features", "videoTitles"])
      if ((x[k]?.length ?? 0) !== (b[k]?.length ?? 0)) err(`${f}: ${p.id}.${k} – различен брой (${x[k]?.length ?? 0} вместо ${b[k]?.length ?? 0})`);
    if (!!x.description !== !!b.description) err(`${f}: ${p.id}.description – разминаване с bg`);
  }
  for (const id of Object.keys(t)) if (!products.some((p) => p.id === id)) err(`${f}: излишен продукт ${id}`);
  const cf = `data/categories.i18n/${l}.json`;
  if (!fs.existsSync(path.join(root, cf))) { err(`${cf}: липсва файл`); continue; }
  const c = rj(cf);
  for (const k of Object.keys(bgC.categories)) if (!c.categories?.[k]) err(`${cf}: липсва категория ${k}`);
  for (const k of Object.keys(bgC.subcategories)) if (!c.subcategories?.[k]) err(`${cf}: липсва подкатегория ${k}`);
}

// 3) снимки и забранено съдържание
for (const p of products)
  for (const img of p.images)
    if (!fs.existsSync(path.join(root, "public/machines", img))) err(`липсва снимка public/machines/${img} (${p.id})`);
const banned = /цена|цени|гаранци|price|warranty|garanți|preț/iu;
for (const l of cfg.enabled) {
  const t = rj(`data/products.i18n/${l}.json`);
  for (const [id, v] of Object.entries(t))
    if (banned.test(JSON.stringify(v))) err(`products.i18n/${l}.json: ${id} споменава цена/гаранция`);
}

if (errors.length) {
  console.error(`i18n проверка: ${errors.length} проблема(а)\n` + errors.map((e) => " - " + e).join("\n"));
  process.exit(1);
}
console.log(`i18n проверка: ОК (${cfg.locales.length} езика във messages, включени: ${cfg.enabled.join(", ")}; ${products.length} продукта)`);
