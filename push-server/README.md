# שרת ההתראות של טהרת אסתר

שרת קטן שמאפשר להתראות לקפוץ גם כשהאפליקציה סגורה. רץ בחינם על Cloudflare Workers.

## איך זה עובד (ולמה זה פרטי)

- המשתמשת מפעילה את האפשרות בהגדרות → התראות, ומאשרת בחלונית הסכמה.
- הטלפון שולח לשרת **רק רשימת שעות** וכתובת מנוי אנונימית שהדפדפן מייצר. נוסח התזכורות נשאר בטלפון.
- בכל דקה השרת בודק אילו שעות הגיעו ושולח "צלצול" **ריק מתוכן**.
- הטלפון מקבל את הצלצול, מוצא בזיכרון המקומי את התזכורת שהגיע זמנה ומציג אותה.
- כיבוי מוחק הכל מהשרת. מנוי שלא עודכן 60 יום נמחק אוטומטית.

## מצב נוכחי

השרת **הוקם ופועל**: `https://taharat-esther-push.lgmail-img.workers.dev` (הכתובת כבר רשומה ב-`app.js`).
ההוראות שלמטה נחוצות רק להקמה מחדש בחשבון אחר.

עדכון השרת אחרי שינוי בקוד: `npm run deploy` (ואם השתנה `schema.sql` — קודם `npm run db:remote`).

בדיקת תקינות בלי גישה לכתובת (למשל כשהיא חסומה בסינון):

```bash
npx wrangler d1 execute taharat-esther-push --remote --command "SELECT * FROM meta"
```
`heartbeat` מתעדכן פעם בשעה (כולל מספר המנויים), `last_dispatch` — בכל פעם שנשלחו צלצולים.

## בדיקות מקומיות

```bash
npm run db:local
npm run dev
```
ובחלון נוסף: `node dev/mock-push.mjs vapid-keys.json /tmp/pings.log` ואז `node dev/test-local.mjs /tmp/pings.log`.
צריך קובץ `.dev.vars` עם הסודות ו-`DEV_PUSH_HOST=localhost:9999`.
כדי שהאפליקציה המקומית תפנה לשרת המקומי: `localStorage["monthlyCalendar.pushServerDev"] = "http://localhost:8787"`.

## הקמה מחדש (פעם אחת)

**מה צריך ממך:** חשבון Cloudflare (חינמי) — נפתח ב-dash.cloudflare.com. את החשבון, הסיסמה והאימות עושה רק בעל החשבון.

אחרי שהחשבון קיים, בתיקייה `push-server`:

```bash
npx wrangler login
```
(נפתח דפדפן לאישור הגישה — מאשרים שם)

```bash
npx wrangler d1 create taharat-esther-push
```
את ה-`database_id` שמודפס מעתיקים לקובץ `wrangler.toml` במקום האפסים.

```bash
npm run db:remote
```

סודות — הערכים נמצאים בקובץ `vapid-keys.json` (קיים רק במחשב, לא עולה ל-git):

```bash
npx wrangler secret put VAPID_PUBLIC_KEY
npx wrangler secret put VAPID_PRIVATE_JWK
npx wrangler secret put DISPATCH_KEY
```

```bash
npm run deploy
```
מודפסת כתובת בסגנון `https://taharat-esther-push.<שם>.workers.dev`. אותה מכניסים ל-`app.js` בקבוע `PUSH_SERVER_URL`.
(בהעלאה הראשונה לחשבון חדש יש להסיר זמנית את הסעיף `[[services]]` מ-`wrangler.toml`, להעלות, להחזיר ולהעלות שוב — השרת מפנה לעצמו.)

## חשוב

- **`vapid-keys.json` — לגבות!** אם המפתח הולך לאיבוד, כל המשתמשות יצטרכו להפעיל מחדש את האפשרות.
- **נטפרי:** כתובת ה-workers.dev צריכה אישור בסינון, אחרת משתמשות מסוננות יקבלו "לא ניתן להתחבר לשרת ההתראות".
- **אייפון:** עובד רק אחרי התקנה למסך הבית (iOS 16.4 ומעלה), ולא בלשונית רגילה של ספארי.
- **מגבלות החינם של Cloudflare:** 100,000 בקשות ביום — מספיק לאלפי משתמשות.
