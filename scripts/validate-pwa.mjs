import fs from "node:fs";
import assert from "node:assert/strict";

const manifest = JSON.parse(fs.readFileSync("manifest.json", "utf8"));
const html = fs.readFileSync("index.html", "utf8");
const worker = fs.readFileSync("service-worker.js", "utf8");

assert.equal(manifest.name, "Odkrywam Przyszłość", "Manifest name is incorrect");
assert.equal(manifest.start_url, "./", "start_url must remain relative to GitHub Pages project root");
assert.equal(manifest.scope, "./", "scope must remain relative to GitHub Pages project root");
assert.equal(manifest.display, "standalone", "PWA must open in standalone mode");
assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2, "Manifest needs at least two icons");

for (const icon of manifest.icons) {
    assert.ok(icon.src && fs.existsSync(icon.src), `Missing PWA icon: ${icon.src}`);
    assert.equal(icon.type, "image/svg+xml", `Unexpected icon type for ${icon.src}`);
    assert.match(fs.readFileSync(icon.src, "utf8"), /<svg[\s>]/i, `Invalid SVG icon: ${icon.src}`);
}

assert.match(html, /<link[^>]+rel=["']manifest["'][^>]+href=["']manifest\.json["']/i, "index.html must link the manifest");
assert.match(html, /serviceWorker\.register\(["']\.\/service-worker\.js["']\)/, "index.html must register the service worker");
assert.match(html, /id=["']connection-status["']/, "Offline status element is missing");
assert.match(worker, /event\.respondWith\(networkFirst\(request\)\)/, "News/APOD should use the network-first strategy");
assert.match(worker, /await cache\.put\(request, response\.clone\(\)\)/, "Cache writes must be awaited");
assert.match(worker, /request\.mode === ["']navigate["']/, "Navigation fallback is missing");

for (const icon of manifest.icons) {
    assert.ok(worker.includes(icon.src), `Service worker does not precache ${icon.src}`);
}

console.log("PWA validation passed.");
