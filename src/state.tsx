import { createContext, useContext, useEffect, useState } from "react";
import {
  initial,
  blank,
  localDay,
  dayInfo,
  maps,
  type Trip,
  type Stop,
} from "./trip";
export const storageKey = "ola-Portugal-27:1";
type List = "favorites" | "packed" | "shots" | "visited";
export type View =
  | "menu"
  | "bookings"
  | "notes"
  | "pack"
  | "favorites"
  | "files"
  | "edit"
  | "credits"
  | "today"
  | "detail"
  | "days"
  | "map";
export type Panel = { view: View; stop?: Stop; day?: number };
export interface API {
  t: Trip;
  update: (p: Partial<Trip>) => void;
  toggle: (key: List, id: string) => void;
  go: (s: string) => void;
  open: (view: View, stop?: Stop, day?: number) => void;
  close: () => void;
  panel: Panel | null;
  compact: boolean;
  mode: () => void;
  active: number;
  focus: (n: number) => void;
  today: number;
}
export const Context = createContext({} as API);
export function useTrip() {
  return useContext(Context);
}
const isString = (s: unknown) => typeof s === "string" && s.length < 20000;
function sameTypes(obj: any, original: object) {
  return (
    !!obj &&
    Object.entries(original).every(([k, v]) =>
      typeof v === "string"
        ? isString(obj[k])
        : typeof v === "number"
          ? Number.isFinite(obj[k])
          : typeof obj[k] === typeof v,
    )
  );
}
function coords(o: Stop | Trip["hotel"]) {
  return (
    (o.lat === null && o.lng === null) ||
    (Number.isFinite(o.lat) &&
      Math.abs(o.lat!) <= 90 &&
      Number.isFinite(o.lng) &&
      Math.abs(o.lng!) <= 180)
  );
}
export function parseBackup(text: string): Trip {
  const o: Trip = JSON.parse(text);
  if (
    !o ||
    o.version !== 1 ||
    !["sea", "city"].includes(o.branch) ||
    !["pena", "quinta", "both"].includes(o.palace) ||
    ![o.favorites, o.packed, o.visited, o.shots, o.items].every(
      (a) => Array.isArray(a) && a.every(isString),
    ) ||
    !o.ratings ||
    typeof o.ratings !== "object" ||
    !o.notes ||
    typeof o.notes !== "object" ||
    !Object.values(o.ratings).every(
      (n) => Number.isInteger(n) && n >= 0 && n <= 5,
    ) ||
    !Object.values(o.notes).every(isString) ||
    ![o.rate, o.budget].every((n) => Number.isFinite(n) && n >= 0) ||
    !(o.budget > 0) ||
    !Array.isArray(o.flights) ||
    o.flights.length !== 2 ||
    !o.flights.every(
      (f) =>
        sameTypes(f, initial.flights[0]) &&
        Number.isFinite(Date.parse(f.date + "T" + f.time)),
    ) ||
    !sameTypes(o.hotel, {
      ...initial.hotel,
      lat: o.hotel?.lat,
      lng: o.hotel?.lng,
    }) ||
    !coords(o.hotel) ||
    !Array.isArray(o.expenses) ||
    !o.expenses.every(
      (e) =>
        e &&
        isString(e.id) &&
        isString(e.note) &&
        Number.isInteger(e.category) &&
        e.category >= 0 &&
        e.category < 8 &&
        Number.isFinite(e.amount) &&
        e.amount > 0 &&
        (e.currency === "ILS" || (e.currency === "EUR" && o.rate > 0)),
    ) ||
    !Array.isArray(o.stops) ||
    o.stops.length > 2000 ||
    new Set(o.stops.map((s) => s.id)).size !== o.stops.length ||
    !o.stops.every(
      (s) =>
        sameTypes(s, { ...blank, lat: s.lat, lng: s.lng }) &&
        coords(s) &&
        Number.isInteger(s.d) &&
        s.d >= 1 &&
        s.d <= 6 &&
        Number.isInteger(s.category) &&
        s.category >= 0 &&
        s.category < 5 &&
        (!s.photo || /^[a-z0-9]+$/.test(s.photo)) &&
        ["", "sea", "city"].includes(s.branch) &&
        (!s.url || /^https:\/\//.test(s.url)),
    ) ||
    (o.hotel.url && !/^https:\/\//.test(o.hotel.url))
  )
    throw Error("invalid");
  // Correct only matching original defaults once. Keep edits, notes, expenses,
  // custom stops and subsequent edits to the corrected itinerary.
  if (!o.factsRevision) {
    const [outbound] = o.flights;
    if (
      outbound.from === "TLV" && outbound.to === "LIS" &&
      outbound.date === "2027-02-18" && outbound.time === "01:40"
    ) {
      outbound.time = "13:40";
    }
    if (o.hotel.name === initial.hotel.name && o.hotel.address === initial.hotel.address) {
      o.hotel.booked = true;
    }
    o.stops = o.stops.map((s) => {
      if (s.id === "s0" && s.d === 1 && s.ref === "airport" && s.when === "בוקר") {
        return { ...s, when: "17:50" };
      }
      if (s.id === "s2" && s.d === 1 && s.ref === "comercio" && s.when === "אחר הצהריים") {
        return { ...s, when: "ערב", optional: true };
      }
      return s;
    });
    o.factsRevision = 1;
  }
  return o;
}
export function loadTrip() {
  try {
    return parseBackup(localStorage.getItem(storageKey) ?? "");
  } catch {
    return initial;
  }
}
export const id = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export function NavLink({ s, small = false }: { s: Stop; small?: boolean }) {
  return (
    <a
      className={small ? "directions" : "pill primary"}
      href={maps(s)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={"ניווט אל " + s.title}
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        <path d="M3 11L21 3L13 21L11 13Z" />
      </svg>
      {!small && "ניווט ב־Google Maps"}
    </a>
  );
}
export function Photo({
  name,
  alt = "",
  className = "",
  eager = false,
}: {
  name: string;
  alt?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <img
      className={className}
      src={(window as any).__photos?.[name] || "./photos/" + name + ".webp"}
      alt={alt}
      decoding="async"
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
    />
  );
}
const cache = new Map<string, Promise<string>>();
export function Forecast({ d }: { d: number }) {
  const { t } = useTrip(),
    [result, set] = useState(""),
    city = dayInfo(t, d).city;
  const diff = d - localDay();
  useEffect(() => {
    if (diff < 0 || diff >= 16) return;
    let alive = true;
    set("");
    const [la, lo] =
      d === 4
        ? [38.8, -9.39]
        : d === 5 && t.branch === "sea"
          ? [38.7, -9.42]
          : [38.72, -9.14];
    const date = "2027-02-" + (d + 17),
      key = city + date;
    if (!cache.has(key))
      cache.set(
        key,
        fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=" +
            la +
            "&longitude=" +
            lo +
            "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FLisbon&start_date=" +
            date +
            "&end_date=" +
            date,
        )
          .then((r) => r.json())
          .then(({ daily: p }) => {
            if (
              ![
                p.temperature_2m_min[0],
                p.temperature_2m_max[0],
                p.precipitation_probability_max[0],
              ].every(Number.isFinite)
            )
              throw Error();
            return (
              Math.round(p.temperature_2m_min[0]) +
              "° עד " +
              Math.round(p.temperature_2m_max[0]) +
              "° · " +
              p.precipitation_probability_max[0] +
              "% סיכוי לגשם"
            );
          })
          .catch(() => {
            cache.delete(key);
            return "התחזית אינה זמינה כעת";
          }),
      );
    cache.get(key)!.then((v) => {
      if (alive) set(v);
    });
    return () => {
      alive = false;
    };
  }, [city, d, diff]);
  return (
    <span className="forecast">
      {diff >= 16
        ? "תחזית תופיע בטווח של 16 ימים"
        : diff < 0
          ? "יום הטיול הסתיים"
          : result || "טוענים תחזית…"}{" "}
      ·{" "}
      <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
        Open-Meteo
      </a>
    </span>
  );
}
