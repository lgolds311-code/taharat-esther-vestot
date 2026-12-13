/* טהרת אסתר - וסתות | (C) 2026 yhg | כל הזכויות שמורות | ראה קובץ LICENSE */
// ─────────────────────────────────────────────────────────────────────────────
// DOM refs
// ─────────────────────────────────────────────────────────────────────────────
const els = {
  grid:           document.querySelector("#grid"),
  monthLabel:     document.querySelector("#month-label"),
  monthSub:       document.querySelector("#month-sub"),
  monthHeb:       document.querySelector("#month-heb"),
  prev:           document.querySelector("#prev-month"),
  next:           document.querySelector("#next-month"),
  exportIcs:        document.querySelector("#export-ics"),
  icsAlarm:         document.querySelector("#ics-alarm"),
  clearAll:         document.querySelector("#clear-all"),
  exportBackup:     document.querySelector("#export-backup"),
  importBackupBtn:  document.querySelector("#import-backup-btn"),
  importBackupFile: document.querySelector("#import-backup-file"),
  calcSummary:    document.querySelector("#calc-summary"),
  popover:        document.querySelector("#popover"),
  popoverTitle:   document.querySelector("#popover-title"),
  popoverBody:    document.querySelector("#popover-body"),
  popoverActions: document.querySelector("#popover-actions"),
  citySelect:     document.querySelector("#city-select"),
  locateBtn:      document.querySelector("#locate-btn"),
  locationStatus: document.querySelector("#location-status"),
  settingsBtn:    document.querySelector("#settings-btn"),
  settingsModal:  document.querySelector("#settings-modal"),
  ozToggle:              document.querySelector("#oz-toggle"),
  day31Toggle:           document.querySelector("#day31-toggle"),
  fullDayToggle:         document.querySelector("#full-day-toggle"),
  multiHaflagahToggle:   document.querySelector("#multi-haflagah-toggle"),
  sightingEndToggle:     document.querySelector("#sighting-end-toggle"),
  weekdayVesetToggle:    document.querySelector("#weekday-veset-toggle"),
  themeChoices:            document.querySelectorAll("[data-theme-choice]"),
  fixedHaflagahSelect:     document.querySelector("#fixed-haflagah-select"),
  notificationsToggle:  document.querySelector("#notifications-toggle"),
  ozScopeRow:           document.querySelector("#oz-scope-row"),
  ozTypeSelect:         document.querySelector("#oz-type-select"),
  notifSub:             document.querySelector("#notif-sub"),
  notif1Name:           document.querySelector("#notif1-name"),
  notif1Min:            document.querySelector("#notif1-min"),
  notif2Name:           document.querySelector("#notif2-name"),
  notif2Min:            document.querySelector("#notif2-min"),
  notif1FixedTime:      document.querySelector("#notif1-fixed-time"),
  notif2FixedTime:      document.querySelector("#notif2-fixed-time"),
  hefsekMinDay:         document.querySelector("#hefsek-min-day"),
  hefsekReminderMin:    document.querySelector("#hefsek-reminder-min"),
  hefsekReminderTime:   document.querySelector("#hefsek-reminder-time"),
  hefsekMorningMin:     document.querySelector("#hefsek-morning-min"),
  hefsekMorningTime:    document.querySelector("#hefsek-morning-time"),
  hefsekEveningMin:     document.querySelector("#hefsek-evening-min"),
  hefsekEveningTime:    document.querySelector("#hefsek-evening-time"),
  hefsekMikvehToggle:   document.querySelector("#hefsek-mikveh-toggle"),
  hefsekMikvehTimeRow:  document.querySelector("#hefsek-mikveh-time-row"),
  hefsekMikvehTime:     document.querySelector("#hefsek-mikveh-time"),
  notifSoundSelect:     document.querySelector("#notif-sound-select"),
  notifSoundTest:       document.querySelector("#notif-sound-test"),
  notifSoundFileRow:    document.querySelector("#notif-sound-file-row"),
  notifSoundFile:       document.querySelector("#notif-sound-file"),
  notifSoundFileBtn:    document.querySelector("#notif-sound-file-btn"),
  notifSoundFileName:   document.querySelector("#notif-sound-file-name"),
  notifActiveBanner:  document.querySelector("#notif-active-banner"),
  notifActiveText:    document.querySelector("#notif-active-text"),
  notifActiveDismiss: document.querySelector("#notif-active-dismiss"),
  notifRepeatToggle:  document.querySelector("#notif-repeat-toggle"),
  notifRepeatFields:  document.querySelector("#notif-repeat-fields"),
  notifRepeatSec:     document.querySelector("#notif-repeat-sec"),
  notifRepeatMax:     document.querySelector("#notif-repeat-max"),
  pillsToggle:        document.querySelector("#pills-toggle"),
  pillsFields:        document.querySelector("#pills-fields"),
  pillsInterval:      document.querySelector("#pills-interval"),
  pillsTod:           document.querySelector("#pills-tod"),
  historyBtn:         document.querySelector("#history-btn"),
  historyModal:       document.querySelector("#history-modal"),
  historyBackdrop:    document.querySelector("#history-backdrop"),
  historyClose:       document.querySelector("#history-close"),
  historyTbody:       document.querySelector("#history-tbody"),
  historyEmpty:       document.querySelector("#history-empty"),
  historyHaflagot:    document.querySelector("#history-haflagot"),
  annualBtn:          document.querySelector("#annual-btn"),
  annualModal:        document.querySelector("#annual-modal"),
  annualBackdrop:     document.querySelector("#annual-backdrop"),
  annualClose:        document.querySelector("#annual-close"),
  annualGrid:         document.querySelector("#annual-grid"),
  annualTitle:        document.querySelector("#annual-modal-title"),
  annualPrevYear:     document.querySelector("#annual-prev-year"),
  annualNextYear:     document.querySelector("#annual-next-year"),
};

// ─────────────────────────────────────────────────────────────────────────────
// Storage keys
// ─────────────────────────────────────────────────────────────────────────────
const STORAGE = {
  entries:          "monthlyCalendar.entries.v2",
  view:             "monthlyCalendar.view.heb.v1",
  location:         "monthlyCalendar.location.v1",
  settings:         "monthlyCalendar.settings.v1",
  lastNotification: "monthlyCalendar.lastNotification.v1",
  soundData:        "monthlyCalendar.soundData.v1",
  tourSeen:         "monthlyCalendar.tourSeen.v1",
};

// ─────────────────────────────────────────────────────────────────────────────
// Hebcal bootstrap
// ─────────────────────────────────────────────────────────────────────────────
function resolveHDateCtor() {
  const b = window.hebcal || window.Hebcal || null;
  return (
    b?.HDate || b?.hdate?.HDate || b?.default?.HDate || window?.HDate || null
  );
}
let HDateCtor = resolveHDateCtor();

// ─────────────────────────────────────────────────────────────────────────────
// Generic date utils
// ─────────────────────────────────────────────────────────────────────────────
function startOfDay(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}
function sameYmd(a, b) {
  return a.getFullYear() === b.getFullYear()
      && a.getMonth()    === b.getMonth()
      && a.getDate()     === b.getDate();
}
function isoKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
}
function parseIsoKey(key) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(key));
  if (!m) return null;
  const dt = new Date(+m[1], +m[2]-1, +m[3]);
  if (dt.getMonth() !== +m[2]-1) return null;
  return Number.isFinite(dt.getTime()) ? dt : null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Intl formatters (fallbacks)
// ─────────────────────────────────────────────────────────────────────────────
const HEB_DAY_FMT       = new Intl.DateTimeFormat("he-IL-u-ca-hebrew", { day: "numeric" });
const HEB_MONTH_FMT     = new Intl.DateTimeFormat("he-IL-u-ca-hebrew", { month: "long" });
const HEB_YEAR_FMT      = new Intl.DateTimeFormat("he-IL-u-ca-hebrew", { year: "numeric" });
const HEB_FULL_FMT      = new Intl.DateTimeFormat("he-IL-u-ca-hebrew", {
  weekday: "long", day: "numeric", month: "long", year: "numeric",
});
const GREG_FULL_FMT     = new Intl.DateTimeFormat("he-IL", {
  weekday: "long", day: "numeric", month: "long", year: "numeric",
});
const GREG_MONTHYR_FMT  = new Intl.DateTimeFormat("he-IL", { month: "long", year: "numeric" });
const TIME_IL_FMT       = new Intl.DateTimeFormat("he-IL", {
  hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jerusalem", hour12: false,
});

function hebDayFallback(date)   { return HEB_DAY_FMT.format(date); }
function hebMonthYearFallback(date) {
  return `${HEB_MONTH_FMT.format(date)} ${HEB_YEAR_FMT.format(date)}`;
}
function hebFullStr(date)  { return HEB_FULL_FMT.format(date); }
function gregFullStr(date) { return GREG_FULL_FMT.format(date); }
const TIME_LOCAL_FMT = new Intl.DateTimeFormat("he-IL", { hour: "2-digit", minute: "2-digit", hour12: false });
/** שעה לתצוגה. מיקום בישראל — שעון ישראל; מיקום בחו״ל — שעון המכשיר */
function formatILTime(d) {
  if (!d) return "—";
  let inIsrael = true;
  try {
    const loc = loadLocation();
    inIsrael = loc.lat > 29 && loc.lat < 33.6 && loc.lng > 34 && loc.lng < 36.2;
  } catch {}
  return (inIsrael ? TIME_IL_FMT : TIME_LOCAL_FMT).format(d);
}

// ─────────────────────────────────────────────────────────────────────────────
// Gematriya helpers — משתמשים ב-gematriya() של Hebcal ישירות
// ─────────────────────────────────────────────────────────────────────────────

// שמות חודשים עבריים (אינדקס 1-13)
const HEB_MONTH_NAMES = [
  "", "ניסן", "אייר", "סיוון", "תמוז", "אב", "אלול",
  "תשרי", "חשוון", "כסלו", "טבת", "שבט", "אדר", "אדר ב׳",
];

function resolveGematriyaFn() {
  const b = window.hebcal || window.Hebcal || null;
  return b?.gematriya || b?.default?.gematriya || null;
}

/** המר מספר לאותיות גימטריה (למשל 15 → ט״ו, 5786 → תשפ״ו) */
function numToGem(n) {
  const fn = resolveGematriyaFn();
  if (fn) try { return String(fn(n) || "").trim(); } catch {}
  // fallback: Intl (מחזיר לפעמים ספרות, לפחות לא קורס)
  return String(n);
}

function isHebLeapYear(hYear) {
  try {
    if (typeof HDateCtor?.isLeapYear === "function") return HDateCtor.isLeapYear(hYear);
    return !!new HDateCtor(1, 7, hYear).isLeapYear?.();
  } catch { return false; }
}

/** שם החודש העברי. hYear (רשות) — כדי להציג "אדר א׳" בשנה מעוברת */
function hebMonthName(hMonth, hYear) {
  if (hMonth === 12 && hYear && isHebLeapYear(hYear)) return "אדר א׳";
  return HEB_MONTH_NAMES[hMonth] || String(hMonth);
}

/** תאריך עברי בגימטריה לתא לוח */
function hebDayGem(date) {
  if (!HDateCtor) return hebDayFallback(date);
  try { return numToGem(new HDateCtor(date).getDate()); }
  catch { return hebDayFallback(date); }
}

/** כותרת "חודש שנה" בגימטריה, למשל "ניסן תשפ״ו" */
function hebMonthYearGem(hYear, hMonth) {
  return `${hebMonthName(hMonth, hYear)} ${numToGem(hYear)}`;
}

/** תאריך עברי מלא בגימטריה, למשל "יום שני, ט״ו ניסן תשפ״ו" */
function hebFullGem(date) {
  if (!HDateCtor) return hebFullStr(date);
  try {
    const hd  = new HDateCtor(date);
    const dow = new Intl.DateTimeFormat("he-IL", { weekday: "long" }).format(date);
    return `${dow}, ${numToGem(hd.getDate())} ${hebMonthName(hd.getMonth(), hd.getFullYear())} ${numToGem(hd.getFullYear())}`;
  } catch { return hebFullStr(date); }
}

// ─────────────────────────────────────────────────────────────────────────────
// Hebrew calendar navigation
// ─────────────────────────────────────────────────────────────────────────────
function firstGregOfHebMonth(hYear, hMonth) {
  if (!HDateCtor) return new Date();
  return new HDateCtor(1, hMonth, hYear).greg();
}

function getHebDaysInMonth(hYear, hMonth) {
  if (!HDateCtor) return 30;
  try {
    const hd = new HDateCtor(1, hMonth, hYear);
    if (typeof hd.daysInMonth        === "function") return hd.daysInMonth();
    if (typeof HDateCtor.daysInMonth === "function") return HDateCtor.daysInMonth(hMonth, hYear);
    // fallback: try day 30
    return new HDateCtor(30, hMonth, hYear).getMonth() === hMonth ? 30 : 29;
  } catch { return 30; }
}

function addHebMonths(hYear, hMonth, delta) {
  if (!HDateCtor) return { year: hYear, month: hMonth };
  try {
    // חשבון ידני — מונע קפיצת שני חודשים כשה-add() של Hebcal מוסיף ימים במקום חודשים
    const monthsInYear = (yr) => {
      try {
        if (typeof HDateCtor.isLeapYear === "function") return HDateCtor.isLeapYear(yr) ? 13 : 12;
        return new HDateCtor(1, 7, yr).isLeapYear?.() ? 13 : 12;
      } catch { return 12; }
    };
    let y = hYear, m = hMonth;
    for (let i = 0; i < Math.abs(delta); i++) {
      if (delta > 0) {
        m++;
        if (m > monthsInYear(y)) {
          m = 1;   // אדר/אדר-ב' → ניסן — אותה שנה עברית
        } else if (m === 7) {
          y++;     // אלול → תשרי — שנה עברית חדשה
        }
      } else {
        m--;
        if (m === 0) {
          m = monthsInYear(y); // ניסן → אדר/אדר-ב' — אותה שנה עברית
        } else if (m === 6) {
          y--;     // תשרי → אלול — שנה עברית קודמת
        }
      }
    }
    return { year: y, month: m };
  } catch { return { year: hYear, month: hMonth }; }
}

function todayHebDate() {
  if (!HDateCtor) return null;
  try {
    const hd = new HDateCtor(halachicToday());
    return { year: hd.getFullYear(), month: hd.getMonth() };
  } catch { return null; }
}

/**
 * "היום" ההלכתי כתאריך לועזי של משבצת בלוח. משבצת = תאריך עברי שמתחיל
 * בלילה שלפניו, ולכן אחרי השקיעה "היום" הוא כבר המשבצת של מחר.
 */
function halachicToday() {
  const now   = new Date();
  const today = startOfDay(now);
  try {
    const loc = loadLocation();
    const sun = getSunTimes(now, loc.lat, loc.lng);
    if (sun && now > sun.sunset) {
      return new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    }
  } catch {}
  return today;
}

// ─────────────────────────────────────────────────────────────────────────────
// Sunrise / Sunset  (NOAA algorithm + optional Hebcal Zmanim)
// ─────────────────────────────────────────────────────────────────────────────

/** Pure-JS NOAA sunrise equation (accurate ~1-2 min for Israel) */
function calcSunTimes(date, lat, lng) {
  const toR = x => x * Math.PI / 180;
  const toD = x => x * 180 / Math.PI;

  const Y = date.getFullYear(), M = date.getMonth() + 1, D = date.getDate();
  const A  = Math.trunc((14 - M) / 12);
  const Yy = Y + 4800 - A, Mm = M + 12 * A - 3;
  // Julian Day Number (noon-based integer) — ללא -0.5 כדי לא לקזז 12 שעות
  const JD = D + Math.trunc((153 * Mm + 2) / 5) + 365 * Yy
           + Math.trunc(Yy / 4) - Math.trunc(Yy / 100)
           + Math.trunc(Yy / 400) - 32045;

  const n     = JD - 2451545.0;
  const Jstar = n - lng / 360;
  const Mval  = ((357.5291 + 0.98560028 * Jstar) % 360 + 360) % 360;
  const Mr    = toR(Mval);
  const C     = 1.9148 * Math.sin(Mr) + 0.020 * Math.sin(2*Mr) + 0.0003 * Math.sin(3*Mr);
  const lamR  = toR(((Mval + 102.9372 + C + 180) % 360 + 360) % 360);
  const Jtr   = 2451545.0 + Jstar + 0.0053 * Math.sin(Mr) - 0.0069 * Math.sin(2 * lamR);

  const sinDec = Math.sin(lamR) * Math.sin(toR(23.4397));
  const cosDec = Math.cos(Math.asin(sinDec));
  const cosH0  = (Math.sin(toR(-0.833)) - Math.sin(toR(lat)) * sinDec)
               / (Math.cos(toR(lat)) * cosDec);

  if (Math.abs(cosH0) > 1) return null; // polar
  const H0 = toD(Math.acos(cosH0));
  const jdMs = jd => new Date((jd - 2440587.5) * 86400000);

  return { sunrise: jdMs(Jtr - H0 / 360), sunset: jdMs(Jtr + H0 / 360) };
}

/** Try Hebcal Zmanim first, fall back to NOAA */
// הניסיון להשתמש ב-Zmanim של Hebcal נזרק בכל קריאה (החתימה שם היא
// new Zmanim(geoLocation, date, useElevation) ולא (date, lat, lng)), ולכן בפועל
// תמיד חושב calcSunTimes — שנבדק ומדויק לכדי דקה. הוסר כדי לא לזרוק שגיאות לחינם.
function getSunTimes(date, lat, lng) {
  return calcSunTimes(date, lat, lng);
}

// ─────────────────────────────────────────────────────────────────────────────
// Location
// ─────────────────────────────────────────────────────────────────────────────
const PRESET_CITIES = [
  { name: "ירושלים", lat: 31.7683, lng: 35.2137 },
  { name: "תל אביב",  lat: 32.0853, lng: 34.7818 },
  { name: "חיפה",    lat: 32.7940, lng: 34.9896 },
  { name: "באר שבע", lat: 31.2518, lng: 34.7913 },
  { name: "אילת",    lat: 29.5577, lng: 34.9519 },
];
const DEFAULT_LOC = { lat: 31.7683, lng: 35.2137, name: "ירושלים" };

function loadLocation() {
  return loadJson(STORAGE.location, DEFAULT_LOC);
}
/** קריאת שדה דקות — 0 הוא ערך חוקי ולכן אי אפשר להשתמש ב-|| */
function parseMinutes(raw, fallback) {
  const v = parseInt(raw, 10);
  return Number.isNaN(v) ? fallback : Math.max(0, v);
}

function saveLocation(lat, lng, name) {
  saveJson(STORAGE.location, { lat, lng, name, tz: "Asia/Jerusalem" });
  renderLocationStatus(name);
  // זמני השקיעה/זריחה השתנו — הלוח והתזכורות (המקומיות ובשרת) חייבים להתעדכן
  try { renderMonth(); } catch {}
  try { checkDailyNotifications(); } catch {}
}
function renderLocationStatus(name) {
  if (els.locationStatus) els.locationStatus.textContent = name || "לא הוגדר";
}

// שם תצוגה למיקום שזוהה ב-GPS. הקואורדינטות נשארות במכשיר בלבד —
// אין שליחה לשרת חיצוני לצורך זיהוי שם העיר (כמובטח במדיניות הפרטיות).
const GPS_LOCATION_NAME = "המיקום שלי (GPS)";

// ─────────────────────────────────────────────────────────────────────────────
// Storage helpers
// ─────────────────────────────────────────────────────────────────────────────
function loadJson(key, fallback) {
  try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; }
  catch { return fallback; }
}
let storageWarned = false;
function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    // מכסת האחסון מלאה (או חסימת אחסון בדפדפן) — בלי אזהרה הנתונים פשוט לא נשמרים בשקט
    console.error("saveJson failed", key, err);
    if (!storageWarned) {
      storageWarned = true;
      alert("לא הצלחנו לשמור את הנתונים במכשיר — ייתכן שהאחסון מלא.\n" +
            "מומלץ לייצא גיבוי (הגדרות ← שיתוף) ולפנות מקום בדפדפן.");
    }
    return;
  }
  // שינוי ברשומות משנה את מועדי הפרישה — מעדכנים את ההתראות המתוזמנות
  if (key === STORAGE.entries) refreshNotificationsSoon();
}

// ─────────────────────────────────────────────────────────────────────────────
// Settings
// ─────────────────────────────────────────────────────────────────────────────
const DEFAULT_SETTINGS = {
  ozEnabled: false, ozType: "all",
  day31Enabled: false, fullDayEnabled: false,
  multiHaflagahEnabled:   false,
  sightingEndEnabled:     false,
  weekdayVesetEnabled:    false,
  fixedHaflagahMethod: "beit_yosef",  // ב״י | rashal | taz
  theme: "light",
  notificationsEnabled: false,
  notif1Name: "", notif2Name: "",
  reminderStartMin: 0, reminderEndMin: 30,
  notif1FixedTime: "", notif2FixedTime: "",
  notifSound:       "default",
  notifRepeat:      false,
  notifRepeatSec:   60,
  notifRepeatMaxMin: 10,
  // ── הפסק טהרה ──
  hefsekMinDay: 4,            // יום מינימלי להפסק (4/5/6/7)
  hefsekReminderMin: 30,      // דקות לפני שקיעה לתזכורת הפסק טהרה
  hefsekReminderTime: "",     // שעה קבועה לתזכורת הפסק (ריק = לפי דקות)
  hefsekMorningMin: 0,        // דקות אחרי זריחה לבדיקת בוקר
  hefsekMorningTime: "07:00", // שעה קבועה לבדיקת בוקר (גוברת על דקות)
  hefsekEveningMin: 30,       // דקות לפני שקיעה לבדיקת ערב
  hefsekEveningTime: "",      // שעה קבועה לבדיקת ערב (ריק = לפי דקות)
  hefsekMikvehReminder: true, // תזכורת טבילה ביום 7
  hefsekMikvehTime: "",       // שעה קבועה לתזכורת טבילה (ריק = לפי שקיעה)
  // ── ייצוא ICS ──
  icsAlarm: "morning",
  // ── גלולות ──
  pillsEnabled:  false,
  pillsInterval: 4,
  pillsTod:      "day",
};

function loadSettings() {
  return { ...DEFAULT_SETTINGS, ...loadJson(STORAGE.settings, {}) };
}
function saveSettings(s) {
  saveJson(STORAGE.settings, s);
  refreshNotificationsSoon(); // שעות ודקות התזכורת, שיטות החישוב — משפיעים על ההתראות שתוזמנו
}

const THEMES = ["dark", "light", "floral", "jerusalem", "parchment", "sage", "pearl"];
const THEME_COLORS = {
  dark: "#130a1e", light: "#fdf4ff", floral: "#fff8f4", jerusalem: "#171127",
  parchment: "#f8f0e2", sage: "#eef3e9", pearl: "#effaf8",
};

function normalizeTheme(theme) {
  return THEMES.includes(theme) ? theme : DEFAULT_SETTINGS.theme;
}

/** החלת ערכת נושא על ה-body וסנכרון גלריית הבחירה */
function applyTheme(theme) {
  const selectedTheme = normalizeTheme(theme);
  document.body.classList.remove(...THEMES.filter((name) => name !== "dark").map((name) => `theme-${name}`));
  if (selectedTheme !== "dark") document.body.classList.add(`theme-${selectedTheme}`);
  els.themeChoices?.forEach((choice) => {
    choice.setAttribute("aria-pressed", String(choice.dataset.themeChoice === selectedTheme));
  });
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[selectedTheme]);
  return selectedTheme;
}

// ─────────────────────────────────────────────────────────────────────────────
// Sound engine
// ─────────────────────────────────────────────────────────────────────────────
let _audioCtx = null;
function _getAudioCtx() {
  if (!_audioCtx || _audioCtx.state === "closed") {
    _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (_audioCtx.state === "suspended") _audioCtx.resume();
  return _audioCtx;
}

/** מנגן צליל התראה לפי סוג */
function playNotificationSound(type) {
  if (!type || type === "default" || type === "silent") return;

  if (type === "custom") {
    const data = localStorage.getItem(STORAGE.soundData);
    if (data) {
      try { new Audio(data).play().catch(() => {}); } catch {}
    }
    return;
  }

  try {
    const ctx = _getAudioCtx();
    if (type === "bell") {
      // פעמון — גל סינוס עם דעיכה
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value = 880; osc.type = "sine";
      gain.gain.setValueAtTime(0.45, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2);
      osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 2);
    } else if (type === "chime") {
      // צלצול עדין — שני תדרים עוקבים
      [[880, 0, 1.2], [1320, 0.14, 1.1]].forEach(([freq, delay, dur]) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.frequency.value = freq; osc.type = "sine";
        const t = ctx.currentTime + delay;
        gain.gain.setValueAtTime(0.3, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.start(t); osc.stop(t + dur);
      });
    } else if (type === "beeps") {
      // שלוש פעימות קצרות
      [0, 0.22, 0.44].forEach(delay => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.frequency.value = 660; osc.type = "square";
        const t = ctx.currentTime + delay;
        gain.gain.setValueAtTime(0.2, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
        osc.start(t); osc.stop(t + 0.14);
      });
    }
  } catch {}
}

const notifEngine = { active: null }; // { id, intervalId, timeoutId }

function stopRepeatSound() {
  if (!notifEngine.active) return;
  clearInterval(notifEngine.active.intervalId);
  clearTimeout(notifEngine.active.timeoutId);
  notifEngine.active = null;
  if (els.notifActiveBanner) els.notifActiveBanner.hidden = true;
}

/** מנגן צליל ואם מופעל חזרה — חוזר עד לחיצת "עצרי" או עד גבול זמן */
function startRepeatSound(type, id, title) {
  if (notifEngine.active?.id === id) return;  // אותה התראה כבר פעילה
  stopRepeatSound();
  playNotificationSound(type);
  if (!state.settings.notifRepeat) return;
  const sec    = parseInt(state.settings.notifRepeatSec)    || 60;
  const maxMin = parseInt(state.settings.notifRepeatMaxMin) || 10;
  if (els.notifActiveBanner) {
    els.notifActiveBanner.hidden = false;
    if (els.notifActiveText) els.notifActiveText.textContent = `🔔 ${title || "תזכורת פעילה"}`;
  }
  const intervalId = setInterval(() => {
    playNotificationSound(type);
    navigator.vibrate?.([200, 100, 200]);
  }, sec * 1000);
  const timeoutId = setTimeout(stopRepeatSound, maxMin * 60 * 1000);
  notifEngine.active = { id, intervalId, timeoutId };
}

document.addEventListener("visibilitychange", () => { if (document.hidden) stopRepeatSound(); });
window.addEventListener("beforeunload", stopRepeatSound);

// טיימרים של התראות מתוזמנות — מבוטלים בכל הרצה מחדש (למשל אחרי מחיקת ראייה)
let notifTimers = [];
let notifRefreshPending = false;

/** הרצה מחדש של ההתראות אחרי שינוי ברשומות (מקובץ — פעם אחת לכל סבב שינויים) */
function refreshNotificationsSoon() {
  if (notifRefreshPending) return;
  notifRefreshPending = true;
  setTimeout(() => { notifRefreshPending = false; checkDailyNotifications(); }, 0);
}

/**
 * הצגת התראת מערכת. דרך ה-service worker כשאפשר: Chrome באנדרואיד אינו תומך ב-new Notification()
 * מתוך דף, וכך גם לחיצה על ההתראה מחזירה לאפליקציה. בלי service worker — הדרך הישנה.
 */
async function showAppNotification(title, opts) {
  try {
    const reg = await Promise.race([
      navigator.serviceWorker?.ready,
      new Promise(resolve => setTimeout(resolve, 1500)),
    ]);
    if (reg?.showNotification) { await reg.showNotification(title, opts); return; }
  } catch {}
  new Notification(title, opts);
}

/** בדיקת התראות יומית — בעליית האפליקציה, אחרי שינויים, ומחדש בכל חצות */
function checkDailyNotifications() {
  notifTimers.forEach(clearTimeout);
  notifTimers = [];
  syncPushUI();

  // בדפדפנים שלא תומכים ב-Notifications — יציאה שקטה
  if (!("Notification" in window)) return;
  if (!state.settings?.notificationsEnabled) return;
  if (Notification.permission !== "granted") return;

  // התראות דרך השרת (אם הופעלו): מעדכנים את השרת. התזמון במכשיר ממשיך לפעול כרשת ביטחון
  // (שרת לא זמין, סינון) — כפילות נמנעת דרך רשימת "הוצגו" המשותפת עם ה-service worker.
  pushSyncSoon();

  const now      = new Date();
  const todayKey = isoKey(now);

  // הרצה מחדש אחרי חצות — אם האפליקציה נשארת פתוחה, היום החדש מקבל את התזכורות שלו
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 1);
  notifTimers.push(setTimeout(checkDailyNotifications, nextMidnight - now));

  // טעינת רשומת "מה נשלח היום" — { "YYYY-MM-DD": ["id1","id2",...] }
  let sentLog = {};
  try { sentLog = JSON.parse(localStorage.getItem(STORAGE.lastNotification) || "{}"); } catch {}
  // ניקוי תאריכים ישנים
  for (const k of Object.keys(sentLog)) { if (k !== todayKey) delete sentLog[k]; }
  if (!sentLog[todayKey]) sentLog[todayKey] = [];
  const sentSet = new Set(sentLog[todayKey]);

  const saveSent = () => {
    sentLog[todayKey] = [...sentSet];
    localStorage.setItem(STORAGE.lastNotification, JSON.stringify(sentLog));
  };

  /** שליחת התראה אחת (אם לא נשלחה עדיין) */
  const inFlight = new Set();
  const send = async (id, title, body) => {
    if (sentSet.has(id) || inFlight.has(id)) return;
    inFlight.add(id);
    const pushId = `${todayKey}:${id}`;   // אותו מזהה שבו ה-service worker מציג את התזכורת מהשרת
    try {
      // ייתכן שהצלצול מהשרת כבר הציג את התזכורת הזו
      if (state.settings.pushEnabled && await pushWasShown(pushId)) {
        sentSet.add(id); saveSent();
        return;
      }
      const soundType = state.settings.notifSound || "default";
      const notifOpts = { body, icon: "./icon-192.png", lang: "he", dir: "rtl", tag: pushId };
      // כשמנגנים צליל מותאם — מושתקים את צליל המערכת
      if (soundType !== "default") notifOpts.silent = true;
      await showAppNotification(`טהרת אסתר — ${title}`, notifOpts);
      startRepeatSound(soundType, id, title);
      sentSet.add(id);
      saveSent();
      if (state.settings.pushEnabled) pushMarkShown(pushId);
    } catch {} finally { inFlight.delete(id); }
  };

  /** תזמון התראה — מיידית אם הזמן כבר עבר, אחרת setTimeout */
  const scheduleAt = (targetTime, id, title, body) => {
    const delay = targetTime.getTime() - now.getTime();
    if (delay < -60_000) return;          // עבר לפני יותר מדקה — דלג
    // 26 שעות: מכסה יום מלא מ-00:01 (כולל תזכורות ערב/טבילה מאוחרות) + יום מעבר לשעון חורף
    if (delay > 26 * 3_600_000) return;
    if (delay <= 0) {
      send(id, title, body);
    } else {
      notifTimers.push(setTimeout(() => {
        // בדיקה מחדש מ-localStorage — מונע כפילות אם checkDailyNotifications נקראה פעמיים
        try {
          const freshLog = JSON.parse(localStorage.getItem(STORAGE.lastNotification) || "{}");
          if ((freshLog[todayKey] || []).includes(id)) return;
        } catch {}
        send(id, title, body);
      }, delay));
    }
  };

  const { marks } = computeMarks();
  for (const r of buildRemindersForDay(now, marks)) scheduleAt(r.at, r.id, r.title, r.body);
}

/**
 * כל התזכורות של יום לועזי אחד — מקור אחד גם להתראות במכשיר וגם לשרת ההתראות.
 * @param {Date}   day   — יום לועזי (כל שעה ביום)
 * @param {Object} marks — תוצאת computeMarks().marks
 * @returns {Array<{at: Date, id: string, title: string, body: string}>}
 */
function buildRemindersForDay(day, marks) {
  const out = [];
  const d0       = startOfDay(day);
  const todayKey = isoKey(d0);
  const loc = loadLocation();
  const sun = getSunTimes(new Date(d0.getFullYear(), d0.getMonth(), d0.getDate(), 12), loc.lat, loc.lng);
  if (!sun) return out;
  const { sunrise, sunset } = sun;
  const add = (at, id, title, body) => { if (at && !isNaN(at)) out.push({ at, id, title, body }); };

  // ── תזכורות וסת ──
  // משבצת בלוח = תאריך עברי שמתחיל בלילה שלפניו. לכן ביום לועזי "היום":
  //   עונת יום של משבצת היום   — מהזריחה עד השקיעה היום (פתיחה + בדיקה)
  //   עונת לילה של משבצת מחר  — מתחילה היום בשקיעה (פתיחה)
  //   עונת לילה של משבצת היום — התחילה אתמול בשקיעה, נגמרת בזריחה היום (בדיקה)
  const VESET_CATS = new Set(["veset", "veset-rare", "veset-pills"]);
  const vesetMarks = (key, tod) => (marks[key] || []).filter(m => VESET_CATS.has(m.cat) && m.tod === tod);
  const tomorrowKey  = isoKey(new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + 1));
  const dayToday     = vesetMarks(todayKey, "day");
  const nightToday   = vesetMarks(todayKey, "night");
  const nightTonight = vesetMarks(tomorrowKey, "night");

  const startMin   = state.settings.reminderStartMin ?? 0;
  const endMin     = state.settings.reminderEndMin   ?? 30;
  const fixedTime1 = state.settings.notif1FixedTime || state.settings.reminderFixedTime || "";
  const fixedTime2 = state.settings.notif2FixedTime || "";
  const label1     = state.settings.notif1Name || "תחילת עונת פרישה";
  const label2     = state.settings.notif2Name || "זמן לבדיקה";
  const names      = (list) => list.map(m => m.label).join(", ");
  const before     = (base, min) => new Date(base.getTime() - min * 60_000);
  const atFixed    = (hhmm) => {
    const [hh, mm] = hhmm.split(":").map(Number);
    return new Date(d0.getFullYear(), d0.getMonth(), d0.getDate(), hh, mm);
  };
  // שעת "בדיקת בוקר" (הגדרות → תזכורות): שעה קבועה גוברת על דקות אחרי הזריחה.
  // משמשת לשבעה נקיים וגם לבדיקה שבסוף עונת לילה — רוב הנשים קמות אחרי הזריחה ובודקות כשהן קמות.
  const morningCheckTime = () => {
    const morningFixed = state.settings.hefsekMorningTime || "";
    if (morningFixed) return atFixed(morningFixed);
    return new Date(sunrise.getTime() + (state.settings.hefsekMorningMin ?? 0) * 60_000);
  };

  // ── תזכורת ראשונה: פתיחת עונה ──
  if (fixedTime1) {
    const opening = [...dayToday, ...nightTonight];
    if (opening.length) add(atFixed(fixedTime1), `fixed1-${fixedTime1}`, label1, names(opening));
  } else {
    if (dayToday.length) {
      add(before(sunrise, startMin), "day-start", label1,
        `זריחה בשעה ${formatILTime(sunrise)} — ${names(dayToday)}`);
    }
    if (nightTonight.length) {
      add(before(sunset, startMin), "night-start", label1,
        `שקיעה בשעה ${formatILTime(sunset)} — ${names(nightTonight)}`);
    }
  }

  // ── תזכורת שנייה: זמן לבדיקה לפני סוף העונה ──
  if (fixedTime2) {
    const ending = [...nightToday, ...dayToday];
    if (ending.length) add(atFixed(fixedTime2), `fixed2-${fixedTime2}`, label2, names(ending));
  } else {
    if (nightToday.length) {
      // סוף עונת לילה — בדיקה כשקמים בבוקר (שעת "בדיקת בוקר"), לא לפני הזריחה
      add(morningCheckTime(), "night-check", label2,
        `בוקר טוב — בדיקה לסיום עונת הלילה: ${names(nightToday)}`);
    }
    if (dayToday.length) {
      add(before(sunset, endMin), "day-check", label2,
        `עוד ${endMin} דק׳ עד השקיעה — ${names(dayToday)}`);
    }
  }

  // ── תזכורת הפסק טהרה — רק ביום המדויק ──
  const lastVest = getSortedEntries()[0];
  if (lastVest) {
    const targetDate = getCurrentHefsekTargetDate(lastVest.iso);
    const vestDate   = parseIsoKey(lastVest.iso);
    if (targetDate && sameYmd(d0, targetDate) && !hasValidHefsekAfter(vestDate)) {
      const fixedT  = state.settings.hefsekReminderTime || "";
      const hefsekT = fixedT ? atFixed(fixedT)
        : new Date(sunset.getTime() - (state.settings.hefsekReminderMin ?? 30) * 60_000);
      add(hefsekT, `hefsek-reminder-${todayKey}`, "הפסק טהרה", "הגיע הזמן לעשות הפסק טהרה לפני השקיעה");
    }
  }

  // ── תזכורות שבעה נקיים ──
  const nekiimDay = isShivaNekiimDay(todayKey);
  if (nekiimDay) {
    add(morningCheckTime(), `nekiim-morning-${todayKey}`, `בדיקת בוקר (יום ${nekiimDay})`, "בוקר טוב, לא לשכוח בדיקת בוקר של שבעה נקיים");

    // בדיקת ערב — שעה קבועה גוברת על דקות לפני שקיעה
    const eveningFixed = state.settings.hefsekEveningTime || "";
    const eveningT = eveningFixed ? atFixed(eveningFixed)
      : new Date(sunset.getTime() - (state.settings.hefsekEveningMin ?? 30) * 60_000);
    add(eveningT, `nekiim-evening-${todayKey}`, `בדיקת ערב (יום ${nekiimDay})`, "לא לשכוח בדיקת ערב לפני השקיעה");

    // ── תזכורת טבילה — רק ביום 7 ──
    if (nekiimDay === 7 && state.settings.hefsekMikvehReminder !== false) {
      const mikvehTime = state.settings.hefsekMikvehTime || "";
      add(mikvehTime ? atFixed(mikvehTime) : new Date(sunset), `mikveh-${todayKey}`, "ערב טבילה", "היום בערב טבילה.");
    }
  }
  return out;
}

// ─────────────────────────────────────────────────────────────────────────────
// Popover
// ─────────────────────────────────────────────────────────────────────────────
let popoverAnchorRect = null;

function closePopover() {
  els.popover.hidden = true;
  els.popoverTitle.textContent = "";
  els.popoverBody.textContent  = "";
  els.popoverActions.innerHTML = "";
  popoverAnchorRect = null;
}

function positionPopover() {
  if (els.popover.hidden || !popoverAnchorRect) return;
  const card = els.popover.querySelector(".popover__card");
  if (!card) return;
  const pad = 10, vw = window.innerWidth, vh = window.innerHeight;
  const cr = card.getBoundingClientRect();
  let left = popoverAnchorRect.left;
  let top  = popoverAnchorRect.bottom + 8;
  if (left + cr.width  + pad > vw) left = vw - cr.width  - pad;
  if (left < pad) left = pad;
  if (top  + cr.height + pad > vh) top  = popoverAnchorRect.top - cr.height - 8;
  if (top  < pad) top  = pad;
  card.style.left = `${Math.round(left)}px`;
  card.style.top  = `${Math.round(top)}px`;
}

function openPopover({ title, bodyText, bodyHTML, actions, anchorRect }) {
  els.popoverTitle.textContent = title || "";
  if (bodyHTML) {
    els.popoverBody.innerHTML = bodyHTML;
  } else {
    els.popoverBody.textContent  = bodyText || "";
  }
  els.popoverActions.innerHTML = "";
  popoverAnchorRect = anchorRect || null;
  for (const a of actions || []) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = a.className || "btn";
    btn.textContent = a.label;
    // onClick רץ לפני closePopover כדי לאפשר קריאת ערכי textarea
    btn.addEventListener("click", () => { a.onClick?.(); closePopover(); });
    els.popoverActions.appendChild(btn);
  }
  els.popover.hidden = false;
  requestAnimationFrame(positionPopover);
}

function isClickInsidePopover(target) {
  const card = els.popover.querySelector(".popover__card");
  return card ? card.contains(target) : false;
}

document.addEventListener("click", (e) => {
  if (els.popover.hidden) return;
  if (e.target?.getAttribute?.("data-popover-close") === "1") return closePopover();
  if (!isClickInsidePopover(e.target)) closePopover();
});
window.addEventListener("keydown",  e => { if (e.key === "Escape" && !els.popover.hidden) closePopover(); });
window.addEventListener("resize",   () => positionPopover());
window.addEventListener("scroll",   () => positionPopover(), true);

// ─────────────────────────────────────────────────────────────────────────────
// App state
// ─────────────────────────────────────────────────────────────────────────────
//
// מבנה רשומת יום ב-state.entries[isoKey]:
//   tod?:           "day" | "night"          — ראיית וסת
//   feelings?:      string                   — הערת תחושות
//   hefsek?:        "ok" | "fail"            — תוצאת הפסק טהרה
//   shivaNekiimDay?: 1–7                     — מספר יום בז׳ נקיים
//   checkMorning?:  "ok" | "fail"            — בדיקת בוקר בז׳ נקיים
//   checkEvening?:  "ok" | "fail"            — בדיקת ערב בז׳ נקיים
//   updatedAt:      number                   — timestamp
//
let state = {
  viewHYear:   null,
  viewHMonth:  null,
  selectedIso: null,
  entries:     loadJson(STORAGE.entries, {}),
  settings:    loadSettings(),
};

// ─────────────────────────────────────────────────────────────────────────────
// Entry helpers
// ─────────────────────────────────────────────────────────────────────────────
function getSortedEntries() {
  const list = [];
  for (const [iso, rec] of Object.entries(state.entries || {})) {
    if (!rec || (rec.tod !== "day" && rec.tod !== "night")) continue;
    const dt = parseIsoKey(iso);
    if (dt) list.push({ iso, date: dt, tod: rec.tod, updatedAt: Number(rec.updatedAt) || 0 });
  }
  return list.sort((a, b) => b.date - a.date);
}
/** מספר ימי ההפלגה מהראייה הקודמת עד הראייה ב-iso (כולל שני הימים), או null אם אין ראייה קודמת */
function haflagahDaysFor(iso) {
  const list = getSortedEntries();               // מהחדשה לישנה
  const i = list.findIndex(e => e.iso === iso);
  if (i < 0 || i + 1 >= list.length || !HDateCtor) return null;
  try {
    const curr = new HDateCtor(list[i].date), prev = new HDateCtor(list[i + 1].date);
    return Math.abs(curr.abs() - prev.abs()) + 1;
  } catch { return null; }
}
function adjustForNight(date, tod) {
  return tod !== "night" ? date : new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
}

// ─────────────────────────────────────────────────────────────────────────────
// הפסק טהרה — חישובים
// ─────────────────────────────────────────────────────────────────────────────

/**
 * מחזיר את התאריך המוקדם ביותר שבו מותר לעשות הפסק טהרה.
 * @param {string} vestIsoKey  — מפתח ISO של יום תחילת הווסת
 * @returns {Date|null}
 */
function getHefsekEligibleDate(vestIsoKey) {
  const vestDate = parseIsoKey(vestIsoKey);
  if (!vestDate) return null;
  const minDay = state.settings?.hefsekMinDay ?? 4;
  return new Date(vestDate.getFullYear(), vestDate.getMonth(), vestDate.getDate() + (minDay - 1));
}

/**
 * מחשב את היום המדויק לביצוע הפסק טהרה:
 * מתחיל מיום הכשירות הראשון, ודוחה קדימה יום אחד לכל הפסק שנכשל.
 * בדיקה פסולה בשבעה נקיים שוברת את הספירה — הפסק חדש אפשרי מאותו יום
 * (כמו הכפתור "בצע הפסק טהרה היום" בחלונית הבדיקה).
 */
function getCurrentHefsekTargetDate(lastVestIso) {
  const eligible = getHefsekEligibleDate(lastVestIso);
  if (!eligible) return null;
  const vestDate = parseIsoKey(lastVestIso);

  // איסוף הפסקים שנכשלו ובדיקות שנכשלו אחרי יום הכשירות, ממוין לפי תאריך
  const failures = [];
  for (const [iso, rec] of Object.entries(state.entries || {})) {
    const d = parseIsoKey(iso);
    if (!d || !vestDate || d <= vestDate || d < eligible) continue;
    if (rec?.hefsek === "fail") {
      failures.push({ d, next: new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1) });
    } else if (rec?.checkMorning === "fail" || rec?.checkEvening === "fail") {
      failures.push({ d, next: d });
    }
  }
  failures.sort((a, b) => a.d - b.d);

  let target = eligible;
  for (const { d, next } of failures) {
    if (d >= target) target = next;
  }
  return target;
}

/**
 * מחפש את ההפסק הטהרה האחרון שהצליח ובודק שהספירה לא נשברה אחריו.
 * ספירה "נשברה" אם באחד מ-7 הימים שלאחר ההפסק יש:
 *   - ראיית ווסת (tod: "day" | "night")
 *   - בדיקת בוקר או ערב שנכשלה (checkMorning/checkEvening: "fail")
 * @returns {{ start: Date, end: Date, hefsekIso: string }|null}
 *   start  = יום 1 (מחרת ההפסק), end = יום 7, hefsekIso = תאריך ההפסק עצמו
 */
function getShivaNekiimRange() {
  // מיון רשומות לפי תאריך, מהחדש לישן
  const sorted = Object.entries(state.entries || {})
    .map(([iso, rec]) => ({ iso, rec }))
    .filter(({ iso }) => parseIsoKey(iso) !== null)
    .sort((a, b) => parseIsoKey(b.iso) - parseIsoKey(a.iso));

  // מציאת ההפסק האחרון שהצליח
  const hefsekEntry = sorted.find(({ rec }) => rec?.hefsek === "ok");
  if (!hefsekEntry) return null;

  const hefsekDate = parseIsoKey(hefsekEntry.iso);
  if (!hefsekDate) return null;

  // 7 ימי ספירה: מחרת ההפסק (יום 1) עד יום 7
  for (let i = 1; i <= 7; i++) {
    const d   = new Date(hefsekDate.getFullYear(), hefsekDate.getMonth(), hefsekDate.getDate() + i);
    const key = isoKey(d);
    const rec = state.entries?.[key];
    if (!rec) continue;
    // ראיית ווסת — שוברת את הספירה
    if (rec.tod === "day" || rec.tod === "night") return null;
    // בדיקה שנכשלה — שוברת את הספירה
    if (rec.checkMorning === "fail" || rec.checkEvening === "fail") return null;
  }

  const start = new Date(hefsekDate.getFullYear(), hefsekDate.getMonth(), hefsekDate.getDate() + 1);
  const end   = new Date(hefsekDate.getFullYear(), hefsekDate.getMonth(), hefsekDate.getDate() + 7);
  return { start, end, hefsekIso: hefsekEntry.iso };
}

/**
 * האם יש הפסק טהרה תקין אחרי הוסת האחרון, שהספירה שאחריו לא נשברה
 * (בדיקה פסולה בשבעה נקיים מחייבת הפסק חדש).
 * @param {Date} vestDate — תאריך הוסת האחרון
 */
function hasValidHefsekAfter(vestDate) {
  const range = getShivaNekiimRange(); // null = אין הפסק תקין, או שהספירה נשברה
  if (!range || !vestDate) return false;
  const hefsekDate = parseIsoKey(range.hefsekIso);
  return !!hefsekDate && hefsekDate > vestDate;
}

/**
 * בודק אם תאריך נתון נמצא בתוך ז׳ נקיים פעילים.
 * @param {string} isoKeyParam  — מפתח ISO של התאריך לבדיקה
 * @returns {number|null}  — מספר היום (1–7) או null אם אינו בתוך הטווח
 */
function isShivaNekiimDay(isoKeyParam) {
  const range = getShivaNekiimRange();
  if (!range) return null;
  const d = parseIsoKey(isoKeyParam);
  if (!d) return null;
  const startMs = range.start.getTime();
  const endMs   = range.end.getTime();
  const dMs     = d.getTime();
  if (dMs < startMs || dMs > endMs) return null;
  return Math.round((dMs - startMs) / 86400000) + 1; // 1 = יום ראשון
}

// ─────────────────────────────────────────────────────────────────────────────
// Calculations (marks + summary)
// ─────────────────────────────────────────────────────────────────────────────
/** מחזיר תאריך גרגוריאני יום אחד לפני — עבור חישוב אור זרוע */
function prevDay(greg) {
  return new Date(greg.getFullYear(), greg.getMonth(), greg.getDate() - 1);
}

/**
 * מחזיר כמה חודשים עבריים יש בין שני HDate (שניהם מאותו יום בחודש).
 * hdOlder < hdNewer. מקסימום 24 חודשים.
 */
function hebMonthsApart(hdOlder, hdNewer) {
  let k = 0;
  let cur = { year: hdOlder.getFullYear(), month: hdOlder.getMonth() };
  const tgtY = hdNewer.getFullYear(), tgtM = hdNewer.getMonth();
  while (k <= 24) {
    if (cur.year === tgtY && cur.month === tgtM) return k;
    cur = addHebMonths(cur.year, cur.month, 1);
    k++;
  }
  return -1; // לא נמצא בטווח
}

/**
 * מחזיר מערך של הפלגות פעילות (לא נעקרות) מהיסטוריית הראיות.
 * הפלגה ישנה P (מראייה i+1 לראייה i) לא נעקרת אם הראייה שבאה אחריה (i-1)
 * הגיעה לפני מועד ההפלגה הצפוי (ראייה i + P - 1 ימים).
 * @param {Array} entries — מיון מחדש לישן (e0 = חדשה ביותר)
 * @returns {number[]} — הפלגות פעילות ייחודיות, מהחדשה לישנה
 */
function collectActiveHaflagot(entries) {
  if (!HDateCtor || entries.length < 2) return [];
  try {
    const hd = entries.map(e => new HDateCtor(e.date));
    const seen = new Set();
    const result = [];

    const addInterval = (n) => {
      if (n > 0 && !seen.has(n)) { seen.add(n); result.push(n); }
    };

    // הפלגה נוכחית תמיד נכנסת
    const currentInterval = hd[0].abs() - hd[1].abs() + 1;
    addInterval(currentInterval);

    // בדיקת הפלגות ישנות יותר.
    // הפלגה ישנה נעקרת רק אם הפלגה מאוחרת ממנה עברה את מועדה (כלומר גדולה ממנה).
    // לכן משווים למקסימום של כל ההפלגות החדשות ממנה, וממשיכים אחורה בלי break —
    // אחרת הפלגה ארוכה שלא נעקרה הייתה נעלמת (למשל ברצף 30 → 28 → 29).
    let maxNewer = currentInterval;
    for (let i = 1; i + 1 < hd.length; i++) {
      const olderInterval = hd[i].abs() - hd[i + 1].abs() + 1;
      if (olderInterval > maxNewer) {
        addInterval(olderInterval);   // לא נעקרה — מעולם לא הגיע יומה
        maxNewer = olderInterval;
      }
    }

    return result;
  } catch {
    return [];
  }
}

/**
 * בודק אם הראיה הנוכחית היא הפעם השנייה ברצף — הכנה לקביעות וסת.
 * מחזיר את סוג הדפוס אם נמצא, אחרת null.
 * @param {Array} entries — מיון מחדש לישן (e0 = חדשה ביותר)
 * @returns {{ type:"month", hDay:number, tod:string }
 *          |{ type:"haflagah", interval:number, tod:string }
 *          |null}
 */
function detectApproachingFixed(entries) {
  if (!HDateCtor || entries.length < 2) return null;
  const [e0, e1] = entries;
  if (e0.tod !== e1.tod) return null;
  try {
    const hd0 = new HDateCtor(e0.date);
    const hd1 = new HDateCtor(e1.date);
    // וסת חודש: אותו יום עברי בחודשים עוקבים
    if (hd0.getDate() === hd1.getDate() && hebMonthsApart(hd1, hd0) === 1) {
      return { type: "month", hDay: hd0.getDate(), tod: e0.tod };
    }
    // וסת הפלגה: אותה הפלגה פעמיים רצופות (דרושות 3 ראיות, כולן אותה עונה)
    if (entries.length >= 3 && entries[2].tod === e0.tod) {
      const hd2  = new HDateCtor(entries[2].date);
      const int01 = hd0.abs() - hd1.abs();
      const int12 = hd1.abs() - hd2.abs();
      if (int01 > 0 && int01 === int12) {
        return { type: "haflagah", interval: int01 + 1, tod: e0.tod };
      }
    }
  } catch {}
  return null;
}

/**
 * בודק אם הרשומות האחרונות קובעות וסת קבוע.
 * וסת חודש: 3 ראיות רצופות באותו יום עברי בחודשים עוקבים.
 * וסת הפלגה: 3 הפלגות שוות רצופות — כלומר 4 ראיות.
 * בשני המקרים כל הראיות חייבות להיות באותה עונה (יום/לילה).
 * @param {Array} entries — מיון מחדש לישן (כל הרשומות)
 * @returns {{ type:"month", hDay:number, tod:string }
 *          |{ type:"haflagah", interval:number, tod:string }
 *          |null}
 */
function detectFixedVeset(entries) {
  if (!HDateCtor || entries.length < 3) return null;
  const [e0, e1, e2, e3] = entries; // e0 = חדשה ביותר

  // 3 הראיות האחרונות חייבות להיות באותה עונה
  if (e0.tod !== e1.tod || e1.tod !== e2.tod) return null;

  try {
    const hd0 = new HDateCtor(e0.date);
    const hd1 = new HDateCtor(e1.date);
    const hd2 = new HDateCtor(e2.date);

    // וסת חודש קבוע: אותו יום עברי בחודשים עוקבים (הפרש חודש אחד בין כל שתיים)
    if (hd0.getDate() === hd1.getDate() && hd1.getDate() === hd2.getDate()) {
      const m21 = hebMonthsApart(hd2, hd1);
      const m10 = hebMonthsApart(hd1, hd0);
      if (m21 === 1 && m10 === 1) {
        return { type: "month", hDay: hd0.getDate(), tod: e0.tod };
      }
    }

    // וסת הפלגה קבוע: 3 הפלגות שוות = 4 ראיות, כולן באותה עונה
    if (e3 && e3.tod === e0.tod) {
      const hd3   = new HDateCtor(e3.date);
      const int01 = hd0.abs() - hd1.abs(); // חיובי: e0 מאוחרת מ-e1
      const int12 = hd1.abs() - hd2.abs();
      const int23 = hd2.abs() - hd3.abs();
      if (int01 > 0 && int01 === int12 && int12 === int23) {
        return { type: "haflagah", interval: int01 + 1, tod: e0.tod };
      }
    }
  } catch {}

  return null;
}

/**
 * מזהה דפוסי וסת פחות-מצויים: דילוג (חודש/הפלגה), ימי שבוע, סירוג.
 * מחזיר מערך של דפוסים שנמצאו — כל אחד הוא חשש נוסף (לא מבטל את הרגילים).
 * @param {Array} entries — מיון מחדש לישן
 * @returns {Array<{ type, ... }>}
 */
function detectRareVesetPatterns(entries, settings) {
  if (!HDateCtor || entries.length < 3) return [];
  const [e0, e1, e2] = entries;

  // כל הדפוסים: אותה עונה
  if (e0.tod !== e1.tod || e1.tod !== e2.tod) return [];

  const results = [];

  try {
    const hd0 = new HDateCtor(e0.date);
    const hd1 = new HDateCtor(e1.date);
    const hd2 = new HDateCtor(e2.date);

    const int01 = hd0.abs() - hd1.abs(); // הפרש גולמי (חיובי)
    const int12 = hd1.abs() - hd2.abs();

    const m10 = hebMonthsApart(hd1, hd0); // חודשים בין hd1 ל-hd0
    const m21 = hebMonthsApart(hd2, hd1); // חודשים בין hd2 ל-hd1

    const d0 = hd0.getDate(), d1 = hd1.getDate(), d2 = hd2.getDate();

    // ── 1. וסת החודש בדילוג ──
    // חודשים עוקבים + הפרש יום קבוע ושונה מאפס
    // לאחר קביעה: חוששת ל-3 הופעות הבאות
    if (m10 === 1 && m21 === 1) {
      const diff01 = d0 - d1, diff12 = d1 - d2;
      if (diff01 === diff12 && diff01 !== 0) {
        const nextHds = [];
        for (let step = 1; step <= 3; step++) {
          const nextDay   = d0 + diff01 * step;
          const nextMInfo = addHebMonths(hd0.getFullYear(), hd0.getMonth(), step);
          const hd = hebDayInMonth(nextDay, nextMInfo);
          if (hd) nextHds.push(hd);
        }
        if (nextHds.length > 0) {
          results.push({ type: "dilug_month", diff: diff01, nextHd: nextHds[0], nextHds });
        }
      }
    }

    // ── 2. וסת ההפלגה בדילוג ──
    // דורש 4 רשומות (3 הפלגות) שיצרו סטפ עקבי
    if (entries.length >= 4 && entries[3].tod === e0.tod) {
      try {
        const hd3  = new HDateCtor(entries[3].date);
        const int23 = hd2.abs() - hd3.abs();
        if (int01 > 0 && int12 > 0 && int23 > 0) {
          const step1 = int01 - int12;
          const step2 = int12 - int23;
          if (step1 === step2 && step1 !== 0) {
            // כל הופעה נספרת מההופעה הקודמת (הפלגות 28, 29, 30 — לא 3 ימים רצופים)
            const nextHds = [];
            let curHd = hd0;
            for (let s = 1; s <= 3; s++) {
              const nextRaw = int01 + step1 * s;
              if (nextRaw <= 0) break;
              curHd = curHd.add(nextRaw, "d");
              nextHds.push(curHd);
            }
            if (nextHds.length > 0) {
              results.push({ type: "dilug_haflagah", step: step1, interval: int01 + 1, nextHd: nextHds[0], nextHds });
            }
          }
        }
      } catch {}
    }

    // ── 3. וסת ימי השבוע (רק אם מופעל בהגדרות) ──
    // אותו יום בשבוע, הפרש שווה וכפולה של 7
    if (settings?.weekdayVesetEnabled) {
      const dow0 = e0.date.getDay(), dow1 = e1.date.getDay(), dow2 = e2.date.getDay();
      if (dow0 === dow1 && dow1 === dow2 && int01 === int12 && int01 > 0 && int01 % 7 === 0) {
        const weekNames = ["ראשון","שני","שלישי","רביעי","חמישי","שישי","שבת"];
        const nextHd = hd0.add(int01, "d");
        results.push({ type: "weekly", dayName: weekNames[dow0], weeksInterval: int01 / 7, nextHd, nextHds: [nextHd] });
      }
    }

    // ── 4. וסת הסירוג ──
    // אותו יום עברי, הפרש 2 חודשים עבריים בין כל זוג
    if (d0 === d1 && d1 === d2 && m10 === 2 && m21 === 2) {
      // יום שאינו קיים בחודש היעד (ל׳ בחודש חסר) — כמו בוסת החודש: ר״ח של החודש שאחריו
      const nextHd = monthVesetForOffset(hd0, 2);
      results.push({ type: "sirug", hDay: d0, nextHd, nextHds: [nextHd] });
    }

  } catch {}

  // ── 5. וסת החודש בדילוג חוזר חלילה ──
  // מחזוריות של K חודשים (K=2 או K=3), חוזרת 3 פעמים = 3K ראיות עוקבות
  // לאחר קביעה: חוששת ל-K מועדים הבאים (מחזור רביעי)
  for (const cycleLen of [2, 3]) {
    const needed = 3 * cycleLen;
    if (entries.length < needed) continue;
    try {
      const recent    = entries.slice(0, needed);        // newest-first
      const oldToNew  = [...recent].reverse();           // oldest-first

      // כל הראיות באותה עונה
      const refTod = oldToNew[0].tod;
      if (oldToNew.some(e => e.tod !== refTod)) continue;

      // חודשים עוקבים: הפרש חודש אחד בין כל שתיים
      const hDates = oldToNew.map(e => new HDateCtor(e.date));
      let consecutive = true;
      for (let i = 0; i < needed - 1; i++) {
        if (hebMonthsApart(hDates[i], hDates[i + 1]) !== 1) { consecutive = false; break; }
      }
      if (!consecutive) continue;

      const hDays = hDates.map(hd => hd.getDate());

      // דילוג חוזר חלילה מחייב ימים שונים במחזור; ימים זהים = וסת חודש קבוע רגיל
      if (new Set(hDays.slice(0, cycleLen)).size <= 1) continue;

      // אימות חזרת הדפוס: מחזורים 2 ו-3 זהים למחזור 1
      let patternOk = true;
      for (let c = 1; c < 3; c++) {
        for (let k = 0; k < cycleLen; k++) {
          if (hDays[c * cycleLen + k] !== hDays[k]) { patternOk = false; break; }
        }
        if (!patternOk) break;
      }
      if (!patternOk) continue;

      // בניית K מועדים צפויים (מחזור הבא)
      const lastHD  = hDates[needed - 1];
      const nextHds = [];
      for (let k = 0; k < cycleLen; k++) {
        const nextMInfo = addHebMonths(lastHD.getFullYear(), lastHD.getMonth(), k + 1);
        const hd = hebDayInMonth(hDays[k], nextMInfo);
        if (hd) nextHds.push(hd);
      }
      if (nextHds.length > 0) {
        results.push({ type: "cyclic_dilug", cycleLen, pattern: hDays.slice(0, cycleLen), nextHd: nextHds[0], nextHds });
      }
    } catch {}
  }

  return results;
}

/**
 * חישוב המועד הצפוי ה-k של וסת קבוע, החל מ-baseHd.
 * @param {Object} fixed   — { type, hDay?, interval? }
 * @param {HDate}  baseHd  — HDate של הרשומה האחרונה שאישרה את הוסת
 * @param {number} k       — מספר ההיקרות (1, 2, 3, ...)
 * @returns {Date|null}    — תאריך גרגוריאני
 */
/**
 * יום עברי בחודש נתון. אם היום אינו קיים באותו חודש (ל׳ בחודש חסר) —
 * חוששת לא׳ של החודש שאחריו, כדין וסת החודש הרגיל (ראה computeExpectedOccurrence).
 * מחזיר null רק כשהיום אינו חוקי כלל.
 */
function hebDayInMonth(day, mInfo) {
  try {
    if (day < 1 || day > 30) return null;   // ל״א ומעלה אינו תאריך עברי — טרם הוכרע, לא מסמנים
    const maxDay = getHebDaysInMonth(mInfo.year, mInfo.month);
    if (day <= maxDay) return new HDateCtor(day, mInfo.month, mInfo.year);
    // ל׳ בחודש חסר — חוששת לא׳ של החודש שאחריו, כדין וסת החודש הרגיל
    const skip = addHebMonths(mInfo.year, mInfo.month, 1);
    return new HDateCtor(1, skip.month, skip.year);
  } catch { return null; }
}

function computeExpectedOccurrence(fixed, baseHd, k) {
  try {
    if (fixed.type === "month") {
      const nm       = addHebMonths(baseHd.getFullYear(), baseHd.getMonth(), k);
      const daysInNm = getHebDaysInMonth(nm.year, nm.month);
      let occ;
      if (fixed.hDay > daysInNm) {
        const skip = addHebMonths(nm.year, nm.month, 1);
        occ = new HDateCtor(1, skip.month, skip.year);
      } else {
        occ = new HDateCtor(fixed.hDay, nm.month, nm.year);
      }
      return occ.greg();
    } else {
      return baseHd.add((fixed.interval - 1) * k, "d").greg();
    }
  } catch { return null; }
}

/**
 * מנתח את המצב ההלכתי המלא של הוסת על סמך כל ההיסטוריה:
 *   "fixed"   — הרשומות האחרונות קובעות וסת קבוע (חודש: 3, הפלגה: 4)
 *   "changed" — וסת קבוע פעיל מהעבר, אך הראיה האחרונה שונה; טרם נעקר
 *   "none"    — אין וסת קבוע (לא נקבע / נעקר)
 *
 * עקירה: וסת קבוע נעקר אחרי 3 פעמים רצופות שהגיע ולא ראתה (פעם נספרת רק אחרי שהיום עבר כולו).
 * חזרה: אם ראתה בזמן הקבוע לפני 3 פוספוסים — חוזרת לוסת הקבוע.
 *
 * @param {Array} entries — מיון מחדש לישן
 * @returns {{ mode, fixed?, confirmedBaseHd?, missedCount? }}
 */
function getActiveVesetState(entries) {
  if (!HDateCtor) return { mode: "none" };

  // בדיקה מהירה: הראיות האחרונות = וסת קבוע?
  if (entries.length >= 3) {
    const quick = detectFixedVeset(entries);
    if (quick) return { mode: "fixed", fixed: quick };
  }

  // חיפוש החלון הכי-חדש שיצר וסת קבוע בהיסטוריה
  let estFixed  = null;
  let estBaseHd = null;

  for (let i = 0; i <= entries.length - 3; i++) {
    const f = detectFixedVeset(entries.slice(i, i + 4)); // חודש: 3 ראיות, הפלגה: 4
    if (f) {
      estFixed  = f;
      estBaseHd = new HDateCtor(entries[i].date); // הרשומה החדשה ביותר בחלון
      break;
    }
  }

  if (!estFixed) return { mode: "none" };

  const today = startOfDay(new Date());

  // ── וסת הפלגה לשיטת רש״ל ──────────────────────────────────────────────
  // "לעולם מונים ההפלגה מיום שראתה ולא מיום שהיתה ראויה לראות בו"
  // (שו״ע הרב יו״ד קפ״ט ס״ה בשם הרמב״ן והש״ך, דלא כט״ז).
  // לכן השעון נספר אך ורק מראיות בפועל: כל ראייה פותחת הפלגה חדשה, וכשעבר
  // יומה ולא ראתה — אין לה יום לחשוש לו עד שתראה שוב (אף שהוסת עצמו נעקר רק בג׳).
  // ומכאן גם שחזרה לקביעות מחייבת שתי ראיות בפועל במרחק ההפלגה — אין הפלגה בראייה אחת.
  if (estFixed.type === "haflagah" && (state.settings?.fixedHaflagahMethod || "beit_yosef") === "rashal") {
    return haflagahStateRashal(entries, estFixed, today);
  }

  // ── ב״י / ט״ז: השעון ממשיך מיום הקביעות, גם כשלא ראתה בו ──────────────
  // סימולציה קדימה מהבסיס — ספירת פוספוסים וחזרות
  let baseHd   = estBaseHd;
  let missed   = 0;
  let k        = 1;

  // נעקר אחרי 3 פספוסים — אבל לא מפסיקים לסרוק:
  // "אבל הואיל ולא קבעה אחר, אם תחזור לראות בו פעם אחת, חוזרת לקביעותה"
  // (הוראות הלכתיות-וסתות — עקירת הוסתות). התנאי "לא קבעה אחר" מתקיים מאליו,
  // כי estFixed הוא תמיד הקביעות האחרונה בהיסטוריה — אם קבעה וסת חדש, הוא זה שנבחר.
  let uprooted = false;

  while (true) {
    const expGreg = computeExpectedOccurrence(estFixed, baseHd, k);
    if (!expGreg || expGreg > today) break;

    const expectedIso = isoKey(expGreg);
    const rec = state.entries[expectedIso];

    // בדיקה הלכתית: גם התאריך וגם העונה (יום/לילה) חייבים להיות תואמים לוסת הקבוע
    if (rec && rec.tod === estFixed.tod) {
      // ראתה בזמן הקבוע (ובאותה עונה!) — אישור, מאפסים.
      // אם הוסת כבר נעקר — ראייה אחת כזו מחזירה אותה לקביעותה.
      baseHd   = new HDateCtor(expGreg);
      missed   = 0;
      k        = 1;
      uprooted = false;
    } else {
      // יום הוסת הוא היום — הוא עוד לא עבר, ולכן עוד לא "פוספס": הוסת עדיין בתוקף ומסומן היום
      if (expGreg >= today) break;
      if (!uprooted) {
        missed++;
        if (missed >= 3) uprooted = true;   // נעקר; ממשיכים לסרוק אולי חזרה לקביעותה
      }
      k++;
    }
  }

  if (uprooted) return { mode: "none" };   // נעקר ולא חזרה אליו

  // חזרה לוסת הקבוע: הראייה האחרונה היא זו שאישרה את הוסת (בזמנו ובעונתו) —
  // אינה חוששת עוד לוסת שאינו קבוע
  if (missed === 0 && entries[0].tod === estFixed.tod && entries[0].iso === isoKey(baseHd.greg())) {
    return { mode: "fixed", fixed: estFixed };
  }

  // עדיין פעיל: הראיה האחרונה (entries[0]) שונה מהוסת הקבוע
  return { mode: "changed", fixed: estFixed, confirmedBaseHd: baseHd, missedCount: missed };
}

/**
 * מצב וסת הפלגה קבוע לשיטת רש״ל — השעון נמדד מראיות בפועל בלבד.
 * עוברים על הראיות מהישנה לחדשה: זוג ראיות במרחק ההפלגה (ובעונת הוסת) = אישור;
 * זוג במרחק אחר = פספוס (עבר יומה ולא ראתה). עקירה בשלושה פספוסים,
 * וחזרה לקביעות בזוג ראיות חדש במרחק ההפלגה.
 * @param {Array} entries רשומות ממוינות מהחדשה לישנה
 */
function haflagahStateRashal(entries, fixed, today) {
  const step = fixed.interval - 1;
  const seq  = [...entries].reverse();   // מהישנה לחדשה

  let missed     = 0;
  let uprooted   = false;
  let confirmed  = null;   // הראייה האחרונה שאישרה את ההפלגה

  const addMiss = () => {
    if (uprooted) return;
    missed++;
    if (missed >= 3) uprooted = true;
  };

  for (let i = 1; i < seq.length; i++) {
    let prevHd, currHd;
    try {
      prevHd = new HDateCtor(seq[i - 1].date);
      currHd = new HDateCtor(seq[i].date);
    } catch { continue; }

    const gap     = currHd.abs() - prevHd.abs();
    const bothTod = seq[i].tod === fixed.tod && seq[i - 1].tod === fixed.tod;

    if (gap === step && bothTod) {
      // שתי ראיות במרחק ההפלגה ובעונתה — ההפלגה אושרה (ומחזירה לקביעות אם נעקר)
      confirmed = currHd;
      missed    = 0;
      uprooted  = false;
    } else if (gap > step) {
      // עבר יום ההפלגה מהראייה הקודמת ולא ראתה בו
      addMiss();
    }
    // gap < step: ראתה לפני מועד ההפלגה — יומה עוד לא עבר, אין כאן פספוס
  }

  // הראייה האחרונה: אם כבר עבר יום ההפלגה שלה ולא ראתה — פספוס נוסף
  try {
    const lastHd = new HDateCtor(seq[seq.length - 1].date);
    if (lastHd.add(step, "d").greg() < today) addMiss();
  } catch {}

  if (uprooted) return { mode: "none" };

  const lastIso = entries[0].iso;
  if (missed === 0 && confirmed && lastIso === isoKey(confirmed.greg())) {
    return { mode: "fixed", fixed };   // ראייתה האחרונה אישרה את ההפלגה
  }

  let baseHd = confirmed;
  if (!baseHd) { try { baseHd = new HDateCtor(entries[0].date); } catch { return { mode: "none" }; } }
  return { mode: "changed", fixed, confirmedBaseHd: baseHd, missedCount: missed };
}

/**
 * מחשב וסת החודש עבור חודש מסוים (עם טיפול במקרה קצה של חודש חסר).
 */
function monthVesetForOffset(currHd, offsetMonths) {
  const nm        = addHebMonths(currHd.getFullYear(), currHd.getMonth(), offsetMonths);
  const daysInNm  = getHebDaysInMonth(nm.year, nm.month);
  if (currHd.getDate() > daysInNm) {
    const skip = addHebMonths(nm.year, nm.month, 1);
    return new HDateCtor(1, skip.month, skip.year);
  }
  return new HDateCtor(currHd.getDate(), nm.month, nm.year);
}

function computeMarks() {
  if (!HDateCtor) return { marks: {}, summary: "כדי לראות חישובים יש לאפשר טעינת הספרייה (CDN)." };
  const entries = getSortedEntries();           // כל הרשומות, מחדש לישן
  const [current, previous] = entries;
  if (!current) return { marks: {}, summary: "לחצו על תאריך כדי לרשום יום/לילה." };

  const oz      = state.settings?.ozEnabled;
  const ozType  = state.settings?.ozType || "all";
  const day31   = state.settings?.day31Enabled;
  const fullDay = state.settings?.fullDayEnabled;

  // עונת הראייה הנוכחית — קובעת לאיזו עונה חוששים בוסתות שנובעים ממנה.
  // וסת קבוע נשאר בעונה שבה נקבע (ראו markFixedOccurrences).
  const vesetTod    = current.tod || "day";
  const todLabel    = (tod) => tod === "night" ? "לילה 🌙" : "יום ☀️";
  const ozTodLabel  = (tod) => tod === "day"   ? "לילה 🌙" : "יום ☀️";
  const vesetTodLbl = todLabel(vesetTod);
  const ozTodLbl    = ozTodLabel(vesetTod);
  // יום אור זרוע: העונה שלפני העונה הראשית
  // ראתה ביום → אור זרוע = לילה שפותח את אותו תאריך (לוח מתחיל מלילה) = אותו תאריך
  // ראתה בלילה → אור זרוע = יום שלפני = תאריך קודם
  const ozDayFor = (tod, greg) => tod === "night" ? prevDay(greg) : greg;
  const ozDay    = (greg) => ozDayFor(vesetTod, greg);

  const currHd = new HDateCtor(current.date);

  const marks = {};
  // tod = עונת הפרישה של הסימון ("day" / "night") — משמש את ההתראות
  const mark = (iso, label, cat = "veset", tod = null) => {
    if (!marks[iso]) marks[iso] = [];
    marks[iso].push({ label, cat, tod });
  };
  const otherTod = (tod) => tod === "night" ? "day" : "night";

  /**
   * סימון יום פרישה + אור זרוע (אם oz). tod = עונת הוסת.
   * isBeinonit: "עונה בינונית כיממה שלמה" (fullDay) — חלה רק על עונה בינונית,
   * ומוסיפה את העונה המשלימה של אותו תאריך עברי (לילה + יום באותה משבצת).
   */
  function markVesetDay(greg, label, ozLabel, tod = vesetTod, isBeinonit = false) {
    mark(isoKey(greg), `${label} — ${todLabel(tod)}`, "veset", tod);
    if (fullDay && isBeinonit) mark(isoKey(greg), `${label} — ${todLabel(otherTod(tod))}`, "veset", otherTod(tod));
    if (oz && ozLabel) mark(isoKey(ozDayFor(tod, greg)), `${ozLabel} — ${ozTodLabel(tod)}`, "veset", otherTod(tod));
  }
  const fullDaySuffix = (tod = vesetTod) => fullDay ? ` (+ ${todLabel(otherTod(tod))} באותו תאריך — יממה שלמה)` : "";

  let sum = `רשומה אחרונה: ${hebFullGem(current.date)} — ${current.tod === "night" ? "לילה" : "יום"}`;

  // ══════════════════════════════════════════════════════════════
  // ניתוח מצב הוסת (קבוע / שינוי / ללא)
  // ══════════════════════════════════════════════════════════════
  const vesetState = getActiveVesetState(entries);

  // ── עזר: סימון 3 הופעות של וסת קבוע ──
  function markFixedOccurrences(fixed, baseHd, firstIdx = 1) {
    const isMonth  = fixed.type === "month";
    const step     = isMonth ? null : fixed.interval - 1;
    const ftod     = fixed.tod || vesetTod; // הוסת הקבוע — בעונה שבה נקבע
    for (let i = firstIdx; i <= 3; i++) {
      let occGreg;
      if (isMonth) {
        occGreg = monthVesetForOffset(baseHd, i).greg();
      } else {
        occGreg = baseHd.add(step * i, "d").greg();
      }
      const typeName = isMonth ? "חודש" : "הפלגה";
      const lbl    = `וסת ה${typeName} הקבוע (${i}/3)`;
      const ozLbl  = oz && ozType !== "beinonit" ? `אור זרוע (${typeName} ${i}/3)` : null;
      markVesetDay(occGreg, lbl, ozLbl, ftod);
      sum += `\n${lbl} — ${todLabel(ftod)}: ${hebFullGem(occGreg)}`;
      if (oz && ozLbl) sum += `\n${ozLbl} — ${ozTodLabel(ftod)}: ${hebFullGem(ozDayFor(ftod, occGreg))}`;
    }
    // הפלגה > 30: עונה בינונית (ברירת מחדל: חומרה; ויש מקילים)
    if (!isMonth && fixed.interval > 30) {
      const rule1   = new HDateCtor(entries[0].date).add(29, "d");
      const ozBLbl  = oz ? "אור זרוע (בינונית)" : null;
      markVesetDay(rule1.greg(), "עונה בינונית", ozBLbl, vesetTod, true);
      sum += `\nעונה בינונית — ${vesetTodLbl}: ${hebFullGem(rule1.greg())} (הפלגה מעל ל׳)${fullDaySuffix()}`;
      if (oz && ozBLbl) sum += `\n${ozBLbl} — ${ozTodLbl}: ${hebFullGem(ozDay(rule1.greg()))}`;
    }
  }

  if (vesetState.mode === "fixed") {
    // ══════════════════════════════════════════════════════════════
    // וסת קבוע — 3 הופעות קדימה בלבד
    // ══════════════════════════════════════════════════════════════
    const { fixed } = vesetState;
    const fixedDesc = fixed.type === "month"
      ? `וסת החודש הקבוע — ${numToGem(fixed.hDay)} לחודש`
      : `וסת ההפלגה הקבוע — ${fixed.interval} ימים`;
    sum += `\n\n▪ ${fixedDesc}`;
    markFixedOccurrences(fixed, currHd);

  } else if (vesetState.mode === "changed") {
    // ══════════════════════════════════════════════════════════════
    // שינוי מוסת קבוע — חוששת גם לקבוע וגם לחדש (ללא עונה בינונית)
    // ══════════════════════════════════════════════════════════════
    const { fixed, confirmedBaseHd, missedCount } = vesetState;
    const fixedDesc = fixed.type === "month"
      ? `וסת החודש הקבוע — ${numToGem(fixed.hDay)} לחודש`
      : `וסת ההפלגה הקבוע — ${fixed.interval} ימים`;
    sum += `\n\n▪ שינוי מוסת קבוע (${fixedDesc}, פוספס ${missedCount}/3)`;

    // א. הוסת הקבוע הישן — עדיין בתוקף, חוששת לו
    if (fixed.type === "month") {
      // וסת חודש: אותו יום עברי לחודש, ללא קשר למחלוקת
      sum += `\nחשש לוסת החודש הקבוע (${numToGem(fixed.hDay)} לחודש, טרם נעקר):`;
      markFixedOccurrences(fixed, confirmedBaseHd, missedCount + 1); // בלי מועדים שכבר פוספסו

    } else {
      // וסת הפלגה: חישוב לפי שיטת הפוסק
      const method        = state.settings?.fixedHaflagahMethod || "beit_yosef";
      const step          = fixed.interval - 1;
      const ftod          = fixed.tod || vesetTod; // הוסת הקבוע — בעונה שבה נקבע
      const lastMissedGreg = computeExpectedOccurrence(fixed, confirmedBaseHd, missedCount);
      const lastMissedHd   = lastMissedGreg ? new HDateCtor(lastMissedGreg) : null;

      sum += `\nחשש לוסת ההפלגה הקבוע (${fixed.interval} ימים, פוספס ${missedCount}/3):`;

      if ((method === "beit_yosef" || method === "taz") && lastMissedHd) {
        // ב״י: סופרת מיום הקביעות המקורי (היום שהיה אמור)
        sum += `\n  ב״י — מיום ${hebFullGem(lastMissedGreg)}:`;
        for (let i = 1; i <= 3; i++) {
          const occGreg = lastMissedHd.add(step * i, "d").greg();
          const lbl     = `ב״י — הפלגה קבועה (${i}/3)`;
          const ozLbl   = oz && ozType !== "beinonit" ? `אור זרוע (ב״י ${i}/3)` : null;
          markVesetDay(occGreg, lbl, ozLbl, ftod);
          sum += `\n  ${lbl} — ${todLabel(ftod)}: ${hebFullGem(occGreg)}`;
          if (oz && ozLbl) sum += `\n  ${ozLbl} — ${ozTodLabel(ftod)}: ${hebFullGem(ozDayFor(ftod, occGreg))}`;
        }
      }

      if (method === "rashal" || method === "taz") {
        // רש״ל: סופרת מיום הראיה האחרונה בפועל
        sum += `\n  רש״ל — מיום ${hebFullGem(current.date)}:`;
        for (let i = 1; i <= 3; i++) {
          const occGreg = currHd.add(step * i, "d").greg();
          const lbl     = `רש״ל — הפלגה קבועה (${i}/3)`;
          const ozLbl   = oz && ozType !== "beinonit" ? `אור זרוע (רש״ל ${i}/3)` : null;
          markVesetDay(occGreg, lbl, ozLbl, ftod);
          sum += `\n  ${lbl} — ${todLabel(ftod)}: ${hebFullGem(occGreg)}`;
          if (oz && ozLbl) sum += `\n  ${ozLbl} — ${ozTodLabel(ftod)}: ${hebFullGem(ozDayFor(ftod, occGreg))}`;
        }
      }
    }

    // ב. ראיה חדשה — וסת החודש + הפלגה (ללא עונה בינונית!)
    sum += `\nחשש מהראיה החדשה (${current.tod === "night" ? "לילה" : "יום"} ${hebFullGem(current.date)}):`;

    // וסת החודש
    const rule2   = monthVesetForOffset(currHd, 1);
    const ozChLbl = oz && ozType !== "beinonit" ? "אור זרוע (חודש)" : null;
    markVesetDay(rule2.greg(), "וסת החודש", ozChLbl);
    sum += `\nוסת החודש — ${vesetTodLbl}: ${hebFullGem(rule2.greg())}`;
    if (oz && ozChLbl) sum += `\n${ozChLbl} — ${ozTodLbl}: ${hebFullGem(ozDay(rule2.greg()))}`;

    // וסת ההפלגה
    if (previous) {
      const prevHd   = new HDateCtor(previous.date);
      const interval = Math.abs(currHd.abs() - prevHd.abs()) + 1;
      const rule3    = currHd.add(interval - 1, "d");
      const ozHfLbl  = oz && ozType !== "beinonit" ? "אור זרוע (הפלגה)" : null;
      markVesetDay(rule3.greg(), `וסת ההפלגה (${interval} ימים)`, ozHfLbl);
      sum += `\nוסת ההפלגה: ${interval} ימים → ${hebFullGem(rule3.greg())} — ${vesetTodLbl}`;
      if (oz && ozHfLbl) sum += `\n${ozHfLbl} — ${ozTodLbl}: ${hebFullGem(ozDay(rule3.greg()))}`;
    }
    // ← אין עונה בינונית! הוסת הקבוע פוטר ממנה

  } else {
    // ══════════════════════════════════════════════════════════════
    // וסת שאינו קבוע — 3 חישובים רגילים
    // ══════════════════════════════════════════════════════════════
    const rule1 = currHd.add(29, "d"); // עונה בינונית (יום 30)

    // וסת החודש — אותו יום עברי בחודש הבא
    const rule2 = monthVesetForOffset(currHd, 1);

    // ── עונה בינונית ──
    markVesetDay(rule1.greg(), "עונה בינונית", oz ? "אור זרוע (בינונית)" : null, vesetTod, true);

    // ── חומרת יום ל״א ──
    if (day31) {
      const rule1_31 = currHd.add(30, "d");
      markVesetDay(rule1_31.greg(), "עונה בינונית (ל״א)", oz ? "אור זרוע (ל״א)" : null, vesetTod, true);
    }

    // ── וסת החודש ──
    const ozChLabel = oz && ozType !== "beinonit" ? "אור זרוע (חודש)" : null;
    markVesetDay(rule2.greg(), "וסת החודש", ozChLabel);

    // ── סיכום ──
    sum += `\nעונה בינונית — ${vesetTodLbl}: ${hebFullGem(rule1.greg())}${fullDaySuffix()}`;
    if (day31) {
      const rule1_31 = currHd.add(30, "d");
      sum += `\nחומרת יום ל״א — ${vesetTodLbl}: ${hebFullGem(rule1_31.greg())}${fullDaySuffix()}`;
    }
    sum += `\nוסת החודש — ${vesetTodLbl}: ${hebFullGem(rule2.greg())}`;
    if (oz) {
      sum += `\nאור זרוע (בינונית) — ${ozTodLbl}: ${hebFullGem(ozDay(rule1.greg()))}`;
      if (ozType !== "beinonit") sum += `\nאור זרוע (חודש) — ${ozTodLbl}: ${hebFullGem(ozDay(rule2.greg()))}`;
    }

    // ── וסת ההפלגה ──
    if (previous) {
      const prevHd   = new HDateCtor(previous.date);
      const interval = Math.abs(currHd.abs() - prevHd.abs()) + 1;
      const rule3    = currHd.add(Math.max(0, interval - 1), "d");
      const ozHfLbl  = oz && ozType !== "beinonit" ? "אור זרוע (הפלגה)" : null;
      const method   = state.settings?.fixedHaflagahMethod || "beit_yosef";

      // מחלוקת ב״י/רש״ל/ט״ז — בדיקה לפני סימון rule3
      // ראיה שלישית שהגיעה לפני תאריך ההפלגה הצפוי → כאן נחלקו הפוסקים
      let byRashalActive = false;
      let expectedHd = null;
      if (entries.length >= 3) {
        const olderHd  = new HDateCtor(entries[2].date);
        const prevInterval = Math.abs(prevHd.abs() - olderHd.abs()) + 1;
        expectedHd     = prevHd.add(Math.max(0, prevInterval - 1), "d");
        byRashalActive = currHd.abs() < expectedHd.abs();
      }

      // ב״י: רק ההפלגה מהתאריך המקורי (rule3 מוחלף)
      // רש״ל: רק rule3 רגיל
      // ט״ז: שתיהן
      const showRule3 = !byRashalActive || method === "rashal" || method === "taz";

      if (showRule3) {
        markVesetDay(rule3.greg(), `וסת ההפלגה (${interval} ימים)`, ozHfLbl);
      }
      sum += `\nרשומה קודמת: ${hebFullGem(previous.date)} — ${previous.tod === "night" ? "לילה" : "יום"}`;
      if (showRule3) {
        sum += `\nוסת ההפלגה: ${interval} ימים → ${hebFullGem(rule3.greg())} — ${vesetTodLbl}`;
        if (oz && ozHfLbl) sum += `\nאור זרוע (הפלגה) — ${ozTodLbl}: ${hebFullGem(ozDay(rule3.greg()))}`;
      }

      if (byRashalActive) {
        sum += `\nמחלוקת ב״י/רש״ל/ט״ז (ראיה לפני תאריך ההפלגה):`;
        if (method === "beit_yosef" || method === "taz") {
          const byNextHd = expectedHd.add(Math.max(0, interval - 1), "d");
          const byNext   = byNextHd.greg();
          const byLbl    = `ב״י — ${interval} ימים מתאריך ההפלגה המקורית`;
          const byOzLbl  = oz && ozType !== "beinonit" ? `אור זרוע (ב״י — הפלגה מקורית)` : null;
          markVesetDay(byNext, byLbl, byOzLbl);
          sum += `\n  ב״י: ${interval} ימים מ${hebFullGem(expectedHd.greg())} → ${hebFullGem(byNext)}`;
          if (oz && byOzLbl) sum += `\n${byOzLbl} — ${ozTodLbl}: ${hebFullGem(ozDay(byNext))}`;
        }
        if (method === "rashal" || method === "taz") {
          sum += `\n  רש״ל: ${interval} ימים מ${hebFullGem(current.date)} → ${hebFullGem(rule3.greg())}`;
        }
        if (method === "taz") sum += `\n  ט״ז: חוששת לשתי הדעות`;
      }

      // ── הפלגות קודמות שלא נעקרו (רק כשהאפשרות מופעלת) ──
      if (state.settings?.multiHaflagahEnabled) {
        const activeHaflagot = collectActiveHaflagot(entries);
        for (const oldInterval of activeHaflagot.slice(1)) { // הראשונה = הנוכחית, כבר מסומנת
          const oldRule = currHd.add(oldInterval - 1, "d");
          markVesetDay(oldRule.greg(), `וסת ההפלגה (${oldInterval} ימים — לא נעקר)`, ozHfLbl);
          sum += `\nוסת ההפלגה (${oldInterval} ימים, לא נעקר): ${hebFullGem(oldRule.greg())} — ${vesetTodLbl}`;
          if (oz && ozHfLbl) sum += `\nאור זרוע (הפלגה — לא נעקר) — ${ozTodLbl}: ${hebFullGem(ozDay(oldRule.greg()))}`;
        }
      }
    } else {
      sum += `\nוסת ההפלגה: הוסיפו גם רשומה קודמת כדי לחשב.`;
    }

    // ── ימי המשך ראייה — וסתות שלא נעקרו ──
    const currentSightingEnd = state.entries[current.iso]?.sightingEnd;
    if (state.settings?.sightingEndEnabled && currentSightingEnd && previous) {
      const prevHd = new HDateCtor(previous.date);
      // בדיקת וסת החודש של הרשומה הקודמת
      try {
        const prevM    = monthVesetForOffset(prevHd, 1);
        const prevMIso = isoKey(prevM.greg());
        if (prevMIso > current.iso && prevMIso <= currentSightingEnd) {
          const nextM    = monthVesetForOffset(prevM, 1);
          const ozChLbl2 = oz && ozType !== "beinonit" ? "אור זרוע (חודש)" : null;
          markVesetDay(nextM.greg(), "וסת החודש (לא נעקר — המשך ראייה)", ozChLbl2);
          sum += `\nוסת החודש (לא נעקר — המשך ראייה) — ${vesetTodLbl}: ${hebFullGem(nextM.greg())}`;
        }
      } catch {}
      // בדיקת עונה בינונית של הרשומה הקודמת
      try {
        const prevB    = prevHd.add(29, "d");
        const prevBIso = isoKey(prevB.greg());
        if (prevBIso > current.iso && prevBIso <= currentSightingEnd) {
          const nextB = prevB.add(29, "d");
          markVesetDay(nextB.greg(), "עונה בינונית (לא נעקרה — המשך ראייה)", oz ? "אור זרוע (בינונית)" : null, vesetTod, true);
          sum += `\nעונה בינונית (לא נעקרה — המשך ראייה) — ${vesetTodLbl}: ${hebFullGem(nextB.greg())}${fullDaySuffix()}`;
        }
      } catch {}
      // בדיקת וסת הפלגה של הרשומה הקודמת
      if (entries[2]) {
        try {
          const prevPrevHd  = new HDateCtor(entries[2].date);
          const prevInterval = Math.abs(prevHd.abs() - prevPrevHd.abs()) + 1;
          const prevHaf     = prevHd.add(prevInterval - 1, "d");
          const prevHafIso  = isoKey(prevHaf.greg());
          if (prevHafIso > current.iso && prevHafIso <= currentSightingEnd) {
            const nextHaf  = prevHaf.add(prevInterval - 1, "d");
            const ozHfLbl2 = oz && ozType !== "beinonit" ? "אור זרוע (הפלגה)" : null;
            markVesetDay(nextHaf.greg(), `וסת הפלגה (${prevInterval} ימים, לא נעקר — המשך ראייה)`, ozHfLbl2);
            sum += `\nוסת הפלגה (${prevInterval} ימים, לא נעקר — המשך ראייה) — ${vesetTodLbl}: ${hebFullGem(nextHaf.greg())}`;
          }
        } catch {}
      }
    }

    // ── הכנה לקביעות וסת (פעם שנייה) ──
    const approaching = detectApproachingFixed(entries);
    if (approaching) {
      // סימון ימי הוסת הרלוונטיים כ"קרוב לקביעות"
      const markApproaching = (greg) => {
        const key = isoKey(greg);
        if (!marks[key]) marks[key] = [];
        marks[key].push({ label: "ב׳ מתוך ג׳ לקביעות וסת", cat: "approaching-veset" });
      };
      if (approaching.type === "month") {
        // יום החודש הבא — זה יהיה הפעם השלישית
        try { markApproaching(monthVesetForOffset(currHd, 1).greg()); } catch {}
      } else {
        // יום ההפלגה הבא
        try { markApproaching(currHd.add(approaching.interval - 1, "d").greg()); } catch {}
      }
      const desc = approaching.type === "month"
        ? `${numToGem(approaching.hDay)} לחודש`
        : `הפלגה של ${approaching.interval} ימים`;
      sum += `\n\n▪ הכנה לקביעות וסת: זו הפעם השנייה שראית ב${desc} — פעם נוספת ייקבע וסת קבוע.`;
    }
  }

  // ══════════════════════════════════════════════════════════════
  // וסתות פחות מצויים — חשש נוסף, לא מבטל את הרגילים
  // ══════════════════════════════════════════════════════════════
  const rarePatterns = detectRareVesetPatterns(entries, state.settings);
  for (const p of rarePatterns) {
    let lbl = "";
    try {
      switch (p.type) {
        case "dilug_month":
          lbl = `וסת החודש בדילוג (${p.diff > 0 ? "+" : ""}${p.diff} יום)`;
          break;
        case "dilug_haflagah":
          lbl = `וסת ההפלגה בדילוג (${p.interval}→${p.interval + p.step} ימים)`;
          break;
        case "weekly":
          lbl = `וסת יום ${p.dayName} (כל ${p.weeksInterval} שבועות)`;
          break;
        case "sirug":
          lbl = `וסת הסירוג (${numToGem(p.hDay)} לחודש, כל חודשיים)`;
          break;
        case "cyclic_dilug": {
          const patStr = p.pattern.map(d => numToGem(d)).join(", ");
          lbl = `וסת החודש בדילוג חוזר חלילה (${patStr})`;
          break;
        }
      }
    } catch {}

    if (!lbl) continue;
    const nextHds = p.nextHds || [p.nextHd];
    let addedToSum = false;
    for (const nh of nextHds) {
      try {
        const nextGreg = nh.greg();
        const rLabel = `⁓ ${lbl} — ${vesetTodLbl}`;
        mark(isoKey(nextGreg), rLabel, "veset-rare", vesetTod);
        if (!addedToSum) {
          sum += `\n\n◈ ${lbl} — ${vesetTodLbl}: ${hebFullGem(nextGreg)}`;
          addedToSum = true;
        } else {
          sum += `, ${hebFullGem(nextGreg)}`;
        }
      } catch {}
    }
  }

  // ══════════════════════════════════════════════════════════════
  // פרישה מגלולות — לפי כל ימי הפסקה מסומנים בלוח
  // ══════════════════════════════════════════════════════════════
  if (state.settings.pillsEnabled) {
    const interval = parseInt(state.settings.pillsInterval) || 0;
    const pillsTod = state.settings.pillsTod === "night" ? "night" : "day";
    const today    = startOfDay(new Date());
    for (const [iso, rec] of Object.entries(state.entries || {})) {
      if (!rec?.pillStop) continue;
      const stopD = parseIsoKey(iso);
      if (!stopD) continue;
      mark(iso, "💊 הפסקת גלולות", "pill-stop");
      if (interval <= 0) continue;
      // ספירה כוללת: יום ההפסקה הוא יום 1, לכן מוסיפים (interval − 1)
      const concernDate = new Date(stopD.getFullYear(), stopD.getMonth(), stopD.getDate() + interval - 1);
      const lbl = `פרישה מגלולות — ${todLabel(pillsTod)}`;
      mark(isoKey(concernDate), lbl, "veset-pills", pillsTod);
      if (concernDate >= today) {
        sum += `\n\n◉ פרישה בגלל הפסקת גלולות:\n${lbl}: ${hebFullGem(concernDate)}`;
      }
    }
  }

  // ══════════════════════════════════════════════════════════════
  // הפסק טהרה + שבעה נקיים (תמיד)
  // ══════════════════════════════════════════════════════════════

  // ── יום הפסק טהרה המדויק (נדחה אם היה כישלון) ──
  const hefsekTargetDate = getCurrentHefsekTargetDate(current.iso);
  const vestDateH        = parseIsoKey(current.iso);
  if (hefsekTargetDate && vestDateH && !hasValidHefsekAfter(vestDateH)) {
    mark(isoKey(hefsekTargetDate), "זמן הפסק טהרה", "hefsek-eligible");
  }

  // ── הפסק טהרה ──
  for (const [iso, rec] of Object.entries(state.entries || {})) {
    if (!rec) continue;
    if      (rec.hefsek === "ok")   mark(iso, "הפסק טהרה ✦", "hefsek");
    else if (rec.hefsek === "fail") mark(iso, "הפסק נכשל ✗", "hefsek");
  }

  // ── שבעה נקיים ──
  const nekiimRange = getShivaNekiimRange();
  if (nekiimRange) {
    for (let i = 1; i <= 7; i++) {
      const d = new Date(
        nekiimRange.start.getFullYear(),
        nekiimRange.start.getMonth(),
        nekiimRange.start.getDate() + (i - 1)
      );
      mark(isoKey(d), i === 7 ? `נקי ${i} · ערב טבילה` : `נקי ${i}`, "nekiim");
    }
  }

  return { marks, summary: sum };
}

// ─────────────────────────────────────────────────────────────────────────────
// Render
// ─────────────────────────────────────────────────────────────────────────────
let hebLibWaitTimer = null;   // טיימר יחיד — קריאות חוזרות לא מכפילות אותו
let hebLibAttempts  = 0;
const HEB_LIB_MAX_ATTEMPTS = 25;   // ~10 שניות

function renderMonth() {
  if (!HDateCtor) HDateCtor = resolveHDateCtor();

  if (!HDateCtor || !state.viewHYear || !state.viewHMonth) {
    els.grid.innerHTML    = "";
    els.monthSub.textContent   = "";

    if (hebLibAttempts >= HEB_LIB_MAX_ATTEMPTS) {
      // הספרייה לא נטענה (CDN חסום בסינון אינטרנט, או אין חיבור בביקור ראשון)
      els.monthLabel.textContent = "⚠️";
      els.monthHeb.textContent   = "לא הצלחנו לטעון את לוח השנה העברי";
      els.grid.innerHTML =
        '<div class="lib-error">' +
        '<p>ייתכן שהחיבור לאינטרנט נותק, או שסינון האתרים חוסם את ספריית התאריכים העברית.</p>' +
        '<button type="button" id="lib-retry" class="btn btn--primary">נסי שוב</button>' +
        '</div>';
      document.getElementById("lib-retry")?.addEventListener("click", () => {
        hebLibAttempts = 0;
        renderMonth();
      });
      return;
    }

    els.monthLabel.textContent = "⌛";
    els.monthHeb.textContent   = "טוען ספרייה עברית…";
    if (hebLibWaitTimer) return;   // כבר ממתינים — לא לפתוח טיימר נוסף
    hebLibWaitTimer = setTimeout(() => {
      hebLibWaitTimer = null;
      hebLibAttempts++;
      HDateCtor = resolveHDateCtor();
      if (HDateCtor && !state.viewHYear) {
        const t = todayHebDate();
        if (t) { state.viewHYear = t.year; state.viewHMonth = t.month; }
      }
      renderMonth();
    }, 400);
    return;
  }
  hebLibAttempts = 0;

  const { viewHYear: hY, viewHMonth: hM } = state;
  const firstGreg   = firstGregOfHebMonth(hY, hM);
  const lastDay     = getHebDaysInMonth(hY, hM);
  const startOffset = firstGreg.getDay();                 // 0=ראשון
  const lastGreg    = new HDateCtor(lastDay, hM, hY).greg();

  // ── כותרות ──
  els.monthLabel.textContent = hebMonthYearGem(hY, hM);
  els.monthHeb.textContent   = firstGreg.getMonth() !== lastGreg.getMonth()
    ? `${GREG_MONTHYR_FMT.format(firstGreg)} – ${GREG_MONTHYR_FMT.format(lastGreg)}`
    : GREG_MONTHYR_FMT.format(firstGreg);
  els.monthSub.textContent = state.selectedIso
    ? `נבחר: ${hebFullGem(parseIsoKey(state.selectedIso) || firstGreg)}`
    : "לחצו על יום כדי לבחור.";

  const today = halachicToday(); // אחרי השקיעה — משבצת המחר
  const { marks, summary } = computeMarks();
  els.calcSummary.textContent = summary;

  els.grid.innerHTML = "";
  const total = 42;

  // ── ריפוד — חודש קודם ──
  if (startOffset > 0) {
    const prev     = addHebMonths(hY, hM, -1);
    const prevLast = getHebDaysInMonth(prev.year, prev.month);
    for (let i = 0; i < startOffset; i++) {
      const dn = prevLast - (startOffset - 1 - i);
      try {
        const d = new HDateCtor(dn, prev.month, prev.year).greg();
        els.grid.appendChild(buildCell({ date: d, muted: true, today, marks }));
      } catch { els.grid.appendChild(emptyCell()); }
    }
  }

  // ── ימי החודש ──
  for (let dn = 1; dn <= lastDay; dn++) {
    try {
      const d = new HDateCtor(dn, hM, hY).greg();
      els.grid.appendChild(buildCell({ date: d, muted: false, today, marks }));
    } catch { els.grid.appendChild(emptyCell()); }
  }

  // ── ריפוד — חודש הבא ──
  const filled = startOffset + lastDay;
  if (filled < total) {
    const next = addHebMonths(hY, hM, 1);
    for (let i = 1; filled + i <= total; i++) {
      try {
        const d = new HDateCtor(i, next.month, next.year).greg();
        els.grid.appendChild(buildCell({ date: d, muted: true, today, marks }));
      } catch { els.grid.appendChild(emptyCell()); }
    }
  }

  saveJson(STORAGE.view, { hYear: hY, hMonth: hM });
}

function emptyCell() {
  const d = document.createElement("div");
  d.className = "cell cell--muted";
  return d;
}

// ── משבצת מחולקת: חצי עליון = לילה, חצי תחתון = יום ──
// (ניקוי דגל התצוגה המקדימה ?split=1 שנשמר במכשירים שניסו אותה)
try { localStorage.removeItem("monthlyCalendar.splitPreview.v1"); } catch {}

const VESET_MARK_CATS = new Set(["veset", "veset-rare", "veset-pills"]);

/** שם קצר לסימון וסת בתוך משבצת (העונה מוצגת בצבע, ולכן בלי "— יום/לילה") */
function shortVesetLabel(m) {
  const l = m.label.replace(/\s+—\s+(יום ☀️|לילה 🌙)\s*$/, "");
  if (m.cat === "veset-pills") return "גלולות";
  if (m.cat === "veset-rare") {
    if (l.includes("דילוג")) return "דילוג";
    if (l.includes("סירוג")) return "סירוג";
    return "וסת שבועי";
  }
  if (l.startsWith("אור זרוע"))         return "אור זרוע";
  if (l.startsWith("ב״י"))              return "ב״י";
  if (l.startsWith("רש״ל"))             return "רש״ל";
  if (l.startsWith("וסת החודש הקבוע"))  return "חודש קבוע";
  if (l.startsWith("וסת ההפלגה הקבוע")) return "הפלגה קבועה";
  if (l.startsWith("וסת החודש"))        return "חודש";
  if (l.startsWith("עונה בינונית (ל״א)")) return "ל״א";
  if (l.startsWith("עונה בינונית"))     return "בינונית";
  const haf = l.match(/^וסת (?:ה)?הפלגה \((\d+)/);
  if (haf) return `הפלגה ${haf[1]}`;
  return l;
}

function buildCell({ date, muted, today, marks }) {
  const key      = isoKey(date);
  const isToday  = sameYmd(date, today);
  const isSel    = state.selectedIso === key;
  const status   = state.entries[key]?.tod || null;
  const cellMarks = marks[key] || [];

  const cell = document.createElement("button");
  cell.type  = "button";
  cell.className =
    "cell" +
    (muted   ? " cell--muted"    : "") +
    (isToday ? " cell--today"    : "") +
    (isSel   ? " cell--selected" : "");
  cell.setAttribute("role", "gridcell");
  cell.dataset.iso = key;
  cell.setAttribute("aria-label", hebFullGem(date));

  // תאריך עברי בגימטריה — ראשי
  const numEl = document.createElement("div");
  numEl.className   = "cell__num";
  numEl.textContent = hebDayGem(date);

  // תאריך גרגוריאני — משני
  const gregEl = document.createElement("div");
  gregEl.className   = "cell__heb";
  gregEl.textContent = String(date.getDate());

  cell.appendChild(numEl);
  cell.appendChild(gregEl);

  // ── פילים לפי קטגוריה ──
  const addPill = (cat, cssClass) => {
    const items = cellMarks.filter(m => m.cat === cat);
    if (!items.length) return;
    const mk = document.createElement("div");
    mk.className   = `cell__pill ${cssClass}`;
    mk.textContent = items.map(m => m.label).join(" · ");
    cell.appendChild(mk);
  };
  // תג "2/3" על ימי וסת שהם הפעם הפוטנציאלית השלישית לקביעות
  if (cellMarks.some(m => m.cat === "approaching-veset")) {
    const badge = document.createElement("span");
    badge.className   = "cell__approaching-badge";
    badge.textContent = "2/3";
    badge.title       = "ב׳ מתוך ג׳ לקביעות וסת";
    cell.appendChild(badge);
  }

  // חצי עליון = לילה, חצי תחתון = יום; צבע חזק = ראייה, צבע עדין = עונת פרישה
  const onah = (tod) => cellMarks.filter(m => VESET_MARK_CATS.has(m.cat) && m.tod === tod);
  const nightV = onah("night"), dayV = onah("day");
  if (status === "night")  cell.style.setProperty("--n", "var(--split-night-strong)");
  else if (nightV.length)  cell.style.setProperty("--n", "var(--split-night)");
  if (status === "day")    cell.style.setProperty("--d", "var(--split-day-strong)");
  else if (dayV.length)    cell.style.setProperty("--d", "var(--split-day)");
  for (const [list, tod] of [[nightV, "night"], [dayV, "day"]]) {
    if (!list.length) continue;
    const row = document.createElement("div");
    row.className   = `cell__onah cell__onah--${tod}`;
    row.textContent = [...new Set(list.map(shortVesetLabel))].join(" · ");
    row.title       = list.map(m => m.label).join("\n");
    cell.appendChild(row);
  }
  addPill("pill-stop",      "cell__pill--pill-stop");
  addPill("hefsek-eligible","cell__pill--hefsek-eligible");
  addPill("hefsek",         "cell__pill--hefsek");
  addPill("nekiim",         "cell__pill--nekiim");

  if (status === "day" || status === "night") {
    const st = document.createElement("div");
    st.className   = "cell__status cell__status--" + status;
    st.textContent = status === "night" ? "לילה" : "יום";
    const hafDays = haflagahDaysFor(key);
    if (hafDays) {
      const hd = document.createElement("span");
      hd.className   = "cell__haflagah";
      hd.textContent = ` · ${hafDays}`;
      st.title       = `הפלגה של ${hafDays} ימים מהראייה הקודמת`;
      st.appendChild(hd);
    }
    if (state.entries[key]?.feelings) {
      const dot = document.createElement("span");
      dot.className = "cell__feelings-dot";
      dot.title = state.entries[key].feelings;
      st.appendChild(dot);
    }
    cell.appendChild(st);
  }

  // ── אינדיקטורי בדיקות בוקר/ערב ──
  const entryRec = state.entries[key];
  if (entryRec && (entryRec.checkMorning || entryRec.checkEvening)) {
    const checks = document.createElement("div");
    checks.className = "cell__checks";
    if (entryRec.checkMorning) {
      const sp = document.createElement("span");
      sp.className = `cell__check cell__check--${entryRec.checkMorning}`;
      sp.title     = entryRec.checkMorning === "ok" ? "בדיקת בוקר תקינה" : "בדיקת בוקר נכשלה";
      sp.textContent = entryRec.checkMorning === "ok" ? "☀✓" : "☀✗";
      checks.appendChild(sp);
    }
    if (entryRec.checkEvening) {
      const sp = document.createElement("span");
      sp.className = `cell__check cell__check--${entryRec.checkEvening}`;
      sp.title     = entryRec.checkEvening === "ok" ? "בדיקת ערב תקינה" : "בדיקת ערב נכשלה";
      sp.textContent = entryRec.checkEvening === "ok" ? "🌙✓" : "🌙✗";
      checks.appendChild(sp);
    }
    cell.appendChild(checks);
  }

  // המשבצת בנויה משני חצאים אמיתיים, כך שכל כיתוב יושב בצבע של העונה שלו —
  // למעלה: התאריך + וסתות הלילה (וראייה בלילה); למטה: וסתות היום וכל השאר
  const half = (tod) => {
    const h = document.createElement("div");
    h.className = `cell__half cell__half--${tod}`;
    return h;
  };
  const nightHalf = half("night"), dayHalf = half("day");
  const dateRow = document.createElement("div");
  dateRow.className = "cell__date";
  dateRow.append(numEl, gregEl);
  nightHalf.appendChild(dateRow);
  for (const child of [...cell.children]) {
    if (child.classList.contains("cell__approaching-badge")) continue; // נשאר צף מעל המשבצת
    const toNight = child.classList.contains("cell__onah--night") || child.classList.contains("cell__status--night");
    (toNight ? nightHalf : dayHalf).appendChild(child);
  }
  cell.prepend(nightHalf, dayHalf);

  cell.addEventListener("click", (e) => {
    e.stopPropagation();
    state.selectedIso = key;
    const existing = state.entries[key]?.tod || null;
    const title    = hebFullGem(date);
    const anchor   = cell.getBoundingClientRect();

    // ── מקטע הפסק טהרה / ז׳ נקיים ──
    const nekiimDay = isShivaNekiimDay(key);
    let extraHTML = "";

    // גם אם הספירה נשברה (בדיקה שסומנה ✗) — חייבים להמשיך להציג את שורת הבדיקות,
    // אחרת הסימון נתקע על המשבצת ואין שום דרך בממשק לבטל אותו.
    const recForChecks = state.entries[key] || {};
    const hasOrphanCheck = !!(recForChecks.checkMorning || recForChecks.checkEvening);

    if (nekiimDay || hasOrphanCheck) {
      // יום בתוך שבעה נקיים — כפתורי בדיקת בוקר/ערב
      const rec   = state.entries[key] || {};
      const mOk   = rec.checkMorning === "ok"   ? " popover__check-btn--active" : "";
      const mFail = rec.checkMorning === "fail"  ? " popover__check-btn--active" : "";
      const eOk   = rec.checkEvening === "ok"    ? " popover__check-btn--active" : "";
      const eFail = rec.checkEvening === "fail"  ? " popover__check-btn--active" : "";
      const hasFail0 = rec.checkMorning === "fail" || rec.checkEvening === "fail";
      const restartDone = !!rec.hefsek;
      const restartStyle = hasFail0 ? "" : " style=\"display:none\"";
      const restartActive = restartDone ? " popover__check-btn--active" : "";
      const restartLabel = restartDone ? "✓ הפסק בוצע" : "בצע הפסק טהרה היום";
      const nekiimTitle  = nekiimDay
        ? `יום ${nekiimDay} בשבעה נקיים`
        : "בדיקות — הספירה נפסקה (לחצי שוב על הסימון כדי לבטלו)";
      extraHTML = `<div class="popover__hefsek-section"><div class="popover__hefsek-title">${nekiimTitle}</div><div class="popover__check-row"><span class="popover__check-label">בדיקת בוקר</span><button type="button" class="popover__check-btn popover__check-btn--ok${mOk}" data-check="morning" data-val="ok">✓</button><button type="button" class="popover__check-btn popover__check-btn--fail${mFail}" data-check="morning" data-val="fail">✗</button></div><div class="popover__check-row"><span class="popover__check-label">בדיקת ערב</span><button type="button" class="popover__check-btn popover__check-btn--ok${eOk}" data-check="evening" data-val="ok">✓</button><button type="button" class="popover__check-btn popover__check-btn--fail${eFail}" data-check="evening" data-val="fail">✗</button></div><div class="popover__hefsek-restart-section"${restartStyle}><div class="popover__check-row"><span class="popover__check-label">הבדיקה לא תקינה —</span><button type="button" class="popover__check-btn${restartActive}" data-hefsek-restart="1">${restartLabel}</button></div></div></div>`;
    } else {
      const rec = state.entries[key] || {};
      if (rec.hefsek) {
        // יש כבר סימון הפסק — מאפשר עריכה ומחיקה
        const statusText = rec.hefsek === "ok" ? "הפסק תקין ✦" : "הפסק נכשל ✗";
        const hOk   = rec.hefsek === "ok"   ? " popover__check-btn--active" : "";
        const hFail = rec.hefsek === "fail"  ? " popover__check-btn--active" : "";
        extraHTML = `<div class="popover__hefsek-section"><div class="popover__hefsek-title">סטטוס: ${statusText}</div><div class="popover__check-row"><span class="popover__check-label">שנה ל:</span><button type="button" class="popover__check-btn popover__check-btn--ok${hOk}" data-hefsek="ok">✓ תקין</button><button type="button" class="popover__check-btn popover__check-btn--fail${hFail}" data-hefsek="fail">✗ לא תקין</button><button type="button" class="popover__check-btn popover__check-btn--del" data-hefsek-delete="1">מחק</button></div></div>`;
      } else {
        // הצגת כפתור הפסק מהיום המחושב ואילך (לא לפניו)
        const vestList = getSortedEntries();
        const lastVest = vestList[0];
        if (lastVest) {
          const targetDate = getCurrentHefsekTargetDate(lastVest.iso);
          const vestDate   = parseIsoKey(lastVest.iso);
          if (targetDate && date >= targetDate) {
            if (!hasValidHefsekAfter(vestDate)) {
              extraHTML = `<div class="popover__hefsek-section"><div class="popover__check-row"><span class="popover__check-label">הפסק טהרה</span><button type="button" class="popover__check-btn popover__check-btn--ok" data-hefsek="ok">✓ תקין</button><button type="button" class="popover__check-btn popover__check-btn--fail" data-hefsek="fail">✗ לא תקין</button></div></div>`;
            }
          }
        }
      }
    }

    // ── מקטע הפסקת גלולות ──
    let pillsHTML = "";
    if (state.settings.pillsEnabled) {
      const rec = state.entries[key] || {};
      const isStop = !!rec.pillStop;
      pillsHTML = `<div class="popover__pills-section"><span class="popover__check-label">💊 הפסקת גלולות</span><button type="button" class="popover__check-btn${isStop ? " popover__check-btn--active" : ""}" data-pill-stop="1">${isStop ? "✓ מסומן" : "סמן"}</button></div>`;
    }

    // פונקציית חיבור אירועים לכפתורי הפסק/בדיקות
    const bindHefsekEvents = () => {
      els.popoverBody.querySelectorAll("[data-check]").forEach(btn => {
        btn.addEventListener("click", () => {
          const field = btn.dataset.check === "morning" ? "checkMorning" : "checkEvening";
          const val   = btn.dataset.val;
          if (!state.entries[key]) state.entries[key] = { updatedAt: Date.now() };
          // toggle: לחיצה חוזרת מבטלת
          if (state.entries[key][field] === val) {
            delete state.entries[key][field];
          } else {
            state.entries[key][field] = val;
          }
          state.entries[key].updatedAt = Date.now();
          saveJson(STORAGE.entries, state.entries);
          // עדכון ויזואלי ללא סגירת הפופ-אפ
          const row = btn.closest(".popover__check-row");
          row.querySelectorAll(".popover__check-btn").forEach(b => b.classList.remove("popover__check-btn--active"));
          if (state.entries[key][field]) btn.classList.add("popover__check-btn--active");
          // הצג/הסתר את מקטע הפסק הטהרה לפי מצב הבדיקות
          const hasFail = state.entries[key]?.checkMorning === "fail" || state.entries[key]?.checkEvening === "fail";
          const restartSection = els.popoverBody.querySelector(".popover__hefsek-restart-section");
          if (restartSection) restartSection.style.display = hasFail ? "" : "none";
          renderMonth();
        });
      });
      els.popoverBody.querySelectorAll("[data-hefsek-restart]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (!state.entries[key]) state.entries[key] = { updatedAt: Date.now() };
          state.entries[key].hefsek    = "ok";
          state.entries[key].updatedAt = Date.now();
          saveJson(STORAGE.entries, state.entries);
          closePopover();
          renderMonth();
        });
      });
      els.popoverBody.querySelectorAll("[data-hefsek]").forEach(btn => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.hefsek;
          if (!state.entries[key]) state.entries[key] = { updatedAt: Date.now() };
          state.entries[key].hefsek    = val;
          state.entries[key].updatedAt = Date.now();
          saveJson(STORAGE.entries, state.entries);
          closePopover();
          renderMonth();
        });
      });
      els.popoverBody.querySelectorAll("[data-hefsek-delete]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (state.entries[key]) {
            delete state.entries[key].hefsek;
            state.entries[key].updatedAt = Date.now();
          }
          saveJson(STORAGE.entries, state.entries);
          closePopover();
          renderMonth();
        });
      });
      els.popoverBody.querySelectorAll("[data-pill-stop]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (!state.entries[key]) state.entries[key] = { updatedAt: Date.now() };
          if (state.entries[key].pillStop) {
            delete state.entries[key].pillStop;
          } else {
            state.entries[key].pillStop = true;
          }
          state.entries[key].updatedAt = Date.now();
          saveJson(STORAGE.entries, state.entries);
          closePopover();
          renderMonth();
        });
      });
    };

    /** בונה select לבחירת יום סיום ראייה (מוצג רק כשהאפשרות מופעלת) */
    function buildEndSightingHTML(startDate, currentEndIso = "") {
      if (!state.settings?.sightingEndEnabled) return "";
      let opts = `<option value="">ללא המשך / לא ידוע</option>`;
      for (let d = 1; d <= 13; d++) {
        const optDate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + d);
        const optIso  = isoKey(optDate);
        let   label   = `+${d} ימים`;
        try {
          const hd = new HDateCtor(optDate);
          label = `${numToGem(d + 1)} ימים — עד ${numToGem(hd.getDate())} ${hebMonthName(hd.getMonth(), hd.getFullYear())}`;
        } catch {}
        opts += `<option value="${optIso}"${currentEndIso === optIso ? " selected" : ""}>${label}</option>`;
      }
      return `<div class="popover__end-sighting"><label class="popover__end-label">יום סיום ראייה:<select class="popover__end-select select select--small">${opts}</select></label></div>`;
    }

    /** קורא את ערך יום הסיום מה-select בפופ-אפ */
    function readEndFromPopover() {
      return els.popoverBody.querySelector(".popover__end-select")?.value || null;
    }

    if (existing) {
      // ── עריכה / מחיקה ──
      const existingFeelings = state.entries[key]?.feelings || "";
      const escapedFeelings  = existingFeelings.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
      const existingEnd      = state.entries[key]?.sightingEnd || "";
      const endSightingHTML  = buildEndSightingHTML(date, existingEnd);
      openPopover({
        title,
        bodyHTML: `<div class="popover__info">מסומן כ־${existing === "night" ? "לילה" : "יום"}.</div><label class="popover__feelings-label">הרגשות גוף<textarea class="popover__feelings-input" placeholder="למשל: כאב ראש, עייפות, כאבי בטן...">${escapedFeelings}</textarea></label>${endSightingHTML}${extraHTML}${pillsHTML}`,
        actions: [
          {
            label: "שמור", className: "btn btn--primary",
            onClick: () => {
              const feelings   = els.popoverBody.querySelector(".popover__feelings-input")?.value?.trim() || "";
              const sightingEnd = readEndFromPopover();
              state.entries[key] = { ...state.entries[key], updatedAt: Date.now() };
              if (feelings) state.entries[key].feelings = feelings;
              else delete state.entries[key].feelings;
              if (sightingEnd) state.entries[key].sightingEnd = sightingEnd;
              else delete state.entries[key].sightingEnd;
              saveJson(STORAGE.entries, state.entries);
              renderMonth();
            },
          },
          {
            label: "בטל סימון", className: "btn btn--danger",
            onClick: () => {
              // מחיקת שדות הראייה בלבד — שומר סימונים אחרים באותו יום (כגון הפסקת גלולות)
              const rec = { ...state.entries[key] };
              delete rec.tod; delete rec.feelings; delete rec.sightingEnd; delete rec.updatedAt;
              if (Object.keys(rec).length) state.entries[key] = { ...rec, updatedAt: Date.now() };
              else delete state.entries[key];
              saveJson(STORAGE.entries, state.entries);
              renderMonth();
            },
          },
          {
            label: "סגור", className: "btn btn--ghost",
            onClick: () => {},
          },
        ],
        anchorRect: anchor,
      });
      bindHefsekEvents();
    } else {
      // ── רישום חדש + זמני שמש ──
      const loc   = loadLocation();
      const sun   = getSunTimes(date, loc.lat, loc.lng);
      const srStr = formatILTime(sun?.sunrise);
      const ssStr = formatILTime(sun?.sunset);

      // ברירת מחדל לפי השעה עכשיו (זמני השמש של היום, לא של התאריך שנלחץ)
      const now    = new Date();
      const sunNow = getSunTimes(now, loc.lat, loc.lng);
      const isDay  = sunNow
        ? (now >= sunNow.sunrise && now <= sunNow.sunset)
        : (now.getHours() >= 6 && now.getHours() < 19);

      // הסבר: "לילה" במשבצת = הלילה שלפני היום, שמתחיל בשקיעה של היום הלועזי הקודם
      const eve       = prevDay(date);
      const eveSun    = getSunTimes(eve, loc.lat, loc.lng);
      const nightHint = `🌙 לילה = הלילה שלפני היום הזה — מהשקיעה ביום ${DOW_LABELS[eve.getDay()]} ${eve.getDate()}.${eve.getMonth() + 1}` +
        (eveSun?.sunset ? ` (${formatILTime(eveSun.sunset)})` : "") + ".";

      const dayClass   = isDay ? "btn btn--primary" : "btn";
      const nightClass = isDay ? "btn"               : "btn btn--primary";

      // הרגשות מהוסת הקודמת (לכפתור העתקה)
      const allSorted    = getSortedEntries();
      const prevEntry    = allSorted[0];
      const prevFeelings = prevEntry ? (state.entries[prevEntry.iso]?.feelings || "") : "";
      const copyBtnHtml  = prevFeelings
        ? `<button type="button" class="btn btn--ghost btn--small popover__copy-prev">העתק הרגשות מהוסת הקודמת</button>`
        : "";

      // רישום ראייה — ממזג לרשומה הקיימת (שומר למשל הפסקת גלולות או בדיקות).
      // הפסק טהרה באותו יום מתבטל: ראייה סותרת אותו.
      const saveSighting = (tod) => {
        const feelings    = els.popoverBody.querySelector(".popover__feelings-input")?.value?.trim() || "";
        const sightingEnd = readEndFromPopover();
        const rec = { ...state.entries[key], tod, updatedAt: Date.now() };
        delete rec.hefsek;
        if (feelings) rec.feelings = feelings; else delete rec.feelings;
        if (sightingEnd) rec.sightingEnd = sightingEnd; else delete rec.sightingEnd;
        state.entries[key] = rec;
        saveJson(STORAGE.entries, state.entries);
        renderMonth();
      };

      const newEndSightingHTML = buildEndSightingHTML(date);
      openPopover({
        title,
        bodyHTML: `<div class="popover__times">☀️ זריחה: ${srStr}&nbsp;&nbsp;&nbsp;🌇 שקיעה: ${ssStr}</div><label class="popover__feelings-label">הרגשות גוף (אופציונלי)<textarea class="popover__feelings-input" placeholder="למשל: כאב ראש, עייפות, כאבי בטן..."></textarea></label>${copyBtnHtml}${newEndSightingHTML}<div class="popover__question">איך לסמן?</div><div class="popover__night-hint">${nightHint}</div>${extraHTML}${pillsHTML}`,
        actions: [
          {
            label: "יום ☀️", className: dayClass,
            onClick: () => saveSighting("day"),
          },
          {
            label: "לילה 🌙", className: nightClass,
            onClick: () => saveSighting("night"),
          },
          {
            label: "ביטול", className: "btn btn--ghost",
            onClick: () => renderMonth(),
          },
        ],
        anchorRect: anchor,
      });
      // חיבור כפתור "העתק הרגשות מהוסת הקודמת"
      if (prevFeelings) {
        const copyBtn = els.popoverBody.querySelector(".popover__copy-prev");
        if (copyBtn) {
          copyBtn.addEventListener("click", () => {
            const ta = els.popoverBody.querySelector(".popover__feelings-input");
            if (ta) ta.value = prevFeelings;
          });
        }
      }
      bindHefsekEvents();
    }
  });

  return cell;
}

// ─────────────────────────────────────────────────────────────────────────────
// ICS Export
// ─────────────────────────────────────────────────────────────────────────────
function toIcsDate(d) {
  return `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}`;
}
function toIcsUtc(d) {
  return `${d.getUTCFullYear()}${String(d.getUTCMonth()+1).padStart(2,"0")}${String(d.getUTCDate()).padStart(2,"0")}T${String(d.getUTCHours()).padStart(2,"0")}${String(d.getUTCMinutes()).padStart(2,"0")}${String(d.getUTCSeconds()).padStart(2,"0")}Z`;
}
function icsEsc(s) {
  return String(s).replaceAll("\\","\\\\").replaceAll("\n","\\n").replaceAll(",","\\,").replaceAll(";","\\;");
}
function downloadText(name, text, mime="text/plain") {
  const a = Object.assign(document.createElement("a"), {
    href: URL.createObjectURL(new Blob([text], { type: mime })), download: name,
  });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

const ICS_CAT_DESC = {
  "veset":           "יום פרישה מחמת הוסת",
  "veset-rare":      "יום פרישה — וסת נדיר (הפלגה/דילוג)",
  "veset-pills":     "יום פרישה מחמת הפסקת גלולות",
  "hefsek-eligible": "יום כשיר לביצוע הפסק טהרה",
  "hefsek":          "הפסק טהרה",
  "nekiim":          "שבעה נקיים",
};

function icsValarm(trigger, desc) {
  return ["BEGIN:VALARM", `TRIGGER:${trigger}`, "ACTION:DISPLAY", `DESCRIPTION:${icsEsc(desc)}`, "END:VALARM"].join("\r\n");
}

function exportIcs() {
  if (!HDateCtor) { alert("הספרייה לתאריך עברי לא נטענה."); return; }
  const { marks } = computeMarks();
  const dtstamp   = toIcsUtc(new Date());
  const alarm     = state.settings.icsAlarm || "morning";
  const events    = [];
  const uidCount  = {}; // מונה לפי iso+cat למניעת UID כפול

  // לא מייצאים אירועים שכבר חלפו — תזכורות יומן על הפסקי טהרה מלפני חודשים הן רעש
  const icsFrom = new Date();
  icsFrom.setHours(0, 0, 0, 0);
  icsFrom.setDate(icsFrom.getDate() - 7);

  for (const [iso, labels] of Object.entries(marks)) {
    const cellDate = parseIsoKey(iso); if (!cellDate) continue;
    if (cellDate < icsFrom) continue;
    for (const { label, cat, tod } of labels) {
      if (cat === "pill-stop") continue;         // סימון ידני — לא אירוע מחושב
      if (cat === "approaching-veset") continue; // תג על יום וסת שכבר מיוצא בעצמו
      if (cat === "hefsek") continue;            // סימון ידני של המשתמשת, לא תאריך מחושב
      // משבצת = תאריך עברי שמתחיל בלילה שלפניו. עונת לילה מתחילה בשקיעה של היום הלועזי
      // הקודם — האירוע נרשם באותו יום, כדי שהתזכורת תגיע לפני העונה ולא אחריה.
      const isNight   = tod === "night";
      const dt        = isNight ? prevDay(cellDate) : cellDate;
      const summary   = `טהרת אסתר — ${label}` + (isNight ? " (מהשקיעה היום)" : "");
      const desc      = (ICS_CAT_DESC[cat] || label) +
        (isNight ? `\nעונת הלילה מתחילה בשקיעה של יום זה ונמשכת עד הזריחה שלמחרת (${hebFullGem(cellDate)}).` : "");
      const uidKey    = `${iso}-${cat}`;
      uidCount[uidKey] = (uidCount[uidKey] || 0) + 1;
      const uid       = `${uidKey}-${uidCount[uidKey]}@taharat-esther`;
      const alarmRows = [];
      if (alarm === "morning"      || alarm === "both") alarmRows.push(icsValarm("PT9H",   summary));
      if (alarm === "prev-morning" || alarm === "both") alarmRows.push(icsValarm("-PT15H", summary));
      events.push([
        "BEGIN:VEVENT",
        `UID:${uid}`,
        `DTSTAMP:${dtstamp}`,
        `SUMMARY:${icsEsc(summary)}`,
        `DTSTART;VALUE=DATE:${toIcsDate(dt)}`,
        `DTEND;VALUE=DATE:${toIcsDate(new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + 1))}`,
        `DESCRIPTION:${icsEsc(desc)}`,
        `CATEGORIES:${icsEsc(cat)}`,
        "SEQUENCE:0",
        ...alarmRows,
        "END:VEVENT",
      ].join("\r\n"));
    }
  }

  if (!events.length) { alert("אין תאריכים מחושבים לייצוא."); return; }
  downloadText("taharat-esther.ics", [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//TaharatEsther//HE//",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:טהרת אסתר",
    "X-WR-CALDESC:תזכורות מחושבות — ימי פרישה, הפסק טהרה, שבעה נקיים",
    ...events,
    "END:VCALENDAR",
    "",
  ].join("\r\n"), "text/calendar;charset=utf-8");
}

// ─────────────────────────────────────────────────────────────────────────────
// Controls
// ─────────────────────────────────────────────────────────────────────────────
function clearAll() {
  openPopover({
    title: "מחיקת נתונים",
    bodyText: "האם את בטוחה שברצונך למחוק את כל הנתונים לצמיתות? פעולה זו אינה הפיכה.",
    actions: [
      {
        label: "מחקו הכל", className: "btn btn--danger",
        onClick: () => {
          state.entries = {}; state.selectedIso = null;
          saveJson(STORAGE.entries, state.entries);
          renderMonth();
        },
      },
      { label: "ביטול", className: "btn btn--ghost", onClick: () => {} },
    ],
    anchorRect: els.clearAll?.getBoundingClientRect(),
  });
}

// ── גיבוי ושחזור ──
els.exportBackup?.addEventListener("click", () => {
  const backup = { entries: state.entries, settings: state.settings, location: loadLocation() };
  downloadText("taharat-esther-backup.json", JSON.stringify(backup, null, 2), "application/json");
});

els.importBackupBtn?.addEventListener("click", () => {
  els.importBackupFile?.click();
});

els.importBackupFile?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const data = JSON.parse(ev.target.result);
      // אימות מבנה: אובייקט רגיל (לא מערך), ו-entries/settings אם קיימים — אובייקטים
      const isPlainObj = (o) => !!o && typeof o === "object" && !Array.isArray(o);
      if (!isPlainObj(data)) throw new Error("פורמט לא תקין");
      if (data.entries  !== undefined && !isPlainObj(data.entries))  throw new Error("פורמט לא תקין");
      if (data.settings !== undefined && !isPlainObj(data.settings)) throw new Error("פורמט לא תקין");
      if (data.entries === undefined && data.settings === undefined && data.location === undefined) {
        throw new Error("פורמט לא תקין");
      }
      // אישור לפני דריסה — טעות בבחירת קובץ מוחקת את כל ההיסטוריה
      const existing = Object.keys(state.entries || {}).length;
      const incoming = Object.keys(data.entries || {}).length;
      if (existing > 0) {
        const ok = confirm(
          `הייבוא ידרוס את כל הנתונים הקיימים במכשיר (${existing} רשומות) ` +
          `ויחליף אותם בנתוני הגיבוי (${incoming} רשומות).\n\nלהמשיך?`
        );
        if (!ok) { e.target.value = ""; return; }
      }
      if (data.entries)  { state.entries  = data.entries;  saveJson(STORAGE.entries, state.entries); }
      if (data.settings) {
        // התראות דרך השרת דורשות הסכמה במכשיר הזה — לא עוברות מגיבוי של מכשיר אחר
        const pushEnabled = !!state.settings.pushEnabled;
        state.settings = { ...loadSettings(), ...data.settings, pushEnabled };
        saveSettings(state.settings);
      }
      const loc = data.location;
      if (loc && Number.isFinite(loc.lat) && Number.isFinite(loc.lng)) saveLocation(loc.lat, loc.lng, loc.name || GPS_LOCATION_NAME);
      state.settings.theme = applyTheme(state.settings.theme || "light");
      syncSettingsUI();
      renderMonth();
      checkDailyNotifications();   // גם גיבוי שמכיל רק מיקום משנה את זמני התזכורות
      alert("הנתונים שוחזרו בהצלחה.");
    } catch {
      alert("שגיאה בייבוא הקובץ. ודאי שהקובץ תקין.");
    } finally {
      e.target.value = "";   // איפוס לאפשר ייבוא אותו קובץ שוב
    }
  };
  reader.readAsText(file);
});

els.prev.addEventListener("click", () => {
  const p = addHebMonths(state.viewHYear, state.viewHMonth, -1);
  state.viewHYear = p.year; state.viewHMonth = p.month; renderMonth();
});
els.next.addEventListener("click", () => {
  const n = addHebMonths(state.viewHYear, state.viewHMonth, 1);
  state.viewHYear = n.year; state.viewHMonth = n.month; renderMonth();
});
els.exportIcs.addEventListener("click", exportIcs);
els.icsAlarm?.addEventListener("change", (e) => {
  state.settings.icsAlarm = e.target.value;
  saveSettings(state.settings);
});
els.clearAll.addEventListener("click", clearAll);

window.addEventListener("keydown", (e) => {
  // RTL: ימין (→) = חודש קודם, שמאל (←) = חודש הבא
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  if (!els.popover.hidden) return; // אל תנווט כשפופאפ פתוח
  // לא לנווט בזמן הקלדה בשדה, ולא כשמודאל כלשהו פתוח מעל הלוח
  if (e.target?.closest?.("input, textarea, select, [contenteditable]")) return;
  const anyModalOpen = ["#settings-modal", "#history-modal", "#annual-modal", "#tour-overlay"]
    .some(sel => { const el = document.querySelector(sel); return el && !el.hidden; });
  if (anyModalOpen) return;
  if (e.key === "ArrowRight") {
    const p = addHebMonths(state.viewHYear, state.viewHMonth, -1);
    state.viewHYear = p.year; state.viewHMonth = p.month; renderMonth();
  } else if (e.key === "ArrowLeft") {
    const n = addHebMonths(state.viewHYear, state.viewHMonth, 1);
    state.viewHYear = n.year; state.viewHMonth = n.month; renderMonth();
  }
});

// ── מיקום ──
if (els.citySelect) {
  els.citySelect.addEventListener("change", (e) => {
    const val = e.target.value;
    if (!val) return;
    const [lat, lng] = val.split(",").map(Number);
    const name = e.target.selectedOptions[0].text;
    saveLocation(lat, lng, name);
  });
}

if (els.locateBtn) {
  els.locateBtn.addEventListener("click", () => {
    if (!navigator.geolocation) { alert("הדפדפן שלך אינו תומך ב-GPS."); return; }
    els.locateBtn.disabled    = true;
    els.locateBtn.textContent = "⌛ מאתר…";
    navigator.geolocation.getCurrentPosition(
      ({ coords: { latitude: lat, longitude: lng } }) => {
        saveLocation(lat, lng, GPS_LOCATION_NAME);
        if (els.citySelect) els.citySelect.value = "";
        els.locateBtn.disabled    = false;
        els.locateBtn.textContent = "📍 זהה מיקום";
        renderMonth();
        checkDailyNotifications();
      },
      () => {
        alert("לא הצלחנו לאתר מיקום. אנא אשרי גישה למיקום בדפדפן.");
        els.locateBtn.disabled    = false;
        els.locateBtn.textContent = "📍 זהה מיקום";
      },
      { timeout: 10000 }
    );
  });
}

// ── הגדרות (modal) ──
function openSettings() {
  if (els.settingsModal) els.settingsModal.hidden = false;
}
function closeSettings() {
  if (els.settingsModal) els.settingsModal.hidden = true;
}

els.settingsBtn?.addEventListener("click", openSettings);
document.querySelector("#settings-close")?.addEventListener("click", closeSettings);
document.querySelector("#settings-backdrop")?.addEventListener("click", closeSettings);

// ── היסטוריית ראיות (modal) ──
function openHistory() {
  if (!els.historyModal) return;
  const entries = getSortedEntries().slice(0, 13); // 13 כדי לקבל עד 12 הפלגות
  els.historyTbody.innerHTML = "";
  if (!entries.length) {
    els.historyEmpty.hidden = false;
    if (els.historyHaflagot) els.historyHaflagot.hidden = true;
  } else {
    els.historyEmpty.hidden = true;
    for (const e of entries.slice(0, 12)) {
      try {
        const hd  = new HDateCtor(e.date);
        const row = document.createElement("tr");
        const tdMonth = document.createElement("td");
        tdMonth.textContent = hebMonthName(hd.getMonth(), hd.getFullYear());
        const tdDay = document.createElement("td");
        tdDay.textContent = numToGem(hd.getDate());
        const tdTod = document.createElement("td");
        tdTod.textContent = e.tod === "night" ? "לילה 🌙" : "יום ☀️";
        row.appendChild(tdMonth);
        row.appendChild(tdDay);
        row.appendChild(tdTod);
        els.historyTbody.appendChild(row);
      } catch {}
    }

    // ── פס הפלגות ("ימים שנבוכה בהם") ──
    if (els.historyHaflagot && HDateCtor) {
      const intervals = [];
      for (let i = 0; i < entries.length - 1; i++) {
        try {
          const hd0 = new HDateCtor(entries[i].date);
          const hd1 = new HDateCtor(entries[i + 1].date);
          const iv  = hd0.abs() - hd1.abs() + 1;
          if (iv > 0) intervals.push(iv);
        } catch {}
      }

      if (intervals.length >= 2) {
        els.historyHaflagot.hidden = false;
        const min = Math.min(...intervals);
        const max = Math.max(...intervals);
        const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;

        // ספירת כמה פעמים כל הפלגה הופיעה
        const counts = {};
        for (const iv of intervals) counts[iv] = (counts[iv] || 0) + 1;
        const unique = Object.keys(counts).map(Number).sort((a, b) => a - b);

        els.historyHaflagot.innerHTML = "";

        const title = document.createElement("div");
        title.className = "haf-strip__title";
        title.textContent = `פיזור הפלגות (${intervals.length} מדידות)`;
        els.historyHaflagot.appendChild(title);

        const track = document.createElement("div");
        track.className = "haf-strip__track";
        const range = max - min || 1;

        for (const iv of unique) {
          const dot = document.createElement("div");
          dot.className = "haf-strip__dot";
          const pct = ((iv - min) / range) * 100;
          dot.style.setProperty("--pct", `${pct}%`);
          dot.dataset.count = counts[iv];
          const lbl = document.createElement("span");
          lbl.className = "haf-strip__lbl";
          lbl.textContent = iv;
          dot.appendChild(lbl);
          if (counts[iv] > 1) {
            const badge = document.createElement("span");
            badge.className = "haf-strip__badge";
            badge.textContent = `×${counts[iv]}`;
            dot.appendChild(badge);
          }
          track.appendChild(dot);
        }
        els.historyHaflagot.appendChild(track);

        const stats = document.createElement("div");
        stats.className = "haf-strip__stats";
        stats.textContent = `טווח: ${min}–${max} · ממוצע: ${avg % 1 === 0 ? avg : avg.toFixed(1)} ימים`;
        els.historyHaflagot.appendChild(stats);
      } else {
        els.historyHaflagot.hidden = true;
      }
    }
  }
  els.historyModal.hidden = false;
}
function closeHistory() {
  if (els.historyModal) els.historyModal.hidden = true;
}

els.historyBtn?.addEventListener("click", openHistory);
els.historyClose?.addEventListener("click", closeHistory);
els.historyBackdrop?.addEventListener("click", closeHistory);

// ─────────────────────────────────────────────────────────────────────────────
// תצוגה שנתית
// ─────────────────────────────────────────────────────────────────────────────

/** מחשב את נקודות הסימון לתצוגה השנתית — ראיות / וסת חודש / וסת הפלגה+בינונית */
function computeAnnualMarks() {
  const sightings = new Set();
  const vesetM    = new Set();  // וסת חודש — סגול
  const vesetH    = new Set();  // וסת הפלגה + בינונית — טורקיז
  if (!HDateCtor) return { sightings, vesetM, vesetH };

  const entries = getSortedEntries();
  for (const e of entries) sightings.add(e.iso);

  for (let i = 0; i < entries.length; i++) {
    try {
      const hd = new HDateCtor(entries[i].date);
      // וסת חודש
      try { vesetM.add(isoKey(monthVesetForOffset(hd, 1).greg())); } catch {}
      // עונה בינונית (יום 30)
      try { vesetH.add(isoKey(hd.add(29, "d").greg())); } catch {}
      // וסת הפלגה
      if (i + 1 < entries.length) {
        try {
          const prevHd   = new HDateCtor(entries[i + 1].date);
          const interval = Math.abs(hd.abs() - prevHd.abs()) + 1;
          vesetH.add(isoKey(hd.add(interval - 1, "d").greg()));
        } catch {}
      }
    } catch {}
  }

  // ראיות גוברות על וסתות
  for (const iso of sightings) { vesetM.delete(iso); vesetH.delete(iso); }
  return { sightings, vesetM, vesetH };
}

const DOW_LABELS = ["א׳","ב׳","ג׳","ד׳","ה׳","ו׳","ש׳"];

function renderAnnualView() {
  if (!els.annualGrid || !HDateCtor) return;
  const hYear = state.annualViewYear || state.viewHYear;
  els.annualTitle.textContent = `תצוגה שנתית — ${numToGem(hYear)}`;

  const { sightings, vesetM, vesetH } = computeAnnualMarks();

  // קבע כמה חודשים בשנה (12 או 13 בשנה מעוברת)
  const monthsCount = (function() {
    try {
      if (typeof HDateCtor.isLeapYear === "function") return HDateCtor.isLeapYear(hYear) ? 13 : 12;
      return new HDateCtor(1, 7, hYear).isLeapYear?.() ? 13 : 12;
    } catch { return 12; }
  })();

  els.annualGrid.innerHTML = "";

  // סדר חודשים — מתשרי (7) עד אדר (12) או אדר ב׳ (13 בשנה מעוברת), ואז מניסן (1) עד אלול (6)
  const monthOrder = [];
  for (let m = 7; m <= monthsCount; m++) monthOrder.push(m);
  for (let m = 1; m <= 6; m++) monthOrder.push(m);

  for (const hMonth of monthOrder) {
    let daysInMonth;
    try { daysInMonth = getHebDaysInMonth(hYear, hMonth); } catch { continue; }

    const card = document.createElement("div");
    card.className = "annual-month";

    const nameEl = document.createElement("div");
    nameEl.className = "annual-month__name";
    nameEl.textContent = hebMonthName(hMonth, hYear);
    card.appendChild(nameEl);

    // כותרות ימות שבוע
    const dowRow = document.createElement("div");
    dowRow.className = "annual-month__dow";
    for (const lbl of DOW_LABELS) {
      const d = document.createElement("div");
      d.className = "annual-dow-cell";
      d.textContent = lbl;
      dowRow.appendChild(d);
    }
    card.appendChild(dowRow);

    const daysGrid = document.createElement("div");
    daysGrid.className = "annual-month__days";

    // עמודה של היום הראשון (0=ראשון, 6=שבת)
    let firstDow = 0;
    try { firstDow = new HDateCtor(1, hMonth, hYear).getDay(); } catch {}

    // תאים ריקים לפני היום הראשון
    for (let e = 0; e < firstDow; e++) {
      const empty = document.createElement("div");
      empty.className = "annual-day";
      daysGrid.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      let iso = "";
      try { iso = isoKey(new HDateCtor(d, hMonth, hYear).greg()); } catch {}

      const cell = document.createElement("div");
      cell.className = "annual-day";
      if (iso && sightings.has(iso))    cell.classList.add("annual-day--sighting");
      else if (iso && vesetM.has(iso))   cell.classList.add("annual-day--veset-month");
      else if (iso && vesetH.has(iso))   cell.classList.add("annual-day--veset-haflagah");
      cell.textContent = numToGem(d);
      daysGrid.appendChild(cell);
    }

    card.appendChild(daysGrid);
    els.annualGrid.appendChild(card);
  }
}

function openAnnual() {
  if (!els.annualModal) return;
  state.annualViewYear = state.viewHYear;
  renderAnnualView();
  els.annualModal.hidden = false;
}

function closeAnnual() {
  if (els.annualModal) els.annualModal.hidden = true;
}

els.annualBtn?.addEventListener("click", openAnnual);
els.annualClose?.addEventListener("click", closeAnnual);
els.annualBackdrop?.addEventListener("click", closeAnnual);

els.annualPrevYear?.addEventListener("click", () => {
  state.annualViewYear = (state.annualViewYear || state.viewHYear) - 1;
  renderAnnualView();
});

els.annualNextYear?.addEventListener("click", () => {
  state.annualViewYear = (state.annualViewYear || state.viewHYear) + 1;
  renderAnnualView();
});

// Escape סוגר גם מודאל הגדרות
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && els.settingsModal && !els.settingsModal.hidden) closeSettings();
  if (e.key === "Escape" && els.historyModal  && !els.historyModal.hidden)  closeHistory();
  if (e.key === "Escape" && els.annualModal   && !els.annualModal.hidden)   closeAnnual();
});

// טוגל אור זרוע
els.ozToggle?.addEventListener("click", () => {
  const newVal = els.ozToggle.getAttribute("aria-checked") !== "true";
  els.ozToggle.setAttribute("aria-checked", String(newVal));
  state.settings.ozEnabled = newVal;
  saveSettings(state.settings);
  if (els.ozScopeRow) els.ozScopeRow.classList.toggle("setting-row--disabled", !newVal);
  renderMonth();
});

// בחירת טווח אור זרוע
els.ozTypeSelect?.addEventListener("change", (e) => {
  state.settings.ozType = e.target.value;
  saveSettings(state.settings);
  renderMonth();
});

// טוגל חומרת יום ל״א
els.day31Toggle?.addEventListener("click", () => {
  const newVal = els.day31Toggle.getAttribute("aria-checked") !== "true";
  els.day31Toggle.setAttribute("aria-checked", String(newVal));
  state.settings.day31Enabled = newVal;
  saveSettings(state.settings);
  renderMonth();
});

// שיטת חישוב הפלגה קבועה שפוספסה
els.fixedHaflagahSelect?.addEventListener("change", (e) => {
  state.settings.fixedHaflagahMethod = e.target.value;
  saveSettings(state.settings);
  renderMonth();
});

// טוגל עונה בינונית כיממה שלמה
els.fullDayToggle?.addEventListener("click", () => {
  const newVal = els.fullDayToggle.getAttribute("aria-checked") !== "true";
  els.fullDayToggle.setAttribute("aria-checked", String(newVal));
  state.settings.fullDayEnabled = newVal;
  saveSettings(state.settings);
  renderMonth();
});

// טוגל: וסת קצרה אינה עוקרת ארוכה
els.multiHaflagahToggle?.addEventListener("click", () => {
  const newVal = els.multiHaflagahToggle.getAttribute("aria-checked") !== "true";
  els.multiHaflagahToggle.setAttribute("aria-checked", String(newVal));
  state.settings.multiHaflagahEnabled = newVal;
  saveSettings(state.settings);
  renderMonth();
});

// טוגל: ציון המשך ראייה
els.sightingEndToggle?.addEventListener("click", () => {
  const newVal = els.sightingEndToggle.getAttribute("aria-checked") !== "true";
  els.sightingEndToggle.setAttribute("aria-checked", String(newVal));
  state.settings.sightingEndEnabled = newVal;
  saveSettings(state.settings);
  renderMonth();
});

// טוגל: וסת ימי השבוע
els.weekdayVesetToggle?.addEventListener("click", () => {
  const newVal = els.weekdayVesetToggle.getAttribute("aria-checked") !== "true";
  els.weekdayVesetToggle.setAttribute("aria-checked", String(newVal));
  state.settings.weekdayVesetEnabled = newVal;
  saveSettings(state.settings);
  renderMonth();
});

// טוגל התראות קופצות
els.notificationsToggle?.addEventListener("click", async () => {
  const isOn = els.notificationsToggle.getAttribute("aria-checked") === "true";

  if (isOn) {
    // כיבוי
    els.notificationsToggle.setAttribute("aria-checked", "false");
    state.settings.notificationsEnabled = false;
    saveSettings(state.settings);
    if (els.notifSub) els.notifSub.classList.add("settings-group--dimmed");
    if (state.settings.pushEnabled) disablePush();   // כיבוי התראות מכבה גם את ההתראות דרך השרת
    syncPushUI();
    return;
  }

  // הדלקה — בדפדפנים שלא תומכים ב-Notifications
  if (!("Notification" in window)) {
    alert("הדפדפן שלך אינו תומך בהתראות. נסו להוסיף את האפליקציה למסך הבית (PWA).");
    return;
  }

  // אם ההרשאה כבר ניתנה — מדליקים ישירות
  if (Notification.permission === "granted") {
    els.notificationsToggle.setAttribute("aria-checked", "true");
    state.settings.notificationsEnabled = true;
    saveSettings(state.settings);
    if (els.notifSub) els.notifSub.classList.remove("settings-group--dimmed");
    checkDailyNotifications();
    return;
  }

  // בקשת הרשאה
  let permission;
  try {
    permission = await Notification.requestPermission();
  } catch {
    // ספארי ישן מחזיר ב-callback ולא ב-Promise
    permission = await new Promise(resolve => Notification.requestPermission(resolve));
  }

  if (permission === "granted") {
    els.notificationsToggle.setAttribute("aria-checked", "true");
    state.settings.notificationsEnabled = true;
    saveSettings(state.settings);
    if (els.notifSub) els.notifSub.classList.remove("settings-group--dimmed");
    checkDailyNotifications();
  } else {
    els.notificationsToggle.setAttribute("aria-checked", "false");
    state.settings.notificationsEnabled = false;
    saveSettings(state.settings);
    if (els.notifSub) els.notifSub.classList.add("settings-group--dimmed");
    alert("לא ניתנה הרשאה להתראות.\nכדי להפעיל — אשרי הרשאות התראות לאתר זה בהגדרות הדפדפן.");
  }
});

// הגדרות פירוט התראות
els.notif1Name?.addEventListener("change", (e) => {
  state.settings.notif1Name = e.target.value.trim();
  saveSettings(state.settings);
});
els.notif1Min?.addEventListener("change", (e) => {
  state.settings.reminderStartMin = Math.max(0, parseInt(e.target.value) || 0);
  saveSettings(state.settings);
});
els.notif2Name?.addEventListener("change", (e) => {
  state.settings.notif2Name = e.target.value.trim();
  saveSettings(state.settings);
});
els.notif2Min?.addEventListener("change", (e) => {
  state.settings.reminderEndMin = parseMinutes(e.target.value, 30);
  saveSettings(state.settings);
});
els.notif1FixedTime?.addEventListener("change", (e) => {
  state.settings.notif1FixedTime = e.target.value;
  saveSettings(state.settings);
});
els.notif2FixedTime?.addEventListener("change", (e) => {
  state.settings.notif2FixedTime = e.target.value;
  saveSettings(state.settings);
});

// בחירת צליל תזכורת
els.notifSoundSelect?.addEventListener("change", (e) => {
  const type = e.target.value;
  state.settings.notifSound = type;
  saveSettings(state.settings);
  if (els.notifSoundFileRow) els.notifSoundFileRow.hidden = (type !== "custom");
});

// כפתור נגינת דוגמה
els.notifSoundTest?.addEventListener("click", () => {
  const type = state.settings.notifSound || "default";
  if (type === "silent") return;
  if (type === "default") {
    // ברירת מחדל: צליל מהמערכת — משמיעים קצר דרך AudioContext
    try {
      const ctx = _getAudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value = 880; osc.type = "sine";
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
      osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 1.5);
    } catch {}
    return;
  }
  playNotificationSound(type);
});

// בחירת קובץ — פתיחת חלון בחירה
els.notifSoundFileBtn?.addEventListener("click", () => {
  els.notifSoundFile?.click();
});

// טיפול בקובץ שנבחר
els.notifSoundFile?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (file.size > 3 * 1024 * 1024) {
    alert("הקובץ גדול מדי (מקסימום 3MB). בחרו קובץ קצר יותר.");
    e.target.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      localStorage.setItem(STORAGE.soundData, ev.target.result);
      if (els.notifSoundFileName) els.notifSoundFileName.textContent = file.name;
    } catch {
      alert("לא ניתן לשמור את הקובץ. ייתכן שאין מקום מספיק. בחרו קובץ קצר יותר.");
    }
  };
  reader.readAsDataURL(file);
});

// ── הגדרות הפסק טהרה ──
els.hefsekMinDay?.addEventListener("change", (e) => {
  state.settings.hefsekMinDay = parseInt(e.target.value) || 4;
  saveSettings(state.settings);
  renderMonth(); // "זמן הפסק טהרה" בלוח תלוי ביום המינימלי
});
els.hefsekReminderMin?.addEventListener("change", (e) => {
  state.settings.hefsekReminderMin = parseMinutes(e.target.value, 30);
  saveSettings(state.settings);
});
els.hefsekReminderTime?.addEventListener("change", (e) => {
  state.settings.hefsekReminderTime = e.target.value;
  saveSettings(state.settings);
});
els.hefsekMorningMin?.addEventListener("change", (e) => {
  state.settings.hefsekMorningMin = parseMinutes(e.target.value, 0);
  saveSettings(state.settings);
});
els.hefsekMorningTime?.addEventListener("change", (e) => {
  state.settings.hefsekMorningTime = e.target.value;
  saveSettings(state.settings);
});
els.hefsekEveningMin?.addEventListener("change", (e) => {
  state.settings.hefsekEveningMin = parseMinutes(e.target.value, 30);
  saveSettings(state.settings);
});
els.hefsekEveningTime?.addEventListener("change", (e) => {
  state.settings.hefsekEveningTime = e.target.value;
  saveSettings(state.settings);
});
els.hefsekMikvehToggle?.addEventListener("click", () => {
  const newVal = els.hefsekMikvehToggle.getAttribute("aria-checked") !== "true";
  els.hefsekMikvehToggle.setAttribute("aria-checked", String(newVal));
  state.settings.hefsekMikvehReminder = newVal;
  saveSettings(state.settings);
  if (els.hefsekMikvehTimeRow) els.hefsekMikvehTimeRow.classList.toggle("settings-group--dimmed", !newVal);
});
els.hefsekMikvehTime?.addEventListener("change", (e) => {
  state.settings.hefsekMikvehTime = e.target.value;
  saveSettings(state.settings);
});

// ── חזרת צליל ──

els.notifActiveDismiss?.addEventListener("click", stopRepeatSound);

els.notifRepeatToggle?.addEventListener("click", () => {
  const newVal = els.notifRepeatToggle.getAttribute("aria-checked") !== "true";
  els.notifRepeatToggle.setAttribute("aria-checked", String(newVal));
  state.settings.notifRepeat = newVal;
  saveSettings(state.settings);
  if (els.notifRepeatFields) els.notifRepeatFields.classList.toggle("settings-group--dimmed", !newVal);
});

els.notifRepeatSec?.addEventListener("change", (e) => {
  state.settings.notifRepeatSec = parseInt(e.target.value) || 60;
  saveSettings(state.settings);
});

els.notifRepeatMax?.addEventListener("change", (e) => {
  state.settings.notifRepeatMaxMin = parseInt(e.target.value) || 10;
  saveSettings(state.settings);
});

// ── הגדרות גלולות ──

els.pillsToggle?.addEventListener("click", () => {
  const newVal = els.pillsToggle.getAttribute("aria-checked") !== "true";
  els.pillsToggle.setAttribute("aria-checked", String(newVal));
  state.settings.pillsEnabled = newVal;
  saveSettings(state.settings);
  if (els.pillsFields) els.pillsFields.classList.toggle("settings-group--dimmed", !newVal);
  renderMonth();
});

els.pillsInterval?.addEventListener("change", (e) => {
  state.settings.pillsInterval = parseInt(e.target.value) || 0;
  saveSettings(state.settings);
  renderMonth();
});

els.pillsTod?.addEventListener("change", (e) => {
  state.settings.pillsTod = e.target.value;
  saveSettings(state.settings);
  renderMonth();
});

// ── מיתוג לשוניות ──
document.querySelectorAll(".tab-btn[data-tab]").forEach(btn => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll(".tab-btn").forEach(b => b.setAttribute("aria-selected", "false"));
    document.querySelectorAll(".tab-pane").forEach(p => { p.hidden = true; });
    btn.setAttribute("aria-selected", "true");
    const pane = document.getElementById(`tab-${tab}`);
    if (pane) pane.hidden = false;
  });
});

// פתיחת לשונית ישירות מקישור חיצוני (למשל index.html#contact מתוך המדריך)
function openTabFromHash() {
  const tab = location.hash.replace(/^#/, "");
  if (!tab) return;
  const btn = document.querySelector(`.tab-btn[data-tab="${tab}"]`);
  if (!btn) return;
  openSettings();
  btn.click();
  history.replaceState(null, "", location.pathname + location.search);
}
openTabFromHash();
window.addEventListener("hashchange", openTabFromHash);

// ── טופס צור קשר ──
document.getElementById("contact-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const form     = e.target;
  const btn      = document.getElementById("contact-submit");
  const statusEl = document.getElementById("contact-status");

  // ולידציה בסיסית
  const name    = form.querySelector("#contact-name")?.value.trim();
  const email   = form.querySelector("#contact-email")?.value.trim();
  const message = form.querySelector("#contact-message")?.value.trim();
  if (!name || !email || !message) {
    statusEl.textContent = "נא למלא את כל שדות החובה (*)";
    statusEl.className   = "contact-status contact-status--err";
    statusEl.hidden      = false;
    return;
  }
  // הטופס הוא novalidate, ולכן בלי בדיקה כאן כתובת שגויה נשלחת ואי אפשר להשיב עליה
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    statusEl.textContent = "כתובת המייל אינה תקינה — בלעדיה לא נוכל לחזור אליכם.";
    statusEl.className   = "contact-status contact-status--err";
    statusEl.hidden      = false;
    return;
  }

  btn.disabled = true;
  btn.textContent = "שולח…";
  statusEl.hidden = true;

  try {
    const data = new FormData(form);
    data.append("_subject", "פנייה מאפליקציית טהרת אסתר");
    data.append("_template", "table");
    // טוקן אנונימי של FormSubmit — מחליף את כתובת המייל הגלויה, כדי שלא תיחשף
    // לסורקי ספאם בקוד הפומבי. הפניות עדיין מגיעות לאותה תיבה.
    const res = await fetch("https://formsubmit.co/ajax/646454abfaea6d0ea6e99562fdd19bcb", {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: data,
    });
    if (!res.ok) throw new Error();
    statusEl.textContent = "הפנייה נשלחה בהצלחה! נחזור אליכם בהקדם.";
    statusEl.className   = "contact-status contact-status--ok";
    form.reset();
  } catch {
    // הכתובת מורכבת בזמן ריצה כדי שלא תופיע כטקסט גלוי לסורקי ספאם בקוד המקור
    const fallbackMail = ["lgolds311", "gmail.com"].join("@");
    statusEl.textContent = `שגיאה בשליחה. אפשר לנסות שוב, או לפנות ישירות ל-${fallbackMail}`;
    statusEl.className   = "contact-status contact-status--err";
  } finally {
    statusEl.hidden  = false;
    btn.disabled     = false;
    btn.textContent  = "שליחה";
  }
});

// בחירת ערכת נושא
els.themeChoices?.forEach((choice) => {
  choice.addEventListener("click", () => {
    state.settings.theme = applyTheme(choice.dataset.themeChoice);
    saveSettings(state.settings);
  });
});

// ── QR ──
const qrBtn   = document.querySelector("#qr-btn");
const qrPanel = document.querySelector("#qr-panel");
const qrCanvas = document.querySelector("#qr-canvas");
const qrUrlText = document.querySelector("#qr-url-text");
let qrGenerated = false;

qrBtn?.addEventListener("click", () => {
  if (qrPanel.hidden) {
    qrPanel.hidden = false;
    qrBtn.textContent = "הסתר QR";
    if (!qrGenerated) {
      const url = location.origin + location.pathname.replace(/\/$/, "");
      if (qrUrlText) qrUrlText.textContent = url;
      if (window.QRCode && qrCanvas) {
        new QRCode(qrCanvas, {
          text: url,
          width: 180,
          height: 180,
          colorDark: "#4c1d95",
          colorLight: "#ffffff",
          correctLevel: QRCode.CorrectLevel.H,
        });
        qrGenerated = true;
      }
    }
  } else {
    qrPanel.hidden = true;
    qrBtn.textContent = "הצג QR";
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// Init
// ─────────────────────────────────────────────────────────────────────────────
const savedView = loadJson(STORAGE.view, null);
if (savedView?.hYear && savedView?.hMonth) {
  state.viewHYear  = savedView.hYear;
  state.viewHMonth = savedView.hMonth;
} else {
  const t = todayHebDate();
  if (t) { state.viewHYear = t.year; state.viewHMonth = t.month; }
}

/**
 * סנכרון כל פקדי חלון ההגדרות לפי state.settings והמיקום השמור.
 * נקרא בעליית האפליקציה ואחרי שחזור מגיבוי.
 */
function syncSettingsUI() {
  // טוגלים לפי ההגדרות השמורות (גם כיבוי — חשוב אחרי שחזור גיבוי)
  if (els.ozToggle)            els.ozToggle.setAttribute("aria-checked",            String(!!state.settings.ozEnabled));
  if (els.day31Toggle)         els.day31Toggle.setAttribute("aria-checked",         String(!!state.settings.day31Enabled));
  if (els.fullDayToggle)       els.fullDayToggle.setAttribute("aria-checked",       String(!!state.settings.fullDayEnabled));
  if (els.multiHaflagahToggle) els.multiHaflagahToggle.setAttribute("aria-checked", String(!!state.settings.multiHaflagahEnabled));
  if (els.sightingEndToggle)   els.sightingEndToggle.setAttribute("aria-checked",   String(!!state.settings.sightingEndEnabled));
  if (els.weekdayVesetToggle)  els.weekdayVesetToggle.setAttribute("aria-checked",  String(!!state.settings.weekdayVesetEnabled));

  // עמימת/הפעלת שורת טווח אור זרוע לפי מצב הטוגל
  if (els.ozScopeRow)          els.ozScopeRow.classList.toggle("setting-row--disabled", !state.settings.ozEnabled);
  if (els.ozTypeSelect)        els.ozTypeSelect.value = state.settings.ozType || "all";
  if (els.fixedHaflagahSelect) els.fixedHaflagahSelect.value = state.settings.fixedHaflagahMethod || "beit_yosef";

  // התראות — מציגים כדלוק רק אם גם ההגדרה וגם ההרשאה קיימות
  const _notifActive = state.settings.notificationsEnabled
      && "Notification" in window && Notification.permission === "granted";
  if (els.notificationsToggle) els.notificationsToggle.setAttribute("aria-checked", String(!!_notifActive));
  if (!_notifActive && state.settings.notificationsEnabled) {
    // ההגדרה דלוקה אך ההרשאה בוטלה בדפדפן — מכבים אוטומטית
    state.settings.notificationsEnabled = false;
    saveSettings(state.settings);
  }
  // עמימת/הפעלת קבוצת הגדרות התראות
  if (els.notifSub) els.notifSub.classList.toggle("settings-group--dimmed", !_notifActive);
  if (els.notif1Name)     els.notif1Name.value      = state.settings.notif1Name    || "";
  if (els.notif1Min)      els.notif1Min.value       = state.settings.reminderStartMin ?? 0;
  if (els.notif2Name)     els.notif2Name.value      = state.settings.notif2Name    || "";
  if (els.notif2Min)       els.notif2Min.value       = state.settings.reminderEndMin ?? 30;
  if (els.notif1FixedTime) els.notif1FixedTime.value = state.settings.notif1FixedTime || "";
  if (els.notif2FixedTime) els.notif2FixedTime.value = state.settings.notif2FixedTime || "";
  // צליל — סנכרון select ושורת קובץ
  if (els.notifSoundSelect) {
    els.notifSoundSelect.value = state.settings.notifSound || "default";
  }
  if (els.notifSoundFileRow) {
    els.notifSoundFileRow.hidden = (state.settings.notifSound !== "custom");
  }
  if (els.notifSoundFileName && state.settings.notifSound === "custom") {
    const stored = localStorage.getItem(STORAGE.soundData);
    els.notifSoundFileName.textContent = stored ? "קובץ נטען" : "לא נבחר קובץ";
  }

  // הפסק טהרה — סנכרון UI
  if (els.hefsekMinDay)       els.hefsekMinDay.value        = String(state.settings.hefsekMinDay ?? 4);
  if (els.hefsekReminderMin)  els.hefsekReminderMin.value   = state.settings.hefsekReminderMin ?? 30;
  if (els.hefsekReminderTime) els.hefsekReminderTime.value  = state.settings.hefsekReminderTime || "";
  if (els.hefsekMorningMin)   els.hefsekMorningMin.value    = state.settings.hefsekMorningMin ?? 0;
  if (els.hefsekMorningTime)  els.hefsekMorningTime.value   = state.settings.hefsekMorningTime ?? "07:00";
  if (els.hefsekEveningMin)   els.hefsekEveningMin.value    = state.settings.hefsekEveningMin ?? 30;
  if (els.hefsekEveningTime)  els.hefsekEveningTime.value   = state.settings.hefsekEveningTime || "";
  if (els.hefsekMikvehToggle) {
    const on = state.settings.hefsekMikvehReminder !== false;
    els.hefsekMikvehToggle.setAttribute("aria-checked", String(on));
    if (els.hefsekMikvehTimeRow) els.hefsekMikvehTimeRow.classList.toggle("settings-group--dimmed", !on);
  }
  if (els.hefsekMikvehTime) els.hefsekMikvehTime.value = state.settings.hefsekMikvehTime || "";

  // ICS — סנכרון UI
  if (els.icsAlarm) els.icsAlarm.value = state.settings.icsAlarm || "morning";

  // חזרת צליל — סנכרון UI
  if (els.notifRepeatToggle) {
    const on = !!state.settings.notifRepeat;
    els.notifRepeatToggle.setAttribute("aria-checked", String(on));
    if (els.notifRepeatFields) els.notifRepeatFields.classList.toggle("settings-group--dimmed", !on);
  }
  if (els.notifRepeatSec) els.notifRepeatSec.value = state.settings.notifRepeatSec   || 60;
  if (els.notifRepeatMax) els.notifRepeatMax.value = state.settings.notifRepeatMaxMin || 10;

  // גלולות — סנכרון UI
  if (els.pillsToggle) {
    const on = state.settings.pillsEnabled;
    els.pillsToggle.setAttribute("aria-checked", String(on));
    if (els.pillsFields) els.pillsFields.classList.toggle("settings-group--dimmed", !on);
  }
  if (els.pillsInterval) els.pillsInterval.value = state.settings.pillsInterval ?? 4;
  if (els.pillsTod)      els.pillsTod.value      = state.settings.pillsTod      || "day";

  // הצג סטטוס מיקום, וסמן עיר בבחירה אם תואמת עיר מוגדרת מראש
  const loc = loadLocation();
  renderLocationStatus(loc?.name || DEFAULT_LOC.name);
  if (els.citySelect && loc) {
    els.citySelect.value = "";
    for (const opt of els.citySelect.options) {
      if (!opt.value) continue;
      const [la, lo] = opt.value.split(",").map(Number);
      if (Math.abs(la - loc.lat) < 0.01 && Math.abs(lo - loc.lng) < 0.01) {
        els.citySelect.value = opt.value; break;
      }
    }
  }
}
syncSettingsUI();

// החל ערכת נושא שמורה
state.settings.theme = applyTheme(state.settings.theme || "light");

// ── התקנה במכשיר (PWA) ──
(function setupInstall() {
  const btn  = document.getElementById("install-btn");
  const hint = document.getElementById("install-hint");
  if (!btn) return;

  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  let deferredPrompt = null;

  const showHint = (text) => { if (hint) { hint.textContent = text; hint.hidden = false; } };

  if (isStandalone) {
    btn.hidden = true;
    showHint("✅ האפליקציה כבר מותקנת במכשיר זה.");
    return;
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    btn.hidden = true;
    showHint("✅ האפליקציה הותקנה בהצלחה! חפשו אותה במסך הבית.");
  });

  btn.addEventListener("click", async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice.catch(() => {});
      deferredPrompt = null;
      return;
    }
    if (isIOS) {
      showHint("באייפון: לחצו על כפתור השיתוף (הריבוע עם החץ) בתחתית ספארי, ובחרו \"הוספה למסך הבית\".");
    } else {
      showHint("בדפדפן: פתחו את תפריט הדפדפן (⋮) ובחרו \"התקנת אפליקציה\" או \"הוספה למסך הבית\".");
    }
  });
})();

// ─────────────────────────────────────────────────────────────────────────────
// התראות דרך שרת (Web Push) — גם כשהאפליקציה סגורה. רשות בלבד, בהסכמה מפורשת.
//
// השרת מקבל רק כתובת מנוי אנונימית שהדפדפן מייצר + רשימת שעות "צלצול".
// נוסח התזכורות נשאר במכשיר (IndexedDB "taharat-push"); כשמגיע צלצול ריק מהשרת,
// ה-service worker מוצא בזיכרון המקומי את התזכורת שהגיע זמנה ומציג אותה.
// ─────────────────────────────────────────────────────────────────────────────
// לבדיקה מול שרת מקומי (wrangler dev): localStorage["monthlyCalendar.pushServerDev"] = "http://localhost:8787"
const PUSH_SERVER_URL = (() => {
  try {
    const dev = localStorage.getItem("monthlyCalendar.pushServerDev");
    if (dev && location.hostname === "localhost") return dev;
  } catch {}
  return "https://taharat-esther-push.lgmail-img.workers.dev";
})();
const PUSH_VAPID_PUBLIC_KEY = "BLCeyDA1YCXwBv9LoQMcjTi7wUn-KqwVhfFStDSWL3KLQRT_8eFdcyA9YL3FfIRu0ghPLsXWNVr9KkZ2Qj9HihY";
const PUSH_HORIZON_DAYS = 35;   // לכמה ימים קדימה נשלחות השעות (מתעדכן בכל פתיחה)

function pushAvailable() {
  return !!(PUSH_SERVER_URL && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window);
}
function isIOSBrowserTab() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  return ios && !standalone;
}

/** מאגר מקומי שמשותף לדף ול-service worker */
function pushDb() {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open("taharat-push", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("kv");
    r.onsuccess = () => resolve(r.result);
    r.onerror   = () => reject(r.error);
  });
}
async function pushKv(op, key, val) {
  const db = await pushDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("kv", op === "get" ? "readonly" : "readwrite");
    const st = tx.objectStore("kv");
    const r  = op === "get" ? st.get(key) : op === "del" ? st.delete(key) : st.put(val, key);
    tx.oncomplete = () => { db.close(); resolve(r.result); };
    tx.onerror    = () => { db.close(); reject(tx.error); };
  });
}

function b64urlToBytes(s) {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4);
  return Uint8Array.from(atob(b64), c => c.charCodeAt(0));
}

/** "מפתח" אקראי שנשמר במכשיר בלבד — רק הוא יכול לעדכן או למחוק את הרישום בשרת */
async function pushToken() {
  let token = await pushKv("get", "token");
  if (!token) {
    const b = crypto.getRandomValues(new Uint8Array(32));
    token = [...b].map(x => x.toString(16).padStart(2, "0")).join("");
    await pushKv("put", "token", token);
  }
  return token;
}

/** כל התזכורות העתידיות ל-PUSH_HORIZON_DAYS הימים הבאים — אותו חישוב כמו ההתראות במכשיר */
function buildPushSchedule() {
  const { marks } = computeMarks();
  const now   = Date.now();
  const today = startOfDay(new Date());
  const items = [];
  for (let i = 0; i < PUSH_HORIZON_DAYS; i++) {
    const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    for (const r of buildRemindersForDay(day, marks)) {
      const t = r.at.getTime();
      if (t > now + 30_000) items.push({ t, id: `${isoKey(day)}:${r.id}`, title: r.title, body: r.body });
    }
  }
  return items.sort((a, b) => a.t - b.t);
}

async function pushSubscription(createIfMissing) {
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub && createIfMissing) {
    sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: b64urlToBytes(PUSH_VAPID_PUBLIC_KEY),
    });
  }
  return sub;
}

let pushSyncTimer = null;
/** עדכון השרת אחרי שינוי (מקובץ) — נקרא מ-checkDailyNotifications */
function pushSyncSoon(delay = 1500) {
  if (!state.settings?.pushEnabled || !pushAvailable()) return;
  clearTimeout(pushSyncTimer);
  pushSyncTimer = setTimeout(() => {
    pushSync().then(() => setPushStatus(""))
      .catch(err => setPushStatus("⚠️ עדכון המועדים בשרת ההתראות נכשל. " + pushErrorText(err), true));
  }, delay);
}

/** רשימת "הוצגו" המשותפת עם ה-service worker — מונעת הצגה כפולה של אותה תזכורת (מהשרת ומהמכשיר) */
async function pushWasShown(id) {
  try { return ((await pushKv("get", "shown")) || []).includes(id); } catch { return false; }
}
async function pushMarkShown(id) {
  try {
    const shown = (await pushKv("get", "shown")) || [];
    if (!shown.includes(id)) await pushKv("put", "shown", [...shown, id].slice(-300));
  } catch {}
}

/**
 * שעות הצלצול לשרת: דקות עגולות (בשניות). צלצול מציג כל תזכורת שזמנה עד 2 דקות אחריו,
 * ולכן תזכורת שצמודה לקודמתה לא מקבלת צלצול משלה (אחרת היה מגיע צלצול "ריק").
 * @param {Array<{t:number}>} items — ממוין לפי זמן
 */
function pushPingTimes(items) {
  const times = [];
  for (const i of items) {
    const t = Math.floor(i.t / 60_000) * 60;
    // חלון ה-service-worker הוא 120 שניות קדימה; מרווח של 60 שניות בלבד בין צלצולים
    // משאיר שולי ביטחון לסטיית שעון במכשיר, כדי שתזכורת צמודה לא תיפול בין הכיסאות
    if (!times.length || t - times[times.length - 1] >= 60) times.push(t);
  }
  return times;
}

// פעולות מול השרת רצות אחת-אחת: כיבוי ממתין לעדכון שכבר בדרך, ועדכון לא רץ אחרי כיבוי.
// (בלי זה, עדכון שתוזמן בטעינת הדף היה רושם את המכשיר מחדש מיד אחרי שהמשתמשת כיבתה.)
let pushChain = Promise.resolve();
function pushSerial(fn) {
  const run = pushChain.then(fn, fn);
  pushChain = run.catch(() => {});
  return run;
}

/** שומר את נוסח התזכורות במכשיר ושולח לשרת רק את רשימת השעות */
function pushSync(opts) {
  return pushSerial(() => pushSyncNow(opts));
}
let pushSyncedThisLoad = false;   // בכל פתיחה של האפליקציה מעדכנים את השרת לפחות פעם אחת
async function pushSyncNow({ force = false, healed = false } = {}) {
  if (!state.settings.pushEnabled) return;   // כובה בינתיים
  const sub = await pushSubscription(true);
  const now = Date.now();
  // תזכורות חד-פעמיות שאינן מהלוח (התראת הבדיקה שאחרי ההפעלה) — נשמרות עד שזמנן עבר
  const extra = ((await pushKv("get", "extra")) || []).filter(i => i.t > now - 3 * 60_000);
  await pushKv("put", "extra", extra);
  const items = [...extra, ...buildPushSchedule()].sort((a, b) => a.t - b.t);
  await pushKv("put", "schedule", items);
  // סוג הצליל שנבחר — כדי שה-service worker יכבד "ללא צליל" גם כשהאפליקציה סגורה
  await pushKv("put", "prefs", { sound: state.settings.notifSound || "default" });
  const times = pushPingTimes(items);
  const sig   = JSON.stringify([sub.endpoint, times]);
  const last  = await pushKv("get", "lastSync");
  if (!force && pushSyncedThisLoad && last && last.sig === sig) return;
  if (!state.settings.pushEnabled) return;   // כובה תוך כדי ההכנה — לא שולחים
  const post = (path, body) => fetch(`${PUSH_SERVER_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const token = await pushToken();
  const res = await post("/v1/sync", { endpoint: sub.endpoint, token, times });
  if (!res.ok) throw Object.assign(new Error("sync"), { status: res.status });
  const info = await res.json().catch(() => ({}));

  // ריפוי עצמי: המכשיר כבר נרשם בעבר עם המנוי הזה, אבל השרת לא הכיר אותו — כלומר השרת מחק
  // אותו כי שירות ההתראות דיווח שהמנוי פג. מנוי כזה לא יקבל צלצולים; מחליפים אותו בחדש.
  if (info.created && last?.endpoint === sub.endpoint && !healed) {
    await post("/v1/unsubscribe", { endpoint: sub.endpoint, token }).catch(() => {});
    try { await sub.unsubscribe(); } catch {}
    await new Promise(resolve => setTimeout(resolve, 2000));   // לתת לדפדפן לסיים את הביטול לפני מנוי חדש
    return pushSyncNow({ force: true, healed: true });
  }
  pushSyncedThisLoad = true;
  await pushKv("put", "lastSync", { sig, at: Date.now(), endpoint: sub.endpoint });
}

function pushErrorText(err) {
  if (err?.name === "NotAllowedError" || /permission/i.test(err?.message || "") || Notification.permission === "denied") {
    return "הדפדפן לא אישר התראות לאתר הזה. יש לאפשר התראות בהגדרות הדפדפן (בחלון גלישה בסתר זה לא אפשרי).";
  }
  if (err instanceof TypeError || err?.message === "Failed to fetch") {
    return "לא ניתן להתחבר לשרת ההתראות. ייתכן שאין חיבור, או שהשרת חסום בסינון האינטרנט — נסו שוב מאוחר יותר.";
  }
  if (err?.status === 403) return "הרישום בשרת שייך למכשיר אחר. כבו והדליקו מחדש את האפשרות.";
  if (err?.status === 429) return "שרת ההתראות עמוס כרגע. נסו שוב בעוד כמה דקות.";
  return "נסו שוב מאוחר יותר.";
}

function setPushStatus(text, isError = false) {
  const el = document.getElementById("push-status");
  if (!el) return;
  el.hidden = !text;
  el.textContent = text || "";
  el.classList.toggle("push-status--error", !!isError);
}

/** מצב השורה בהגדרות: מוסתרת אם אין שרת/תמיכה, עמומה אם ההתראות כבויות */
function syncPushUI() {
  const row = document.getElementById("push-row");
  const tgl = document.getElementById("push-toggle");
  if (!row || !tgl) return;
  row.hidden = !PUSH_SERVER_URL;
  tgl.setAttribute("aria-checked", String(!!state.settings.pushEnabled));
  row.classList.toggle("setting-row--disabled", !state.settings.notificationsEnabled);
}

async function enablePush() {
  if (isIOSBrowserTab()) {
    setPushStatus("באייפון: התראות כשהאפליקציה סגורה עובדות רק אחרי התקנה למסך הבית (כפתור השיתוף ← \"הוספה למסך הבית\") ופתיחה משם.", true);
    return;
  }
  if (!pushAvailable()) { setPushStatus("הדפדפן הזה אינו תומך בהתראות כשהאפליקציה סגורה.", true); return; }
  setPushStatus("מפעילה… (בפעם הראשונה זה עשוי לקחת עד חצי דקה)");
  try {
    if (Notification.permission !== "granted" && await Notification.requestPermission() !== "granted") {
      throw Object.assign(new Error("perm"), { name: "NotAllowedError" });
    }
    await pushSerial(() => pushSubscription(true));   // אחרי כיבוי שעוד בדרך, אם יש
    // התראת בדיקה: צלצול אמיתי מהשרת בתוך כדקה, כדי שהמשתמשת תראה שזה עובד במכשיר שלה
    await pushKv("put", "extra", [{
      t: Date.now() + 5000, id: `welcome-${Date.now()}`,
      title: "ההתראות פעילות ✓", body: "כך ייראו התזכורות — גם כשהאפליקציה סגורה.",
    }]);
    state.settings.pushEnabled = true;
    saveSettings(state.settings);
    syncPushUI();
    await pushSync({ force: true });
    setPushStatus("✅ פעיל. בתוך כדקה תקפוץ התראת בדיקה — אם היא לא הגיעה, כבו והפעילו שוב. כדאי לפתוח את האפליקציה לפחות פעם בחודש, כדי שהמועדים יתעדכנו.");
  } catch (err) {
    state.settings.pushEnabled = false;
    saveSettings(state.settings);
    syncPushUI();
    setPushStatus("ההפעלה נכשלה. " + pushErrorText(err), true);
    // המנוי שנוצר בדפדפן נשאר (שום דבר לא נרשם בשרת): ביטול ויצירה מחדש ברצף עלולים
    // להשאיר מנוי לא פעיל אצל שירות ההתראות.
    try { await pushKv("del", "extra"); } catch {}
  }
}

async function disablePush() {
  state.settings.pushEnabled = false;
  clearTimeout(pushSyncTimer);    // עדכון שתוזמן ועוד לא רץ — מבוטל
  saveSettings(state.settings);
  syncPushUI();
  let serverOk = false;
  await pushSerial(async () => {   // אחרי עדכון שכבר בדרך, אם יש
    try {
      const sub = await pushSubscription(false);
      if (sub && PUSH_SERVER_URL) {
        const res = await fetch(`${PUSH_SERVER_URL}/v1/unsubscribe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ endpoint: sub.endpoint, token: await pushToken() }),
        }).catch(() => null);
        serverOk = !!res?.ok;
      } else {
        serverOk = true;   // אין מנוי — אין מה למחוק
      }
      // ביטול המנוי בדפדפן: גם אם השרת לא הושג, הצלצול הבא ייכשל והשרת ימחק את הרישום בעצמו
      if (sub) await sub.unsubscribe();
      await pushKv("del", "schedule");
      await pushKv("del", "extra");
      await pushKv("del", "lastSync");
    } catch {}
  });
  if (state.settings.pushEnabled) return;   // הופעל מחדש בינתיים
  setPushStatus(serverOk
    ? "כובה. השעות נמחקו מהשרת."
    : "כובה. המכשיר לא יקבל עוד צלצולים; השעות יימחקו מהשרת אוטומטית.");
}

function openPushConsent(anchorRect) {
  openPopover({
    title: "התראות גם כשהאפליקציה סגורה",
    bodyHTML:
      `<p>כדי שהתזכורת תקפוץ גם כשהאפליקציה סגורה, שרת ההתראות של טהרת אסתר "מצלצל" למכשיר בשעה הנכונה.</p>` +
      `<p><strong>מה נשלח לשרת:</strong> רק רשימת השעות שבהן צריך לצלצל, וכתובת אנונימית שהדפדפן מייצר לקבלת התראות.</p>` +
      `<p><strong>מה לא נשלח:</strong> נוסח התזכורות, תאריכי הראיות, שם, טלפון או דוא״ל. נוסח התזכורת נשאר במכשיר ומוצג רק בו.</p>` +
      `<p>כמו בכל גלישה, השרת רואה את כתובת החיבור (IP) בזמן העדכון — היא אינה נשמרת. אפשר לכבות בכל רגע, והשעות נמחקות מהשרת.</p>`,
    actions: [
      { label: "הפעלה", className: "btn btn--primary", onClick: () => { enablePush(); } },
      { label: "ביטול", className: "btn btn--ghost", onClick: () => {} },
    ],
    anchorRect,
  });
}

document.getElementById("push-toggle")?.addEventListener("click", (e) => {
  e.stopPropagation();   // אחרת הלחיצה סוגרת מיד את חלונית ההסכמה
  if (!state.settings.notificationsEnabled) {
    setPushStatus("יש להפעיל קודם את \"הפעלת התראות\".", true);
    return;
  }
  if (state.settings.pushEnabled) disablePush();
  else openPushConsent(e.currentTarget.getBoundingClientRect());
});

// צלצול שהגיע כשהאפליקציה פתוחה. נמצא בבדיקות: כשיש חלון פתוח של האפליקציה, Chrome לא תמיד
// שומר את ההתראה שה-service worker הציג מתוך הצלצול — לכן הדף מציג אותה שוב באותו tag.
// אם ההתראה של ה-service worker נשארה, זו רק מחליפה אותה בשקט (אותו tag, בלי renotify).
navigator.serviceWorker?.addEventListener("message", async (e) => {
  if (e.data?.type !== "push-reminder") return;
  const soundType = state.settings.notifSound || "default";
  const visible   = document.visibilityState === "visible";
  for (const it of e.data.items || []) {
    try {
      await showAppNotification(`טהרת אסתר — ${it.title}`, {
        body: it.body || "", tag: it.id, lang: "he", dir: "rtl",
        icon: "./icon-192.png", badge: "./icon-192.png",
        // צליל מותאם מתנגן מהדף (כשהוא גלוי) — לכן צליל המערכת מושתק
        silent: soundType === "silent" || (visible && soundType !== "default"),
      });
    } catch {}
  }
  const first = e.data.items?.[0];
  if (first && visible) startRepeatSound(soundType, first.id, first.title);
});

if ("serviceWorker" in navigator) {
  /** הצגת פס "גרסה חדשה זמינה" — לחיצה מפעילה את הגרסה הממתינה (ואז הדף נטען מחדש) */
  const showUpdateBanner = (waitingSW) => {
    const banner = document.getElementById("update-banner");
    const btn    = document.getElementById("update-btn");
    if (banner) banner.hidden = false;
    if (btn) btn.onclick = () => waitingSW.postMessage("skipWaiting");
  };
  navigator.serviceWorker.register("./service-worker.js").then((reg) => {
    // גרסה שכבר הותקנה בעבר ועדיין ממתינה — בלי זה הפס הופיע רק ברגע ההתקנה,
    // ואחרי רענון הגרסה הישנה המשיכה לרוץ בלי שום סימן
    if (reg.waiting && navigator.serviceWorker.controller) showUpdateBanner(reg.waiting);
    reg.addEventListener("updatefound", () => {
      const newSW = reg.installing;
      newSW.addEventListener("statechange", () => {
        if (newSW.state === "installed" && navigator.serviceWorker.controller) showUpdateBanner(newSW);
      });
    });
  }).catch(() => {});

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    window.location.reload();
  });
}

renderMonth();
syncPushUI();
checkDailyNotifications();

// ─────────────────────────────────────────────────────────────────────────────
// Tour / Onboarding
// ─────────────────────────────────────────────────────────────────────────────
const TOUR_STEPS = [
  {
    title: "ברוכות הבאות ללוח טהרת אסתר! 🌸",
    text: "מדריך קצר יסביר כיצד להשתמש בלוח.\nניתן לדלג על הסיור בכל שלב.",
    target: null,
  },
  {
    title: "לוח החודש — רישום ראייה",
    text: "לחצי על כל תאריך בלוח כדי לרשום ראייה.\nתוכלי לבחור: יום ☀️ (הראייה הייתה ביום) או לילה 🌙 (הייתה בלילה).\n\nלאחר הרישום — הלוח יחשב אוטומטית עונות פרישה, שבעה נקיים, הפסק טהרה ועוד.",
    target: "#grid",
  },
  {
    title: "ניווט בין חודשים ❮ ❯",
    text: "לחצי על ❮ לחזרה לחודש הקודם, ועל ❯ למעבר לחודש הבא.",
    target: "#prev-month",
  },
  {
    title: "היסטוריית ראיות 📋",
    text: "לחצי כאן כדי לראות את רשימת כל הראיות הרשומות, יחד עם ההפלגות (המרחק בימים בין ראייה לראייה).",
    target: "#history-btn",
  },
  {
    title: "תצוגה שנתית 📅",
    text: "לחצי כאן לתצוגה שנתית — ראי את כל הראיות ועונות הפרישה ב-12 חודשים במבט אחד.",
    target: "#annual-btn",
  },
  {
    title: "הגדרות ⚙️",
    text: "לחצי כאן לפתיחת הגדרות האפליקציה: שיטת חישוב וסתות, עיצוב, התראות, הפסק טהרה, גלולות ועוד.\n\nחשוב: הלוח מחשב בעצמו את היום הכשיר להפסק טהרה ומזכיר לך — אבל לאחר הבדיקה עלייך לסמן בלוח ✓ תקין, וזה מה שמתחיל את ספירת השבעה נקיים.",
    target: "#settings-btn",
  },
  {
    title: "תוצאות החישוב",
    text: "לאחר רישום ראייה — כאן יופיעו תוצאות החישוב המלא: עונות פרישה, הפסק טהרה, שבעה נקיים, מועד הטבילה ועוד.",
    target: "#calc-summary",
  },
  {
    title: "ייצוא וגיבוי 💾",
    text: "ייצאי את ימי הפרישה ישירות ליומן (Google / Apple / Outlook).\nניתן גם לגבות את כל הנתונים לקובץ ולשחזרם מאוחר יותר.",
    target: "#export-ics",
  },
  {
    title: "מדריך הלכתי 📖",
    text: "לחצי כאן למדריך ההלכתי שמאחורי החישובים — מצות הפרישה, חישוב הוסתות, עקירתן, הפסק טהרה ושבעה נקיים.\n\nהמדריך נועד להבהרה כללית בלבד, ואינו בא במקום שאלת רב.",
    target: "#guide-link",
  },
  {
    title: "הסיור הסתיים! ✨",
    text: "עכשיו את מוכנה להשתמש בלוח.\n\nלחזרה על הסיור בכל עת — לחצי על כפתור ❓ בסרגל הכלים.",
    target: null,
  },
];

let _tourStep = 0;

function _tourPositionTooltip(tooltip, rect) {
  const PAD = 8;
  const tw  = tooltip.offsetWidth  || 340;
  const th  = tooltip.offsetHeight || 230;
  const vw  = window.innerWidth;
  const vh  = window.innerHeight;
  const GAP = 16;

  const spotBottom  = rect.bottom + PAD;
  const spotTop     = rect.top    - PAD;
  const spotCenterX = rect.left + rect.width / 2;

  let top  = (spotBottom + GAP + th < vh - 12) ? spotBottom + GAP : spotTop - GAP - th;
  let left = spotCenterX - tw / 2;

  // Clamp on BOTH edges so the tooltip (incl. its buttons) is always fully
  // inside the viewport — otherwise tall targets pushed the card off-screen.
  top  = Math.max(12, Math.min(top, vh - th - 12));
  left = Math.max(12, Math.min(left, vw - tw - 12));

  tooltip.style.top       = top  + "px";
  tooltip.style.left      = left + "px";
  tooltip.style.right     = "auto";
  tooltip.style.transform = "";
}

function _tourShowStep() {
  const overlay    = document.getElementById("tour-overlay");
  const spotlight  = document.getElementById("tour-spotlight");
  const tooltip    = document.getElementById("tour-tooltip");
  const titleEl    = document.getElementById("tour-title");
  const textEl     = document.getElementById("tour-text");
  const prevBtn    = document.getElementById("tour-prev");
  const nextBtn    = document.getElementById("tour-next");
  const skipBtn    = document.getElementById("tour-skip");
  const counter    = document.getElementById("tour-counter");

  const step   = TOUR_STEPS[_tourStep];
  const isLast = _tourStep === TOUR_STEPS.length - 1;

  titleEl.textContent = step.title;
  textEl.textContent  = step.text;
  counter.textContent = `${_tourStep + 1} מתוך ${TOUR_STEPS.length}`;
  prevBtn.hidden      = _tourStep === 0;
  nextBtn.textContent = isLast ? "סיום ✓" : "הבא ›";
  skipBtn.hidden      = isLast;
  overlay.hidden      = false;

  if (step.target) {
    const targetEl = document.querySelector(step.target);
    if (targetEl) {
      const PAD = 8;
      overlay.classList.remove("tour-overlay--centered");
      spotlight.hidden = false;
      // Bring the target into view first (it may sit below the fold on some
      // screens), then measure on the next frame so spotlight + tooltip use
      // the post-scroll position.
      try { targetEl.scrollIntoView({ block: "center", behavior: "auto" }); }
      catch (e) { targetEl.scrollIntoView(); }
      requestAnimationFrame(() => {
        const rect = targetEl.getBoundingClientRect();
        spotlight.style.top     = (rect.top    - PAD) + "px";
        spotlight.style.left    = (rect.left   - PAD) + "px";
        spotlight.style.width   = (rect.width  + PAD * 2) + "px";
        spotlight.style.height  = (rect.height + PAD * 2) + "px";
        _tourPositionTooltip(tooltip, rect);
      });
      return;
    }
  }

  // No target — centered card, plain dark overlay
  spotlight.hidden = true;
  overlay.classList.add("tour-overlay--centered");
  tooltip.style.top       = "50%";
  tooltip.style.left      = "50%";
  tooltip.style.right     = "auto";
  tooltip.style.transform = "translate(-50%, -50%)";
}

function startTour(step) {
  _tourStep = step ?? 0;
  _tourShowStep();
}

function endTour() {
  const overlay   = document.getElementById("tour-overlay");
  const spotlight = document.getElementById("tour-spotlight");
  if (overlay)   overlay.hidden   = true;
  if (spotlight) spotlight.hidden = true;
  localStorage.setItem(STORAGE.tourSeen, "1");
}

(function _initTour() {
  const nextBtn  = document.getElementById("tour-next");
  const prevBtn  = document.getElementById("tour-prev");
  const skipBtn  = document.getElementById("tour-skip");
  const tourBtn  = document.getElementById("tour-btn");
  const tooltip  = document.getElementById("tour-tooltip");

  if (nextBtn) nextBtn.addEventListener("click", () => {
    if (_tourStep >= TOUR_STEPS.length - 1) { endTour(); return; }
    _tourStep++;
    _tourShowStep();
  });
  if (prevBtn) prevBtn.addEventListener("click", () => {
    if (_tourStep > 0) { _tourStep--; _tourShowStep(); }
  });
  if (skipBtn) skipBtn.addEventListener("click", endTour);
  if (tourBtn) tourBtn.addEventListener("click", () => startTour(0));

  // Prevent clicks on the tooltip from propagating to the overlay
  if (tooltip) tooltip.addEventListener("click", e => e.stopPropagation());
})();

// Auto-launch on first visit only; mark immediately so a mid-tour close won't re-trigger
if (!localStorage.getItem(STORAGE.tourSeen)) {
  localStorage.setItem(STORAGE.tourSeen, "1");
  setTimeout(() => startTour(0), 700);
}

// ─────────────────────────────────────────────────────────────────────────────
// סרטון ההדרכה — בחירת שמע: קול אישה / קול גבר / מנגינה בלבד
// ─────────────────────────────────────────────────────────────────────────────
(function initVideoVoice() {
  const video = document.getElementById("madrich-video");
  const btns  = document.querySelectorAll(".video-voice__btn");
  if (!video || !btns.length) return;
  const SRC = {
    female: "./videos/madrich-video-female.mp4",
    male:   "./videos/madrich-video-male.mp4",
    music:  "./videos/madrich-video.mp4",
  };
  // אם קובץ קול חסר (עדיין לא הופק) — נופלים חזרה לפס הקול עם המנגינה,
  // כדי שלא יוצג נגן שבור. הפתרון האמיתי הוא להעלות את שני הקבצים.
  video.addEventListener("error", () => {
    if (video.src && !video.src.endsWith("madrich-video.mp4")) {
      console.warn("video source missing, falling back to music track:", video.src);
      current = "music";
      mark("music");
      video.src = SRC.music;
      video.load();
    }
  }, true);
  const KEY = "monthlyCalendar.videoVoice.v1";
  const mark = (voice) => btns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.voice === voice)));
  let current = "female";
  try { const saved = localStorage.getItem(KEY); if (SRC[saved]) current = saved; } catch {}
  video.src = SRC[current];
  mark(current);
  btns.forEach(btn => btn.addEventListener("click", () => {
    const voice = btn.dataset.voice;
    if (!SRC[voice] || voice === current) return;
    // ממשיכים מאותה נקודה בסרטון
    const t = video.currentTime, wasPlaying = !video.paused && !video.ended;
    current = voice;
    mark(voice);
    try { localStorage.setItem(KEY, voice); } catch {}
    video.src = SRC[voice];
    if (t > 0) {
      video.addEventListener("loadedmetadata", () => {
        video.currentTime = Math.min(t, video.duration || t);
        if (wasPlaying) video.play().catch(() => {});
      }, { once: true });
      video.load();
    }
  }));
})();
