import vm from "node:vm";
import fs from "node:fs";
import assert from "node:assert/strict";
const manifest = JSON.parse(fs.readFileSync("dist/manifest.webmanifest"));
const events = {},
  saved = new Map();
const origin = "https://example.org",
  address = origin + "/portugal/";
const localCache = {
  async addAll(list) {
    for (const path of list) {
      const file = path === "./" ? "./index.html" : path;
      const buf = fs.readFileSync("dist/" + file);
      assert(buf.length > 0);
      saved.set(new URL(path, address).href, buf);
    }
  },
  match: (query) =>
    saved.get(
      typeof query === "string" ? new URL(query, address).href : query.url,
    ),
};
const self = {
  addEventListener: (event, fn) => (events[event] = fn),
  skipWaiting: () => {},
  clients: { claim: () => {} },
};
const runtime = {
  URL,
  self,
  location: { origin },
  caches: { open: async () => localCache, keys: async () => [] },
  fetch: async () => {
    throw Error("offline");
  },
};
vm.runInNewContext(fs.readFileSync("dist/sw.js", "utf8"), runtime);
let job;
for (const event of ["install", "activate"]) {
  events[event]({
    waitUntil: (p) => {
      job = p;
    },
  });
  await job;
}
const paths = [
  "./",
  manifest.start_url,
  ...manifest.icons.map((i) => i.src),
  "./photos/pena.webp",
  "./photos/food0.webp",
  "./unavailable",
];
for (const path of paths) {
  events.fetch({
    request: {
      url: new URL(path, address).href,
      method: "GET",
      mode: "navigate",
    },
    respondWith: (p) => {
      job = p;
    },
  });
  const found = await job;
  assert(found.length > 0);
  if (path === "./unavailable")
    assert(found.toString().includes("Portugal, Here We Go!"));
}
assert.equal([...saved.keys()].filter((v) => v.endsWith(".webp")).length, 40);
console.log(
  "Service worker simulation passed: " +
    saved.size +
    " cached URLs, 40 images, offline fallback, both installation icons",
);
