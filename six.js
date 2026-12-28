"use strict";
let tapDelay6,
  roofs6,
  demo = true,
  loaded6 = false,
  atlasMode = false,
  selected6 = false,
  inPhoto = false,
  step6 = 0,
  editor6 = false,
  menuTime = 0,
  shown6 = "",
  newStart = 0,
  debounce6,
  pausedFrom = false,
  scroll6 = 0,
  preDemo = false,
  tri6 = false,
  lastTouch6 = null,
  reportTime6 = 0,
  camBefore6 = null;
const icons6 = {
  play: "M6 4L20 12 6 20Z",
  plus: "M12 3V21M3 12H21",
  save: "M4 3H17L21 7V21H3V3Z M8 3V10H16V3M7 21V14H17V21",
  map: "M2 6L9 3 15 6 22 3V18L15 21 9 18 2 21Z M9 3V18M15 6V21",
  person: "M4 21V19Q4 14 12 14T20 19V21 M12 3a4 4 0 1 1-.01 0",
  settings:
    "M3 6H7M11 6H21M3 17H14M18 17H21M9 4a2 2 0 1 1-.01 0M16 15a2 2 0 1 1-.01 0",
  info: "M12 3a9 9 0 1 1-.01 0M12 11V17M12 7V9",
  world5: "M12 2a10 10 0 1 1-.01 0M2 12H22M12 2Q3 12 12 22Q21 12 12 2",
  lens5: "M3 7H7L9 4H15L17 7H21V20H3Z M12 10a3.5 3.5 0 1 1-.01 0",
  cmd: "M4 12L12 5 20 12M4 19L12 12 20 19",
  pause: "M8 5V19M16 5V19",
  build: "M2 10L12 3 22 10V21H2Z M7 21V12H17V21M7 16H17",
  feed: "M4 6H20M4 12H18M4 18H15",
  photo: "M3 9V3H9 M15 3H21V9M21 15V21H15M9 21H3V15M12 8a4 4 0 1 1-.01 0",
};
const ic6 = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  icons6[k] +
  '"/></svg>';
function el6(tag, id, parent, txt) {
  let b = document.createElement(tag);
  if (id) b.id = id;
  if (txt) b.textContent = txt;
  parent?.append(b);
  return b;
}
function btn6(parent, id, label, fn, icon) {
  let b = el6("button", id, parent, label);
  if (icon) b.insertAdjacentHTML("afterbegin", ic6(icon));
  b.onclick = fn;
  return b;
}
let front = el6("div", "front", document.body),
  depot = el6("div", "depot", $("screen")),
  controls6 = [];
function setting(id, n, options) {
  let l = el6("label", null, depot, n),
    b = el6(typeof options === "string" ? "select" : "input", id, l);
  if (typeof options === "string")
    for (let o of options.split("|")) el6("option", null, b, o);
  else Object.assign(b, options);
  controls6.push(id);
  return b;
}
for (let [id, n, a] of [
  [
    "biome",
    "Coğrafya",
    "Karma|Toroslar|Akdeniz|Bozkır|Karlı dağlar|Şehir|Sanayi|Güneydoğu|Karadeniz|Doğu Anadolu|Orta Doğu",
  ],
  ["airPlan", "Hava filosu", "Jetler ve nakliye|Sadece jetler|Kapalı"],
  ["aerialAI", "Hava devriyesi", "Otomatik|Elle başlat"],
  ["landscape", "Manzara", "Standart|Gelişmiş|Ekonomik"],
  ["forest6", "Orman %", 65],
  ["hills6", "Dağ yüksekliği %", 60],
  ["towns6", "Yerleşim %", 58],
  ["density6", "Sivil nüfus", "Orta|Kapalı|Az|Yoğun"],
  [
    "date6",
    "Başlangıç tarihi",
    {
      type: "date",
      value: new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10),
    },
  ],
  ["hour6", "Saat", { type: "time", value: "16:20" }],
  ["time6", "Zaman", "Oyun saati|Gerçek süre|Hızlı gün"],
  ["skin6", "Ten rengi", "Buğday|Açık|Koyu"],
  ["kit6", "Üniforma", "Standart|Zeytin|Kum|Gece|Kar"],
  ["cap6", "Başlık", "Kask|Bere|Kep"],
  ["face6", "Sakal", "Kirli sakal|Temiz|Uzun"],
  ["body6", "Vücut", "Karma|İnce|İri"],
  ["tall6", "Boy", "Karma|Kısa|Uzun"],
  ["gear6", "Donanım", "Tam|Hafif"],
  ["phys6", "Karakter fiziği", "Yüksek|Orta|Düşük"],
  [
    "profile6",
    "Görüntü profili",
    "Doğal|Sinematik|Belgesel|Drone|Bodycam|Gece|Termal",
  ],
  ["volume6", "Ses seviyesi", 75],
  ["smoke6", "Sigara animasyonları", false],
  ["loss6", "Uzuv kaybı", false],
  ["permanent6", "Kalıcı yaralanma", true],
  ["stress6", "Psikoloji", true],
  ["needs6", "Yorgunluk ve ihtiyaçlar", true],
  [
    "motion6",
    "Hareketi azalt",
    matchMedia("(prefers-reduced-motion: reduce)").matches,
  ],
  ["drops6", "Lens damlaları", false],
  ["hud6", "Seçim işaretleri", true],
  ["glare6", "Işık parlaması", true],
  ["repair6", "Otomatik onarım", true],
  ["life6", "Yaşam döngüsü", true],
])
  setting(
    id,
    n,
    typeof a === "boolean"
      ? { type: "checkbox", checked: a }
      : typeof a === "number"
        ? { type: "range", value: a, min: 0, max: 100 }
        : a,
  );
const own6 = ["skin6", "kit6", "cap6", "face6", "body6", "tall6", "gear6"],
  prefs6 = [
    "landscape",
    "quality",
    "fps",
    "profile6",
    "lens",
    "blood",
    "volume6",
    "phys6",
    "smoke6",
    "loss6",
    "permanent6",
    "stress6",
    "needs6",
    "motion6",
    "drops6",
    "hud6",
    "glare6",
    "repair6",
    "life6",
  ];
const pages6 = [
  [
    "biome",
    "region",
    "size",
    "seed5",
    "forest6",
    "hills6",
    "towns6",
    "density6",
  ],
  ["season", "weather", "date6", "hour6", "cycle", "climate", "time6"],
  ["side", "preset", "airPlan", "aerialAI"],
  [
    "control",
    "prepTime",
    "persona",
    "difficulty",
    "economy",
    "intel",
    "slot5",
    "phys6",
  ],
];
const title6 = ["Dünya", "Atmosfer", "Taraflar", "Simülasyon"],
  check6 = (id) => $(id).checked,
  num6 = (id) => +$(id).value;
$("quality").options[0].text = "Orta";
$("quality").options[2].text = "Düşük";
$("quality").add(new Option("Ultra", "Ultra"));
let teamFields = [...document.querySelectorAll("#setup fieldset")];
function config6(ids = controls6) {
  return Object.fromEntries(
    ids.map((id) => [id, $(id).type === "checkbox" ? check6(id) : $(id).value]),
  );
}
function apply6(d) {
  for (let id of [...controls6, ...prefs6])
    if (d?.[id] != null)
      $(id)[$(id).type === "checkbox" ? "checked" : "value"] = d[id];
}
const read6 = (k) => {
  try {
    return JSON.parse(localStorage.getItem(k)??localStorage.getItem(k.replace(/^IS9slot/,"IS8slot").replace(/^iron9auto$/,"iron8auto")));
  } catch {
    return null;
  }
};
if (mobileDevice) {
  document.documentElement.classList.add("touch6");
  $("fps").options[0].text = "Otomatik · 30 FPS";
  if (
    (navigator.deviceMemory || 6) <= 3 ||
    (navigator.hardwareConcurrency || 6) <= 4
  )
    $("quality").selectedIndex = 2;
}
apply6(read6("prefs8"));
apply6(read6("outfit6"));
function last6() {
  return ["iron9auto", "IS9slot0", "IS9slot1", "IS9slot2"]
    .map(read6)
    .filter(Boolean)
    .sort((a, b) => b.when - a.when)[0];
}
function clear6() {
  clearTimeout(tapDelay6);
  clearTimeout(debounce6);
  for (let b of front.querySelectorAll("fieldset,.grid6>label"))
    depot.append(b);
  front.replaceChildren();
  front.hidden = false;
  front.className = "";
  $("ui").hidden = true;
  el6("div", "empt", front).hidden = true;
}
function loading6(txt) {
  clear6();
  front.className = "loading";
  let b = el6("nav", null, front);
  b.innerHTML =
    '<div class="micro tag">OPEN WARFARE　 /　 V9</div><div class="brand">IRON <i>SECTOR</i></div><div class="loadingbar"></div><p id="stage6"></p>';
  $("stage6").textContent = txt;
}
loading6("Modeller ve fizik motoru yükleniyor…");
function sheet6(title, back, preview = false) {
  clear6();
  front.className = preview ? "preview" : demo ? "" : "pausing";
  let h = el6("div", null, front);
  h.className = "sheet";
  btn6(h, "back6", "←　Geri", back).className = "exit";
  el6("h2", null, h, title);
  return h;
}
function grid6(p, ids) {
  let g = el6("div", null, p);
  g.className = "grid6";
  for (let id of ids) g.append($(id).closest("label"));
  return g;
}
function stack6(h, entries) {
  let a = el6("div", null, h);
  a.className = "stack";
  for (let [id, t, cb, k] of entries) btn6(a, id, t, cb, k);
  return a;
}
function foot6(h, t, cb) {
  let d = el6("div", null, h);
  d.className = "foot";
  btn6(d, "next6", t, cb).className = "primary";
  return d;
}
function main6() {
  if (loaded6 && !units.length) {
    $("preset").selectedIndex = 0;
    setup();
  }
  shown6 = "main";
  clear6();
  demo = true;
  editor6 = false;
  frozen = false;
  let n = el6("nav", null, front);
  n.innerHTML =
    '<div class="tag micro">OPEN WARFARE　 /　 V9</div><div class="brand">IRON <i>SECTOR</i></div><div class="sub">SERBEST SİMÜLASYON</div>';
  let d = last6();
  let b = btn6(n, "continue6", "Devam et", () => launch6(d), "play");
  b.disabled = !d;
  let a = btn6(n, "new6", "Yeni dünya", () => new6(false), "plus");
  (d ? b : a).className = "primary";
  btn6(n, "saves6", "Kayıtlı dünyalar", () => saves6(main6), "save");
  btn6(n, "editor6", "Dünya editörü", () => new6(true), "map");
  btn6(n, "catalog8", "Envanter galerisi", gallery8, "person");
  btn6(n, "outfit6", "Birlik özelleştirme", () => outfit6(main6), "person");
  btn6(n, "settings6", "Ayarlar", () => settings6(main6), "settings");
  btn6(
    n,
    "about6",
    "Hakkında",
    () => {
      let h = sheet6("Iron Sector", main6);
      el6("p", null, h, "Open Warfare / V9 · Can Dolu");
      el6(
        "p",
        null,
        h,
        "Tek oyunculu serbest dünya simülasyonu. Yeni dünya ile başla. Hazırlık sırasında her iki taraf için ateş kapalıdır. Oyun görev veya süre zorunluluğu içermez.",
      );
      el6(
        "p",
        null,
        h,
        "Three.js · Rapier · Barlow Condensed · Inter · IBM Plex Mono. Lisanslar oyun dosyalarındadır.",
      );
    },
    "info",
  );
  el6("footer", null, front, "CAN DOLU   /   09.0").className = "micro";
  if (loaded6) {
    demoView6();
    style6();
  }
}
function random6() {
  $("seed5").value = 1 + Math.floor(Math.random() * 999999);
}
function new6(edit) {
  editor6 = edit;
  random6();
  if (!edit) {
    $("place8").selectedIndex = 1 + (num6("seed5") % 12);
    $("place8").dispatchEvent(new Event("change"));
  }
  $("preset").selectedIndex = edit ? 2 : 0;
  $("control").selectedIndex = edit ? 4 : 0;
  wizard6(0);
  preview6();
}
function wizard6(i) {
  shown6 = "wizard";
  step6 = i;
  let h = sheet6(
    (editor6 ? "Editör" : "Yeni dünya") + " / " + title6[i],
    () => (i ? wizard6(i - 1) : main6()),
    true,
  );
  let steps = el6("div", null, h);
  steps.className = "steps";
  title6.forEach((t, j) =>
    btn6(steps, null, t, () => wizard6(j)).classList.toggle("on", i === j),
  );
  grid6(h, pages6[i]);
  wizard8(i, h);
  if (i === 0) {
    btn6(h, "shuffle8", "Rastgele coğrafya", () => {
      random6();
      $("place8").selectedIndex = 1 + (num6("seed5") % (zones8.length - 1));
      $("place8").dispatchEvent(new Event("change", { bubbles: true }));
      preview6();
    });
    btn6(h, "random6", "↻  Yeni dünya kodu", () => {
      random6();
      preview6();
    });
    el6(
      "p",
      null,
      h,
      "Aynı kod ve aynı ayarlar aynı başlangıç dünyasını oluşturur.",
    );
  }
  if (i === 2) {
    for (let f of teamFields) h.append(f);
    formation9(h);
    btn6(h, null, "Görünümü düzenle", () => outfit6(() => wizard6(2)));
  }
  if (i === 3)
    el6(
      "p",
      null,
      h,
      "Hazırım ile mücadele başlar. Bağımsız birlikler kendileri hareket eder. Bekle emri yerlerini korur. Birim adına dokunarak kontrolü devralabilirsin.",
    );
  el6(
    "div",
    "pvStatus",
    h,
    "IS-" + $("seed5").value + " · " + $("size").value,
  ).className = "footnote";
  h.onchange = () => {
    if (i === 0 || i === 1 || i === 2) preview6();
  };
  foot6(h, i === 3 ? "Dünyayı aç　→" : "Devam　→", () =>
    i < 3 ? wizard6(i + 1) : launch6(),
  );
  if (i === 2) {
    span = zoomTarget = 40;
    focus.set(home($i("side")), 0, 0);
  } else if (i < 2) {
    focus.set(0, 0, 0);
    span = zoomTarget = edge * 1.24;
  }
}
function saves6(back) {
  let h = sheet6("Kayıtlı dünyalar", back);
  for (let [i, k] of [
    "iron9auto",
    "IS9slot0",
    "IS9slot1",
    "IS9slot2",
  ].entries()) {
    let d = read6(k);
    let b = btn6(
      h,
      null,
      (i ? "Yuva " + i : "Otomatik") +
        "　" +
        (d
          ? "IS-" +
            d.config.seed5 +
            " · " +
            new Date(d.when).toLocaleString("tr-TR")
          : "Boş"),
      () => launch6(d),
    );
    b.disabled = !d;
    b.style = "width:100%;margin-bottom:9px";
  }
  btn6(h, null, "Dosyadan aç", () => $("file").click());
}
function outfit6(back) {
  let h = sheet6("Birlik özelleştirme", back);
  grid6(h, own6);
  el6(
    "p",
    null,
    h,
    "Tercihler yeni dünyada tüm personele uygulanır. Takım rengini Taraflar ekranında seçebilirsin.",
  );
  foot6(h, "Tasarımı kaydet", () => {
    try {
      localStorage.setItem("outfit6", JSON.stringify(config6(own6)));
    } catch {}
    back();
    if (demo) preview6();
  });
}
function settings6(back, tab = "Ayarlar") {
  let h = sheet6(tab, back);
  grid6(
    h,
    tab === "Ses"
      ? ["volume6"]
      : tab === "Grafikler"
        ? [
            "battery8",
            "showfps8",
            "landscape",
            "quality",
            "fps",
            "profile6",
            "lens",
            "drops6",
            "glare6",
            "motion6",
          ]
        : prefs6,
  );
  if (tab !== "Grafikler") {
    btn6(h, null, "Oyun sesi", () => $("audioBtn").click());
    btn6(h, null, "Telsiz", () => $("rad5").click());
  }
  foot6(h, "Uygula", () => {
    try {
      localStorage.setItem("prefs8", JSON.stringify(config6(prefs6)));
    } catch {}
    style6();
    resize();
    back();
  });
}
function pause6() {
  shown6 = "paused";
  let h = sheet6("Duraklatıldı", resume);
  el6("small", null, h, teamName(current) + " · " + clock(elapsed));
  stack6(h, [
    ["resume6", "Devam et", resume, "play"],
    [
      "save6",
      "Dünyayı kaydet",
      () => {
        let p = sheet6("Kaydet", pause6);
        grid6(p, ["slot5"]);
        foot6(p, "Seçili yuvaya kaydet", () => {
          $("save").click();
          $("saveMsg").textContent = $("saved").textContent;
        });
        el6("p", "saveMsg", p);
      },
      "save",
    ],
    ["load6", "Kayıt yükle", () => saves6(pause6), "map"],
    ["photoMode", "Fotoğraf modu", photo6, "photo"],
    [
      "stats6",
      "Saha istatistikleri",
      () => {
        statsMode = 0;
        refresh5 = 0;
        $("drawer").hidden = false;
        hud5();
        $("drawer").hidden = true;
        el6(
          "pre",
          null,
          sheet6("Saha raporu", pause6),
          $("report5").textContent,
        );
      },
      "feed",
    ],
    [
      "graphics6",
      "Grafik ayarları",
      () => settings6(pause6, "Grafikler"),
      "settings",
    ],
    ["sound6", "Ses ayarları", () => settings6(pause6, "Ses"), "settings"],
    [
      "keys6",
      "Kontroller",
      () =>
        el6(
          "p",
          null,
          sheet6("Kontroller", pause6),
          "Tek parmakla kaydır. Çift dokunarak yaklaş. İki parmağınla sıkıştır, döndür veya eğ. Üç parmak arayüzü gizler. Uzun basış birim emirlerini açar. Bilgisayarda WASD, sağ tuş, tekerlek ve Q/E kullan. M haritayı açar, F serbest bakışa döner. H arayüzü, Esc duraklatmayı değiştirir.",
        ),
      "info",
    ],
    [
      "quit6",
      "Ana menüye dön",
      () => {
        savePersistent();
        location.reload();
      },
      "map",
    ],
  ]);
}
function launch6(d) {
  audioInit();
  shown6 = "loading";
  loading6(d ? "Kayıt açılıyor…" : "Arazi ve yerleşimler hazırlanıyor…");
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      try {
        demo = false;
        atlasMode = false;
        setup(d);
        style6();
        newStart = check6("motion6") || d ? 0 : 2.1;
        if (newStart) {
          prevSpan = span;
          span = zoomTarget = Math.max(90, span * 2.3);
        }
        if (editor6 && !d) openDrawer("worldPanel");
      } catch (e) {
        console.error(e);
        $("stage6").textContent = "Dünya açılamadı. " + e.message;
        btn6(front, null, "Geri", main6);
      }
    }),
  );
}
function demoView6() {
  angle = current ? -1.05 : 0.97;
  tilt = 0.29;
  span = zoomTarget = innerWidth < 700 ? 18 : 14;
  focus.set(home(current) + (current ? 5 : -5), 0, 1);
  let h = units.find((v) => v.team === current && v.heli);
  if (h) h.landed = false;
  for (let u of living(0))
    route(
      u,
      home(current) + (current ? -1 : 1) * (10 + (u.uid % 3) * 2),
      u.uid % 2 ? 2 : -3,
    );
}
function preview6() {
  clearTimeout(debounce6);
  if ($("pvStatus")) $("pvStatus").textContent = "3B arazi hesaplanıyor…";
  debounce6 = setTimeout(
    () => {
      if (!demo) return;
      setup();
      style6();
      $("ui").hidden = true;
      front.hidden = false;
      angle = 0.62;
      tilt = 0.82;
      if (shown6 === "wizard" && step6 < 2) {
        focus.set(-143, 0, -219);
        tilt = 0.54;
        span = zoomTarget = 116;
      } else if (shown6 === "main") demoView6();
      if ($("pvStatus"))
        $("pvStatus").textContent =
          "IS-" +
          worldCode +
          " · " +
          (edge * 2) / 1000 +
          " km · " +
          houses.length +
          " yapı";
    },
    mobileDevice ? 520 : 250,
  );
}
function start6() {
  random6();
  setup();
  loaded6 = true;
  main6();
  style6();
}
function style6() {
  document.body.classList.toggle("still", check6("motion6"));
  filter();
  if (!$i("lens"))
    $("view").style.filter = [
      "none",
      "contrast(1.12) saturate(.89) sepia(.12)",
      "contrast(1.07) saturate(.65)",
      "saturate(.8) brightness(1.1)",
      "contrast(1.24) saturate(.74)",
      "grayscale(1) sepia(1) hue-rotate(65deg) brightness(1.5)",
      "grayscale(1) invert(1) contrast(1.7)",
    ][$i("profile6")];
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.17;
}
let wood6 = 1,
  hill6 = 1,
  outage6 = 0,
  sound6,
  shutter6 = false,
  far6,
  forest6,
  proxies6,
  birds6,
  settlements6 = [],
  randomWorld6,
  clockStart6,
  showTime6,
  arc6,
  lamp6;
function layout6(d) {
  let key = worldCode;
  randomWorld6 = () =>
    (key = (Math.imul(key, 1664525) + 1013904223) >>> 0) / 4294967296;
  let i = $i("biome");
  hill6 =
    num6("hills6") *
    0.021 *
    [1, 2.1, 1.2, 0.45, 1.8, 0.28, 0.42, 0.96, 1.9, 1.24, 0.55][i];
  wood6 =
    (num6("forest6") / 75) *
    [1, 1.15, 0.93, 0.32, 1, 0.44, 0.3, 0.39, 1.24, 0.47, 0.18][i];
  geography8();
  outage6 = d?.outage6 || 0;
  reportTime6 = 0;
  clockStart6 =
    Date.parse($("date6").value + "T" + $("hour6").value) || Date.now();
  settlements6 = [];
  let n = Math.round(
    ((Math.min(25, edge / 70) * num6("towns6")) / 60) *
      ([5, 6].includes(i) ? 1.55 : 1),
  );
  n =
    clamp(Math.floor(num6("townCount8") || 0), 0, 32) ||
    Math.round(n * area8.density);
  for (let j = 0; j < n * 8 && settlements6.length < n; j++) {
    let x = (randomWorld6() - 0.5) * (edge * 2 - 130),
      z =
        (Math.floor(randomWorld6() * (2 * Math.floor((edge - 45) / 200) + 1)) -
          Math.floor((edge - 45) / 200)) *
        200;
    if (
      Math.abs(x) < 105 ||
      (z === -200 && Math.abs(x) < 300) ||
      (area8.sea && z > area8.coast - 35) ||
      (area8.channels === 2 && Math.abs(x - area8.side) < 36) ||
      Math.abs(x) > base - 80 ||
      (z === 200 && Math.abs(x) < 300) ||
      settlements6.some((a) => Math.hypot(a.x - x, a.z - z) < 73)
    )
      continue;
    settlements6.push({ x, z });
  }
}
function settle6() {
  for (let a of settlements6)
    for (let s of [-1, 1])
      for (let t of [-1, 1]) {
        let x = a.x + s * (12 + r() * 6),
          z = a.z + t * (13 + r() * 5);
        building(
          x,
          z,
          $i("biome") === 6 ? 14 : 8 + r() * 3,
          7,
          r() < 0.42 && $i("biome") !== 5 ? 3.5 : 5.8,
        );
      }
}
function land6() {
  skyBuild6();
  let n = Math.min(
      mobileDevice ? [112, 152, 192, 252][mobileTier()] : 360,
      Math.floor(edge * 0.45),
    ),
    geo = new T.PlaneGeometry(edge * 2, edge * 2, n + 80, n + 80).rotateX(
      -PI / 2,
    ),
    p = geo.attributes.position,
    c = new Float32Array(p.count * 3);
  let baseColor = new T.Color(palette7()),
    rock = new T.Color(cold ? 0xe4e6df : 0x8c8573);
  for (let j = 0; j < p.count; j++) {
    let x = extend7(p.getX(j), n),
      z = extend7(p.getZ(j), n),
      y = height7(x, z);
    p.setXYZ(j, x, y - 0.22, z);
    baseColor
      .clone()
      .lerp(rock, clamp(y / 36, 0, 1))
      .multiplyScalar(
        0.89 + randomWorld6() * 0.17 + 0.12 * Math.cos(x * 0.06 + z * 0.022),
      )
      .toArray(c, 3 * j);
  }
  geo.setAttribute("color", new T.BufferAttribute(c, 3));
  geo.computeVertexNormals();
  far6 = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 1 }),
  );
  world.add(far6);
  arc6 = { value: new T.Vector3() };
  far6.material.onBeforeCompile = (s) => {
    s.uniforms.clip6 = arc6;
    s.vertexShader =
      "varying vec2 wx;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nwx=position.xz;",
      );
    s.fragmentShader =
      "varying vec2 wx;uniform vec3 clip6;\n" +
      s.fragmentShader.replace(
        "void main() {",
        "void main() { if(max(abs(wx.x-clip6.x),abs(wx.y-clip6.y))<clip6.z)discard;",
      );
  };
  function inst(g, color, n) {
    let m = new T.InstancedMesh(g, new T.MeshLambertMaterial({ color }), n);
    m.frustumCulled = false;
    world.add(m);
    return m;
  }
  let ob = new T.Object3D();
  function place(m, i, x, y, z, w, h, d, a = 0) {
    ob.position.set(x, y, z);
    ob.rotation.y = a;
    ob.scale.set(w, h, d);
    ob.updateMatrix();
    m.setMatrixAt(i, ob.matrix);
  }
  let k = Math.floor(
    (mobileDevice
      ? [1200, 2200, 3400, 4800][mobileTier()]
      : $i("quality") === 2
        ? 2100
        : 5400) * wood6,
  );
  forest6 = inst(
    new T.PlaneGeometry(1, 1),
    cold ? 0x6c8373 : dry ? 0x676233 : 0x364725,
    k,
  );
  forest6.material.dispose();
  forest6.material = forest[cold ? 3 : 0].g.material.clone();
  forest6.material.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace(
      "#include <project_vertex>",
      `
  vec4 mid=modelViewMatrix*instanceMatrix[3];
  mid.xy+=position.xy*vec2(length(instanceMatrix[0].xyz)*1.39,length(instanceMatrix[1].xyz));
  vec4 mvPosition=mid;
  gl_Position=projectionMatrix*mid;`,
    );
  };
  for (let j = 0; j < k; ) {
    let x = (randomWorld6() * 2 - 1) * edge * 1.34,
      z = (randomWorld6() * 2 - 1) * edge * 1.34;
    for (let t = 0; t < 17 && j < k; t++) {
      let a = x + randomWorld6() * 54 - 27,
        b = z + randomWorld6() * 54 - 27,
        h = 4 + randomWorld6() * 9;
      if (
        exclude7(a, b) ||
        Math.abs(a) < 12 ||
        Math.abs(wrap(b)) < 12 ||
        (area8.sea && b > edge) ||
        inside(a, b, 1) ||
        (Math.abs(Math.abs(a) - base) < 43 && Math.abs(b) < 39)
      )
        continue;
      place(
        forest6,
        j++,
        a,
        height7(a, b) + h * 0.42,
        b,
        h * 0.54,
        h,
        h * 0.54,
        a,
      );
    }
  }
  proxies6 = inst(new T.BoxGeometry(), 0xaca592, houses.length);
  houses.forEach((b, i) =>
    place(proxies6, i, b.x, b.h * 0.5, b.z, b.w, b.h, b.d),
  );
  roofs6 = inst(
    new T.ConeGeometry(0.71, 1, 4).rotateY(PI / 4),
    cold ? 0xbbc2bd : 0x704436,
    houses.length,
  );
  let road = inst(
    new T.BoxGeometry(),
    0x766f63,
    2 * Math.floor(edge / 200) + 1,
  );
  for (let i = 0; i < road.count; i++)
    place(
      road,
      i,
      0,
      -0.075,
      (i - Math.floor(edge / 200)) * 200,
      2 * edge,
      0.11,
      8,
    );
  let lanes = inst(new T.BoxGeometry(), 0x9d885f, settlements6.length * 8);
  settlements6.forEach(({ x, z }, i) => {
    for (let k = 0; k < 8; k++) {
      let a = x + Math.sin(k * 0.6) * 2;
      place(
        lanes,
        i * 8 + k,
        a,
        0.034,
        z - 21 + k * 6,
        4,
        0.05,
        6.6,
        0.19 * Math.cos(k * 0.6),
      );
    }
  });
  birds6 = inst(new T.BoxGeometry(), 0x29291f, 24);
  lamp6 = new T.PointLight(0xffb268, 0, 9);
  world.add(lamp6);
}
function dateSix() {
  return new Date(clockStart6 + elapsed * [120, 1, 1200][$i("time6")] * 1000);
}
function viewSix(dt) {
  if (demo && shown6 === "main" && !check6("motion6")) {
    menuTime += dt;
    angle = (current ? -1.05 : 0.97) + 0.32 * Math.sin(menuTime * 0.114);
    tilt = 0.3 + 0.07 * Math.sin(menuTime * 0.18);
    menu8(dt);
  }
  if (newStart > 0) {
    newStart -= dt;
    zoomTarget =
      prevSpan +
      (Math.max(90, prevSpan * 2.3) - prevSpan) *
        Math.max(0, newStart / 2.1) ** 3;
  }
  if (sound6) sound6.gain.value = num6("volume6") / 100;
  if (!demo) {
    if (!$("news6").hidden) $("news6").textContent = journal.join("\n");
    let d = dateSix();
    $("clock6").textContent =
      d.toLocaleDateString("tr-TR") + " · " + d.toTimeString().slice(0, 5);
    $("feed6").title = journal.slice(0, 4).join("\n");
  }
}
const lodMatrix = new T.Matrix4();
function renderSix(dt) {
  arc6.value.set(tx, tz, landMesh.visible ? 99 : 0);
  roofs6.visible = proxies6.visible = span > 32 || tilt < 0.55;
  forest6.visible = span > 60 || tilt < 0.55;
  if (proxies6.visible)
    houses.forEach((b, i) => {
      if (i >= proxies6.count) return;
      let a = lodMatrix.makeScale(
        b.root.visible ? 0 : b.w,
        b.hp ? b.h : 0.35,
        b.d,
      );
      a.setPosition(b.x, b.hp ? b.h * 0.5 : 0, b.z);
      proxies6.setMatrixAt(i, a);
      a.makeScale(b.root.visible || b.hp < 65 ? 0 : b.w + 1, 2.4, b.d + 1);
      a.setPosition(b.x, b.h + 1.18, b.z);
      roofs6.setMatrixAt(i, a);
    });
  roofs6.instanceMatrix.needsUpdate = true;
  proxies6.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 12; i++) {
    let t = elapsed * 0.16 + i * 0.11;
    for (let s of [-1, 1]) {
      let m = lodMatrix.makeRotationZ(s * 0.6 * Math.sin(9 * elapsed + i));
      m.scale(V(0.46, 0.055, 0.13));
      m.setPosition(
        home(current) + 34 * Math.sin(t) + s * 0.2,
        11 + i * 0.5,
        30 * Math.cos(t) + i,
      );
      birds6.setMatrixAt(i * 2 + (s > 0 ? 1 : 0), m);
    }
  }
  birds6.instanceMatrix.needsUpdate = true;
  lamp6.intensity = 0;
  if (check6("glare6") && shots.length) {
    let a = shots.at(-1).a;
    if (Number.isFinite(a.x + a.z)) {
      lamp6.position.set(a.x, 1.5, a.z);
      lamp6.intensity = 14;
    }
  }
  $("rain6").hidden = !(storm && check6("drops6") && !demo);
  for (let u of units)
    if (u.model?.visible && u.profile) {
      let p = u.profile;
      if (u.cig6)
        u.cig6.visible =
          p.smoking && !!u.hp && !u.path.length && !u.aim && check6("smoke6");
      if (u.cig6?.visible) u.joints.ElbowR.rotation.x = -1.85;
      if (p.loss && check6("loss6")) {
        let bone =
          u.joints[
            p.loss === "Bacak" ? "ShinL" : p.loss === "Kol" ? "ArmL" : "ElbowL"
          ];
        if (bone)
          bone.scale.y =
            p.loss === "Parmak" ? 0.95 : p.loss === "El" ? 0.71 : 0.06;
      }
    }
}
const paints6 = new Map();
function dress6(u) {
  let m = u.model,
    j = u.joints;
  m.scale.x *= [1, 0.88, 1.14][$i("body6")];
  m.scale.y *= [1, 0.93, 1.07][$i("tall6")];
  function gear(b, x, y, z, w, h, d, c, i = 0) {
    if (!paints6.has(c))
      paints6.set(c, new T.MeshStandardMaterial({ color: c }));
    let o = new T.Mesh(geos[i], paints6.get(c));
    o.scale.set(w, h, d);
    o.position.set(x, y, z);
    b.add(o);
    return o;
  }
  identity8(u, gear);
  let head = j.Head,
    cap = $i("cap6");
  gear(
    head,
    0,
    0.073,
    0.131,
    0.2,
    0.13,
    0.108,
    [0xad7653, 0xe5b792, 0x6e4930][$i("skin6")],
    4,
  );
  if ($i("face6") !== 1)
    gear(
      head,
      0,
      0.018,
      0.144,
      0.19,
      $i("face6") ? 0.126 : 0.055,
      0.089,
      0x3c322b,
      4,
    );
  if (cap)
    gear(
      head,
      0,
      0.24,
      0,
      0.35,
      0.175,
      0.37,
      cap === 1 ? 0x4c3931 : 0x3a4032,
      4,
    );
  if (cap === 2) gear(head, 0, 0.188, 0.183, 0.29, 0.021, 0.166, 0x454834);
  if (!$i("gear6"))
    gear(j.Spine, 0.19, 0.28, -0.22, 0.14, 0.2, 0.12, 0x414636, 5);
  u.cig6 = gear(head, 0.038, 0.055, 0.225, 0.012, 0.012, 0.099, 0xf3e9d2);
  u.cig6.visible = false;
}
function injury6(u, a, k) {
  let p = u.profile;
  if (u.heavy) return;
  if (check6("stress6")) {
    for (let v of units)
      if (v.profile?.friend === u.call) v.morale = Math.max(0, v.morale - 12);
  }
  if (check6("loss6") && a > 30 && ["Bacak", "Kol"].includes(k) && r() < 0.45) {
    p.loss = k === "Kol" ? pick(["Parmak", "El", "Kol"]) : k;
    p.events.unshift("Kayıp · " + p.loss);
    p.therapy = elapsed + 150;
  }
}
function repairSix(b) {
  if (!b || !b.hp || b.hp >= 100) return false;
  b.hp = Math.min(100, b.hp + 10);
  b.stage = Math.floor((100 - b.hp) / 10);
  let missing = b.panels.filter((a) => !a.visible);
  for (let a of missing.slice(b.stage)) a.visible = true;
  if (b.hp >= 65) b.roof.visible = true;
  return true;
}
function simSix() {
  let year = dateSix().getFullYear();
  for (let u of units) {
    let p = u.profile;
    if (!p || !u.hp) continue;
    if (!check6("loss6") && p.loss && u.joints) {
      for (let j of ["ShinL", "ElbowL", "ArmL"])
        if (u.joints[j]) u.joints[j].scale.y = 1;
    }
    if (!check6("needs6")) u.fatigue = 0;
    if (!check6("stress6")) u.morale = 95;
    if (u.heavy) continue;
    if (p.loss && !check6("permanent6") && elapsed > p.therapy) {
      p.loss = null;
      p.events.unshift("Rehabilitasyon tamam");
      for (let j of ["ShinL", "ElbowL", "ArmL"])
        if (u.joints?.[j]) u.joints[j].scale.y = 1;
    }
    if (!p.friend)
      p.friend = units.find(
        (a) => a.team === u.team && a !== u && !a.heavy && length(a, u) < 10,
      )?.call;
    if (
      p.friend &&
      units.some((a) => a.call === p.friend && a.hp && length(a, u) < 7)
    )
      u.morale = Math.min(100, u.morale + 0.2);
    if (!check6("life6")) p.smoking = false;
    if (check6("life6")) {
      p.year ??= year;
      if (year > p.year) {
        p.age += year - p.year;
        p.year = year;
      }
      if (p.age >= 55 && !p.retired) {
        p.retired = true;
        p.events.unshift("Emekli");
        u.auto = false;
        u.stop = true;
        u.path = [];
        u.yielded = true;
        tell(u.call + " emekliye ayrıldı");
      }
      p.smoking = check6("smoke6") && prep && (elapsed + u.uid * 17) % 68 < 10;
      if (p.smoking) p.activity = "Sigara molası";
      else if (p.activity === "Sigara molası") p.activity = "Dinleniyor";
    }
  }
  if (elapsed >= reportTime6) {
    reportTime6 = elapsed + 18;
    if (check6("repair6") && houses.some(repairSix))
      tell("Hasarlı yapıda onarım sürüyor");
    if (outage6 && elapsed >= outage6) {
      outage6 = 0;
      tell("Elektrik tekrar verildi");
    }
  }
}
function photo6() {
  let was = state === "pause";
  camBefore6 = { was, frozen, atlasMode, span };
  resume();
  atlasMode = false;
  frozen = true;
  inPhoto = true;
  document.body.classList.add("shooting");
  $("photo6").hidden = false;
  setPhoto6();
}
function closePhoto6() {
  if (!inPhoto) return;
  inPhoto = false;
  frozen = camBefore6.frozen;
  atlasMode = camBefore6.atlasMode;
  document.body.classList.remove("shooting");
  $("photo6").hidden = true;
  style6();
  if (camBefore6.was) pause();
}
function setPhoto6() {
  renderer.toneMappingExposure = num6("exp6") / 100;
  $("view").style.filter =
    "contrast(1.06) saturate(.91) blur(" + num6("blur6") + "px)";
}
function capture6() {
  shutter6 = false;
  let v = $("view"),
    w = v.width,
    h = v.height,
    a = [16 / 9, 9 / 16, 1][$i("ratio6")],
    c = document.createElement("canvas");
  c.width = Math.min(w, h * a);
  c.height = Math.min(h, w / a);
  let b = c.getContext("2d");
  b.filter = v.style.filter;
  b.drawImage(v, (c.width - w) / 2, (c.height - h) / 2);
  tiltPhoto9(c,b);
  let link = document.createElement("a");
  link.href = c.toDataURL("image/jpeg", 0.95);
  link.download = "Iron-Sector-" + worldCode + ".jpg";
  link.click();
}
function initUI6() {
  let camBox = $("camera5");
  camBox.append($("cam"), $("home"), $("mid"));
  $("phase").prepend(el6("div", "clock6"));
  for (let k of ["cmd", "world5", "lens5", "pause", "build"]) {
    let a = $(k);
    a.title = k === "pause" ? "Duraklat" : a.textContent;
    a.setAttribute("aria-label", a.title);
    a.innerHTML = ic6(k);
  }
  let feed = el6("div", "brief6", $("ui"));
  feed.className = "panel";
  btn6(
    feed,
    "feed6",
    "Akış",
    () => {
      let b = $("news6");
      b.textContent = journal.join("\n");
      b.hidden = !b.hidden;
    },
    "feed",
  );
  el6("pre", "news6", feed).hidden = true;
  btn6($("more"), "atlas6", "", () => $("wide").click(), "map").setAttribute(
    "aria-label",
    "Harita",
  );
  btn6(camBox, null, "Fotoğraf modu", photo6, "photo");
  let photo = el6("div", "photo6", $("ui"));
  photo.className = "panel";
  photo.hidden = true;
  for (let [id, n, value, min, max] of [
    ["exp6", "Pozlama", 117, 35, 220],
    ["fov6", "Görüş", 36, 18, 88],
    ["blur6", "Bulanıklık", 0, 0, 5],
    ["ratio6", "Kadraj", "16:9|9:16|1:1"],
  ]) {
    let q = setting(id, n, min ? { type: "range", min, max, value } : value);
    photo.append(q.parentNode);
    q.oninput = setPhoto6;
  }
  btn6(photo, null, "JPG kaydet", () => (shutter6 = true));
  btn6(photo, null, "Çık", closePhoto6);
  el6("div", "rain6", document.body).hidden = true;
  let w = $("worldPanel");
  btn6(w, "engine6", "Motor", () => {
    for (let u of squad())
      if (u.heavy) {
        u.profile.engineOff = !u.profile.engineOff;
        tell(u.profile.engineOff ? "Motor kapalı" : "Motor açık");
      }
  });
  btn6(w, "fix6", "Bakım", () => {
    for (let u of squad())
      if (u.heavy && u.hp && stock[u.team].supply >= 20) {
        for (let k in u.parts) u.parts[k] = 100;
        u.hp = u.max;
        stock[u.team].supply -= 20;
        tell("Bakım tamamlandı");
      }
  });
  btn6(w, null, "Kesinti", () => {
    outage6 = elapsed + 90;
    tell("Elektrik kesildi · 90 sn");
  });
  btn6(w, null, "Deprem", () => {
    shake = 2;
    for (let b of houses)
      if (length(b, focus) < 85 && b.hp) damage(b, 34, b.x, b.z);
    tell("Yerel deprem");
  });
  btn6(w, null, "Yapıyı onar", () =>
    tell(
      repairSix(
        houses
          .filter((b) => b.hp && b.hp < 100)
          .sort((a, b) => length(a, focus) - length(b, focus))[0],
      )
        ? "Yapı güçlendirildi"
        : "Onarılabilir yapı yok",
    ),
  );
  btn6(w, null, "Seçimi üsse çek", () => {
    for (let a of squad()) {
      a.stop = a.auto = false;
      route(a, home(a.team), a.uid % 12);
    }
  });
}
initUI6();
const fabric6 = { value: new T.Color(1, 1, 1) };
let horizon6,
  farUnits6,
  stormLight6,
  groups6,
  cloudClock6 = 0;
function skyBuild6() {
  fabric6.value.setRGB(
    ...[
      [1, 1, 1],
      [0.69, 1, 0.66],
      [1.6, 1.43, 1.21],
      [0.27, 0.37, 0.53],
      [2.5, 2.9, 4.2],
    ][$i("kit6")],
  );
  let skyMat = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: {
      tm: { value: 0 },
      sky: { value: new T.Color() },
      dark: { value: 0 },
    },
    vertexShader:
      "varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `
 varying vec3 w;uniform float tm,dark;uniform vec3 sky;
 float hash(vec2 p){return fract(sin(dot(p,vec2(57.6,44.23)))*42568.1);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(w);float e=max(0.,d.y);vec2 p=d.xz/(e+.07)*1.9+vec2(tm*.021,.0);float f=n(p)*.6+n(p*2.2)*.27+n(p*5.)*.13;
 vec3 c=mix(sky,sky*vec3(.19,.46,.8),smoothstep(.0,.68,e));c=mix(c,sky*(1.35-.58*dark),smoothstep(.43-.12*dark,.71,f)*smoothstep(.0,.11,e));gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
  });
  horizon6 = new T.Mesh(new T.SphereGeometry(1, 24, 16), skyMat);
  horizon6.renderOrder = -10;
  world.add(horizon6);
  farUnits6 = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.MeshBasicMaterial(),
    160,
  );
  farUnits6.frustumCulled = false;
  world.add(farUnits6);
  stormLight6 = new T.HemisphereLight(0xe1edff, 0x727ca2, 0);
  world.add(stormLight6);
}
function skyFrame6(dt) {
  if (!horizon6) return;
  let un = horizon6.material.uniforms;
  un.tm.value = elapsed;
  un.sky.value.copy(scene.background);
  un.dark.value = storm ? 1 : 0;
  horizon6.position.copy(cam.position);
  horizon6.scale.setScalar(cam.far * 0.74);
  stormLight6.intensity =
    storm && !check6("motion6") && elapsed % 33 > 32.75 ? 0.8 : 0;
  let n = 0;
  if (span > 80)
    for (let u of units)
      if (
        u.hp &&
        seen(u) &&
        !u.aboard &&
        !u.trip &&
        length(u, focus) > 105 &&
        n < 160
      ) {
        let s = Math.max(u.heavy ? 4 : 1.4, span * 0.004);
        let m = new T.Matrix4().makeScale(s, s, s);
        m.setPosition(u.x, natural(u.x, u.z) + s * 0.6, u.z);
        farUnits6.setMatrixAt(n, m);
        farUnits6.setColorAt(n++, new T.Color(teamColor(u.team)));
      }
  farUnits6.count = n;
  farUnits6.instanceMatrix.needsUpdate = true;
  if (n) farUnits6.instanceColor.needsUpdate = true;
  if (elapsed > cloudClock6 + 0.7 || elapsed < cloudClock6) {
    cloudClock6 = elapsed;
    for (let u of units)
      if (u.hp && length(u, focus) < 28) {
        if (u.heli && !u.landed)
          cloud(
            u.x + Math.sin(elapsed) * 2,
            0.22,
            u.z + Math.cos(elapsed) * 2,
            1.4,
            "dust",
          );
        if (
          u.cig6?.visible ||
          (cold && !u.heavy && u.uid % 3 === Math.floor(elapsed) % 3)
        )
          cloud(u.x, ground(u.x, u.z) + 1.6, u.z, 0.19, "smoke");
      }
  }
}
function table6(b) {
  if (!b?.table || !b.hp) return;
  b.barricade = !b.barricade;
  b.table.rotation.x = b.barricade ? PI / 2 : 0;
  b.table.position.z = b.barricade ? b.d / 2 - 0.37 : 1.22;
}
btn6($("worldPanel"), null, "Masayı çevir", () => {
  let b = squad().find((u) => u.garrison)?.garrison;
  if (!b) return tell("Önce binaya bir ekip yerleştir");
  table6(b);
  tell(b.barricade ? "Masa siper oldu" : "Masa indirildi");
});
btn6($("worldPanel"), null, "Birim çıkar", () => {
  let u = squad()[0];
  if (
    !u ||
    u.aboard ||
    u.evac ||
    u.patient ||
    u.trip ||
    u.wound ||
    units.some((a) => a.aboard === u)
  )
    return tell("Boşta bir birim seç");
  if (!prep) return tell("Birimler hazırlık sırasında çıkarılabilir");
  if (!confirm(u.call + " sahadan çıkarılsın mı?")) return;
  u.root.removeFromParent();
  u.model?.removeFromParent();
  u.lamps?.removeFromParent();
  units = units.filter((a) => a !== u);
  solo = null;
  for (let a of units) if (a.aim === u) a.aim = null;
  tell("Birim sahadan çıkarıldı");
});
