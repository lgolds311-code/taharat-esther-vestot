// שירות התראות מדומה לבדיקות מקומיות: מתעד כל צלצול ומאמת את חתימת ה-VAPID.
// הפעלה: node dev/mock-push.mjs vapid-keys.json /path/to/pings.log
// תשובה לפי הכתובת: ".../gone" → 410, ".../bad" → 403, ".../busy" → 503, אחרת 201.
import http from "node:http";
import { readFileSync, appendFileSync, writeFileSync } from "node:fs";
import { createPublicKey, verify } from "node:crypto";

const [, , keysPath, logPath] = process.argv;
const { publicKey } = JSON.parse(readFileSync(keysPath, "utf8"));
const raw = Buffer.from(publicKey, "base64url");
const pub = createPublicKey({ key: { kty: "EC", crv: "P-256", x: raw.subarray(1, 33).toString("base64url"), y: raw.subarray(33).toString("base64url") }, format: "jwk" });
writeFileSync(logPath, "");

http.createServer((req, res) => {
  const body = [];
  req.on("data", c => body.push(c));
  req.on("end", () => {
    const m = /^vapid t=([^,]+), k=(.+)$/.exec(req.headers.authorization || "");
    let ok = false, claims = null;
    if (m) {
      const [h, p, s] = m[1].split(".");
      claims = JSON.parse(Buffer.from(p, "base64url"));
      ok = m[2] === publicKey && verify("sha256", Buffer.from(`${h}.${p}`), { key: pub, dsaEncoding: "ieee-p1363" }, Buffer.from(s, "base64url"));
    }
    const reply = req.url.includes("gone") ? 410 : req.url.includes("bad") ? 403 : req.url.includes("busy") ? 503 : 201;
    appendFileSync(logPath, JSON.stringify({ url: req.url, sigOk: ok, aud: claims?.aud, ttl: req.headers.ttl, len: Buffer.concat(body).length, reply }) + "\n");
    res.writeHead(reply); res.end();
  });
}).listen(9999, () => console.log("mock push on 9999"));
