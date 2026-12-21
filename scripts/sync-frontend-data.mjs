#!/usr/bin/env node
// Synchronisiert die kanonischen Datenquellen (data/, benchmarks/, docs/results/)
// nach frontend/data/, damit Website und Python-Engine nicht auseinanderlaufen.
// Aufruf:  node scripts/sync-frontend-data.mjs          (kopiert)
//          node scripts/sync-frontend-data.mjs --check  (prüft nur, Exit 1 bei Drift)
import { copyFileSync, existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const target = path.join(root, "frontend", "data");
const checkOnly = process.argv.includes("--check");

const sources = [
  ...readdirSync(path.join(root, "data"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => path.join(root, "data", f)),
  path.join(root, "benchmarks", "sme_compliance_eval_v1.json"),
  path.join(root, "docs", "results", "baseline_eval_v1.json"),
];

let drift = 0;
for (const src of sources) {
  if (!existsSync(src)) {
    console.error(`FEHLT: ${path.relative(root, src)}`);
    process.exitCode = 1;
    continue;
  }
  JSON.parse(readFileSync(src, "utf-8")); // Abbruch bei ungültigem JSON
  const dest = path.join(target, path.basename(src));
  const same = existsSync(dest) && readFileSync(dest).equals(readFileSync(src));
  if (same) continue;
  drift += 1;
  if (checkOnly) {
    console.error(`DRIFT: ${path.relative(root, src)} != ${path.relative(root, dest)}`);
  } else {
    copyFileSync(src, dest);
    console.log(`synchronisiert: ${path.relative(root, src)} -> ${path.relative(root, dest)}`);
  }
}

if (checkOnly && drift > 0) {
  console.error(`${drift} Datei(en) nicht synchron. Bitte 'node scripts/sync-frontend-data.mjs' ausführen.`);
  process.exit(1);
}
console.log(checkOnly ? "Alle Datendateien synchron." : `Fertig (${drift} Datei(en) aktualisiert).`);
