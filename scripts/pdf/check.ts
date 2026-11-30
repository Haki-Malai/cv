import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { pdfBlocks, pdfPath } from "./content.ts";

/** Ignore presentation-only separators, line wrapping and typographic ligatures.
 * @param text Extracted or expected PDF text.
 * @returns A comparable reading-order string.
 */
function normalize(text: string): string {
  return text.normalize("NFKC").replace(/\s\|\s/gu, " ").replace(/\s+/gu, " ").trim();
}

const blocks = pdfBlocks();
const expected = normalize(blocks.map(([kind, ...fields]) => {
  const marker = kind === "cvBullet" || kind === "cvSkill" ? "• " : "";
  return marker + fields.join(" ");
}).join(" "));
const extractors: [string, string[]][] = [
  ["pdftotext", ["-enc", "UTF-8", pdfPath, "-"]],
  ["pdftotext", ["-raw", "-enc", "UTF-8", pdfPath, "-"]],
  ["python3", ["-c", [
    "import sys",
    "from pypdf import PdfReader",
    'print("\\f".join(page.extract_text() for page in PdfReader(sys.argv[1]).pages))',
  ].join("\n"), pdfPath]],
];
for (const [program, args] of extractors) {
  const extracted = execFileSync(program, args, { encoding: "utf8" });
  assert.deepEqual(normalize(extracted).split(" "), expected.split(" "),
    program + " must extract the selected résumé text and bullet markers in reading order");
  const pages = extracted.trimEnd().split("\f").map(normalize);
  assert.ok(pages.length <= 3 && pages.every(Boolean), "Expected one to three nonempty pages");
  for (const page of pages) {
    assert.ok(blocks.some(([kind, ...fields]) =>
      (kind === "cvBullet" || kind === "cvSkill") && page.endsWith(normalize(fields.join(" ")))),
    "A page ended with a split bullet or an orphaned heading");
  }
}

const fonts = execFileSync("pdffonts", [pdfPath], { encoding: "utf8" }).trimEnd().split("\n").slice(2);
assert.ok(fonts.length > 0, "Expected embedded text fonts");
for (const font of fonts) {
  assert.match(font, /\s+yes\s+(?:yes|no)\s+yes\s+\d+\s+\d+\s*$/, "Missing embedded font or Unicode map: " + font);
}

const boxes = execFileSync("pdftotext", ["-bbox", pdfPath, "-"], { encoding: "utf8" });
const pages = [...boxes.matchAll(/<page width="([^"]+)" height="([^"]+)">([\s\S]*?)<\/page>/gu)];
assert.ok(pages.length > 0, "Missing PDF page geometry");
for (const [, width, height, body] of pages) {
  assert.deepEqual([Number(width), Number(height)], [612, 792], "Expected US Letter");
  const words = [...body.matchAll(/<word xMin="([^"]+)" yMin="([^"]+)" xMax="([^"]+)" yMax="([^"]+)">/gu)];
  assert.ok(words.length > 0, "Expected selectable text on each page");
  for (const [, xMin, yMin, xMax, yMax] of words) {
    assert.ok(+xMin >= 30 && +yMin >= 30 && +xMax <= 582 && +yMax <= 762, "Text exceeds the printable area");
  }
}
console.log("Verified PDF text, reading order, page breaks, fonts, Unicode maps, and page bounds.");
