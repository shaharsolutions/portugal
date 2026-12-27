import { useEffect, useRef, useState } from "react";
import {
  X,
  Check,
  Heart,
  Plane,
  Briefcase,
  Download,
  NotebookPen,
  Trash2,
  Clock,
  Plus,
  FileUp,
  Camera,
  Settings,
  MapIcon,
  Utensils,
  Wallet,
  CalendarDays,
  Compass,
} from "lucide-react";
import { useTrip, parseBackup, id, Photo, type View } from "./state";
import {
  dayInfo,
  days,
  route,
  categories,
  blank,
  photosFor,
  dishes,
  pad,
  type Stop,
} from "./trip";
import { TripMap } from "./Map";
import { Timeline, Choices, Rain, StopInfo } from "./story";
import credits from "./credits.json";
export function Bookings() {
  const { t, update, close } = useTrip(),
    [flights, set] = useState(t.flights),
    [hotel, change] = useState(t.hotel);
  return (
    <form
      className="form-grid"
      onSubmit={(e) => {
        e.preventDefault();
        if ((hotel.lat == null) !== (hotel.lng == null)) {
          alert("למיקום במפה צריך להזין את שתי הקואורדינטות.");
          return;
        }
        update({ hotel, flights });
        close();
      }}
    >
      {flights.map((f, i) => {
        function patch(p: Partial<typeof f>) {
          set(flights.map((v, j) => (i === j ? { ...v, ...p } : v)));
        }
        return (
          <fieldset key={i}>
            <legend>
              <Plane size={19} />
              {i ? "חזרה לישראל · שעון ליסבון" : "הלוך לליסבון · שעון ישראל"}
            </legend>
            <label>
              חברת תעופה
              <input
                required
                value={f.airline}
                onChange={(e) => patch({ airline: e.target.value })}
              />
            </label>
            <label>
              מספר טיסה
              <input
                dir="ltr"
                value={f.number}
                onChange={(e) => patch({ number: e.target.value })}
              />
            </label>
            <label>
              תאריך
              <input
                required
                type="date"
                value={f.date}
                onChange={(e) => patch({ date: e.target.value })}
              />
            </label>
            <label>
              שעת המראה
              <input
                required
                type="time"
                value={f.time}
                onChange={(e) => patch({ time: e.target.value })}
              />
            </label>
            <label className="checkline wide">
              <input
                type="checkbox"
                checked={f.booked}
                onChange={(e) => patch({ booked: e.target.checked })}
              />
              הטיסה מאושרת
            </label>
          </fieldset>
        );
      })}
      <fieldset>
        <legend>לינה</legend>
        <label className="wide">
          שם המלון
          <input
            dir="auto"
            required
            value={hotel.name}
            onChange={(e) =>
              change({
                ...hotel,
                name: e.target.value,
                ...(hotel.name === "Lisboa Pessoa Hotel"
                  ? {
                      address: "",
                      booked: false,
                      url: "",
                      lat: null,
                      lng: null,
                      hours: "",
                    }
                  : {}),
              })
            }
          />
        </label>
        <label className="wide">
          כתובת
          <input
            dir="auto"
            value={hotel.address}
            onChange={(e) =>
              change({
                ...hotel,
                address: e.target.value,
                lat: null,
                lng: null,
              })
            }
          />
        </label>
        <label className="wide">
          שעות כניסה ויציאה
          <input
            value={hotel.hours}
            onChange={(e) => change({ ...hotel, hours: e.target.value })}
          />
        </label>
        <Coords value={hotel} change={(p) => change({ ...hotel, ...p })} />
        <label className="checkline wide">
          <input
            type="checkbox"
            checked={hotel.booked}
            onChange={(e) => change({ ...hotel, booked: e.target.checked })}
          />
          הזמנת המלון אושרה
        </label>
      </fieldset>
      <small>
        הספירה לאחור מתעדכנת לפי ההמראה מישראל. ימי המסלול נשארים בתאריכים 18 עד
        23 בפברואר.
      </small>
      <button className="primary pill">שמירת הפרטים</button>
    </form>
  );
}
function Coords({
  value,
  change,
}: {
  value: Pick<Stop, "lat" | "lng">;
  change: (p: Partial<Pick<Stop, "lat" | "lng">>) => void;
}) {
  return (
    <>
      <small className="wide">
        המיקום במפה דורש שתי קואורדינטות. לניווט ב־Google Maps מספיקה כתובת.
      </small>
      {(["lat", "lng"] as const).map((k, i) => (
        <label key={k}>
          {i ? "קו אורך" : "קו רוחב"}
          <input
            type="number"
            step="any"
            min={i ? -180 : -90}
            max={i ? 180 : 90}
            dir="ltr"
            value={value[k] ?? ""}
            onChange={(e) =>
              change({ [k]: e.target.value ? +e.target.value : null })
            }
          />
        </label>
      ))}
    </>
  );
}
function Edit({ stop, day }: { stop?: Stop; day: number }) {
  const { t, update, close, open } = useTrip(),
    [s, set] = useState<Stop>(
      stop || {
        ...blank,
        id: id(),
        d: day,
        when: "במהלך היום",
        branch: day === 5 ? t.branch : "",
      },
    );
  function patch(p: Partial<Stop>) {
    set({ ...s, ...p });
  }
  const linked = s.ref === "hotel" || s.ref === "flight";
  return (
    <form
      className="form-grid"
      onSubmit={(e) => {
        e.preventDefault();
        if ((s.lat == null) !== (s.lng == null)) {
          alert("הזינו גם קו אורך וגם קו רוחב.");
          return;
        }
        if (!s.title.trim()) return;
        const list = t.stops.slice();
        if (stop) list[list.findIndex((v) => v.id === stop.id)] = s;
        else {
          const last = list.findLastIndex(
            (v) =>
              v.d === day &&
              (!v.branch || v.branch === s.branch) &&
              v.ref !== "flight",
          );
          list.splice(last < 0 ? list.length : last + 1, 0, s);
        }
        update({ stops: list });
        close();
      }}
    >
      <fieldset>
        <legend>
          יום {pad(day)} · {dayInfo(t, day).city}
        </legend>
        <label className="wide">
          מה עושים?
          <input
            required
            pattern=".*\S.*"
            value={s.title}
            onChange={(e) => patch({ title: e.target.value })}
          />
        </label>
        <label>
          מתי?
          <input
            disabled={s.ref === "flight"}
            required
            value={s.when}
            onChange={(e) => patch({ when: e.target.value })}
          />
        </label>
        <label>
          קטגוריה
          <select
            value={s.category}
            onChange={(e) => patch({ category: +e.target.value })}
          >
            {categories.map((c, i) => (
              <option value={i} key={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        {linked ? (
          <button
            type="button"
            className="link wide"
            onClick={() => open("bookings")}
          >
            עדכון פרטי טיסות ומלון
          </button>
        ) : (
          <>
            <label className="wide">
              שם המקום
              <input
                dir="auto"
                value={s.name}
                onChange={(e) => patch({ name: e.target.value })}
              />
            </label>
            <label className="wide">
              כתובת
              <input
                dir="auto"
                value={s.address}
                onChange={(e) =>
                  patch({ address: e.target.value, lat: null, lng: null })
                }
              />
            </label>
            <label className="wide">
              שעות ופרטים נוספים
              <textarea
                value={s.hours}
                onChange={(e) => patch({ hours: e.target.value })}
              />
            </label>
            <label>
              מחיר
              <input
                value={s.price}
                onChange={(e) => patch({ price: e.target.value })}
              />
            </label>
            <label>
              קישור למקור
              <input
                dir="ltr"
                type="url"
                pattern="https://.*"
                placeholder="https://"
                value={s.url}
                onChange={(e) => patch({ url: e.target.value })}
              />
            </label>
            <Coords value={s} change={patch} />
            <label className="checkline wide">
              <input
                type="checkbox"
                checked={s.optional}
                onChange={(e) => patch({ optional: e.target.checked })}
              />
              פעילות אופציונלית
            </label>
          </>
        )}
      </fieldset>
      <div className="actions">
        <button className="pill primary">
          <Check size={17} />
          שמירת תחנה
        </button>
        {stop && (
          <button
            type="button"
            className="pill danger"
            onClick={() => {
              if (confirm("למחוק את התחנה הזאת מהמסלול?")) {
                update({
                  stops: t.stops.filter((v) => v.id !== s.id),
                  visited: t.visited.filter((v) => v !== s.id),
                  favorites: t.favorites.filter((v) => v !== s.id),
                });
                close();
              }
            }}
          >
            <Trash2 size={16} />
            מחיקה
          </button>
        )}
      </div>
    </form>
  );
}
function Files() {
  const { t, update, close } = useTrip(),
    [msg, set] = useState("");
  function save() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download =
      "Lisboa-2027-" + new Date().toISOString().slice(0, 10) + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2500);
  }
  return (
    <div className="form-grid">
      <h4>היומן נשמר בדפדפן הזה</h4>
      <p>
        כדי להעביר את המסלול, הסימונים וההוצאות למכשיר נוסף, הורידו עותק ופתחו
        אותו שם דרך ייבוא. אין סנכרון בין המכשירים.
      </p>
      <button className="pill primary" onClick={save}>
        <Download size={18} />
        הורדת גיבוי JSON
      </button>
      <label className="pill file">
        <FileUp size={18} />
        ייבוא גיבוי
        <input
          type="file"
          accept=".json,application/json"
          onChange={async (e) => {
            const el = e.target,
              f = el.files?.[0];
            if (!f) return;
            try {
              if (f.size > 4000000) throw Error();
              const data = parseBackup(await f.text());
              if (
                confirm("הייבוא יחליף את הנתונים ששמורים במכשיר הזה. להמשיך?")
              ) {
                update(data);
                close();
              }
            } catch {
              set("לא ניתן לייבא את הקובץ. בחרו גיבוי JSON תקין של היומן.");
            }
            el.value = "";
          }}
        />
      </label>
      <p role="alert">{msg}</p>
      <h4>שמירה למסך הבית</h4>
      <p>
        באתר מאובטח פותחים את תפריט השיתוף בספארי או את התפריט בכרום ובוחרים
        בהוספה למסך הבית. אחרי טעינה ראשונה אפשר לפתוח שוב את המסלול והתמונות גם
        בלי רשת. למפה המפורטת, לניווט ולתחזית נדרש אינטרנט.
      </p>
    </div>
  );
}
function Pack() {
  const { t, update, toggle } = useTrip();
  return (
    <>
      <h4>
        ארזנו {t.packed.length} מתוך {t.items.length}
      </h4>
      {t.items.map((item) => (
        <div key={item} className="flex items-center gap-2">
          <label className="checkline grow">
            <input
              type="checkbox"
              checked={t.packed.includes(item)}
              onChange={() => toggle("packed", item)}
            />
            {item}
          </label>
          <button
            className="tiny"
            aria-label={"הסרה · " + item}
            onClick={() =>
              update({
                items: t.items.filter((s) => s !== item),
                packed: t.packed.filter((s) => s !== item),
              })
            }
          >
            <X />
          </button>
        </div>
      ))}
      <form
        className="actions mt-5"
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget,
            i = String(new FormData(form).get("item")).trim();
          if (i && !t.items.includes(i)) {
            update({ items: [...t.items, i] });
            form.reset();
          }
        }}
      >
        <input
          required
          name="item"
          placeholder="עוד משהו למזוודה"
          maxLength={100}
        />
        <button className="circle primary" aria-label="הוספת פריט">
          <Plus />
        </button>
      </form>
    </>
  );
}
function Notes({ day }: { day: number }) {
  const { t, update } = useTrip(),
    [d, set] = useState(day);
  return (
    <div className="form-grid">
      <select
        value={d}
        aria-label="יום להערה"
        onChange={(e) => set(+e.target.value)}
      >
        <option value="0">כל הטיול</option>
        {days.map((v, i) => (
          <option key={i} value={i + 1}>
            יום {v.day} · {17 + i + 1}.2
          </option>
        ))}
      </select>
      <textarea
        maxLength={15000}
        aria-label="הערה"
        rows={10}
        value={t.notes[d] || ""}
        onChange={(e) => update({ notes: { ...t.notes, [d]: e.target.value } })}
        placeholder="שם של מסעדה, רגע קטן או משהו שנרצה לזכור…"
      />
      <small>ההערות נשמרות אוטומטית בדפדפן הזה.</small>
    </div>
  );
}
function Favorites() {
  const { t, open, toggle } = useTrip();
  return (
    <>
      {!t.favorites.length && (
        <p>לחיצה על הלב ליד תחנה במסלול או מנה בגלריה תוסיף אותה לכאן.</p>
      )}
      {[...t.stops, ...dishes]
        .filter((s) => t.favorites.includes(s.id))
        .map((s) => (
          <div className="transaction" key={s.id}>
            <button
              onClick={() =>
                open("detail", route(t).find((v) => v.id === s.id) || s)
              }
            >
              <small>יום {pad(s.d)}</small>
              {s.title}
            </button>
            <button
              className="tiny"
              aria-label="הסרה מהמועדפים"
              onClick={() => toggle("favorites", s.id)}
            >
              <Heart fill="#d96c4a" />
            </button>
          </div>
        ))}
    </>
  );
}
function Credits() {
  return (
    <div className="credits">
      <p>
        צילומי המקומות והאוכל הם להמחשה. צילומי המנות אינם בהכרח מהמסעדות
        המומלצות. התמונות הומרו ל־WebP, הותאמו בגודל ונחתכות לפי המסך. לכל צילום
        נשמר הרישיון המקורי שלו.
      </p>
      {Object.entries(credits).map(([k, c]) => (
        <div className="credit" key={k}>
          <Photo name={k} />
          <div>
            <a href={c.src} target="_blank" rel="noreferrer" dir="auto">
              {c.by} · {c.title}
            </a>
            <a
              className="link"
              href={c.license}
              target="_blank"
              rel="noreferrer"
              dir="ltr"
            >
              {c.license.replace(
                "https://creativecommons.org/licenses/",
                "CC ",
              )}
            </a>
          </div>
        </div>
      ))}
      <h4>מידע נוסף</h4>
      {[
        "https://carris.pt/en/discover/new-rates-for-2027/",
        "https://www.cp.pt/info/documents/d/cp/precos-comboios-urbanos-lisboa-2",
        "https://servicos.infraestruturasdeportugal.pt/obras-linha-cascais",
        "https://pasteisdebelem.pt/en/contact/",
        "https://www.lovelylisbonner.com/onde-comer-bifanas-em-lisboa/",
        "https://tabernadabaixa.mdig.pt/",
        "https://lojascomhistoria.pt/lojas/bonjardim",
        "https://lojascomhistoria.pt/lojas/a-ginjinha",
        "https://piriquita.pt/pages/as-nossas-lojas",
      ].map((url, i) => (
        <p key={url}>
          <a href={url} className="link" target="_blank" rel="noreferrer">
            {
              [
                "תעריפי חשמלית",
                "תעריפי רכבות",
                "עבודות בקו לקשקאיש",
                "Pastéis de Belém",
                "As Bifanas do Afonso",
                "Taberna da Baixa",
                "Bonjardim",
                "A Ginjinha",
                "Piriquita",
              ][i]
            }
          </a>
        </p>
      ))}
    </div>
  );
}
export const links = [
  ["start", "פתיחה", Compass],
  ["flights", "טיסות ולינה", Plane],
  ["days", "המסלול שלנו", CalendarDays],
  ["food", "מה אוכלים?", Utensils],
  ["map", "מפה", MapIcon],
  ["lens", "צילום", Camera],
  ["budget", "תקציב", Wallet],
] as const;
const extras = [
  ["today", "מה עושים היום?", Clock],
  ["bookings", "עריכת טיסות ומלון", Plane],
  ["favorites", "מועדפים", Heart],
  ["pack", "רשימת ציוד", Briefcase],
  ["notes", "הערות אישיות", NotebookPen],
  ["files", "גיבוי וייבוא", Settings],
  ["credits", "מקורות וצילומים", Camera],
] as const;
function Menu() {
  const { go, open, mode, compact } = useTrip();
  return (
    <div className="menu-list">
      <button onClick={mode}>
        <Compass />
        {compact ? "מצב חוויה" : "מצב טיול"}
      </button>
      {links.map(([k, v, Icon]) => (
        <button key={k} onClick={() => (k === "days" ? open("days") : go(k))}>
          <Icon />
          {v}
        </button>
      ))}
      {extras.map(([k, v, Icon]) => (
        <button key={k} onClick={() => open(k)}>
          <Icon />
          {v}
        </button>
      ))}
    </div>
  );
}
const titles: Record<View, string> = {
  menu: "הטיול שלנו",
  bookings: "טיסות ומלון",
  notes: "הערות אישיות",
  favorites: "המועדפים שלנו",
  pack: "מה אורזים?",
  files: "גיבוי וייבוא",
  edit: "תחנה במסלול",
  credits: "מקורות וצילומים",
  today: "מה עושים היום?",
  detail: "פרטי התחנה",
  days: "לאיזה יום קופצים?",
  map: "מפת היום",
};
export function PanelView() {
  const { panel, close, go, today, t, active } = useTrip(),
    ref = useRef<HTMLDialogElement>(null);
  const view = panel!.view,
    s = panel!.stop,
    d = panel!.day ?? active;
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    window.smooth?.stop();
    document.body.classList.add("locked");
    return () => {
      el.close();
      window.smooth?.start();
      document.body.classList.remove("locked");
    };
  }, []);
  useEffect(() => {
    ref.current!.scrollTop = 0;
  }, [view]);
  return (
    <dialog
      className={"panel " + view}
      ref={ref}
      data-lenis-prevent=""
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) {
          const r = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            close();
        }
      }}
    >
      <div className="panel-head">
        <h2>{titles[view]}</h2>
        <button className="circle" aria-label="סגירה" onClick={close}>
          <X size={21} />
        </button>
      </div>
      <div className="panel-body">
        {view === "menu" && <Menu />}
        {view === "files" && <Files />}
        {view === "pack" && <Pack />}
        {view === "favorites" && <Favorites />}
        {view === "credits" && <Credits />}
        {view === "notes" && <Notes day={panel!.day || 0} />}
        {view === "bookings" && <Bookings />}
        {view === "detail" && s && (
          <>
            {photosFor(s) && (
              <Photo name={photosFor(s)} className="detail-shot" />
            )}
            <h3>{s.title}</h3>
            <p>{s.when}</p>
            <StopInfo s={s} editable={!s.id.startsWith("dish")} />
          </>
        )}
        {view === "edit" && <Edit stop={s} day={s?.d || d} />}
        {view === "map" && <TripMap day={d} />}
        {view === "today" && (
          <>
            {today >= 1 && today <= 6 ? (
              <>
                <h3>
                  יום {pad(today)} · {dayInfo(t, today).city}
                </h3>
                <Choices d={today} />
                <Timeline d={today} quick />
                <Rain d={today} />
              </>
            ) : (
              <p>
                {today < 1
                  ? "ניפגש בליסבון ב־18 בפברואר 2027. בזמן הטיול יוצג כאן המסלול לפי התאריך המקומי בליסבון."
                  : "הטיול הסתיים. לאיזה יום תרצו לחזור?"}
              </p>
            )}
          </>
        )}
        {(view === "days" || (view === "today" && (today < 1 || today > 6))) &&
          days.map((_, i) => (
            <button
              className="day-link"
              key={i}
              onClick={() => go("day" + (i + 1))}
            >
              <Photo name={dayInfo(t, i + 1).image} />
              <div>
                <small>
                  יום {pad(i + 1)} · {18 + i}.2
                </small>
                <strong>{dayInfo(t, i + 1).city}</strong>
              </div>
            </button>
          ))}
      </div>
    </dialog>
  );
}
