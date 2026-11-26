/* TravelVista V3.5 — passport + boarding pass hero visual.
   Cycles through featured destinations, follows the search box and the "Popular" chips,
   stamps the passport for each destination and flips the boarding-pass airport code. */
(function () {
  "use strict";
  var stage = document.querySelector(".tv5-stage");
  if (!stage) return;
  var $ = function (s, r) { return (r || stage).querySelector(s); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- destinations ---------- */
  // visa type keys: sch = Schengen short-stay, usa, uae, can, tur
  var VISA = { sch: ["schengen", "s90"], usa: ["b1b2", "m6"], uae: ["tourist", "d3060"], can: ["trv", "m6"], tur: ["evisa", "varies"] };
  var D = {};
  [
    // name in search list, city, IATA, ISO3, visa, stamp colour, slug
    ["France", "Paris", "CDG", "FRA", "sch", "#1F4FA3", "france"],
    ["Dubai", "Dubai", "DXB", "ARE", "uae", "#8A5A1C", "dubai"],
    ["United States", "New York", "JFK", "USA", "usa", "#1D3557", "usa"],
    ["Italy", "Rome", "FCO", "ITA", "sch", "#2E7D4F", "italy"],
    ["Spain", "Madrid", "MAD", "ESP", "sch", "#B3261E", "spain"],
    ["Canada", "Toronto", "YYZ", "CAN", "can", "#B3261E", "canada"],
    ["Netherlands", "Amsterdam", "AMS", "NLD", "sch", "#C2571A", "netherlands"],
    ["Switzerland", "Zurich", "ZRH", "CHE", "sch", "#B3261E", "switzerland"],
    ["Germany", "Berlin", "BER", "DEU", "sch", "#1D3557", "germany"],
    ["Greece", "Athens", "ATH", "GRC", "sch", "#1F4FA3", "greece"],
    ["Portugal", "Lisbon", "LIS", "PRT", "sch", "#2E7D4F", "portugal"],
    ["Turkey", "Istanbul", "IST", "TUR", "tur", "#B3261E", "turkey"],
    ["Austria", "Vienna", "VIE", "AUT", "sch", "#B3261E", "austria"],
    ["Belgium", "Brussels", "BRU", "BEL", "sch", "#1D3557", "belgium"],
    ["Bulgaria", "Sofia", "SOF", "BGR", "sch", "#2E7D4F", "bulgaria"],
    ["Croatia", "Zagreb", "ZAG", "HRV", "sch", "#1F4FA3", "croatia"],
    ["Czech Republic", "Prague", "PRG", "CZE", "sch", "#1F4FA3", "czech-republic"],
    ["Denmark", "Copenhagen", "CPH", "DNK", "sch", "#B3261E", "denmark"],
    ["Estonia", "Tallinn", "TLL", "EST", "sch", "#1F4FA3", "estonia"],
    ["Finland", "Helsinki", "HEL", "FIN", "sch", "#1F4FA3", "finland"],
    ["Hungary", "Budapest", "BUD", "HUN", "sch", "#2E7D4F", "hungary"],
    ["Iceland", "Reykjavik", "KEF", "ISL", "sch", "#1F4FA3", "iceland"],
    ["Latvia", "Riga", "RIX", "LVA", "sch", "#8E1B2C", "latvia"],
    ["Liechtenstein", "Vaduz", "ZRH", "LIE", "sch", "#1D3557", "liechtenstein"],
    ["Lithuania", "Vilnius", "VNO", "LTU", "sch", "#2E7D4F", "lithuania"],
    ["Luxembourg", "Luxembourg", "LUX", "LUX", "sch", "#1F4FA3", "luxembourg"],
    ["Malta", "Valletta", "MLA", "MLT", "sch", "#B3261E", "malta"],
    ["Norway", "Oslo", "OSL", "NOR", "sch", "#B3261E", "norway"],
    ["Poland", "Warsaw", "WAW", "POL", "sch", "#B3261E", "poland"],
    ["Romania", "Bucharest", "OTP", "ROU", "sch", "#1D3557", "romania"],
    ["Slovakia", "Bratislava", "BTS", "SVK", "sch", "#1F4FA3", "slovakia"],
    ["Slovenia", "Ljubljana", "LJU", "SVN", "sch", "#2E7D4F", "slovenia"],
    ["Sweden", "Stockholm", "ARN", "SWE", "sch", "#1F4FA3", "sweden"]
  ].forEach(function (r) {
    D[r[0].toLowerCase()] = { name: r[0], city: r[1], code: r[2], iso: r[3], visa: r[4], color: r[5], href: "/" + r[6] + "-visa-from-uk" };
  });
  D.usa = D["united states"]; D.uae = D.dubai;
  var CYCLE = ["france", "dubai", "united states", "italy", "spain", "canada"];

  /* ---------- labels in each site language ---------- */
  var L = {
    en: { boarding: "Boarding pass", from: "From", to: "To", visa: "Visa", stay: "Stay", flight: "Flight", guide: "View visa guide", file: "Visa file",
      s90: "Up to 90 days", m6: "Up to 6 months", d3060: "30 or 60 days", varies: "Varies by passport",
      schengen: "Schengen (Type C)", b1b2: "B1/B2 visitor", tourist: "Tourist visa", trv: "Visitor visa (TRV)", evisa: "e-Visa", open: "Open the %s visa guide" },
    fr: { boarding: "Carte d'embarquement", from: "De", to: "À", visa: "Visa", stay: "Séjour", flight: "Vol", guide: "Voir le guide visa", file: "Dossier visa",
      s90: "Jusqu'à 90 jours", m6: "Jusqu'à 6 mois", d3060: "30 ou 60 jours", varies: "Selon le passeport",
      schengen: "Schengen (type C)", b1b2: "Visiteur B1/B2", tourist: "Visa touristique", trv: "Visa visiteur (TRV)", evisa: "e-Visa", open: "Ouvrir le guide visa : %s" },
    ar: { boarding: "بطاقة الصعود", from: "من", to: "إلى", visa: "التأشيرة", stay: "مدة الإقامة", flight: "الرحلة", guide: "عرض دليل التأشيرة", file: "ملف التأشيرة",
      s90: "حتى 90 يومًا", m6: "حتى 6 أشهر", d3060: "30 أو 60 يومًا", varies: "حسب جواز السفر",
      schengen: "شنغن (نوع C)", b1b2: "زائر B1/B2", tourist: "تأشيرة سياحية", trv: "تأشيرة زائر (TRV)", evisa: "تأشيرة إلكترونية", open: "فتح دليل تأشيرة %s" },
    bn: { boarding: "বোর্ডিং পাস", from: "থেকে", to: "গন্তব্য", visa: "ভিসা", stay: "অবস্থান", flight: "ফ্লাইট", guide: "ভিসা গাইড দেখুন", file: "ভিসা ফাইল",
      s90: "সর্বোচ্চ ৯০ দিন", m6: "সর্বোচ্চ ৬ মাস", d3060: "৩০ বা ৬০ দিন", varies: "পাসপোর্ট অনুযায়ী",
      schengen: "শেনজেন (টাইপ C)", b1b2: "B1/B2 ভিজিটর", tourist: "ট্যুরিস্ট ভিসা", trv: "ভিজিটর ভিসা (TRV)", evisa: "ই-ভিসা", open: "%s ভিসা গাইড খুলুন" },
    hi: { boarding: "बोर्डिंग पास", from: "से", to: "तक", visa: "वीज़ा", stay: "ठहराव", flight: "उड़ान", guide: "वीज़ा गाइड देखें", file: "वीज़ा फ़ाइल",
      s90: "90 दिन तक", m6: "6 महीने तक", d3060: "30 या 60 दिन", varies: "पासपोर्ट पर निर्भर",
      schengen: "शेंगेन (टाइप C)", b1b2: "B1/B2 विज़िटर", tourist: "टूरिस्ट वीज़ा", trv: "विज़िटर वीज़ा (TRV)", evisa: "ई-वीज़ा", open: "%s वीज़ा गाइड खोलें" },
    tr: { boarding: "Biniş kartı", from: "Nereden", to: "Nereye", visa: "Vize", stay: "Kalış", flight: "Uçuş", guide: "Vize rehberini gör", file: "Vize dosyası",
      s90: "90 güne kadar", m6: "6 aya kadar", d3060: "30 veya 60 gün", varies: "Pasaporta göre değişir",
      schengen: "Schengen (C tipi)", b1b2: "B1/B2 ziyaretçi", tourist: "Turist vizesi", trv: "Ziyaretçi vizesi (TRV)", evisa: "e-Vize", open: "%s vize rehberini aç" },
    ur: { boarding: "بورڈنگ پاس", from: "سے", to: "تک", visa: "ویزا", stay: "قیام", flight: "پرواز", guide: "ویزا گائیڈ دیکھیں", file: "ویزا فائل",
      s90: "90 دن تک", m6: "6 ماہ تک", d3060: "30 یا 60 دن", varies: "پاسپورٹ کے مطابق",
      schengen: "شینگن (ٹائپ C)", b1b2: "B1/B2 وزیٹر", tourist: "ٹورسٹ ویزا", trv: "وزیٹر ویزا (TRV)", evisa: "ای ویزا", open: "%s ویزا گائیڈ کھولیں" }
  };
  var t = function (k) { var lang = (document.documentElement.getAttribute("lang") || "en").slice(0, 2); return (L[lang] || L.en)[k] || L.en[k]; };

  // extra labels for the flip-book (V3.6)
  var L2 = {
    en: { hint: "Click the passport to turn the page", hintTap: "Tap the passport to turn the page", issued: "Issued", aria: "Passport: turn the page to see the next destination" },
    fr: { hint: "Cliquez sur le passeport pour tourner la page", hintTap: "Touchez le passeport pour tourner la page", issued: "Délivré", aria: "Passeport : tournez la page pour voir la destination suivante" },
    ar: { hint: "انقر على جواز السفر لقلب الصفحة", hintTap: "اضغط على جواز السفر لقلب الصفحة", issued: "تاريخ الإصدار", aria: "جواز السفر: اقلب الصفحة لرؤية الوجهة التالية" },
    bn: { hint: "পাতা উল্টাতে পাসপোর্টে ক্লিক করুন", hintTap: "পাতা উল্টাতে পাসপোর্টে ট্যাপ করুন", issued: "ইস্যু", aria: "পাসপোর্ট: পরের গন্তব্য দেখতে পাতা উল্টান" },
    hi: { hint: "पन्ना पलटने के लिए पासपोर्ट पर क्लिक करें", hintTap: "पन्ना पलटने के लिए पासपोर्ट पर टैप करें", issued: "जारी", aria: "पासपोर्ट: अगला गंतव्य देखने के लिए पन्ना पलटें" },
    tr: { hint: "Sayfayı çevirmek için pasaporta tıklayın", hintTap: "Sayfayı çevirmek için pasaporta dokunun", issued: "Veriliş", aria: "Pasaport: sonraki destinasyonu görmek için sayfayı çevirin" },
    ur: { hint: "صفحہ پلٹنے کے لیے پاسپورٹ پر کلک کریں", hintTap: "صفحہ پلٹنے کے لیے پاسپورٹ پر ٹیپ کریں", issued: "اجرا", aria: "پاسپورٹ: اگلی منزل دیکھنے کے لیے صفحہ پلٹیں" }
  };
  Object.keys(L2).forEach(function (k) { for (var x in L2[k]) L[k][x] = L2[k][x]; });
  if (!finePointer) L2.tap = true;

  var esc = function (v) { return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
  var pad = function (n) { return ("0" + n).slice(-2); };

  /* ---------- decoration: guilloche + barcode ---------- */
  var GUIL = (function () {
    var out = "";
    for (var k = 0; k < 9; k++) {
      var d = "M-10 " + (40 + k * 38);
      for (var x = -10; x <= 310; x += 5) d += " L" + x + " " + (40 + k * 38 + Math.sin(x / 24 + k * .7) * 12 + Math.sin(x / 9 + k) * 3).toFixed(1);
      out += '<path d="' + d + '"/>';
    }
    return out;
  })();
  var barcode = function (seed) {
    var s = 0; for (var i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) >>> 0;
    var rnd = function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    var x = 0, bars = "";
    while (x < 96) { var w = rnd() < .35 ? 3 : rnd() < .6 ? 2 : 1; if (rnd() > .25) bars += '<rect x="' + x + '" y="0" width="' + w + '" height="60"/>'; x += w + 1 + (rnd() < .3 ? 1 : 0); }
    return '<svg viewBox="0 0 100 60" preserveAspectRatio="none" fill="#E2C79C" opacity=".85">' + bars + "</svg>";
  };

  /* ---------- stamps ---------- */
  var today = new Date();
  var MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  var dateStr = pad(today.getDate()) + " " + MON[today.getMonth()] + " " + String(today.getFullYear()).slice(-2);
  var uid = 0;
  var roundStamp = function (d) {
    var id = "tv5a" + (uid++);
    return '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor"><defs><path id="' + id + '" d="M60 60 m-41 0 a41 41 0 1 1 82 0 a41 41 0 1 1 -82 0"/></defs>' +
      '<circle cx="60" cy="60" r="56" stroke-width="3.2"/><circle cx="60" cy="60" r="49" stroke-width="1.2"/><circle cx="60" cy="60" r="31" stroke-width="1"/>' +
      '<text fill="currentColor" stroke="none" font-family="ui-monospace, Menlo, monospace" font-size="9.5" font-weight="700" letter-spacing="2.4"><textPath href="#' + id + '" startOffset="2%">' +
      esc((d.name.toUpperCase() + " • ENTRY • ARRIVED • ").slice(0, 34)) + "</textPath></text>" +
      '<text x="60" y="63" fill="currentColor" stroke="none" font-family="Georgia, serif" font-size="21" font-weight="700" text-anchor="middle">' + d.code + "</text>" +
      '<text x="60" y="77" fill="currentColor" stroke="none" font-family="ui-monospace, Menlo, monospace" font-size="7.5" font-weight="700" text-anchor="middle" letter-spacing="1">' + dateStr + "</text>" +
      '<path d="M53 44 l7 -5 l7 5" stroke-width="1.6"/></svg>';
  };
  var approvedStamp = function () {
    return '<svg viewBox="0 0 200 84" fill="none" stroke="currentColor"><rect x="3" y="3" width="194" height="78" rx="7" stroke-width="4"/><rect x="11" y="11" width="178" height="62" rx="3" stroke-width="1.4"/>' +
      '<text x="100" y="26" fill="currentColor" stroke="none" font-family="ui-monospace, Menlo, monospace" font-size="8" font-weight="700" text-anchor="middle" letter-spacing="3">★ TRAVELVISTA ★</text>' +
      '<text x="100" y="54" fill="currentColor" stroke="none" font-family="Georgia, serif" font-size="29" font-weight="700" text-anchor="middle" letter-spacing="4">APPROVED</text>' +
      '<text x="100" y="67" fill="currentColor" stroke="none" font-family="ui-monospace, Menlo, monospace" font-size="8" font-weight="700" text-anchor="middle" letter-spacing="2">VISA GRANTED • ' + dateStr + "</text></svg>";
  };
  var splash = (function () {
    var out = "";
    for (var i = 0; i < 9; i++) {
      var a = (i / 9) * Math.PI * 2 + .3, r = 5 + (i % 3) * 2.2;
      out += '<i style="--x:' + (Math.cos(a) * r).toFixed(1) + "cqw;--y:" + (Math.sin(a) * r * .6).toFixed(1) + "cqw;scale:" + (.5 + (i % 4) * .25) + '"></i>';
    }
    return out;
  })();

  /* ---------- page templates ---------- */
  var visaText = function (d) { return t(VISA[d.visa][0]); }, stayText = function (d) { return t(VISA[d.visa][1]); };
  var leftHTML = function (d) {
    var mrz = (d.iso + today.getFullYear() + "<<<<" + d.code + "<<<<<<<<<<<<<<<<<<<<<<").slice(0, 31);
    return '<svg class="tv5-guilloche" viewBox="0 0 300 380" preserveAspectRatio="xMidYMid slice">' + GUIL + "</svg>" +
      '<div class="tv5-crest"><img alt="" height="56" src="/assets/logo-mark.png" width="56"/></div>' +
      '<p class="tv5-brand">TravelVista</p><p class="tv5-file">' + esc(t("file")) + "</p>" +
      '<dl class="tv5-fields"><div><dt>' + esc(t("to")) + '</dt><dd class="notranslate">' + esc(d.name) + "</dd></div>" +
      "<div><dt>" + esc(t("visa")) + "</dt><dd>" + esc(visaText(d)) + "</dd></div></dl>" +
      '<p class="tv5-mrz notranslate"><span>V&lt;GBRTRAVELVISTA&lt;&lt;LONDON&lt;&lt;&lt;&lt;&lt;&lt;&lt;</span><span>' + esc(mrz) + "</span></p>" +
      '<span class="tv5-curl"></span>';
  };
  var rightHTML = function (d, n) {
    var mrz = ("VC" + d.iso + "TRAVELVISTA<<" + d.code + "<<" + today.getFullYear() + "<<<<<<<<<<<<<<<<").slice(0, 36);
    return '<div class="tv5-pg" style="--c:' + d.color + '">' +
      '<div class="tv5-vig"><span class="tv5-vig-holo"></span>' +
      '<div class="tv5-vig-head"><span>VISA</span><span class="notranslate">' + esc(d.name.toUpperCase()) + "</span></div>" +
      '<div class="tv5-vig-body"><dl>' +
      "<div><dt>" + esc(t("visa")) + "</dt><dd>" + esc(visaText(d)) + "</dd></div>" +
      "<div><dt>" + esc(t("stay")) + "</dt><dd>" + esc(stayText(d)) + "</dd></div>" +
      "<div><dt>" + esc(t("issued")) + '</dt><dd class="notranslate">' + dateStr + "</dd></div></dl>" +
      '<span class="tv5-vig-code notranslate">' + d.code + "</span></div>" +
      '<span class="tv5-vig-mrz notranslate">' + esc(mrz) + "</span><span class=\"tv5-vig-sheen\"></span></div>" +
      '<span class="tv5-approved">' + approvedStamp() + "</span>" +
      '<span class="tv5-splash">' + splash + "</span>" +
      '<span class="tv5-stamp tv5-entry">' + roundStamp(d) + "</span>" +
      '<span class="tv5-pageno notranslate">' + pad(n) + "</span></div>" +
      '<span class="tv5-curl"></span>';
  };

  /* ---------- boarding pass ---------- */
  var pass = $(".tv5-pass"), passport = $(".tv5-passport");
  var leftEl = $(".tv5-page-l"), rightEl = $(".tv5-page-r");
  var setCode = function (el, code, animate) {
    el.innerHTML = code.split("").map(function (c, i) { return '<span style="--i:' + i + '"' + (animate ? ' class="flip"' : "") + ">" + c + "</span>"; }).join("");
  };
  var swap = function (el, text, animate) {
    if (!el || el.textContent === text) return;
    if (!animate) { el.textContent = text; return; }
    el.classList.add("tv5-swap", "out");
    setTimeout(function () { el.textContent = text; el.classList.remove("out"); }, 220);
  };
  var updatePass = function (d, animate) {
    setCode($(".tv5-to-code"), d.code, animate);
    swap($(".tv5-to-city"), d.city, animate);
    swap($(".tv5-m-visa"), visaText(d), animate);
    swap($(".tv5-m-stay"), stayText(d), animate);
    $(".tv5-barcode").innerHTML = barcode(d.code + d.iso);
    pass.setAttribute("href", d.href);
    pass.setAttribute("aria-label", t("open").replace("%s", d.name) + " — " + visaText(d) + ", " + stayText(d));
  };

  /* ---------- the flip-book ---------- */
  var cur = null, pageNo = 7, turning = false, pending = null, pos = 0;
  var applyVisa = function (delay) {
    var pg = rightEl.querySelector(".tv5-pg"); if (!pg) return;
    setTimeout(function () {
      pg.classList.add("go");
      if (!reduce) setTimeout(function () { passport.classList.remove("thud"); void passport.offsetWidth; passport.classList.add("thud"); }, 900);
    }, delay || 0);
  };
  var setPos = function (key) {
    var i = CYCLE.indexOf(key === "usa" ? "united states" : key);
    if (i > -1) { pos = i; $(".tv5-count").textContent = pad(i + 1); }
  };
  var turnTo = function (key, dir) {
    var d = D[key]; if (!d) return;
    if (turning) { pending = { key: key, dir: dir }; return; }
    if (d === cur) return;
    var first = !cur;
    cur = d; setPos(key);
    var n = first ? pageNo : (pageNo = Math.max(2, pageNo + (dir < 0 ? -1 : 1)));
    var newL = leftHTML(d), newR = rightHTML(d, n);
    if (first || reduce) {
      leftEl.innerHTML = newL; rightEl.innerHTML = newR; updatePass(d, !first);
      applyVisa(first ? 900 : 0);
      return;
    }
    turning = true;
    var fwd = dir >= 0;
    var leaf = document.createElement("div");
    leaf.className = "tv5-leaf " + (fwd ? "fwd" : "back");
    var face = function (cls, side, html) { return '<div class="tv5-face ' + cls + " tv5-page tv5-page-" + side + '">' + html + "</div>"; };
    if (fwd) {
      leaf.innerHTML = face("tv5-face-f", "r", rightEl.innerHTML) + face("tv5-face-b", "l", newL);
      rightEl.innerHTML = newR;                 // revealed underneath as the leaf lifts
    } else {
      leaf.innerHTML = face("tv5-face-f", "l", leftEl.innerHTML) + face("tv5-face-b", "r", newR);
      leftEl.innerHTML = newL;
    }
    passport.classList.add(fwd ? "turning-f" : "turning-b");
    passport.appendChild(leaf);
    setTimeout(function () { updatePass(d, true); }, 420);
    setTimeout(function () {
      if (fwd) leftEl.innerHTML = newL; else rightEl.innerHTML = newR;
      leaf.remove();
      passport.classList.remove("turning-f", "turning-b");
      turning = false;
      applyVisa(60);
      if (pending) { var p = pending; pending = null; turnTo(p.key, p.dir); }
    }, 1120);
  };
  var step = function (dir) {
    var i = cur ? CYCLE.indexOf(cur.name.toLowerCase()) : -1;
    var next = i > -1 ? (i + dir + CYCLE.length) % CYCLE.length : dir > 0 ? pos : (pos - 1 + CYCLE.length) % CYCLE.length;
    turnTo(CYCLE[next], dir);
  };
  var relabel = function () {
    Array.prototype.forEach.call(stage.querySelectorAll("[data-tv5]"), function (el) {
      var k = el.getAttribute("data-tv5"); el.textContent = t(k === "hint" && L2.tap ? "hintTap" : k);
    });
    passport.setAttribute("aria-label", t("aria"));
    if (cur && !turning) { leftEl.innerHTML = leftHTML(cur); rightEl.innerHTML = rightHTML(cur, pageNo); rightEl.querySelector(".tv5-pg").classList.add("go", "settled"); updatePass(cur, false); }
  };

  /* ---------- autoplay, with pauses while the visitor is interacting ---------- */
  var DUR = 5200, timer = 0, holds = 0, bar = $(".tv5-bar i");
  $(".tv5-total").textContent = pad(CYCLE.length);
  stage.style.setProperty("--dur", DUR + "ms");
  var runBar = function () { bar.classList.remove("run"); void bar.offsetWidth; bar.classList.add("run"); };
  var schedule = function () {
    clearTimeout(timer);
    if (reduce || holds > 0 || document.hidden) { stage.classList.add("paused"); return; }
    stage.classList.remove("paused"); runBar();
    timer = setTimeout(function () { step(1); schedule(); }, DUR);
  };
  var hold = function () { holds++; clearTimeout(timer); stage.classList.add("paused"); };
  var release = function () { holds = Math.max(0, holds - 1); if (!holds) { clearTimeout(timer); timer = setTimeout(schedule, 2200); } };
  document.addEventListener("visibilitychange", schedule);
  stage.addEventListener("pointerenter", hold); stage.addEventListener("pointerleave", release);
  pass.addEventListener("focus", hold); pass.addEventListener("blur", release);
  passport.addEventListener("focus", hold); passport.addEventListener("blur", release);

  // click the right-hand page to go forward, the left-hand page to go back
  passport.addEventListener("click", function (e) {
    var r = passport.getBoundingClientRect();
    var back = e.clientX < r.left + r.width * 0.42;
    step(back ? -1 : 1);
  });
  passport.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });

  // "Popular" chips and the search box turn to that country
  Array.prototype.forEach.call(document.querySelectorAll(".v3-globesec .v-chip"), function (chip) {
    var key = chip.textContent.trim().toLowerCase();
    var on = function () { if (D[key]) { hold(); turnTo(key, 1); } }, off = function () { if (D[key]) release(); };
    chip.addEventListener("pointerenter", on); chip.addEventListener("pointerleave", off);
    chip.addEventListener("focus", on); chip.addEventListener("blur", off);
  });
  var input = document.getElementById("v-dest"), typeTimer = 0;
  if (input) {
    input.addEventListener("focus", hold); input.addEventListener("blur", release);
    input.addEventListener("input", function () {
      clearTimeout(typeTimer);
      typeTimer = setTimeout(function () {
        var q = input.value.trim().toLowerCase(); if (q.length < 2) return;
        var keys = Object.keys(D), hit = keys.filter(function (k) { return k.indexOf(q) === 0; })[0] || keys.filter(function (k) { return k.indexOf(q) > -1; })[0];
        if (hit) turnTo(hit, 1);
      }, 260);
    });
  }

  /* ---------- gentle 3D tilt with the pointer ---------- */
  if (finePointer && !reduce) {
    var hero = stage.closest("section") || stage, raf = 0;
    hero.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth, y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () { stage.style.setProperty("--ry", (x * 10).toFixed(2) + "deg"); stage.style.setProperty("--rx", (-y * 8).toFixed(2) + "deg"); });
    });
    hero.addEventListener("pointerleave", function () { stage.style.setProperty("--rx", "0deg"); stage.style.setProperty("--ry", "0deg"); });
  }

  /* ---------- start ---------- */
  Array.prototype.forEach.call(stage.querySelectorAll("[data-tv5]"), function (el) { var k = el.getAttribute("data-tv5"); el.textContent = t(k === "hint" && L2.tap ? "hintTap" : k); });
  passport.setAttribute("aria-label", t("aria"));
  turnTo(CYCLE[0], 1);
  new MutationObserver(relabel).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  setTimeout(schedule, 1800);
})();
