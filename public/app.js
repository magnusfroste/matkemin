/* Matkemin – spel. Kolhydrater, proteiner och fetter, kemi åk 7–9 (KE.7-9.1.6). */
(function () {
  "use strict";
  var D = window.MAT;
  var S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, svarad: false, ljud: true };

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var fragrad = $("fragrad"), scen = $("scen"), svar = $("svar"), forklaring = $("forklaring");
  var ljudknapp = $("ljudknapp");

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- ritningar ---------- */
  var P = "#f7f2e6", K = "#2f3436", A = "#b4622a", L = "#f0d3b8", GULD = "#e8b53a", GRON = "#5d7f3f";
  var S0 = '<svg viewBox="0 0 400 300" aria-hidden="true">';
  var S1 = "</svg>";

  function tallrik(inner, text) {
    var s = S0;
    s += '<ellipse cx="200" cy="150" rx="150" ry="112" fill="#fffdf7" stroke="' + L + '" stroke-width="8"/>';
    s += inner;
    if (text) s += '<text x="200" y="288" text-anchor="middle" font-size="19" fill="' + K + '">' + text + "</text>";
    return s + S1;
  }

  function potatisSvg() {
    var s = '<ellipse cx="150" cy="150" rx="62" ry="46" fill="#d9b877" stroke="#a8874a" stroke-width="5" transform="rotate(-18 150 150)"/>';
    s += '<circle cx="138" cy="138" r="5" fill="#a8874a"/><circle cx="166" cy="158" r="4" fill="#a8874a"/><circle cx="152" cy="170" r="4" fill="#a8874a"/>';
    s += '<path d="M250 130 q40 20 0 40 q-40 -20 0 -40 Z" fill="#e8d3a0" stroke="#a8874a" stroke-width="4"/>';
    s += '<path d="M250 130 q40 20 0 40" fill="none" stroke="#a8874a" stroke-width="4"/>';
    s += '<rect x="248" y="172" width="70" height="26" rx="6" fill="#e8d3a0" stroke="#a8874a" stroke-width="4"/>';
    return tallrik(s, "potatis · pasta · bröd");
  }

  function aggSvg() {
    var s = '<ellipse cx="160" cy="150" rx="66" ry="86" fill="#fffaf0" stroke="#c9bda6" stroke-width="5"/>';
    s += '<circle cx="160" cy="160" r="34" fill="' + GULD + '" stroke="#c98f1c" stroke-width="4"/>';
    s += '<path d="M255 95 q45 55 0 110 q-45 -55 0 -110 Z" fill="#e7b9a4" stroke="#b4806a" stroke-width="4"/>';
    s += '<path d="M248 120 h30 M246 145 h34 M248 170 h30" stroke="#fff6ee" stroke-width="5"/>';
    return tallrik(s, "ägg · fisk · kött");
  }

  function oljaSvg() {
    var s = '<path d="M175 70 h50 v30 l26 46 v78 a16 16 0 0 1 -16 16 h-70 a16 16 0 0 1 -16 -16 v-78 l26 -46 Z" fill="#dfe8a8" stroke="#8f9c4a" stroke-width="5"/>';
    s += '<rect x="181" y="58" width="38" height="16" rx="5" fill="#8f9c4a"/>';
    s += '<path d="M200 128 q26 30 0 54 q-26 -24 0 -54 Z" fill="' + GULD + '" stroke="#c98f1c" stroke-width="3"/>';
    s += '<text x="200" y="212" text-anchor="middle" font-size="17" fill="#5c6320">olja</text>';
    s += '<path d="M300 110 q22 26 0 44 q-22 -18 0 -44 Z" fill="' + GULD + '" opacity=".8"/>';
    return tallrik(s, "olja · smör · nötter");
  }

  function bananSvg() {
    var s = '<path d="M120 105 q90 -30 150 30 q20 26 -6 34 q-70 20 -140 -18 q-22 -14 -4 -46 Z" fill="#f2d45c" stroke="#bf9c1e" stroke-width="5"/>';
    s += '<path d="M262 160 q10 6 2 10" stroke="#8a6d12" stroke-width="6" fill="none"/>';
    s += '<circle cx="300" cy="105" r="8" fill="#fffdf7" stroke="' + K + '" stroke-width="3"/><circle cx="320" cy="130" r="8" fill="#fffdf7" stroke="' + K + '" stroke-width="3"/>';
    return tallrik(s, "banan · socker");
  }

  function fiberSvg() {
    var s = "";
    for (var i = 0; i < 4; i++) {
      var y = 108 + i * 34;
      s += '<path d="M110 ' + y + ' q90 -26 180 0" stroke="' + GRON + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
    }
    s += '<path d="M150 210 q14 -60 0 -100" stroke="' + GRON + '" stroke-width="6" fill="none"/>';
    s += '<path d="M250 214 q-14 -60 0 -104" stroke="' + GRON + '" stroke-width="6" fill="none"/>';
    s += '<circle cx="150" cy="104" r="10" fill="' + GULD + '"/><circle cx="250" cy="104" r="10" fill="' + GULD + '"/>';
    return tallrik(s, "fullkorn · grönsaker · bönor");
  }

  function energiSvg() {
    var s = '<rect x="130" y="80" width="140" height="120" rx="14" fill="#fffdf7" stroke="' + K + '" stroke-width="6"/>';
    s += '<rect x="168" y="60" width="24" height="20" rx="4" fill="' + K + '"/><rect x="208" y="60" width="24" height="20" rx="4" fill="' + K + '"/>';
    s += '<path d="M206 96 l-34 62 h26 l-14 44 46 -66 h-26 Z" fill="' + GULD + '" stroke="#c98f1c" stroke-width="4"/>';
    s += '<text x="200" y="232" text-anchor="middle" font-size="18" fill="' + K + '">glukos → energi</text>';
    return S0 + s + S1;
  }

  function muskelSvg() {
    var s = '<path d="M120 90 q80 -24 120 24 q30 40 -10 76 q-70 40 -120 -12 q-22 -50 10 -88 Z" fill="#e2a08f" stroke="#a8685a" stroke-width="5"/>';
    s += '<path d="M150 110 q50 -12 72 26 M142 140 q54 -10 76 30 M150 172 q40 -8 60 22" stroke="#a8685a" stroke-width="4" fill="none"/>';
    s += '<rect x="238" y="176" width="20" height="70" rx="8" fill="#c9bda6" stroke="#8f8674" stroke-width="3"/>';
    return tallrik(s, "protein bygger muskler");
  }

  function fettlagerSvg() {
    var s = '<path d="M200 62 q56 0 56 44 q0 30 -22 44 q-8 26 -34 26 q-26 0 -34 -26 q-22 -14 -22 -44 q0 -44 56 -44 Z" fill="#f0d3b8" stroke="' + A + '" stroke-width="5"/>';
    for (var i = 0; i < 6; i++) {
      s += '<circle cx="' + (162 + (i % 3) * 38) + '" cy="' + (96 + Math.floor(i / 3) * 34) + '" r="15" fill="#f6e2cd" stroke="' + A + '" stroke-width="3"/>';
    }
    s += '<path d="M120 120 q-20 30 6 54 M280 120 q20 30 -6 54" stroke="#8fb3c9" stroke-width="5" fill="none"/>';
    s += '<text x="200" y="248" text-anchor="middle" font-size="18" fill="' + K + '">energilager · värme</text>';
    return S0 + s + S1;
  }

  function vitaminSvg() {
    var s = '<circle cx="200" cy="130" r="54" fill="' + GULD + '" stroke="#c98f1c" stroke-width="5"/>';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + (200 + Math.cos(a) * 66) + '" y1="' + (130 + Math.sin(a) * 66) + '" x2="' + (200 + Math.cos(a) * 86) + '" y2="' + (130 + Math.sin(a) * 86) + '" stroke="' + GULD + '" stroke-width="6" stroke-linecap="round"/>';
    }
    s += '<path d="M180 132 q20 -18 40 0 q-20 22 -40 0 Z" fill="#fffdf7"/>';
    s += '<text x="200" y="238" text-anchor="middle" font-size="20" font-weight="700" fill="' + K + '">A · D · E · K</text>';
    return S0 + s + S1;
  }

  function mageSvg() {
    var s = '<path d="M160 74 q46 0 46 44 q0 26 -12 40 q22 14 22 40 q0 34 -40 34 q-44 0 -44 -42 q0 -30 24 -40 q-16 -16 -16 -42 q0 -34 20 -34 Z" fill="#f0c9b4" stroke="' + A + '" stroke-width="5"/>';
    s += '<path d="M186 140 q30 6 40 30" stroke="' + A + '" stroke-width="5" fill="none"/>';
    for (var i = 0; i < 4; i++) s += '<circle cx="' + (150 + i * 12) + '" cy="' + (176 + i * 8) + '" r="6" fill="' + GULD + '"/>';
    return tallrik(s, "proteinet klipps i aminosyror");
  }

  function gramSvg() {
    var s = '<line x1="90" y1="220" x2="330" y2="220" stroke="' + K + '" stroke-width="4"/>';
    s += '<rect x="110" y="150" width="56" height="70" fill="' + L + '" stroke="' + A + '" stroke-width="4"/>';
    s += '<rect x="196" y="170" width="56" height="50" fill="' + L + '" stroke="' + A + '" stroke-width="4"/>';
    s += '<rect x="282" y="170" width="56" height="50" fill="' + L + '" stroke="' + A + '" stroke-width="4"/>';
    s += '<rect x="110" y="96" width="56" height="124" fill="' + A + '"/>';
    s += '<text x="138" y="246" text-anchor="middle" font-size="15" fill="' + K + '">fett</text>';
    s += '<text x="224" y="246" text-anchor="middle" font-size="15" fill="' + K + '">kolhydr.</text>';
    s += '<text x="310" y="246" text-anchor="middle" font-size="15" fill="' + K + '">protein</text>';
    s += '<text x="138" y="86" text-anchor="middle" font-size="17" font-weight="700" fill="' + K + '">37 kJ</text>';
    s += '<text x="224" y="160" text-anchor="middle" font-size="17" font-weight="700" fill="' + K + '">17 kJ</text>';
    s += '<text x="310" y="160" text-anchor="middle" font-size="17" font-weight="700" fill="' + K + '">17 kJ</text>';
    return S0 + s + S1;
  }

  function glykogenSvg() {
    var s = '<path d="M120 90 q40 -30 80 0 q40 30 80 0 v90 q-40 30 -80 0 q-40 -30 -80 0 Z" fill="#c98a7a" stroke="#8f5648" stroke-width="5"/>';
    for (var i = 0; i < 9; i++) s += '<circle cx="' + (150 + (i % 3) * 40) + '" cy="' + (120 + Math.floor(i / 3) * 26) + '" r="10" fill="' + GULD + '" stroke="#c98f1c" stroke-width="3"/>';
    s += '<text x="200" y="238" text-anchor="middle" font-size="18" fill="' + K + '">lever och muskler</text>';
    return S0 + s + S1;
  }

  function kedjaSvg() {
    var s = "";
    for (var i = 0; i < 6; i++) {
      var x = 88 + i * 44, y = 130 + (i % 2 ? -24 : 24);
      s += '<circle cx="' + x + '" cy="' + y + '" r="20" fill="' + (i === 3 ? GULD : "#e2a08f") + '" stroke="' + A + '" stroke-width="4"/>';
      if (i < 5) s += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + 44) + '" y2="' + (130 + (i % 2 ? 24 : -24)) + '" stroke="' + A + '" stroke-width="4"/>';
    }
    s += '<text x="200" y="238" text-anchor="middle" font-size="18" fill="' + K + '">20 aminosyror · 9 måste komma från maten</text>';
    return S0 + s + S1;
  }

  function hjartaSvg() {
    var s = '<path d="M200 210 C120 160 110 108 146 88 C172 74 194 88 200 104 C206 88 228 74 254 88 C290 108 280 160 200 210 Z" fill="#d46a5a" stroke="#96382c" stroke-width="5"/>';
    s += '<path d="M200 104 v54 l30 22" stroke="#fff6ee" stroke-width="5" fill="none"/>';
    s += '<text x="200" y="248" text-anchor="middle" font-size="17" fill="' + K + '">mättat ↔ omättat</text>';
    return S0 + s + S1;
  }

  function tarmSvg() {
    var s = '<path d="M140 84 h110 q20 0 20 22 q0 20 -20 20 h-90 q-20 0 -20 20 q0 20 20 20 h110" stroke="' + A + '" stroke-width="20" fill="none" stroke-linecap="round"/>';
    for (var i = 0; i < 5; i++) s += '<circle cx="' + (158 + i * 26) + '" cy="' + (84 + (i % 2) * 0) + '" r="7" fill="' + GULD + '"/>';
    s += '<text x="200" y="236" text-anchor="middle" font-size="18" fill="' + K + '">fiber ger volym åt maten</text>';
    return S0 + s + S1;
  }

  var RIT = {
    potatis: potatisSvg, agg: aggSvg, olja: oljaSvg, banan: bananSvg, fiber: fiberSvg,
    energi: energiSvg, muskel: muskelSvg, fettlager: fettlagerSvg, vitamin: vitaminSvg,
    mage: mageSvg, gram: gramSvg, glykogen: glykogenSvg, kedja: kedjaSvg,
    hjarta: hjartaSvg, tarm: tarmSvg
  };

  function rita(u) { scen.innerHTML = (RIT[u.ritning] || potatisSvg)(); }

  /* ---------- spel ---------- */
  function visa() {
    var u = nu();
    S.fel = 0; S.svarad = false;
    hudniva.textContent = "Nivå " + S.niva;
    hudupg.textContent = (S.idx + 1) + "/" + items().length;
    hudstjarnor.textContent = S.stjarnor + " ★";
    fragrad.textContent = u.fraga;
    forklaring.hidden = true; forklaring.textContent = "";
    $("nastarad").hidden = true;
    svar.innerHTML = "";
    rita(u);
    u.alt.forEach(function (a, i) {
      var b = document.createElement("button");
      b.className = "kort"; b.dataset.i = i; b.textContent = a;
      b.addEventListener("click", function () { svara(i); });
      svar.appendChild(b);
    });
    setTimeout(function () { prata(u.fraga); }, 600);
  }

  function markera(i, klass) {
    var b = svar.querySelector('[data-i="' + i + '"]');
    if (b) b.classList.add(klass);
  }

  function svara(i) {
    var u = nu();
    if (S.svarad) return;
    if (i === u.r) {
      S.svarad = true;
      if (S.fel === 0) S.stjarnor++;
      hudstjarnor.textContent = S.stjarnor + " ★";
      markera(i, "ratt");
      forklaring.textContent = u.forklaring; forklaring.hidden = false;
      prata(D.RATT + " " + u.forklaring);
      visaNasta();
    } else {
      S.fel++;
      markera(i, "fel");
      if (S.fel === 1) prata(D.FEL1);
      else { markera(u.r, "puls"); prata(D.FEL2); }
    }
  }

  /* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
  function visaNasta() {
    $("nastarad").hidden = false;
    $("nasta").scrollIntoView({ block: "nearest" });
  }

  function nasta() {
    if (!S.svarad) return;
    S.svarad = false;
    if (S.timer) { clearTimeout(S.timer); S.timer = null; }
    tyst();
    S.idx++;
    if (S.idx >= items().length) { nivaKlar(); return; }
    visa();
  }

  function nivaKlar() {
    $("spela").hidden = true;
    $("niva-titel").textContent = S.niva < 3 ? "Nivån är klar!" : "Alla nivåer är klara!";
    $("niva-stjarnor").textContent = "5 uppgifter gjorda · " + S.stjarnor + " stjärnor";
    $("nivaklar").hidden = false;
    prata(D.NIVA_KLAR);
    var knapp = $("niva-vidare");
    knapp.textContent = S.niva < 3 ? "Nästa nivå" : "Se resultat";
    knapp.onclick = function () {
      $("nivaklar").hidden = true;
      if (S.niva < 3) { S.niva++; S.idx = 0; $("spela").hidden = false; visa(); prata(D.NIVAER[S.niva - 1].intro); }
      else slut();
    };
  }

  function slut() {
    $("slutskarm").hidden = false;
    $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av 15";
    prata(D.ALLA_KLARA + " " + D.SLUT_RAD);
    if (window.skolappar && window.skolappar.event) window.skolappar.event("round_done", Math.round(S.stjarnor / 15 * 100));
  }

  function starta() {
    var ljud = S.ljud;
    S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, svarad: false, ljud: ljud };
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    if (window.skolappar && window.skolappar.event) window.skolappar.event("round_start");
    visa();
    prata(D.NIVAER[0].intro);
  }

  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });
  $("nasta").addEventListener("click", nasta);

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) tyst();
    if (window.skolappar && window.skolappar.event && !S.ljud) window.skolappar.event("sound_off");
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, svara: svara, nasta: nasta, items: items, nu: nu };
})();
