import { useEffect, useMemo, useState, useRef } from "react";
import { X, MapPin } from "lucide-react";
import { loadMap, reduce } from "./motion";
import { useTrip, Photo, NavLink } from "./state";
import {
  dishes,
  dayInfo,
  route,
  days,
  photosFor,
  categories,
  pad,
  status,
  type Stop,
} from "./trip";
export function TripMap({ day }: { day?: number }) {
  const { t, active, open } = useTrip(),
    [chosen, set] = useState<number | null>(null),
    [category, filter] = useState(-1),
    [selected, pick] = useState<Stop | null>(null),
    [ready, loaded] = useState(false),
    [tiles, hasTiles] = useState(false);
  const d = chosen ?? day ?? active;
  const host = useRef<HTMLDivElement>(null),
    map = useRef<any>(null);
  const points = useMemo(() => {
    const places = route(t, d).filter((s) => s.lat !== null && s.lng !== null);
    if (
      !places.some((s) => s.ref === "hotel") &&
      t.hotel.lat != null &&
      t.stops.some((s) => s.ref === "hotel")
    )
      places.push({
        ...t.stops.find((s) => s.ref === "hotel")!,
        ...t.hotel,
        d: d || 1,
        title: t.hotel.name,
      });
    const all = [
      ...places,
      ...dishes.filter(
        (s) => (!d || s.d === d) && !places.some((p) => p.ref === s.id),
      ),
    ];
    return all.filter(
      (s, i) =>
        (category === -1 || s.category === category) &&
        !(s.ref === "hotel" && all.findIndex((p) => p.ref === "hotel") !== i),
    );
  }, [d, t, category]);
  const color = (s: Stop) => dayInfo(t, s.d).color;
  useEffect(() => {
    let live = true;
    function make() {
      loadMap().then(() => {
        if (!live || !window.L || !host.current || map.current) return;
        const L = window.L;
        map.current = L.map(host.current, {
          scrollWheelZoom: false,
          attributionControl: true,
        }).setView([38.72, -9.15], 12);
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution:
            '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        })
          .on("tileload", () => hasTiles(true))
          .addTo(map.current);
        loaded(true);
      });
    }
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) make();
      },
      { rootMargin: "450px" },
    );
    observer.observe(host.current!);
    addEventListener("online", make);
    return () => {
      live = false;
      observer.disconnect();
      removeEventListener("online", make);
      map.current?.remove();
      map.current = null;
    };
  }, []);
  useEffect(() => {
    pick(null);
  }, [category, d, t.branch, t.palace]);
  useEffect(() => {
    if (!ready || !map.current) return;
    const L = window.L,
      m = map.current,
      group = L.layerGroup().addTo(m);
    const coords = points.map((p) => [p.lat, p.lng]);
    if (coords.length)
      m.fitBounds(coords, {
        padding: [40, 40],
        maxZoom: 16,
        animate: !reduce(),
      });
    const counts = new Map<string, number>();
    if (category === -1)
      days.forEach((_, i) => {
        const a = points.filter(
          (p) =>
            p.d === i + 1 &&
            !p.id.startsWith("dish") &&
            (p.ref !== "hotel" || [1, 6].includes(i + 1)),
        );
        if (a.length > 1)
          L.polyline(
            a.map((s) => [s.lat, s.lng]),
            {
              color: color(a[0]),
              weight: 3,
              dashArray: "6 8",
              className: "path-animate",
            },
          ).addTo(group);
      });
    points.forEach((s, i) => {
      const k = s.lat + "," + s.lng,
        n = counts.get(k) || 0;
      counts.set(k, n + 1);
      const icon = L.divIcon({
        className: "pt-icon",
        iconSize: [32, 32],
        iconAnchor: [16 - 26 * n, 16 + 15 * n],
        html: '<b style="background:' + color(s) + '">' + (i + 1) + "</b>",
      });
      L.marker([s.lat, s.lng], { icon, title: s.title, alt: s.title })
        .on("click", () => {
          pick(s);
          m.panTo([s.lat, s.lng], { animate: !reduce() });
        })
        .addTo(group);
    });
    const resize = new ResizeObserver(() => m.invalidateSize());
    resize.observe(host.current!);
    return () => {
      group.remove();
      resize.disconnect();
    };
  }, [ready, points]);
  const lat = points.map((s) => s.lat!),
    lng = points.map((s) => s.lng!);
  const minX = Math.min(...lng),
    maxX = Math.max(...lng),
    minY = Math.min(...lat),
    maxY = Math.max(...lat);
  const span = Math.max(0.002, (maxX - minX) * 0.78, maxY - minY);
  function loc(i: number) {
    return [
      50 + (80 * (lng[i] - (maxX + minX) * 0.5) * 0.78) / span,
      54 - (75 * (lat[i] - (maxY + minY) * 0.5)) / span,
    ];
  }
  return (
    <section
      className={"map-block " + (day ? "mini" : "")}
      id={day ? "map-modal" : "map"}
      data-nav="map"
    >
      {!day && (
        <>
          <h2 className="title" dir="ltr">
            On the Map
          </h2>
          <h3>כל המקומות שלנו</h3>
        </>
      )}
      <div className="map-tools">
        <div className="tabs">
          {[0, 1, 2, 3, 4, 5, 6].map((n) => (
            <button
              key={n}
              style={
                {
                  "--dc": n ? dayInfo(t, n).color : "#172b3a",
                } as React.CSSProperties
              }
              onClick={() => set(n)}
              aria-pressed={d === n}
            >
              {n ? pad(n) : "הכול"}
            </button>
          ))}
        </div>
        <select
          aria-label="סינון לפי קטגוריה"
          value={category}
          onChange={(e) => filter(+e.target.value)}
        >
          <option value={-1}>כל הקטגוריות</option>
          {categories.map((c, i) => (
            <option value={i} key={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <p className="map-context">
        {d ? "יום " + pad(d) + " · " + dayInfo(t, d).city : "כל הטיול"} ·{" "}
        {points.length} תחנות
      </p>
      <div className="map-layout">
        <div className="canvas-box">
          <div
            className="map-canvas"
            dir="ltr"
            ref={host}
            style={{ visibility: ready && tiles ? "visible" : "hidden" }}
          />
          {(!ready || !tiles) && (
            <div className="offline-map" dir="ltr">
              <div>תרשים מיקומים · מפת הרחובות דורשת חיבור</div>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                {days.map((_, i) => (
                  <polyline
                    key={i}
                    points={points
                      .map((s, j) => (s.d === i + 1 ? loc(j).join(",") : ""))
                      .join(" ")}
                    fill="none"
                    stroke={dayInfo(t, i + 1).color}
                    vectorEffect="non-scaling-stroke"
                    strokeWidth="2"
                    strokeDasharray="6 8"
                    className="path-animate"
                  />
                ))}
              </svg>
              {points.map((s, i) => (
                <button
                  title={s.title}
                  key={s.id}
                  className="fallback-pin"
                  style={{
                    left: loc(i)[0] + "%",
                    top: loc(i)[1] + "%",
                    background: color(s),
                  }}
                  onClick={() => pick(s)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
          {selected && (
            <div className="pin-info" key={selected.id}>
              <button
                className="circle"
                aria-label="סגירת פרטי מקום"
                onClick={() => pick(null)}
              >
                <X size={16} />
              </button>
              {photosFor(selected) && <Photo name={photosFor(selected)} />}
              <div>
                <small>{status(t, selected)}</small>
                <strong>{selected.name || selected.title}</strong>
                <p>{selected.address}</p>
                <div className="actions">
                  <NavLink s={selected} small />
                  <button
                    className="link"
                    onClick={() => open("detail", selected)}
                  >
                    פרטי התחנה
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        <div
          className="map-list"
          data-lenis-prevent=""
          key={d + "-" + category}
        >
          {!points.length && <p>אין תחנות עם מיקום בסינון הזה.</p>}
          {points.map((s, i) => (
            <button
              key={s.id}
              aria-pressed={s.id === selected?.id}
              onClick={() => {
                pick(s);
                map.current?.setView(
                  [s.lat, s.lng],
                  Math.max(15, map.current.getZoom()),
                  { animate: !reduce() },
                );
              }}
            >
              <b style={{ background: color(s) }}>{i + 1}</b>
              <div>
                <strong>{s.title}</strong>
                <small>{s.name || s.address}</small>
              </div>
              <MapPin size={16} />
            </button>
          ))}
        </div>
      </div>
      <p className="footnote">
        הקווים מחברים בין התחנות להמחשה. לניווט מדויק פותחים את הכתובת במפות
        Google. שעות ומחירים לפי הפרסומים בדצמבר 2026, כדאי לבדוק שוב לפני
        הביקור.
      </p>
    </section>
  );
}
