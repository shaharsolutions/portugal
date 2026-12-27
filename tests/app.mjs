import { JSDOM } from "jsdom";
import fs from "node:fs";
import assert from "node:assert/strict";
const production = fs.readFileSync(
  "dist/assets/" + fs.readdirSync("dist/assets").find((f) => f.endsWith(".js")),
  "utf8",
);
const delay = (ms = 35) => new Promise((resolve) => setTimeout(resolve, ms));
async function test(width, height, reduced) {
  let bundle = production;
  const standalone = width === 390 && fs.existsSync("../Portugal-2027.html");
  if (standalone) {
    const html = fs.readFileSync("../Portugal-2027.html", "utf8");
    const js = html
      .split('<script type="module">')
      .at(-1)
      .split("</script>")[0];
    assert.equal(js, production);
    bundle = html.split("<script>window.__photos=")[1].split("</script>")[0];
    bundle = "window.__photos=" + bundle + "\n" + js;
  }
  const dom = new JSDOM(
    '<html dir="rtl"><body><div id="root"></div></body></html>',
    {
      url: "https://example.org/portugal/",
      runScripts: "outside-only",
      pretendToBeVisual: true,
    },
  );
  const w = dom.window,
    doc = w.document,
    errors = [];
  w.innerWidth = width;
  w.innerHeight = height;
  w.confirm = () => true;
  w.scrollTo = () => {};
  w.matchMedia = (media) => ({
    matches: media.includes("reduced")
      ? reduced
      : media.includes("coarse") && width < 700,
    addEventListener() {},
    removeEventListener() {},
  });
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  w.HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
  w.IntersectionObserver = class {
    constructor(f) {
      this.f = f;
    }
    observe(el) {
      this.f([{ target: el, isIntersecting: true }]);
    }
    unobserve() {}
    disconnect() {}
  };
  w.SVGElement.prototype.getTotalLength = () => 100;
  w.SVGElement.prototype.getPointAtLength = (v) => ({ x: v, y: 20 });
  w.addEventListener("error", (e) => errors.push(e.message));
  w.addEventListener("unhandledrejection", (e) =>
    errors.push(String(e.reason)),
  );
  w.eval(bundle);
  await delay(140);
  function find(selector) {
    const el = doc.querySelector(selector);
    assert.ok(el, "missing " + selector);
    return el;
  }
  const count = (sel) => doc.querySelectorAll(sel).length;
  const click = async (selector) => {
    find(selector).click();
    await delay();
  };
  const type = async (selector, value) => {
    let el = find(selector);
    Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(el),
      "value",
    ).set.call(el, value);
    el.dispatchEvent(
      new w.Event(el.tagName === "SELECT" ? "change" : "input", {
        bubbles: true,
      }),
    );
    await delay();
  };
  const data = () => JSON.parse(w.localStorage.getItem("ola-Portugal-27:1"));
  const close = () => click("dialog .panel-head button");
  try {
    assert.equal(count(".chapter"), 6);
    assert.equal(count(".dishes article"), 8);
    assert.equal(count(".clock strong"), 4);
    assert.equal(count(".boarding"), 2);
    assert.match(find(".boarding").textContent, /13:40/);
    assert.match(find(".hotel-line").textContent, /הזמנה מאושרת/);
    assert.match(find(".d1").textContent, /17:50/);
    assert.match(find(".d1").textContent, /ערב/);
    assert.match(find(".d1 .stop:nth-child(3)").textContent, /אפשרות/);
    for (let img of doc.images)
      assert(
        standalone
          ? img.src.startsWith("data:image/webp")
          : fs.existsSync("dist/" + img.getAttribute("src")),
      );
    await click(".slides>button:last-child");
    assert.match(find(".cover").alt, /פנה/);
    await click(".boarding");
    await type("dialog input[type=time]", "01:50");
    await click("dialog form .primary");
    assert.equal(data().flights[0].time, "01:50");
    await click(".d4 .switches button");
    assert.equal(count(".d4 .stop"), 5);
    await click(".d5 .switches button:nth-child(2)");
    assert.equal(data().branch, "city");
    assert.match(find(".d5").textContent, /ספא/);
    await click(".d1 .stop .pin");
    assert.equal(data().visited.length, 1);
    await click(".d1 .stop .tiny");
    assert.equal(data().favorites.length, 1);
    await click(".d1 .stop-name");
    assert.equal(count("dialog .stop-info"), 1);
    await close();
    const n = data().stops.length;
    await click(".d1 .timeline .actions button");
    await type("dialog fieldset input", "תחנה חדשה");
    await click("dialog .primary");
    assert.equal(data().stops.length, n + 1);
    await click(".d1 .stop:nth-child(6) .stop-name");
    await click("dialog .stop-info button:last-child");
    await click("dialog .danger");
    assert.equal(data().stops.length, n);
    await click(".dishes article button[aria-pressed]:last-child");
    assert.equal(count(".stars button"), 5);
    await click(".stars button:nth-child(4)");
    assert.equal(data().ratings.dish0, 4);
    await click(".lens input");
    assert.equal(data().shots.length, 1);
    await type(".finance form input", "4.2");
    await click(".finance form button");
    assert.equal(data().rate, 4.2);
    await type(".expense-form [name=amount]", "25");
    await type(".expense-form .actions select", "EUR");
    await click(".expense-form .primary");
    assert.equal(data().expenses.length, 1);
    assert.match(find(".totals").textContent, /105/);
    await click(".transaction .tiny");
    await type(".expense-form [name=amount]", "20");
    await click(".expense-form .primary");
    assert.match(find(".totals").textContent, /84/);
    await click(".transaction .tiny:last-child");
    assert.equal(data().expenses.length, 0);
    await click(".map-tools .tabs button");
    assert(count(".map-list button") > 20);
    await click(".map-list button");
    assert(count(".pin-info") === 1);
    await type(".map-tools select", "2");
    assert(count(".map-list button") >= 1);
    await click(".mode");
    assert.equal(count(".chapter"), 0);
    await click(".travel .tabs button:nth-child(4)");
    assert.match(find(".travel").textContent, /סינטרה/);
    await click(".fast-links button:nth-child(3)");
    await click("dialog input");
    assert.equal(data().packed.length, 1);
    await close();
    await click(".fast-links button:nth-child(5)");
    await type("dialog textarea", "קפה");
    assert.equal(data().notes[4], "קפה");
    await close();
    await click(".mode");
    assert.equal(count(".chapter"), 6);
    await click("footer button:last-child");
    const file = find("input[type=file]");
    Object.defineProperty(file, "files", {
      configurable: true,
      value: [{ size: 6, text: async () => "{bad}" }],
    });
    file.dispatchEvent(new w.Event("change", { bubbles: true }));
    await delay();
    assert.match(find("dialog [role=alert]").textContent, /לא ניתן/);
    const backup = data();
    backup.budget = 9123;
    // A v1 backup from the previous deployment keeps user edits while the
    // original flight, hotel and unmodified arrival-day defaults are fixed.
    delete backup.factsRevision;
    backup.flights[0].time = "01:40";
    backup.hotel.booked = false;
    backup.stops.find(s => s.id === "s0").when = "בוקר";
    backup.stops.find(s => s.id === "s2").when = "אחר הצהריים";
    backup.stops.find(s => s.id === "s2").optional = false;
    backup.stops.find(s => s.id === "s1").title = "מזוודות - הערה אישית";
    Object.defineProperty(file, "files", {
      configurable: true,
      value: [{ size: 20000, text: async () => JSON.stringify(backup) }],
    });
    file.dispatchEvent(new w.Event("change", { bubbles: true }));
    await delay();
    assert.equal(data().budget, 9123);
    assert.equal(count("dialog"), 0);
    assert.equal(data().notes[4], "קפה");
    assert.equal(data().factsRevision, 1);
    assert.equal(data().flights[0].time, "13:40");
    assert.equal(data().hotel.booked, true);
    assert.equal(data().stops.find(s => s.id === "s0").when, "17:50");
    assert.equal(data().stops.find(s => s.id === "s2").when, "ערב");
    assert.equal(data().stops.find(s => s.id === "s2").optional, true);
    assert.equal(data().stops.find(s => s.id === "s1").title, "מזוודות - הערה אישית");
    assert.deepEqual(data().favorites, backup.favorites);
    assert.deepEqual(data().visited, backup.visited);
    assert.deepEqual(data().packed, backup.packed);
    await click("footer button:first-of-type");
    assert(count(".credit") >= 35);
    for (let img of doc.images)
      assert(
        standalone
          ? img.src.startsWith("data:image/webp")
          : fs.existsSync("dist/" + img.getAttribute("src")),
      );
    for (let a of doc.querySelectorAll("a[href]"))
      assert(a.href.startsWith("https://"));
    await close();
    assert.deepEqual(errors, []);
    console.log(
      width +
        "x" +
        height +
        " reduced=" +
        reduced +
        " passed: journal, trips, budget, day switches, markers, packing, notes, photos, ratings, forms, local persistence",
    );
  } finally {
    dom.window.close();
  }
}
await test(1440, 900, false);
await test(390, 844, false);
await test(360, 740, true);
