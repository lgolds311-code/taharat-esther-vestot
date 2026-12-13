// בדיקות לשרת ההתראות מול wrangler dev (פורט 8787) + dev/mock-push.mjs (פורט 9999).
// הפעלה: node dev/test-local.mjs /path/to/pings.log
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const U = "http://localhost:8787", ORIGIN = "http://localhost:3456";
const LOG = process.argv[2];
const now = () => Math.floor(Date.now() / 1000);
const tok = (c) => c.repeat(64);
const ep = (name) => `http://localhost:9999/push/${name}`;
let failed = 0;
const check = (name, cond, extra = "") => { if (!cond) failed++; console.log(`${cond ? "✓" : "✗"} ${name}${extra ? "  " + extra : ""}`); };

async function post(path, body, origin = ORIGIN) {
  const r = await fetch(U + path, { method: "POST", headers: { "Content-Type": "application/json", ...(origin ? { Origin: origin } : {}) }, body: JSON.stringify(body) });
  return { status: r.status, body: await r.json().catch(() => ({})) };
}
function db(sql) {
  const out = execFileSync("npx", ["wrangler", "d1", "execute", "taharat-esther-push", "--local", "--json", "--command", sql], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  return JSON.parse(out).at(-1).results;
}
const cron = async () => { await fetch(`${U}/__scheduled?cron=*+*+*+*+*`); await new Promise(r => setTimeout(r, 1500)); };
const pings = () => readFileSync(LOG, "utf8").trim().split("\n").filter(Boolean).map(l => JSON.parse(l));

db("DELETE FROM pings; DELETE FROM subs; DELETE FROM meta");
writeFileSync(LOG, "");

// ── 1. הגנות ה-API ──
let r = await post("/v1/sync", { endpoint: ep("a"), token: tok("a"), times: [now() - 30, now() + 3600] });
check("רישום תקין", r.status === 200 && r.body.count === 2, JSON.stringify(r.body));
r = await post("/v1/sync", { endpoint: ep("a"), token: tok("b"), times: [] });
check("מפתח אחר על אותו מנוי נדחה", r.status === 403);
r = await post("/v1/sync", {}, "https://evil.example");
check("אתר זר נדחה", r.status === 403);
r = await post("/v1/sync", { endpoint: "https://evil.example/x", token: tok("a"), times: [] });
check("כתובת יעד שאינה שירות התראות נדחית", r.status === 400);
r = await post("/v1/sync", { endpoint: ep("big"), token: tok("a"), times: Array.from({ length: 401 }, (_, i) => now() + 600 + i * 60) });
check("יותר מ-400 שעות נדחה", r.status === 400);
r = await post("/v1/sync", { endpoint: ep("big"), token: tok("a"), times: Array.from({ length: 400 }, (_, i) => now() + 600 + i * 60) });
check("400 שעות נשמרות בשאילתה אחת", r.status === 200 && db("SELECT count(*) n FROM pings WHERE t > " + (now() + 300))[0].n >= 400, JSON.stringify(r.body));
r = await post("/v1/sync", { endpoint: ep("big"), token: tok("a"), times: [now() + 999, now() + 999, "x", -5, now() + 99 * 86400] });
check("עדכון מחליף את הרשימה ומסנן ערכים פסולים וכפולים", r.status === 200 && r.body.count === 1, JSON.stringify(r.body));
r = await fetch(U + "/v1/dispatch", { method: "POST", headers: { "Content-Type": "application/json" }, body: '{"jobs":[]}' });
check("הרצת-משנה בלי מפתח פנימי נדחית", r.status === 403);
r = await post("/v1/unsubscribe", { endpoint: ep("big"), token: tok("z") });
check("ביטול עם מפתח אחר נדחה", r.status === 403);
r = await post("/v1/unsubscribe", { endpoint: ep("big"), token: tok("a") });
check("ביטול מוחק את המנוי והשעות", r.status === 200 && db(`SELECT count(*) n FROM subs WHERE endpoint='${ep("big")}'`)[0].n === 0);

// ── 2. טיפול בתשובות שירות ההתראות ──
await post("/v1/sync", { endpoint: ep("gone1"), token: tok("a"), times: [now() - 20, now() + 7200] });
await post("/v1/sync", { endpoint: ep("bad1"), token: tok("a"), times: [now() - 20, now() + 7200] });
await post("/v1/sync", { endpoint: ep("busy1"), token: tok("a"), times: [now() - 20] });
await cron();
let rows = Object.fromEntries(db("SELECT substr(s.endpoint, 28) name, (SELECT count(*) FROM pings p WHERE p.sub_id = s.id) n FROM subs s").map(x => [x.name, x.n]));
check("201: הצלצול שהגיע זמנו נמחק, העתידי נשאר", rows.a === 1, JSON.stringify(rows));
check("410: המנוי נמחק כולו", !("gone1" in rows));
check("403: הצלצול נזנח, המנוי והעתידיים נשארים", rows.bad1 === 1);
check("503: נשאר לניסיון חוזר", rows.busy1 === 1);
let p = pings();
check("חתימת VAPID תקינה, בלי תוכן, עם TTL", p.length === 4 && p.every(x => x.sigOk && x.len === 0 && x.ttl === "7200"), `(${p.length} צלצולים)`);
writeFileSync(LOG, "");
await cron();
p = pings();
check("בדקה הבאה: רק ה-503 נשלח שוב", p.length === 1 && p[0].url.endsWith("busy1"), p.map(x => x.url).join(","));
let meta = Object.fromEntries(db("SELECT k, v FROM meta").map(x => [x.k, JSON.parse(x.v)]));
check("נרשם מצב תפעולי", !!meta.last_dispatch, JSON.stringify(meta.last_dispatch));
await post("/v1/unsubscribe", { endpoint: ep("busy1"), token: tok("a") });

// גוף הבקשה הפנימית חייב להתאים לקבוצה מלאה של כתובות ארוכות
{
  const sample = JSON.stringify({ jobs: Array.from({ length: 40 }, (_, i) => ({ id: tok("a"), endpoint: `https://web.push.apple.com/${"x".repeat(900)}${i}`, maxT: 1790000000 })) });
  check(`גוף /v1/dispatch לקבוצה מלאה נכנס במגבלה (${sample.length} תווים)`, sample.length <= 40 * 1400);
}

// ── 3. פיצול עומס: 85 מנויים באותה דקה (3 הרצות: 40 + 40 + 5) ──
// הכתובות באורך מציאותי (FCM/אפל — מאות תווים). עם כתובות קצרות הבדיקה החמיצה
// את התקלה שבה גוף הבקשה הפנימית ל-/v1/dispatch חרג מהמגבלה וכל הקבוצה נכשלה ב-400.
const N = 85;
const longEp = (i) => ep(`u${i}-${"x".repeat(340)}`);
for (let i = 0; i < N; i++) await post("/v1/sync", { endpoint: longEp(i), token: tok("a"), times: [now() - 10] });
writeFileSync(LOG, "");
await cron();
await new Promise(r => setTimeout(r, 2500));
p = pings();
const uniq = new Set(p.map(x => x.url));
check(`פיצול עומס: ${N} מנויים קיבלו צלצול אחד כל אחד`, p.length === N && uniq.size === N, `(נשלחו ${p.length}, ייחודיים ${uniq.size})`);
check("אחרי הפיצול לא נשארו צלצולים שהגיע זמנם", db(`SELECT count(*) n FROM pings WHERE t <= ${now()}`)[0].n === 0);
meta = Object.fromEntries(db("SELECT k, v FROM meta").map(x => [x.k, JSON.parse(x.v)]));
check("הפיצול נרשם", meta.last_dispatch?.fanout === 3 && meta.last_dispatch?.ok === 3, JSON.stringify(meta.last_dispatch));

// ── 4. מגביל קצב (120 בדקה לכתובת) ──
let limited = 0;
for (let i = 0; i < 60 && !limited; i++) { r = await post("/v1/sync", { endpoint: ep("rl"), token: tok("a"), times: [] }); if (r.status === 429) limited = i + 1; }
check("מגביל הקצב נכנס לפעולה", limited > 0, limited ? `(אחרי ${limited} בקשות נוספות)` : "");

db("DELETE FROM pings; DELETE FROM subs; DELETE FROM meta");
console.log(failed ? `\n${failed} בדיקות נכשלו` : "\nכל הבדיקות עברו");
process.exit(failed ? 1 : 0);
