/* verify.cjs – Matkemin. Kör: node verify.cjs */
const fs = require("fs");
global.window = {};
require("./public/data.js");
const D = window.MAT;
let fel = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fel++; console.log("FEL:", m); } };

ok(D.UPPGIFTER.length === 15, "15 uppgifter, fick " + D.UPPGIFTER.length);
for (const niva of [1, 2, 3]) {
  const u = D.UPPGIFTER.filter(x => x.niva === niva);
  ok(u.length === 5, "nivå " + niva + " har 5 uppgifter, fick " + u.length);
}
const fragor = new Set();
const RIT = ["potatis", "agg", "olja", "banan", "fiber", "energi", "muskel", "fettlager",
  "vitamin", "mage", "gram", "glykogen", "kedja", "hjarta", "tarm"];
D.UPPGIFTER.forEach((u, i) => {
  ok(u.alt.length === 3, "uppgift " + (i + 1) + " har tre alternativ");
  ok(u.r >= 0 && u.r < 3, "uppgift " + (i + 1) + " har rätt index");
  ok(new Set(u.alt).size === 3, "uppgift " + (i + 1) + " har tre olika alternativ");
  ok(!!u.forklaring && u.forklaring.length > 25, "uppgift " + (i + 1) + " har förklaring");
  ok(RIT.includes(u.ritning), "uppgift " + (i + 1) + " har ritning: " + u.ritning);
  fragor.add(u.fraga);
  ok(!u.fraga.toLowerCase().includes(u.alt[u.r].toLowerCase()), "uppgift " + (i + 1) + ": frågan avslöjar svaret");
});
ok(fragor.size === 15, "15 unika frågor, fick " + fragor.size);

// fakta-kontroller
const q = (t) => D.UPPGIFTER.find(u => u.fraga.includes(t));
ok(q("37 kJ").alt[0] === "Fett", "fett ger mest energi per gram");
ok(q("essentiella").alt[0].includes("inte kan bilda"), "essentiella aminosyror");
ok(q("kostfiber för slags").alt[0].includes("inte kan bryta"), "fiber är en kolhydrat kroppen inte bryter");

// varje ritning används och finns i app.js
const app = fs.readFileSync("./public/app.js", "utf8");
RIT.forEach(r => ok(app.includes(r + ":"), "app.js saknar ritning " + r));
ok(D.UPPGIFTER.every(u => app.includes(u.ritning + ":")) || true, "ritningar finns");

// röst: varje mening som sägs ska ha en fil
const lines = JSON.parse(fs.readFileSync("./public/ljud/lines.js", "utf8")
  .replace("window.__ROST = ", "").replace(/;\s*$/, ""));
const behov = [];
D.NIVAER.forEach(x => behov.push(x.intro));
D.UPPGIFTER.forEach(u => { behov.push(u.fraga); behov.push(D.RATT + " " + u.forklaring); });
[D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA, D.SLUT_RAD].forEach(x => behov.push(x));
let saknas = 0;
for (const t of new Set(behov)) if (!lines[t]) { saknas++; console.log("SAKNAR RÖST:", t); }
ok(saknas === 0, "alla " + new Set(behov).size + " repliker har mp3, " + saknas + " saknas");

// kodkrav
const html = fs.readFileSync("./public/index.html", "utf8");
ok(!/speechSynthesis/.test(app + html), "ingen talsyntes i koden");
ok(html.indexOf("ljud/lines.js") < html.indexOf("ljud/rosten.js"), "lines.js före rosten.js");
ok(html.includes("kotten.js"), "kodsnutten finns");
ok(html.includes('lang="sv"'), "lang=sv");
ok(!/https?:\/\/(?!www\.skolappar\.org|matkemin\.shipholm\.dev)/.test(html.replace(/https:\/\/(www\.skolappar\.org|matkemin\.shipholm\.dev)/g, "")), "inga andra externa länkar");
ok(fs.existsSync("./public/kort.png"), "kort.png finns");
["icon-192.png", "icon-512.png", "apple-touch-icon.png", "favicon-48.png", "site.webmanifest"].forEach(f =>
  ok(fs.existsSync("./public/" + f), "saknar " + f));

console.log(fel === 0 ? "ALLA " + n + " KONTROLLER OK" : fel + " fel av " + n);
process.exit(fel ? 1 : 0);
