import { useState } from "react";
import { PencilLine, Trash2, Plus, Check } from "lucide-react";
import { useTrip, id } from "./state";
import { money, costs, costsFor } from "./trip";
const palette = [
  "#1746a2",
  "#d96c4a",
  "#8baa91",
  "#f5bd41",
  "#503e82",
  "#327b85",
  "#ac5564",
  "#857962",
];
export function Budget() {
  const { t, update, today } = useTrip(),
    actual = costsFor(t),
    sum = actual.reduce((a, b) => a + b, 0),
    left = t.budget - sum,
    remaining = Math.max(0, Math.min(6, 7 - today));
  const [euro, calc] = useState("10"),
    [edit, set] = useState(""),
    [plan, planSet] = useState(""),
    [rate, rateSet] = useState("");
  const item = t.expenses.find((e) => e.id === edit);
  const [cur, currency] = useState("ILS");
  const rateDisplay = t.rate > 0 ? t.rate : "";
  return (
    <section id="budget" className="budget" data-nav="budget">
      <div className="budget-head">
        <div>
          <h2 className="title" dir="ltr">
            Our Budget
          </h2>
          <h3>כמה זה עולה לנו?</h3>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            update({ budget: Number(plan) });
            planSet("");
          }}
        >
          <label>
            תקציב זוגי בשקלים
            <input
              type="number"
              step=".01"
              min=".01"
              required
              value={plan}
              placeholder={String(t.budget)}
              onChange={(e) => planSet(e.target.value)}
            />
          </label>
          <button className="circle" aria-label="שמירת תקציב" disabled={!plan}>
            <Check />
          </button>
        </form>
      </div>
      <div className="budget-grid">
        <div className="budget-chart">
          <div className="ring">
            <svg viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="53"
                stroke="#e8e2d8"
                strokeWidth="8"
                fill="none"
              />
              {actual.map((a, i) => (
                <circle
                  key={i}
                  cx="60"
                  cy="60"
                  r="53"
                  pathLength="100"
                  fill="none"
                  stroke={palette[i]}
                  strokeWidth="8"
                  strokeDasharray={(100 * a) / Math.max(sum, t.budget) + " 100"}
                  strokeDashoffset={
                    (-100 * actual.slice(0, i).reduce((a, b) => a + b, 0)) /
                    Math.max(sum, t.budget)
                  }
                />
              ))}
            </svg>
            <div>
              <span>{left < 0 ? "חריגה" : "יתרה זמינה"}</span>
              <strong>{money(Math.abs(left))}</strong>
              <small>מתוך {money(t.budget)}</small>
            </div>
          </div>
          <div className="totals">
            <span>
              הוצאות בפועל<b>{money(sum)}</b>
            </span>
            <span>
              {remaining ? "ליום בממוצע" : "הטיול הסתיים"}
              <b>{remaining ? money(Math.max(0, left) / remaining) : ""}</b>
            </span>
          </div>
          <div className="costs">
            {costs.map((c, i) => (
              <div key={c}>
                <span style={{ background: palette[i] }} />
                {c}
                <b>{actual[i] ? money(actual[i]) : "טרם הוזן"}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="finance">
          <h4>מחשבון אירו לשקל</h4>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              update({ rate: +rate });
              rateSet("");
            }}
          >
            <label>
              שער אירו בשקלים
              <input
                type="number"
                required
                step="any"
                min=".0001"
                placeholder={String(rateDisplay || "הזנת שער")}
                value={rate}
                onChange={(e) => rateSet(e.target.value)}
              />
            </label>
            <button disabled={!rate} className="pill">
              עדכון שער
            </button>
          </form>
          <label className="convert">
            <input
              aria-label="סכום באירו"
              type="number"
              min="0"
              value={euro}
              step=".01"
              onChange={(e) => calc(e.target.value)}
            />{" "}
            €{" "}
            <b>
              {t.rate && euro ? "= " + money(+euro * t.rate) : "ממתין לשער"}
            </b>
          </label>
          <small>
            {t.rate ? "השער השמור הוא " + t.rate + " ₪ לאירו. " : ""}עדכון השער
            יחושב מחדש לכל ההוצאות באירו.{" "}
            <a
              className="link"
              href="https://www.boi.org.il/roles/markets/exchangerates/"
              target="_blank"
              rel="noreferrer"
            >
              בנק ישראל
            </a>
          </small>
          <h4>{item ? "עריכת הוצאה" : "הוספת הוצאה"}</h4>
          <form
            className="expense-form"
            key={edit || t.expenses.length}
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget,
                data = new FormData(form);
              const entry = {
                id: item?.id || id(),
                category: Number(data.get("cat")),
                amount: Number(data.get("amount")),
                currency: cur,
                note: String(data.get("note")),
              };
              update({
                expenses: item
                  ? t.expenses.map((v) => (v.id === edit ? entry : v))
                  : [...t.expenses, entry],
              });
              form.reset();
              set("");
              currency("ILS");
            }}
          >
            <select
              name="cat"
              aria-label="קטגוריה"
              defaultValue={item?.category}
            >
              {costs.map((c, i) => (
                <option key={c} value={i}>
                  {c}
                </option>
              ))}
            </select>
            <div className="actions">
              <input
                aria-label="סכום הוצאה"
                required
                placeholder="סכום"
                type="number"
                name="amount"
                defaultValue={item?.amount}
                step=".01"
                min=".01"
              />
              <select
                aria-label="מטבע"
                value={cur}
                onChange={(e) => currency(e.target.value)}
              >
                <option value="ILS">₪ שקל</option>
                <option value="EUR">€ אירו</option>
              </select>
            </div>
            <input
              name="note"
              placeholder="על מה שילמנו? (רשות)"
              maxLength={120}
              defaultValue={item?.note}
            />
            {cur === "EUR" && !t.rate && (
              <small>כדי להוסיף הוצאה באירו, הזינו קודם שער במחשבון.</small>
            )}
            <div className="actions">
              <button
                className="primary pill"
                disabled={cur === "EUR" && !t.rate}
              >
                {item ? <Check size={17} /> : <Plus size={17} />}
                {item ? "שמירת הוצאה" : "הוספת הוצאה"}
              </button>
              {item && (
                <button
                  type="button"
                  onClick={() => {
                    set("");
                    currency("ILS");
                  }}
                >
                  ביטול
                </button>
              )}
            </div>
          </form>
          {t.expenses.length === 0 && (
            <small>
              עדיין לא הזנו הוצאות. סכומי הטיסות והלינה יתווספו כשתזינו אותם.
            </small>
          )}
          {t.expenses.map((v) => (
            <div key={v.id} className="transaction">
              <div>
                {v.note || costs[v.category]}
                <small>
                  {costs[v.category]} ·{" "}
                  {v.currency === "ILS" ? money(v.amount) : v.amount + " €"}
                </small>
              </div>
              <button
                className="tiny"
                aria-label="עריכת הוצאה"
                onClick={() => {
                  set(v.id);
                  currency(v.currency);
                }}
              >
                <PencilLine />
              </button>
              <button
                className="tiny"
                aria-label="מחיקת הוצאה"
                onClick={() => {
                  if (confirm("למחוק את ההוצאה?")) {
                    update({
                      expenses: t.expenses.filter((e) => e.id !== v.id),
                    });
                    if (v.id === edit) {
                      set("");
                      currency("ILS");
                    }
                  }
                }}
              >
                <Trash2 />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
