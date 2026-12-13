/* טהרת אסתר - שרת התראות | (C) 2026 yhg | כל הזכויות שמורות */
//
// שרת "צלצולים" מינימלי ל-Web Push (Cloudflare Workers + D1).
//
// עקרון הפרטיות: השרת לא יודע מה התזכורת. הוא שומר רק
//   • כתובת מנוי אנונימית שהדפדפן מייצר (endpoint) — לא שם, לא טלפון, לא דוא״ל
//   • רשימת שעות (דקות עגולות) שבהן צריך "לצלצל"
// בכל שעה כזו נשלח צלצול ריק (בלי תוכן). ה-service worker במכשיר מוצא בזיכרון
// המקומי שלו את התזכורת שהגיע זמנה ומציג אותה.
//
// מגבלות התוכנית החינמית שהקוד מתחשב בהן: עד 50 שאילתות D1 ועד 50 בקשות יוצאות
// בכל הרצה. לכן כל פעולה משתמשת במספר קבוע וקטן של שאילתות (json_each במקום שאילתה
// לכל שורה), ועומס מתפצל להרצות נפרדות דרך SELF (service binding של השרת לעצמו).

const MAX_TIMES      = 400;              // שעות למנוי (35 יום × כמה תזכורות ביום)
const MAX_AHEAD_SEC  = 45 * 86400;       // לא מקבלים שעות רחוקות יותר
const STALE_SEC      = 2 * 3600;         // צלצול שלא נשלח תוך שעתיים — מתבטל
const SUB_EXPIRE_SEC = 60 * 86400;       // מנוי שלא עודכן 60 יום — נמחק
const BATCH          = 40;               // צלצולים בהרצה אחת (מגבלת 50 בקשות יוצאות)
const MAX_FANOUT     = 45;               // הרצות-משנה בדקה אחת (45 × 40 = 1,800 מנויים בדקה)
const MAX_BODY       = 16_000;

// רק שירותי ההתראות של הדפדפנים — כדי שאי אפשר לנצל את השרת לשליחת בקשות לכל כתובת
const PUSH_HOSTS = [
  /^fcm\.googleapis\.com$/,
  /^android\.googleapis\.com$/,
  /(^|\.)push\.services\.mozilla\.com$/,
  /^web\.push\.apple\.com$/,
  /\.notify\.windows\.com$/,
];

// ─────────────────────────────────────────────────────────────────────────────
// עזרים
// ─────────────────────────────────────────────────────────────────────────────
const te = new TextEncoder();
const nowSec = () => Math.floor(Date.now() / 1000);

function b64url(bytes) {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sha256hex(str) {
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", te.encode(str)));
  return [...d].map(b => b.toString(16).padStart(2, "0")).join("");
}

function allowedOrigin(req, env) {
  const origin = req.headers.get("Origin") || "";
  const list = String(env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
  return list.includes(origin) ? origin : null;
}

function json(body, status, origin) {
  const h = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
  if (origin) { h["Access-Control-Allow-Origin"] = origin; h["Vary"] = "Origin"; }
  return new Response(JSON.stringify(body), { status, headers: h });
}

function validEndpoint(endpoint, env) {
  if (typeof endpoint !== "string" || endpoint.length > 1024) return false;
  let u;
  try { u = new URL(endpoint); } catch { return false; }
  // לבדיקות מקומיות בלבד (.dev.vars) — שרת צלצולים מדומה
  if (env.DEV_PUSH_HOST && u.host === env.DEV_PUSH_HOST) return true;
  return u.protocol === "https:" && PUSH_HOSTS.some(re => re.test(u.hostname));
}

/** הגבלת קצב לפי כתובת החיבור — נגד הצפת מסד הנתונים. המונה אצל Cloudflare, לא נשמר אצלנו */
async function rateLimited(req, env) {
  if (!env.SYNC_LIMITER) return false;
  try {
    const key = req.headers.get("CF-Connecting-IP") || "unknown";
    const { success } = await env.SYNC_LIMITER.limit({ key });
    return !success;
  } catch { return false; }   // תקלה במגביל לא חוסמת משתמשות
}

// ─────────────────────────────────────────────────────────────────────────────
// VAPID — חתימה שמזהה את השרת מול שירות ההתראות (RFC 8292)
// ─────────────────────────────────────────────────────────────────────────────
const jwtMemo = new Map();   // בזיכרון בלבד — החתימה לא נשמרת במסד הנתונים
let signingKey = null;

async function vapidJwt(env, aud) {
  const now = nowSec();
  const memo = jwtMemo.get(aud);
  if (memo && memo.exp - now > 600) return memo.jwt;
  if (!signingKey) {
    const jwk = JSON.parse(env.VAPID_PRIVATE_JWK);
    signingKey = await crypto.subtle.importKey(
      "jwk", { kty: jwk.kty, crv: jwk.crv, x: jwk.x, y: jwk.y, d: jwk.d },
      { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  }
  const exp  = now + 12 * 3600;
  const part = (o) => b64url(te.encode(JSON.stringify(o)));
  const data = `${part({ typ: "JWT", alg: "ES256" })}.${part({ aud, exp, sub: env.VAPID_SUBJECT })}`;
  const sig  = new Uint8Array(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, signingKey, te.encode(data)));
  const jwt  = `${data}.${b64url(sig)}`;
  jwtMemo.set(aud, { jwt, exp });
  return jwt;
}

/** צלצול ריק (בלי תוכן) — אין מה להצפין, ושירות ההתראות לא רואה שום תוכן */
async function sendPing(env, endpoint) {
  const aud = new URL(endpoint).origin;
  const jwt = await vapidJwt(env, aud);
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "TTL": String(STALE_SEC),
      "Urgency": "high",
      "Authorization": `vapid t=${jwt}, k=${env.VAPID_PUBLIC_KEY}`,
      "Content-Length": "0",
    },
  });
  if (res.status >= 300) {
    // רישום תקלות לאבחון — בלי הכתובת המלאה של המנוי
    console.warn(`push ${res.status} ${aud}: ${(await res.text().catch(() => "")).slice(0, 200)}`);
  }
  return res.status;
}

// ─────────────────────────────────────────────────────────────────────────────
// API
// ─────────────────────────────────────────────────────────────────────────────
async function readJson(req, maxBytes = MAX_BODY) {
  const text = await req.text();
  if (text.length > maxBytes) return null;
  try { return JSON.parse(text); } catch { return null; }
}

// גוף הבקשה הפנימית של /v1/dispatch: עד BATCH jobs, וכתובת push יכולה להגיע ל-1024 תווים
// (אפל/FCM). 16KB לא מספיקים לקבוצה מלאה — וכל הקבוצה הייתה נכשלת ב-400 בשקט.
const MAX_DISPATCH_BODY = BATCH * 1_400;

const validToken = (t) => typeof t === "string" && /^[A-Za-z0-9_-]{32,128}$/.test(t);

/** רישום/עדכון: מחליף את כל השעות של המנוי ברשימה החדשה (4 שאילתות, בלי תלות במספר השעות) */
async function handleSync(req, env, origin) {
  const body = await readJson(req);
  if (!body) return json({ error: "bad_request" }, 400, origin);
  const { endpoint, token, times } = body;
  if (!validEndpoint(endpoint, env)) return json({ error: "bad_endpoint" }, 400, origin);
  if (!validToken(token)) return json({ error: "bad_token" }, 400, origin);
  if (!Array.isArray(times) || times.length > MAX_TIMES) return json({ error: "bad_times" }, 400, origin);

  const now = nowSec();
  const clean = [...new Set(times.filter(t => Number.isInteger(t) && t > now - 60 && t < now + MAX_AHEAD_SEC))];

  const id = await sha256hex(endpoint);
  const tokenHash = await sha256hex(token);
  const existing = await env.DB.prepare("SELECT token_hash FROM subs WHERE id = ?").bind(id).first();
  // רק מי שרשם את המנוי (מחזיק ב"מפתח" שנשמר במכשיר) יכול לשנות או למחוק אותו
  if (existing && existing.token_hash !== tokenHash) return json({ error: "forbidden" }, 403, origin);

  await env.DB.batch([
    env.DB.prepare("INSERT OR REPLACE INTO subs (id, endpoint, token_hash, updated_at) VALUES (?, ?, ?, ?)")
      .bind(id, endpoint, tokenHash, now),
    env.DB.prepare("DELETE FROM pings WHERE sub_id = ?").bind(id),
    env.DB.prepare("INSERT OR IGNORE INTO pings (sub_id, t) SELECT ?1, value FROM json_each(?2)")
      .bind(id, JSON.stringify(clean)),
  ]);
  // created: המנוי לא היה מוכר לשרת. אם המכשיר כבר נרשם בעבר — סימן שהרישום נמחק כאן
  // (שירות ההתראות דיווח שהמנוי פג), והמכשיר יודע לחדש את המנוי.
  return json({ ok: true, count: clean.length, created: !existing }, 200, origin);
}

/** ביטול: מוחק את המנוי ואת כל השעות שלו */
async function handleUnsubscribe(req, env, origin) {
  const body = await readJson(req);
  if (!body || typeof body.endpoint !== "string" || !validToken(body.token)) return json({ error: "bad_request" }, 400, origin);
  const id = await sha256hex(body.endpoint);
  const existing = await env.DB.prepare("SELECT token_hash FROM subs WHERE id = ?").bind(id).first();
  if (!existing) return json({ ok: true }, 200, origin);
  if (existing.token_hash !== await sha256hex(body.token)) return json({ error: "forbidden" }, 403, origin);
  await env.DB.batch([
    env.DB.prepare("DELETE FROM pings WHERE sub_id = ?").bind(id),
    env.DB.prepare("DELETE FROM subs WHERE id = ?").bind(id),
  ]);
  return json({ ok: true }, 200, origin);
}

// ─────────────────────────────────────────────────────────────────────────────
// שליחת הצלצולים שהגיע זמנם (cron כל דקה)
// ─────────────────────────────────────────────────────────────────────────────

/** שולח קבוצת צלצולים (עד BATCH) ומעדכן את המסד בשאילתות מרוכזות (עד 3, בלי תלות בגודל הקבוצה) */
async function processJobs(env, jobs) {
  const sent = [], gone = [], dropped = [];
  let retry = 0;
  await Promise.all(jobs.map(async (job) => {
    let status = 0;
    try { status = await sendPing(env, job.endpoint); } catch (e) { status = 0; console.warn(`push error: ${e?.message}`); }
    if (env.DEBUG_LOG) console.log(`push → ${new URL(job.endpoint).host} status=${status}`);
    if (status === 404 || status === 410) gone.push(job.id);                 // המנוי בוטל בדפדפן
    else if (status >= 200 && status < 300) sent.push({ id: job.id, t: job.maxT });
    else if (status >= 400 && status < 500 && status !== 429) dropped.push({ id: job.id, t: job.maxT });  // סירוב קבוע — לא לנסות שוב כל דקה
    else retry++;                                                            // 429 / 5xx / רשת — ננסה שוב בדקה הבאה
  }));

  const stmts = [];
  const clear = [...sent, ...dropped];
  if (clear.length) {
    stmts.push(env.DB.prepare(
      "DELETE FROM pings WHERE rowid IN (SELECT p.rowid FROM json_each(?1) j JOIN pings p " +
      "ON p.sub_id = json_extract(j.value, '$.id') AND p.t <= json_extract(j.value, '$.t'))"
    ).bind(JSON.stringify(clear)));
  }
  if (gone.length) {
    const g = JSON.stringify(gone);
    stmts.push(env.DB.prepare("DELETE FROM pings WHERE sub_id IN (SELECT value FROM json_each(?1))").bind(g));
    stmts.push(env.DB.prepare("DELETE FROM subs WHERE id IN (SELECT value FROM json_each(?1))").bind(g));
  }
  if (stmts.length) await env.DB.batch(stmts);
  return { sent: sent.length, gone: gone.length, dropped: dropped.length, retry };
}

const setMeta = (env, k, v) =>
  env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES (?, ?)").bind(k, JSON.stringify(v));

async function dispatchDue(env) {
  const now = nowSec();
  await env.DB.prepare("DELETE FROM pings WHERE t < ?").bind(now - STALE_SEC).run();

  const { results } = await env.DB.prepare(
    "SELECT p.sub_id AS id, p.t AS t, s.endpoint AS endpoint FROM pings p JOIN subs s ON s.id = p.sub_id WHERE p.t <= ? ORDER BY p.t LIMIT 4000"
  ).bind(now).all();

  // צלצול אחד לכל מנוי — גם אם הגיע זמנן של כמה תזכורות יחד (המכשיר יציג את כולן)
  const bySub = new Map();
  for (const r of results) {
    const j = bySub.get(r.id) || { id: r.id, endpoint: r.endpoint, maxT: 0 };
    j.maxT = Math.max(j.maxT, r.t);
    bySub.set(r.id, j);
  }
  const jobs = [...bySub.values()];
  if (env.DEBUG_LOG) console.log(`dispatch: now=${now} due=${results.length} subs=${jobs.length}`);

  if (jobs.length) {
    const chunks = [];
    for (let i = 0; i < jobs.length; i += BATCH) chunks.push(jobs.slice(i, i + BATCH));
    let stats;
    if (chunks.length > 1 && (!env.SELF || !env.DISPATCH_KEY)) {
      console.warn("fanout unavailable (SELF/DISPATCH_KEY missing) — sending first chunk only");
    }
    if (chunks.length === 1 || !env.SELF || !env.DISPATCH_KEY) {
      stats = await processJobs(env, chunks[0]);
    } else {
      // עומס (למשל כולן בשקיעה): כל קבוצה נשלחת בהרצה נפרדת של השרת, עם מגבלות משלה.
      // מה שלא נכנס או נכשל נשאר במסד ויישלח בדקה הבאה.
      const calls = chunks.slice(0, MAX_FANOUT).map(c => env.SELF.fetch("https://self/v1/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Dispatch-Key": env.DISPATCH_KEY },
        body: JSON.stringify({ jobs: c }),
      }).then(r => r.ok).catch(() => false));
      const oks = await Promise.all(calls);
      stats = { fanout: calls.length, ok: oks.filter(Boolean).length };
    }
    await setMeta(env, "last_dispatch", { at: now, subs: jobs.length, ...stats }).run();
  }

  // פעם בשעה: ניקוי מנויים נטושים + "דופק" לבדיקת תקינות (בלי מידע אישי — מונים בלבד)
  if (new Date().getUTCMinutes() === 0) {
    const counts = await env.DB.prepare("SELECT (SELECT count(*) FROM subs) AS subs, (SELECT count(*) FROM pings) AS pings").first();
    await env.DB.batch([
      env.DB.prepare("DELETE FROM pings WHERE sub_id IN (SELECT id FROM subs WHERE updated_at < ?)").bind(now - SUB_EXPIRE_SEC),
      env.DB.prepare("DELETE FROM subs WHERE updated_at < ?").bind(now - SUB_EXPIRE_SEC),
      setMeta(env, "heartbeat", { at: now, ...counts }),
    ]);
  }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = allowedOrigin(req, env);

    if (req.method === "OPTIONS") {
      if (!origin) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400",
        "Vary": "Origin",
      }});
    }

    if (url.pathname === "/v1/health") return json({ ok: true }, 200, origin);

    // הרצת-משנה פנימית (מגיעה רק מהשרת עצמו, עם מפתח פנימי)
    if (req.method === "POST" && url.pathname === "/v1/dispatch") {
      if (!env.DISPATCH_KEY || req.headers.get("X-Dispatch-Key") !== env.DISPATCH_KEY) return json({ error: "forbidden" }, 403);
      const body = await readJson(req, MAX_DISPATCH_BODY);
      if (!body || !Array.isArray(body.jobs)) return json({ error: "bad_request" }, 400);
      const jobs = body.jobs.slice(0, BATCH).filter(j => j && typeof j.id === "string" && Number.isInteger(j.maxT) && validEndpoint(j.endpoint, env));
      const stats = await processJobs(env, jobs);
      if (env.DEBUG_LOG) console.log(`sub-dispatch: ${JSON.stringify(stats)}`);
      return json({ ok: true, ...stats }, 200);
    }

    if (req.method === "POST" && (url.pathname === "/v1/sync" || url.pathname === "/v1/unsubscribe")) {
      if (!origin) return json({ error: "origin" }, 403);
      if (await rateLimited(req, env)) return json({ error: "rate_limited" }, 429, origin);
      return url.pathname === "/v1/sync" ? handleSync(req, env, origin) : handleUnsubscribe(req, env, origin);
    }

    return json({ error: "not_found" }, 404, origin);
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(dispatchDue(env));
  },
};
