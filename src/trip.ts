import sights from "./sights.json";
import food from "./food.json";
export { food, sights };
export const days = [
  {
    en: "Bem-vindos a Lisboa",
    he: "נחתנו. עכשיו אפשר להוריד הילוך.",
    city: "ליסבון",
    place: "Lisboa",
    day: "חמישי",
    image: "sunset",
    print: "night",
    color: "#a4452e",
    bg: "#faeee1",
    intro:
      "אחרי טיסת הלילה נשאיר את המזוודות במלון. אם יש כוח, נרד עד הנהר. כשהאורות יידלקו נחפש שולחן קטן לשניים.",
    rain: "נשב ליד החלון בבית קפה בשיאדו, נחזור למלון למנוחה ונצא לארוחת ערב קרובה.",
    shots: [
      "שתי כוסות קפה של בוקר אחרי הנחיתה",
      "הליכה משותפת לכיוון הנהר · GoPro, שש שניות",
      "שקיעה מעל גגות העיר",
    ],
  },
  {
    en: "Getting Lost in Lisbon",
    he: "ללכת לאיבוד זה חלק מהתכנון.",
    city: "אלפמה ושיאדו",
    place: "Alfama",
    day: "שישי",
    image: "mobile",
    print: "luzia",
    color: "#1746a2",
    bg: "#edf3f6",
    intro:
      "עולים על החשמלית, יורדים מול הגגות של אלפמה ומשם נותנים לסמטאות לבחור בשבילנו. קבענו רק דבר אחד, לעצור כשמשהו מריח טוב.",
    rain: "נעלה על קו 28 אם הוא פועל ונחכה שהגשם יירגע בין חנויות הספרים ובתי הקפה של שיאדו.",
    shots: [
      "חשמלית צהובה עוברת בין הבתים",
      "שנינו בהשתקפות של חלון ראווה",
      "שמונה שניות של נסיעה מתוך החשמלית · GoPro",
      "האריחים והנהר בתצפית סנטה לוזיה",
    ],
  },
  {
    en: "A Taste of Portugal",
    he: "היום סופרים מאפים, לא קלוריות.",
    city: "בלם ואלקנטרה",
    place: "Belém",
    day: "שבת",
    image: "coffee",
    print: "belem",
    color: "#975414",
    bg: "#fcf0d9",
    intro:
      "שני מאפים חמים וקצת קינמון על האצבעות. בין ביס לביס יש לנו מנזר, מגדל וטיול על הטז׳ו. בערב נחליט אם מתחשק לנו פאדו.",
    rain: "נחליף את ההליכה לאורך המים בעוד סיבוב במנזר ובחנויות המקורות של LX Factory.",
    shots: [
      "שוברים פסטל דה נאטה לשניים · GoPro, חמש שניות",
      "משחקי אור בין הקשתות במנזר",
      "מגדל בלם מהטיילת",
    ],
  },
  {
    en: "Once Upon a Time in Sintra",
    he: "קצת קסם באמצע הטיול.",
    city: "סינטרה",
    place: "Sintra",
    day: "ראשון",
    image: "pena",
    print: "quinta",
    color: "#346251",
    bg: "#e5eee4",
    intro:
      "רכבת, חלון ויער שנכנס לאט לפריים. נבחר ארמון לפי החשק ונשאיר זמן לשיטוט בעיירה ולמאפה שקדים לפני שחוזרים.",
    rain: "אם הראות נמוכה, נסתפק בביקור פנימי אחד ובקפה בעיירה. לפני הנסיעה נבדוק אם הגנים פתוחים.",
    shots: [
      "הנוף מתחלף בחלון הרכבת · GoPro, עשר שניות",
      "שביל שנעלם בתוך היער",
      "דיוקן של כל אחד מאיתנו בחלון אבן",
    ],
  },
  {
    en: "Go With the Flow",
    he: "היום עושים בדיוק מה שמתחשק לנו.",
    city: "קשקאיש",
    place: "Cascais",
    day: "שני",
    image: "atlantic",
    print: "evening",
    color: "#007683",
    bg: "#e2f1f0",
    intro:
      "ניקח את הרכבת לאורך המים, נלך עד שנשמע את הגלים נשברים בסלעים, ואז נמצא מקום לצהריים שיימשכו עד הקפה.",
    rain: "אם יש רוח או גשם, אפשר לבחור ביום הרגוע בליסבון ולהתחיל בספא.",
    shots: [
      "טיימר וצילום זוגי מול האוקיינוס",
      "גל נשבר על המצוק · GoPro, שמונה שניות",
      "קפה אחרון עם האופק ברקע",
    ],
  },
  {
    en: "Até Já, Lisboa",
    he: "עוד קפה אחד לפני שחוזרים.",
    city: "ליסבון ותל אביב",
    place: "Até já!",
    day: "שלישי",
    image: "river",
    print: "street",
    color: "#735387",
    bg: "#f3ebee",
    intro:
      "נחזור למקום שהכי אהבנו. אולי זו תהיה סמטה קטנה ואולי פשוט השולחן ההוא ליד החלון. מקום במזוודה נשמור לקופסת מאפים.",
    rain: "נבחר בית קפה ליד המלון, נקנה מזכרות תחת קורת גג ונצא מוקדם לשדה.",
    shots: [
      "ארוחת בוקר אחרונה מלמעלה",
      "גלויה בכתב יד של שנינו",
      "פרידה דרך חלון המטוס · GoPro, חמש שניות",
    ],
  },
];
export const cityDay = {
  ...days[4],
  city: "ליסבון בנחת",
  place: "Chiado",
  image: "roofs",
  print: "timeout",
  color: "#a74639",
  bg: "#fae8df",
  intro:
    "נתעורר בלי שעון, נתחיל בספא ונצא לשיאדו. נחלוק כמה מנות בשוק ונשמור את הערב לדייט האחרון שלנו בעיר.",
  rain: "נשארים עוד שעה בספא ומשאירים את אחר הצהריים לגלריות ולשוק המקורה.",
  shots: [
    "אור הבוקר בחלון המלון",
    "שתי מנות במרכז השולחן",
    "רחוב מואר בדרך לדייט · GoPro, שש שניות",
  ],
};
export const categories = ["אתר", "אוכל", "לינה", "תחבורה", "זמן חופשי"];
export const costs = [
  "טיסות",
  "מלון",
  "ביטוח",
  "אוכל ומסעדות",
  "תחבורה",
  "אטרקציות",
  "קניות",
  "הוצאות בלתי צפויות",
];
export const packing = [
  "דרכונים בתוקף",
  "כרטיסי טיסה ואישור לינה",
  "ביטוח נסיעות",
  "כרטיס אשראי ואירו",
  "טלפון, מטענים וסוללה ניידת",
  "נעלי הליכה נוחות",
  "מעילים ומטרייה קטנה",
  "שתי מצלמות DSLR ועדשות",
  "GoPro ותושבת",
  "כרטיסי זיכרון וסוללות",
  "תרופות אישיות וכלי רחצה",
];
export interface Stop {
  id: string;
  d: number;
  ref: string;
  title: string;
  when: string;
  category: number;
  optional: boolean;
  address: string;
  lat: number | null;
  lng: number | null;
  hours: string;
  price: string;
  url: string;
  name: string;
  photo: string;
  branch: string;
}
export const blank: Stop = {
  id: "",
  d: 1,
  ref: "",
  title: "",
  when: "",
  category: 0,
  optional: false,
  address: "",
  lat: null,
  lng: null,
  hours: "",
  price: "",
  url: "",
  name: "",
  photo: "",
  branch: "",
};
export const dishes = food.map((f, i) => ({
  ...blank,
  ...f,
  id: "dish" + i,
  ref: "dish" + i,
  category: 1,
  photo: "food" + i,
  optional: true,
  title: f.name,
  name: f.place,
  d: [3, 2, 1, 2, 1, 1, 4, 4][i],
}));
const stops: Stop[] = [];
function stop(
  d: number,
  when: string,
  title: string,
  ref = "",
  category = 0,
  optional = false,
  branch = "",
) {
  const place =
    sights[ref as keyof typeof sights] ||
    dishes.find((item) => item.id === ref);
  stops.push({
    ...blank,
    ...place,
    ref,
    photo: place ? (ref.startsWith("dish") ? "food" + ref.slice(4) : ref) : "",
    id: "s" + stops.length,
    d,
    title,
    when,
    category,
    optional,
    branch,
  });
}
stop(1, "בוקר", "נחיתה בליסבון", "airport", 3);
stop(1, "אחרי הנחיתה", "מזוודות והתארגנות במלון", "hotel", 2);
stop(1, "אחר הצהריים", "שיטוט ראשון עד כיכר המסחר", "comercio");
stop(1, "ערב", "ארוחת ערב פורטוגזית", "dish2", 1, true);
stop(1, "לילה", "כוסית ג׳ינג׳יניה לסיום", "dish5", 1, true);
stop(2, "בוקר", "ארוחת בוקר בבית קפה מקומי", "", 1);
stop(2, "בוקר", "קו 28 בדרך לאלפמה", "tram", 3);
stop(2, "לפני הצהריים", "תצפית סנטה לוזיה", "luzia");
stop(2, "צהריים", "סמטאות אלפמה והעיר העתיקה", "alfama");
stop(2, "צהריים", "עצירה לביפאנה", "dish1", 1, true);
stop(2, "אחר הצהריים", "הליכה ברחוב אוגוסטה", "baixa");
stop(2, "לקראת ערב", "חנויות וקפה בשיאדו", "chiado");
stop(2, "ערב", "ארוחה זוגית בבונז׳רדים", "dish3", 1, true);
stop(3, "בוקר", "מתחילים בשכונת בלם", "belem");
stop(3, "בוקר", "קפה ומאפים חמים", "dish0", 1);
stop(3, "לפני הצהריים", "מנזר ז׳רונימוש", "monastery");
stop(3, "צהריים", "מגדל בלם", "tower");
stop(3, "צהריים", "הליכה נינוחה לאורך הטז׳ו", "", 4);
stop(3, "אחר הצהריים", "אמנות וחנויות ב־LX Factory", "lx");
stop(3, "ערב", "ערב פאדו לשניים", "", 1, true);
Object.assign(stops.at(-1)!, {
  name: "Fados Fanqueiros",
  address: "Rua dos Fanqueiros 212-216, Lisboa",
  lat: 38.711923,
  lng: -9.136356,
  hours: "מומלץ לברר שעת הופעה ולשמור מקום מראש",
  url: "https://www.tabernadabaixa.pt/",
});
stop(4, "בוקר", "רכבת מתחנת רוסיו לסינטרה", "rossio", 3);
stop(4, "לפי הכרטיס", "ארמון פנה והפארק", "pena", 0, true);
stop(4, "לפי הכרטיס", "קינטה דה רגליירה", "quinta", 0, true);
stop(4, "אחר הצהריים", "סיבוב בעיירה העתיקה", "sintra");
stop(4, "אחר הצהריים", "קפה וטרווסיירו חם", "dish6", 1, true);
stop(4, "לקראת ערב", "חזרה רגועה ברכבת לליסבון", "", 3);
stop(5, "בוקר", "רכבת לקשקאיש", "cais", 3, false, "sea");
stop(5, "לפני הצהריים", "הליכה לאורך החוף", "cascais", 0, false, "sea");
stop(5, "צהריים", "תצפית על הגלים בבוקה דו אינפרנו", "boca", 0, false, "sea");
stop(5, "צהריים", "ארוחת צהריים ארוכה", "", 1, false, "sea");
stop(5, "אחר הצהריים", "קפה מול הים", "", 1, false, "sea");
stop(5, "בוקר מאוחר", "מתעוררים לאט", "", 4, false, "city");
stop(5, "לפני הצהריים", "זמן לספא", "", 4, true, "city");
stop(5, "צהריים", "שופינג בשיאדו", "chiado", 0, false, "city");
stop(5, "צהריים", "טועמים יחד בשוק", "timeout", 1, false, "city");
stop(5, "אחר הצהריים", "בתי קפה וגלריות", "", 4, false, "city");
stop(5, "ערב", "ארוחת ערב חגיגית", "", 1, false, "city");
stop(6, "בוקר", "ארוחת בוקר אחרונה", "", 1);
stop(6, "בוקר", "מזכרות וקניות אחרונות", "chiado");
stop(6, "צהריים", "סיבוב פרידה במרכז", "baixa");
stop(6, "אחר הצהריים", "איסוף המזוודות מהמלון", "hotel", 2);
stop(6, "לפני הטיסה", "יציאה לשדה התעופה", "airport", 3);
stop(6, "19:15", "טיסה חזרה לישראל", "flight", 3);
export const initial = {
  version: 1,
  stops,
  branch: "sea",
  palace: "both",
  favorites: [] as string[],
  visited: [] as string[],
  shots: [] as string[],
  packed: [] as string[],
  items: packing,
  ratings: {} as Record<string, number>,
  notes: {} as Record<string, string>,
  budget: 9000,
  rate: 0,
  expenses: [] as {
    id: string;
    category: number;
    amount: number;
    currency: string;
    note: string;
  }[],
  hotel: {
    ...sights.hotel,
    lat: Number(sights.hotel.lat) as number | null,
    lng: Number(sights.hotel.lng) as number | null,
    booked: false,
  },
  flights: [
    {
      from: "TLV",
      to: "LIS",
      date: "2027-02-18",
      time: "01:40",
      number: "",
      airline: "EL AL",
      booked: true,
    },
    {
      from: "LIS",
      to: "TLV",
      date: "2027-02-23",
      time: "19:15",
      number: "",
      airline: "EL AL",
      booked: true,
    },
  ],
};
export type Trip = typeof initial;
export function dayInfo(t: Trip, d: number) {
  return d === 5 && t.branch === "city" ? cityDay : days[d - 1];
}
export function route(t: Trip, day = 0) {
  return t.stops
    .filter(
      (s) =>
        (!day || s.d === day) &&
        (!s.branch || s.branch === t.branch) &&
        (!(s.ref === "pena" || s.ref === "quinta") ||
          t.palace === "both" ||
          t.palace === s.ref),
    )
    .map((s) =>
      s.ref === "hotel"
        ? { ...s, ...t.hotel }
        : s.ref === "flight"
          ? { ...s, when: t.flights[1].time }
          : s,
    );
}
export function status(t: Trip, s: Stop) {
  if (s.ref === "hotel")
    return t.hotel.booked ? "הזמנה מאושרת" : "מלון מועדף · טרם הוזמן";
  if (s.ref === "flight" || s.id === "s0")
    return t.flights[s.id === "s0" ? 0 : 1].booked
      ? "טיסה מאושרת"
      : "טיסה בתכנון";
  return s.optional ? "אפשרות" : "בתכנון";
}
export const maps = (
  s: Pick<Stop, "address" | "name" | "lat" | "lng" | "title">,
) =>
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(
    s.address
      ? [s.name || "", s.address].join(" ").trim()
      : s.lat != null && s.lng != null
        ? s.lat + "," + s.lng
        : s.name || s.title,
  );
export function localDay(date = new Date()) {
  const str = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Lisbon",
  }).format(date);
  return Math.floor((Date.parse(str) - Date.UTC(2027, 1, 18)) / 86400000) + 1;
}
export const pad = (v: number) => String(v).padStart(2, "0");
export const money = (n: number) =>
  new Intl.NumberFormat("he-IL", {
    style: "currency",
    currency: "ILS",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(n);
export function costsFor(t: Trip) {
  return costs.map((_, i) =>
    t.expenses
      .filter((e) => e.category === i)
      .reduce((v, e) => v + e.amount * (e.currency === "EUR" ? t.rate : 1), 0),
  );
}
export function photosFor(s: Stop) {
  return (
    (
      {
        hotel: "",
        baixa: "night",
        flight: "",
        belem: "belem",
        tower: "belem",
      } as Record<string, string>
    )[s.ref] ?? s.photo
  );
}
