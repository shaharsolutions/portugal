import { useEffect, useState, useCallback } from "react";
import { createRoot } from "react-dom/client";
import {
  Menu,
  ChevronDown,
  Backpack,
  Compass,
  CalendarDays,
  Heart,
  NotebookPen,
  Map as MapIcon,
  Wallet,
  Luggage,
  Plane,
} from "lucide-react";
import "@fontsource-variable/heebo";
import "./style.css";
import {
  Hero,
  Flights,
  Chapter,
  Tastes,
  Lens,
  End,
  FlightStage,
  Timeline,
  Rain,
  Choices,
} from "./story";
import { PanelView, links } from "./tools";
import { TripMap } from "./Map";
import { Budget } from "./Budget";
import { Logo, Tram } from "./art";
import {
  Context,
  storageKey,
  loadTrip,
  useTrip,
  Forecast,
  type Panel,
  type API,
} from "./state";
import { days, dayInfo, localDay, type Trip } from "./trip";
import { useMotion, scrollToPlace } from "./motion";
function Header() {
  const { open, go, compact, mode } = useTrip();
  return (
    <header>
      <div className="bar">
        <button
          onClick={() => open("menu")}
          className="menu-trigger"
          aria-label="תפריט"
        >
          <Menu size={25} />
        </button>
        <button onClick={mode} className="mode">
          {compact ? <Compass size={18} /> : <Backpack size={18} />}
          {compact ? "מצב חוויה" : "מצב טיול"}
        </button>
        <nav>
          {links.slice(1).map(([key, label]) => (
            <button
              data-link={key}
              key={key}
              onClick={() => (key === "days" ? open("days") : go(key))}
            >
              {label}
              {key === "days" && <ChevronDown size={15} />}
            </button>
          ))}
        </nav>
        <button
          className="brand"
          aria-label="שחר ואלינה בדרך לפורטוגל"
          onClick={() => go("start")}
        >
          <Logo />
        </button>
      </div>
      <div className="progress" />
      <div className="progress-tram">
        <Tram />
      </div>
    </header>
  );
}
function Travel() {
  const { active: d, focus, t, open, go, today } = useTrip(),
    day = dayInfo(t, d);
  return (
    <section className="travel" data-nav="days" id="start">
      <div className="travel-head">
        <h2>הטיול שלנו</h2>
        <button className="pill primary" onClick={() => open("today")}>
          <CalendarDays size={17} />
          מה עושים היום?
        </button>
      </div>
      <div className="tabs">
        {days.map((v, i) => (
          <button
            key={i}
            aria-pressed={d === i + 1}
            onClick={() => focus(i + 1)}
          >
            {i + 18}.2
          </button>
        ))}
      </div>
      <div className="fast-links">
        <button onClick={() => open("bookings")}>
          <Plane />
          טיסות ולינה
        </button>
        <button onClick={() => open("map", undefined, d)}>
          <MapIcon />
          מפה
        </button>
        <button onClick={() => open("pack")}>
          <Luggage />
          ציוד
        </button>
        <button onClick={() => open("favorites")}>
          <Heart />
          מועדפים
        </button>
        <button onClick={() => open("notes", undefined, d)}>
          <NotebookPen />
          הערות
        </button>
        <button onClick={() => go("budget")}>
          <Wallet />
          תקציב
        </button>
      </div>
      <h3>
        {today === d ? "היום · " : ""}יום {day.day} · {day.city}
      </h3>
      <Forecast d={d} />
      <Choices d={d} />
      <Rain d={d} />
      {d === 1 && <p>המראה מנתב״ג · {t.flights[0].time} שעון ישראל</p>}
      <Timeline d={d} quick />
      <details className="quick-lens">
        <summary>מה מצלמים היום?</summary>
        <Lens quick />
      </details>
    </section>
  );
}
function App() {
  const [t, set] = useState(loadTrip),
    [panel, show] = useState<Panel | null>(null),
    [compact, switchMode] = useState(false);
  const [today, setToday] = useState(() => localDay()),
    [active, focus] = useState(today >= 1 && today <= 6 ? today : 1),
    [failed, warn] = useState(false);
  const update = useCallback(
    (p: Partial<Trip>) => set((prev) => ({ ...prev, ...p })),
    [],
  );
  const close = () => show(null);
  useMotion(compact, t.branch, focus);
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(t));
      warn(false);
    } catch {
      warn(true);
    }
    requestAnimationFrame(() => window.ScrollTrigger?.refresh());
  }, [t]);
  useEffect(() => {
    const timer = setInterval(() => setToday(localDay()), 30000);
    return () => clearInterval(timer);
  }, []);
  function go(target: string) {
    close();
    if (compact && target.startsWith("day")) {
      focus(Number(target.slice(-1)));
      target = "start";
    }
    if (compact && target === "flights") {
      show({ view: "bookings" });
      return;
    }
    if (compact && target === "lens") {
      const el = document.querySelector<HTMLDetailsElement>(".quick-lens");
      if (el) el.open = true;
    }
    requestAnimationFrame(() =>
      requestAnimationFrame(() => scrollToPlace(target)),
    );
  }
  const api: API = {
    t,
    update,
    compact,
    active,
    focus,
    today,
    panel,
    close,
    go,
    open: (view, stop, day) => show({ view, stop, day }),
    mode: () => {
      close();
      if (!compact && today >= 1 && today <= 6) focus(today);
      switchMode(!compact);
      window.smooth?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo({ top: 0, behavior: "instant" });
    },
    toggle: (key, id) =>
      set((v) => ({
        ...v,
        [key]: v[key].includes(id)
          ? v[key].filter((k) => k !== id)
          : [...v[key], id],
      })),
  };
  return (
    <Context.Provider value={api}>
      <div className={compact ? "compact" : "experience"}>
        <Header />
        {failed && (
          <div className="alert">
            השמירה בדפדפן חסומה. הורידו גיבוי לפני היציאה.
          </div>
        )}
        <main>
          {compact ? (
            <Travel />
          ) : (
            <>
              <Hero />
              <Flights />
              {days.map((_, i) => (
                <Chapter d={i + 1} key={i} />
              ))}
              <FlightStage back />
            </>
          )}
          <Tastes />
          <TripMap />
          {!compact && <Lens />}
          <Budget />
          {!compact && <End />}
        </main>
        <footer>
          <span dir="ltr">Portugal, Here We Go!</span>
          <button onClick={() => show({ view: "credits" })}>
            מקורות וצילומים
          </button>
          <button onClick={() => show({ view: "files" })}>גיבוי וייבוא</button>
        </footer>
      </div>
      {panel && <PanelView />}
    </Context.Provider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
if (
  import.meta.env.PROD &&
  "serviceWorker" in navigator &&
  location.protocol.startsWith("http") &&
  !(window as any).__photos
)
  navigator.serviceWorker.register("./sw.js").catch(() => {});
