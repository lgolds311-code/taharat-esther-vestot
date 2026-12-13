/* טהרת אסתר - וסתות | (C) 2026 yhg | כל הזכויות שמורות | ראה קובץ LICENSE */
const CACHE = "monthly-calendar-v30";
const APP_SHELL = [
  "./", "./index.html", "./style.css", "./app.js", "./manifest.json",
  "./madrich.html", "./faq.html", "./privacy.html",
  "./icon.svg", "./icon-192.png", "./icon-512.png",
  "./logos/afikey-mayim.svg", "./logos/machon-dorot.svg",
  "./תמונות/lilac-gold.webp", "./תמונות/rose-ivory.webp",
  "./תמונות/sage-cream.webp", "./תמונות/turquoise-pearl.webp",
];
// רק ספריות קוד נשמרות במטמון חוצה-מקור — לא אנליטיקס ולא כל דומיין אחר
const CDN_HOSTS = new Set(["cdn.jsdelivr.net", "cdnjs.cloudflare.com"]);

self.addEventListener("install", (event) => {
  // cache: "reload" — עוקף את מטמון ה-HTTP (GitHub Pages שומר 10 דקות), כדי שגרסה חדשה
  // לא תותקן עם עותקים ישנים של הקבצים
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(APP_SHELL.map((u) => new Request(u, { cache: "reload" }))))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "skipWaiting") {
    self.skipWaiting();
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// התראות דרך השרת: השרת שולח "צלצול" ריק בשעה הנכונה, בלי שום תוכן.
// נוסח התזכורות נשמר במכשיר (IndexedDB "taharat-push") — כאן מוצאים את מה שהגיע זמנו ומציגים.
// ─────────────────────────────────────────────────────────────────────────────
function pushKv(op, key, val) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("taharat-push", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("kv");
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction("kv", op === "get" ? "readonly" : "readwrite");
      const r  = op === "get" ? tx.objectStore("kv").get(key) : tx.objectStore("kv").put(val, key);
      tx.oncomplete = () => { db.close(); resolve(r.result); };
      tx.onerror    = () => { db.close(); reject(tx.error); };
    };
  });
}

async function showDueReminders() {
  const now = Date.now();
  let items = [], shown = [], prefs = {};
  try {
    items = (await pushKv("get", "schedule")) || [];
    shown = (await pushKv("get", "shown")) || [];
    prefs = (await pushKv("get", "prefs")) || {};
  } catch {}
  const shownSet = new Set(shown);
  // הצלצול נשלח בדקה העגולה שלפני השעה — לכן חלון של 2 דקות קדימה; ישן משעתיים — כבר לא רלוונטי
  const inWindow = items.filter(i => i.t <= now + 120_000 && i.t >= now - 2 * 3_600_000);
  const due = inWindow.filter(i => !shownSet.has(i.id));

  const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  const appVisible = wins.some(w => w.visibilityState === "visible");
  const sound = prefs.sound || "default";
  // שקט: נבחר "ללא צליל", או שהאפליקציה פתוחה ותנגן בעצמה את הצליל שנבחר
  const quiet = sound === "silent" || (appVisible && sound !== "default");
  const opts = (body, tag, silent) => ({
    body, tag, silent, lang: "he", dir: "rtl",
    icon: "./icon-192.png", badge: "./icon-192.png",
  });

  if (due.length) {
    for (const i of due) {
      await self.registration.showNotification(`טהרת אסתר — ${i.title}`, opts(i.body, i.id, quiet));
      shownSet.add(i.id);
    }
    try { await pushKv("put", "shown", [...shownSet].slice(-300)); } catch {}
    // אם האפליקציה פתוחה — היא מציגה את ההתראה שוב (באותו tag) ומנגנת את הצליל שנבחר.
    // נמצא בבדיקות: כשיש חלון פתוח של האפליקציה, Chrome לא תמיד שומר התראה שהוצגה מתוך צלצול.
    for (const w of wins) w.postMessage({ type: "push-reminder", items: due.map(d => ({ id: d.id, title: d.title, body: d.body })) });
    return;
  }

  // הדפדפנים מחייבים להציג התראה על כל צלצול. אם התזכורת כבר הוצגה (למשל על ידי האפליקציה
  // הפתוחה, או צלצול כפול) — מציגים אותה שוב באותו tag ובשקט: היא מחליפה את הקיימת בלי להטריד.
  const recent = inWindow.filter(i => shownSet.has(i.id) && i.t >= now - 10 * 60_000);
  if (recent.length) {
    for (const i of recent) await self.registration.showNotification(`טהרת אסתר — ${i.title}`, opts(i.body, i.id, true));
    return;
  }
  // צלצול שאין לו תזכורת במכשיר (המועדים השתנו והשרת עוד לא התעדכן)
  await self.registration.showNotification("טהרת אסתר — תזכורת",
    opts("ייתכן שמועד התזכורת השתנה. פתחי את הלוח לפרטים.", "taharat-generic", quiet));
}

self.addEventListener("push", (event) => {
  event.waitUntil(showDueReminders());
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const w of wins) { if ("focus" in w) return w.focus(); }
    return self.clients.openWindow("./");
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  // סרטונים — ישירות מהרשת, בלי מטמון (קבצים גדולים ובקשות טווח)
  if (/\.(mp4|webm)(\?|$)/i.test(request.url)) return;

  let isSameOrigin = false;
  try { isSameOrigin = new URL(request.url).origin === self.location.origin; } catch {}

  if (isSameOrigin) {
    // Cache-first: טוען מהמכשיר מיד, מרענן cache ברקע.
    // waitUntil נקרא מיד (לא מתוך then מאוחר) כדי שהרענון יושלם גם כשהתשובה הגיעה מהמטמון.
    // cache: "no-cache" — בדיקה מול השרת (ETag) במקום עותק HTTP ישן, כדי שהרענון ברקע יביא את העדכני
    let cachePut = Promise.resolve();
    const networkFetch = fetch(request.url, { cache: "no-cache", credentials: "same-origin" }).then((res) => {
      if (res && res.ok) {
        const copy = res.clone();
        cachePut = caches.open(CACHE).then((c) => c.put(request, copy));
      }
      return res;
    });
    event.waitUntil(networkFetch.then(() => cachePut).catch(() => {}));
    event.respondWith(
      caches.match(request)
        .then((cached) => cached || networkFetch)
        .catch(() => Response.error())
    );
  } else if (CDN_HOSTS.has(new URL(request.url).hostname)) {
    // Cache-first לספריות CDN בלבד (לא אנליטיקס וכד׳).
    // תגובות opaque (תגית script בלי CORS) תקינות ונשמרות.
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((res) => {
          if (res && (res.ok || res.type === "opaque")) {
            const copy = res.clone();
            // waitUntil — שהשמירה תושלם גם אחרי שהתשובה הוחזרה לדף
            event.waitUntil(caches.open(CACHE).then((c) => c.put(request, copy)).catch(() => {}));
          }
          return res;
        }).catch(() => Response.error());
      })
    );
  }
});
