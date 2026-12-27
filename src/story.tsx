import { useState, useEffect, useRef } from "react";
import {
  Heart,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Plane,
  MapPin,
  Plus,
  PencilLine,
  CloudRain,
  Camera,
  Map as MapIcon,
  BookHeart,
  Star,
  Hotel,
  Utensils,
  Compass,
  TrainFront,
  Coffee,
  RotateCcw,
} from "lucide-react";
import { Photo, useTrip, Forecast, NavLink } from "./state";
import {
  dayInfo,
  pad,
  route,
  food,
  dishes,
  status,
  money,
  type Stop,
} from "./trip";
import { Europe, Ola, Stamp, Tram, Underline, Tiles, Souvenir } from "./art";
import { reduce } from "./motion";
function Countdown() {
  const { t } = useTrip(),
    [now, set] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => set(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const f = t.flights[0];
  const n = Math.ceil(
    (Date.parse(f.date + "T" + f.time + ":00+02:00") - now) / 1000,
  );
  if (n <= 0) return <div className="clock">המסע שלנו התחיל!</div>;
  return (
    <div
      className="clock"
      role="timer"
      aria-label="זמן עד ההמראה מנתב״ג"
      dir="ltr"
    >
      {[
        Math.floor(n / 86400),
        Math.floor(n / 3600) % 24,
        Math.floor(n / 60) % 60,
        n % 60,
      ].map((v, i) => (
        <div key={i}>
          <strong>{pad(v)}</strong>
          <span>{["ימים", "שעות", "דקות", "שניות"][i]}</span>
        </div>
      ))}
    </div>
  );
}
const heroPhotos = [
  ["cover", "Lisboa", "Portugal"],
  ["pena", "Palácio da Pena", "Sintra"],
  ["atlantic", "Cascais", "Portugal"],
];
export function Hero() {
  const { go } = useTrip(),
    [slide, show] = useState(0),
    x = useRef(0);
  const move = (inc: number) =>
    show((i) => (i + inc + heroPhotos.length) % heroPhotos.length);
  return (
    <section
      id="start"
      className="hero"
      data-nav="start"
      onTouchStart={(e) => (x.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - x.current;
        if (Math.abs(dx) > 85) move(dx < 0 ? 1 : -1);
      }}
    >
      <div className="cinema">
        <div className="camera">
          <Photo
            key={slide}
            name={heroPhotos[slide][0]}
            alt={
              ["חשמלית 28 ברחובות ליסבון", "ארמון פנה בערפל", "החוף בקשקאיש"][
                slide
              ]
            }
            eager
            className={"cover scene-" + slide}
          />
        </div>
      </div>
      <div className="shade" />
      <div className="grain" />
      <Stamp />
      <div className="hero-copy">
        <h1 dir="ltr" aria-label="Olá, Portugal!">
          <Ola />
          <span>Portugal!</span>
          <Underline />
        </h1>
        <h2>שחר ואלינה יוצאים להרפתקה</h2>
        <div className="hero-date" dir="ltr">
          18-23 February 2027
        </div>
        <p>
          שישה ימים. חמישה לילות.
          <br />
          המון קפה, אוכל טוב ורגעים שנרצה לזכור.
        </p>
        <Countdown />
      </div>
      <div className="hero-bottom">
        <div className="location" dir="ltr">
          <MapPin size={18} />
          <span>
            {
              ["Lisboa, Portugal", "Sintra, Portugal", "Cascais, Portugal"][
                slide
              ]
            }
          </span>
        </div>
        <button className="scroll-cue" onClick={() => go("flights")}>
          המסע שלנו מתחיל כאן
          <span>
            <ChevronDown size={23} />
          </span>
        </button>
        <div className="slides" dir="ltr">
          <button aria-label="התמונה הקודמת" onClick={() => move(-1)}>
            <ChevronLeft />
          </button>
          <div>
            {heroPhotos.map((f, i) => (
              <button
                key={f[0]}
                onClick={() => show(i)}
                aria-label={"תמונה " + (i + 1)}
                aria-pressed={i === slide}
              />
            ))}
          </div>
          <button aria-label="התמונה הבאה" onClick={() => move(1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
export function Flights() {
  const { t, open } = useTrip();
  return (
    <section className="departure" id="flights" data-nav="flights">
      <Tiles id="travelTiles" />
      <div className="center reveal">
        <div className="script" dir="ltr">
          Bon voyage!
        </div>
        <h2 className="heb">יוצאים לדרך</h2>
        <p>שני מטיילים · טיסות ישירות · חמישה לילות · {money(t.budget)} לזוג</p>
      </div>
      <div className="tickets">
        {t.flights.map((f, i) => (
          <button key={i} className="boarding" onClick={() => open("bookings")}>
            <div dir="ltr" className="ticket-top">
              <span>{f.airline}</span>
              <span>BOARDING PASS</span>
            </div>
            <div className="ticket-body">
              <div className="stub">
                <Plane />
                <div className="barcode" />
                <small>{i ? "חזור" : "הלוך"}</small>
              </div>
              <div className="grow">
                <div dir="ltr" className="codes">
                  {f.from}
                  <i />
                  <Plane />
                  <i />
                  {f.to}
                </div>
                <div dir="ltr" className="flex justify-between">
                  <b>{f.date.split("-").reverse().join(".")}</b>
                  <b>{f.time}</b>
                </div>
                <div className="flex justify-between ticket-note">
                  <span>
                    {f.booked ? "טיסה מאושרת" : "טיסה בתכנון"} {f.number}
                  </span>
                  <span>שעון {i ? "ליסבון" : "ישראל"}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
      <div className="hotel-line">
        <Hotel />
        <div>
          <b dir="auto">{t.hotel.name}</b>
          <p>
            {t.hotel.booked ? "הזמנה מאושרת" : "מלון מועדף · טרם אושרה הזמנה"}
          </p>
        </div>
        <button onClick={() => open("bookings")} className="pill">
          <PencilLine size={16} />
          עריכת פרטים
        </button>
      </div>
      <FlightStage />
    </section>
  );
}
export function FlightStage({ back = false }: { back?: boolean }) {
  return (
    <div className={"journey-stage " + (back ? "homeward" : "")}>
      <div className="flight-layer">
        <Europe back={back} />
        {!back && (
          <div className="touchdown">
            <Photo name="river" alt="ליסבון מהגובה" />
            <span className="script" dir="ltr">
              Olá, Lisboa!
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
export function Choices({ d }: { d: number }) {
  const { t, update } = useTrip();
  if (d !== 4 && d !== 5) return null;
  const opt =
    d === 5
      ? [
          ["sea", "ליד האוקיינוס"],
          ["city", "ליסבון בנחת"],
        ]
      : [
          ["pena", "ארמון פנה"],
          ["quinta", "רגליירה"],
          ["both", "שניהם"],
        ];
  return (
    <div className="switches">
      {opt.map(([k, n]) => (
        <button
          key={k}
          aria-pressed={(d === 5 ? t.branch : t.palace) === k}
          onClick={() => update(d === 5 ? { branch: k } : { palace: k })}
        >
          {n}
        </button>
      ))}
    </div>
  );
}
export const icons = [Compass, Utensils, Hotel, TrainFront, Coffee];
export function StopInfo({
  s,
  editable = true,
}: {
  s: Stop;
  editable?: boolean;
}) {
  const { t, open, toggle } = useTrip(),
    fav = t.favorites.includes(s.id),
    seen = t.visited.includes(s.id);
  return (
    <div className="stop-info">
      <div className="metadata">{status(t, s)}</div>
      {s.name && <h4 dir="auto">{s.name}</h4>}
      {s.address && <p dir="auto">{s.address}</p>}
      {s.hours && <p>{s.hours}</p>}
      {s.price && <p>{s.price}</p>}
      {s.url && (
        <a className="link" href={s.url} target="_blank" rel="noreferrer">
          שעות ומידע במקור
        </a>
      )}
      <div className="actions">
        {(s.address || s.lat != null) && <NavLink s={s} />}
        <button
          className="pill"
          aria-pressed={seen}
          onClick={() => toggle("visited", s.id)}
        >
          <Check size={17} />
          {seen ? "ביקרנו" : "סימון ביקור"}
        </button>
        <button
          className="circle"
          aria-pressed={fav}
          aria-label="שמירה במועדפים"
          onClick={() => toggle("favorites", s.id)}
        >
          <Heart size={18} fill={fav ? "currentColor" : "none"} />
        </button>
        {editable && (
          <button
            className="circle"
            aria-label="עריכת התחנה"
            onClick={() => open("edit", s)}
          >
            <PencilLine size={17} />
          </button>
        )}
      </div>
    </div>
  );
}
export function Timeline({ d, quick = false }: { d: number; quick?: boolean }) {
  const { t, open, toggle } = useTrip(),
    list = route(t, d);
  return (
    <div className="timeline">
      {list.map((s) => {
        const Icon = icons[s.category],
          seen = t.visited.includes(s.id);
        return (
          <div key={s.id} className={"stop " + (seen ? "seen" : "")}>
            <button
              className="pin"
              onClick={() => toggle("visited", s.id)}
              aria-label={"ביקרנו · " + s.title}
              aria-pressed={seen}
            >
              {seen ? <Check /> : <Icon />}
            </button>
            <button className="stop-name" onClick={() => open("detail", s)}>
              <small>
                {s.when} · {status(t, s)}
              </small>
              <strong>{s.title}</strong>
              {s.name && <span dir="auto">{s.name}</span>}
              {quick && (
                <>
                  {s.address && <span dir="auto">{s.address}</span>}
                  <span>{s.hours}</span>
                  <span>{s.price}</span>
                </>
              )}
            </button>
            {quick && (s.lat != null || s.address) && <NavLink s={s} small />}
            {quick ? (
              <button
                className="tiny"
                aria-label="עריכת תחנה"
                onClick={() => open("edit", s)}
              >
                <PencilLine />
              </button>
            ) : (
              <button
                className="tiny"
                aria-label={"שמירה במועדפים · " + s.title}
                aria-pressed={t.favorites.includes(s.id)}
                onClick={() => toggle("favorites", s.id)}
              >
                <Heart
                  fill={t.favorites.includes(s.id) ? "currentColor" : "none"}
                />
              </button>
            )}
          </div>
        );
      })}
      <div className="actions pt-5">
        <button onClick={() => open("edit", undefined, d)} className="pill">
          <Plus size={18} />
          הוספת תחנה
        </button>
        <button className="pill" onClick={() => open("map", undefined, d)}>
          <MapIcon size={17} />
          מפת היום
        </button>
        <button
          aria-label="הערות ליום"
          className="circle"
          onClick={() => open("notes", undefined, d)}
        >
          <BookHeart size={19} />
        </button>
      </div>
    </div>
  );
}
export function Rain({ d }: { d: number }) {
  const { t } = useTrip();
  return (
    <details className="rain">
      <summary>
        <CloudRain size={20} />
        ואם ירד גשם?
        <ChevronDown size={17} />
      </summary>
      <p>{dayInfo(t, d).rain}</p>
      <Forecast d={d} />
    </details>
  );
}
export function Chapter({ d }: { d: number }) {
  const { t } = useTrip(),
    info = dayInfo(t, d);
  return (
    <section
      className={"chapter scene d" + d}
      id={"day" + d}
      data-day={d}
      data-nav="days"
      style={
        {
          "--accent": info.color,
          backgroundColor: info.bg,
        } as React.CSSProperties
      }
    >
      <div className="chapter-photo">
        <div className="mask reveal">
          {d === 5 ? (
            <>
              {["atlantic", "roofs"].map((src) => (
                <Photo
                  key={src}
                  name={src}
                  className={
                    "landscape flow-scene " +
                    (info.image === src ? "visible-flow" : "")
                  }
                  alt={info.image === src ? info.city : ""}
                />
              ))}
            </>
          ) : (
            <Photo name={info.image} alt={info.city} className="landscape" />
          )}
          {d === 3 && (
            <svg className="steam" viewBox="0 0 100 100">
              {[25, 45, 65].map((x) => (
                <path
                  key={x}
                  d={"M" + x + " 95q-18 -19 0 -42t0 -44"}
                  fill="none"
                  stroke="white"
                  strokeWidth="4"
                />
              ))}
            </svg>
          )}
          {d === 4 && (
            <>
              <Photo name="mist" className="mist" />
              <div className="fog" />
            </>
          )}
          <span className="photo-loc" dir="ltr">
            <MapPin size={16} />
            {info.place}, Portugal
          </span>
        </div>
        <figure className="polaroid reveal" key={info.print}>
          <Photo name={info.print} alt={info.place} />
          <figcaption>{info.place} ♡</figcaption>
        </figure>
      </div>
      <div className="chapter-content">
        <div className="reveal">
          <div className="eyebrow">
            <span>יום {pad(d)}</span>
            {info.day} · {17 + d}.2.2027
          </div>
          <h2 className="title" dir="ltr">
            {info.en}
          </h2>
          <h3>{info.he}</h3>
          <p className="intro">{info.intro}</p>
        </div>
        <Choices d={d} />
        {d === 5 && (
          <div className="flow-summary" key={info.city}>
            <Photo name={info.image} />
            <MapPin size={17} />
            {info.city} · {route(t, d).length} תחנות
          </div>
        )}
        {d === 4 && <small>לשני האתרים בוחרים שעת כניסה מראש.</small>}
        <Timeline d={d} />
        <Rain d={d} />
        {(d === 2 || d === 3) && (
          <div className="strip reveal">
            {(d === 2
              ? [
                  ["street", "מרפסות אלפמה"],
                  ["inside", "נסיעה בחשמלית"],
                  ["tram", "חשמלית 28"],
                ]
              : [
                  ["bakery", "פסטל דה נאטה"],
                  ["cafe", "הקונדיטוריה בבלם"],
                  ["monastery", "המנזר בבלם"],
                ]
            ).map(([img, caption], i) => (
              <Photo
                name={img}
                key={img}
                alt={caption}
                className={"strip-shot shot" + i}
              />
            ))}
          </div>
        )}
      </div>
      {d === 2 && (
        <div className="rails">
          <Tram />
        </div>
      )}
    </section>
  );
}
export function Tastes() {
  const { t, toggle, update } = useTrip(),
    row = useRef<HTMLDivElement>(null);
  const count = dishes.filter((s) => t.visited.includes(s.id)).length;
  function select(i: number) {
    const el = row.current!,
      section = el.closest(".food-track")!;
    if (section.clientHeight > innerHeight * 1.4 && !reduce()) {
      const p = Math.min(
        1,
        ((el.children[0].clientWidth + 28) * i) /
          (el.scrollWidth - el.clientWidth),
      );
      const y =
        section.getBoundingClientRect().top +
        scrollY +
        p * (section.clientHeight - innerHeight);
      if (window.smooth) window.smooth.scrollTo(y);
      else scrollTo({ top: y, behavior: "smooth" });
    } else
      (el.children[i] as HTMLElement).scrollIntoView({
        inline: "start",
        block: "nearest",
        behavior: reduce() ? "instant" : "smooth",
      });
  }
  return (
    <section id="food" className="food-track" data-nav="food">
      <Tiles id="tasteTiles" />
      <div className="food-inner">
        <div className="food-head">
          <div>
            <h2 className="title" dir="ltr">
              Love at First Bite
            </h2>
            <h3>הדברים שאסור לנו לחזור בלי לטעום</h3>
          </div>
          <div className="taste-meter">
            <span>טעמנו {count} מתוך 8</span>
            <div>
              {dishes.map((s, i) => (
                <button
                  key={s.id}
                  aria-label={s.title}
                  className={t.visited.includes(s.id) ? "done" : ""}
                  onClick={() => select(i)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="dishes-clip">
          <div className="dishes" ref={row}>
            {dishes.map((s, i) => {
              const tasted = t.visited.includes(s.id),
                like = t.favorites.includes(s.id);
              return (
                <article
                  key={s.id}
                  onFocus={(e) => {
                    if (e.target.matches(":focus-visible")) select(i);
                  }}
                >
                  <div className={"dish-image dish-" + i}>
                    <Photo name={s.photo} alt={s.title} />
                    <span>{s.price}</span>
                  </div>
                  <h3 dir="ltr">{s.title}</h3>
                  <p>{food[i].description}</p>
                  <div className="restaurant">
                    <NavLink s={s} small />
                    <a target="_blank" rel="noreferrer" href={s.url} dir="ltr">
                      {s.name}
                    </a>
                  </div>
                  <div className="actions">
                    <button
                      onClick={() => toggle("favorites", s.id)}
                      aria-pressed={like}
                      className="pill"
                    >
                      <Heart size={16} fill={like ? "currentColor" : "none"} />
                      {like ? "ברשימה שלנו" : "בא לי לטעום"}
                    </button>
                    <button
                      onClick={() => toggle("visited", s.id)}
                      className="pill"
                      aria-pressed={tasted}
                    >
                      <Check size={16} />
                      טעמנו
                    </button>
                  </div>
                  <div className="stars" dir="ltr">
                    {tasted &&
                      [1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          onClick={() =>
                            update({ ratings: { ...t.ratings, [s.id]: n } })
                          }
                          aria-label={"דירוג " + n + " מתוך 5"}
                        >
                          <Star
                            size={21}
                            fill={
                              t.ratings[s.id] >= n ? "currentColor" : "none"
                            }
                          />
                        </button>
                      ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
export function Lens({ quick = false }: { quick?: boolean }) {
  const { t, toggle, active, today } = useTrip(),
    [sel, choose] = useState(today >= 1 && today <= 6 ? today : 1),
    d = quick ? active : sel || active;
  const info = dayInfo(t, d);
  return (
    <section
      id="lens"
      className={"lens " + (quick ? "quick" : "")}
      data-nav="lens"
    >
      <div className="lens-caption">
        <Camera size={30} />
        <h2 className="title" dir="ltr">
          Through Our Lens
        </h2>
        <h3>רגעים קטנים שנרצה לזכור</h3>
        <p>
          שתי מצלמות DSLR ו־GoPro אחת. נצלם כמה שניות, נחזיר את המצלמה לתיק
          ונמשיך לטייל.
        </p>
        {!quick && (
          <div className="tabs">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <button key={n} aria-pressed={d === n} onClick={() => choose(n)}>
                {pad(n)}
              </button>
            ))}
          </div>
        )}
        <h4>
          יום {info.day} · {info.city}
        </h4>
        {info.shots.map((str, i) => {
          const key = info.place + i;
          return (
            <label className="checkline" key={key}>
              <input
                type="checkbox"
                checked={t.shots.includes(key)}
                onChange={() => toggle("shots", key)}
              />
              {str}
            </label>
          );
        })}
      </div>
      {!quick && (
        <div className="prints" key={d}>
          {[info.print, info.image].map((name, i) => (
            <figure className="polaroid" key={name}>
              <Photo name={name} />
              <figcaption>{i ? info.place : "18–23.02.27"}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
export function End() {
  const { go, t } = useTrip();
  return (
    <section className="end scene" data-nav="end">
      {["roofs", "mobile", "food0", dayInfo(t, 5).image, "pena", "luzia"].map(
        (name, i) => (
          <figure className={"polaroid reveal pol" + i} key={name + i}>
            <Photo name={name} />
          </figure>
        ),
      )}
      <Souvenir />
      <Stamp small />
      <div className="end-copy reveal">
        <h2 className="title" dir="ltr">
          Collect moments,
          <br />
          <em>not things.</em>
        </h2>
        <p>
          שישה ימים בפורטוגל.
          <br />
          ועוד זיכרון אחד שהוא רק שלנו.
        </p>
        <b>שחר ואלינה</b>
        <span>
          פברואר 2027 <Heart size={17} color="#d96c4a" fill="#d96c4a" />
        </span>
        <button onClick={() => go("start")} className="pill primary">
          <RotateCcw size={18} />
          בואי נתחיל את המסע מחדש
        </button>
      </div>
    </section>
  );
}
