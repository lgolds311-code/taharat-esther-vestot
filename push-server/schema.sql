-- טהרת אסתר — שרת התראות. אין כאן שום תוכן: רק כתובת מנוי אנונימית ושעות.
CREATE TABLE IF NOT EXISTS subs (
  id          TEXT PRIMARY KEY,   -- sha256 של כתובת המנוי
  endpoint    TEXT NOT NULL,      -- כתובת המנוי שהדפדפן ייצר (אצל שירות ההתראות של הדפדפן)
  token_hash  TEXT NOT NULL,      -- sha256 של מפתח שנשמר במכשיר בלבד (רק הוא יכול לשנות/למחוק)
  updated_at  INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS pings (
  sub_id  TEXT NOT NULL,
  t       INTEGER NOT NULL,       -- שעת צלצול (שניות, דקה עגולה)
  PRIMARY KEY (sub_id, t)
);
CREATE INDEX IF NOT EXISTS pings_t ON pings (t);

-- מצב תפעולי לבדיקת תקינות: מונים וזמנים בלבד, בלי מידע על מנויים
CREATE TABLE IF NOT EXISTS meta (
  k  TEXT PRIMARY KEY,
  v  TEXT NOT NULL
);

-- גרסה ראשונה שמרה כאן חתימות זמניות; הן נשמרות עכשיו בזיכרון בלבד
DROP TABLE IF EXISTS vapid_cache;
