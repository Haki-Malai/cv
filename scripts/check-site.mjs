import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { Script } from "node:vm";
import { parse } from "parse5";

const html = readFileSync("dist/index.html", "utf8");
const page = [...elements(parse(html, { scriptingEnabled: false }))];
const site = "https://hakimalai.com";

/**
 * Walk an HTML tree in document order.
 * @param {object} node A parse5 document or element.
 * @returns {Generator<object>} All descendant elements, including the root element.
 */
function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}

/**
 * Read one attribute from a parsed element.
 * @param {object} node A parse5 element.
 * @param {string} name The HTML attribute name.
 * @returns {string | undefined} Its value when present.
 */
function attr(node, name) {
  return node.attrs.find((item) => item.name === name)?.value;
}

/**
 * Resolve an asset reference against its public URL and check the built file.
 * @param {string} ref The URL in the HTML or CSS.
 * @param {string} base The containing document's absolute URL.
 * @returns {string} The local artifact path.
 */
function assetPath(ref, base) {
  const url = new URL(ref, base);
  assert.equal(url.origin, site, `Unexpected external asset: ${url}`);
  const path = join("dist", decodeURIComponent(url.pathname));
  assert.ok(statSync(path).isFile(), `Missing asset: ${path}`);
  return path;
}

const canonical = page.find((node) => node.tagName === "link" && attr(node, "rel") === "canonical");
assert.equal(attr(canonical, "href"), site + "/");
assert.ok(page.some((node) => node.tagName === "main"), "The CV must be rendered in the HTML");

const ids = page.map((node) => attr(node, "id")).filter(Boolean);
assert.equal(new Set(ids).size, ids.length, "Duplicate heading anchor");
for (const id of ["about", "education", "projects", "hobbies-and-interests"]) {
  assert.ok(ids.includes(id), `Missing section: ${id}`);
}

const structuredData = page.find((node) => attr(node, "type") === "application/ld+json");
assert.equal(JSON.parse(structuredData.childNodes[0].value).url, site + "/");
assert.doesNotMatch(html, /googletagmanager\.com|\bGTM-[A-Z0-9]+\b|\bdataLayer\b/i, "Unexpected GTM markup");

const beacons = page
  .filter((node) => node.tagName === "script" && !attr(node, "src") && !attr(node, "type"))
  .map((node) => node.childNodes[0]?.value ?? "")
  .filter((source) => source.includes("/t.gif?"));
assert.equal(beacons.length, 1, "Expected one inline production beacon");
new Script(beacons[0], { filename: "analytics.js" });
assert.match(beacons[0], /\bfetch\s*\(/, "Missing pixel request");
assert.doesNotMatch(beacons[0], /\bsendBeacon\b/, "Analytics must use GET requests");

const fallbackSrc = "/t.gif?nojs=1";
const pixels = page.filter((node) => node.tagName === "img" && attr(node, "src") === fallbackSrc);
assert.equal(pixels.length, 1, "Expected one analytics fallback pixel");
assert.equal(pixels[0].parentNode.tagName, "noscript", "Fallback pixel must be inside noscript");
const pixel = readFileSync(assetPath(fallbackSrc, site));
assert.match(pixel.toString("ascii", 0, 6), /^GIF8[79]a$/, "Expected a GIF tracking pixel");
assert.equal(pixel.readUInt16LE(6), 1, "Tracking pixel width must be 1");
assert.equal(pixel.readUInt16LE(8), 1, "Tracking pixel height must be 1");

for (const node of page.filter((item) => item.tagName === "img")) assetPath(attr(node, "src"), site);
const resources = page.filter((item) => item.tagName === "link" && attr(item, "rel") !== "canonical");
assert.ok(resources.some((link) => attr(link, "rel") === "stylesheet"), "Missing stylesheet");
for (const node of resources) {
  const href = attr(node, "href");
  const path = assetPath(href, site);
  if (attr(node, "rel") === "stylesheet") {
    const css = readFileSync(path, "utf8");
    assert.match(css, /@media\s*print/);
    assert.ok(/(?:min-width\s*:|width\s*>=)\s*768px/.test(css), "Missing mobile layout breakpoint");
    for (const match of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
      if (!match[1].startsWith("data:")) assetPath(match[1], new URL(href, site));
    }
  }
}

const pdf = "/pdf/haki-malai-resume.pdf";
assert.deepEqual(readFileSync(assetPath(pdf, site)), readFileSync(join("public", pdf)));
console.log("Verified static CV content, metadata, production beacon and fallback, asset references, print CSS, and PDF.");
