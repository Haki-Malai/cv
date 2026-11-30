import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { pdfBlocks, pdfPath } from "./content.ts";

// Use the same TeX Live 2025 binaries and fonts on developer machines and CI.
const image = "kjarosh/latex:2025.1-small@sha256:f5880f7349f2bb3901c9503acc9c46751fd290f3080b0baa6061717faf3f0f2d";
const escapes: Record<string, string> = {
  "\\": "\\textbackslash{}", "{": "\\{", "}": "\\}", "$": "\\$", "&": "\\&", "#": "\\#",
  "%": "\\%", "_": "\\_", "~": "\\textasciitilde{}", "^": "\\textasciicircum{}",
  "'": "\\textquotesingle{}", '"': "\\textquotedbl{}", "<": "\\textless{}", ">": "\\textgreater{}",
  "`": "\\textasciigrave{}", "-": "{-}",
};

/** Encode plain résumé text as one LaTeX argument.
 * @param value The original TypeScript field.
 * @returns A braced argument with reserved characters escaped.
 */
function argument(value: string): string {
  const text = value.normalize("NFC").trim().replace(/\s+/gu, " ");
  return "{" + text.replace(/[\\{}$&#%_~^'"<>`-]/gu, char => escapes[char]) + "}";
}

const template = readFileSync(new URL("./resume.tex", import.meta.url), "utf8");
const content = pdfBlocks().map(([command, ...fields]) => "\\" + command + fields.map(argument).join(""));
const source = template.replace("% RESUME CONTENT", () => content.join("\n"));
const compile = [
  "cat > resume.tex",
  "pdflatex -no-shell-escape -interaction=nonstopmode -halt-on-error resume.tex > compile.log || { cat compile.log >&2; exit 1; }",
  "if grep -E 'Missing character:|Overfull \\\\[hv]box' resume.log >&2; then exit 1; fi",
  "cat resume.pdf",
].join("\n");
const pdf = execFileSync("docker", [
  "run", "--rm", "-i", "--platform=linux/amd64", "--network=none", "-w", "/tmp",
  "-e", "SOURCE_DATE_EPOCH=946684800", image, "sh", "-ec", compile,
], { input: source, stdio: ["pipe", "pipe", "inherit"] });

const temporary = pdfPath + "." + randomUUID() + ".tmp";
try {
  writeFileSync(temporary, pdf);
  renameSync(temporary, pdfPath);
} finally {
  rmSync(temporary, { force: true });
}
console.log("Generated " + pdfPath);
