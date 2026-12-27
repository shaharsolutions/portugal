import fs from "node:fs";
const read = (f) => fs.readFileSync("dist/" + f, "utf8");
const files = fs
  .readdirSync("dist", { recursive: true })
  .filter(
    (f) =>
      !["sw.js", ".DS_Store"].includes(f) && fs.statSync("dist/" + f).isFile(),
  );
const version = files.find((f) => f.endsWith(".js")).split("/")[1];
fs.writeFileSync(
  "dist/sw.js",
  `const cacheName='ola-27-${version}';
const paths=${JSON.stringify(files.map((f) => "./" + f).concat("./"))};
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(paths)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ola-27-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||(url.origin!==location.origin&&!['cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'].includes(url.hostname)))return;
 e.respondWith((async()=>{
  const c=await caches.open(cacheName);
  const hit=await c.match(e.request);if(hit)return hit;
  try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')await c.put(e.request,r.clone());return r}
  catch(err){if(e.request.mode==='navigate')return c.match('./index.html');throw err}
 })())
});`,
);
if (process.argv.includes("--standalone")) {
  const object = Object.fromEntries(
    files
      .filter((f) => f.endsWith(".webp"))
      .map((f) => [
        f.split("/")[1].split(".")[0],
        "data:image/webp;base64," +
          fs.readFileSync("dist/" + f).toString("base64"),
      ]),
  );
  const js = read(files.find((f) => f.endsWith(".js"))),
    css = read(files.find((f) => f.endsWith(".css")));
  const legal = (read("Notices.txt") + "\n" + read("Heebo-OFL.txt")).replaceAll(
    "--",
    "- -",
  );
  const app = read("index.html")
    .replace("</html>", () => "</html>\n<!-- " + legal + " -->")
    .replace(/<link rel="manifest".*\n/, "")
    .replaceAll(
      "./icon-192.png",
      "data:image/png;base64," +
        fs.readFileSync("dist/icon-192.png").toString("base64"),
    )
    .replace(/<script type="module".*<\/script>/, "")
    .replace(
      /<link rel="stylesheet" crossorigin href="\.\/assets[^>]+>/,
      () => "<style>" + css + "</style>",
    )
    .replace(
      "</body>",
      () =>
        "<script>window.__photos=" +
        JSON.stringify(object) +
        ';<\/script><script type="module">' +
        js.replaceAll("</script", "<\\/script") +
        "<\/script></body>",
    );
  fs.writeFileSync("../Portugal-2027.html", app);
}

if (process.argv.includes("--pages")) {
  fs.cpSync("dist", "docs", { recursive: true });
  fs.writeFileSync("docs/.nojekyll", "\n");
}
