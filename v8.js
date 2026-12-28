"use strict";
for (let [id, name, values] of [
  ["place8", "Harita profili", zones8.map((v) => v[0]).join("|")],
  ["river8", "Nehir", "Bölgeye göre|Kapalı|Tek|İki kol"],
  ["sea8", "Deniz", "Bölgeye göre|Kapalı|Açık"],
  ["water8", "Su oranı %", { type: "range", min: 0, max: 100, value: 50 }],
  [
    "townCount8",
    "Yerleşim hedefi · 0 otomatik",
    { type: "number", min: 0, max: 32, value: 0 },
  ],
  ["infra8", "Altyapı", "Bölgeye göre|Gelişmiş|Kırsal|Harabe"],
  ["country80", "Birinci ülke", nations8.map((v) => v.name).join("|")],
  ["country81", "İkinci ülke", nations8.map((v) => v.name).join("|")],
  ["mix8", "Envanter", "Döneme göre yerli|Serbest ve ithal"],
  ["era8", "Dönem", eras8.join("|")],
  ["credit8", "Sınırsız kaynak", { type: "checkbox" }],
  ["battery8", "Pil tasarrufu · 24 FPS", { type: "checkbox" }],
  ["showfps8", "FPS göstergesi", { type: "checkbox" }],
  ["haptic8", "Dokunma titreşimi", { type: "checkbox", checked: true }],
])
  setting(id, name, values);
$("country81").selectedIndex = 1;
$("era8").selectedIndex = 3;
$("size").add(new Option("20 × 20 km · geniş"));
$("fps").add(new Option("45 FPS"));
pages6[0].unshift("place8");
pages6[0].push("river8", "sea8", "water8", "townCount8", "infra8");
pages6[2].unshift("country80", "country81", "mix8", "era8", "credit8");
prefs6.push("battery8", "showfps8", "haptic8");
apply6(read6("prefs8"));
$("place8").addEventListener("change", () => {
  let i = $i("place8"),
    z = zones8[i];
  $("region").selectedIndex = 0;
  $("biome").selectedIndex = z[1];
  $("river8").selectedIndex = $("sea8").selectedIndex = 0;
  $("water8").value = 50;
  $("season").selectedIndex =
    z[7] === "snow"
      ? 3
      : z[7] === "tea"
        ? 1
        : ["resort", "grain", "field", "palm", "port"].includes(z[7])
          ? 2
          : 0;
  $("weather").selectedIndex = z[7] === "tea" ? 1 : 0;
  $("density6").selectedIndex = z[7] === "ruin" ? 1 : 0;
});
for (let t of [0, 1]) {
  let update = () => {
    $("name" + t).value = nation8(t).name;
  };
  $("country8" + t).addEventListener("change", update);
  update();
}
function wizard8(i, h) {
  if (i === 0) {
    let desc = el6(
      "p",
      null,
      h,
      "Bölgeye göre arazi • Kıyı ve su kollarını bağımsız seçebilirsin. 20 km sahalarda dış kesimler seyrektir.",
    );
    desc.className = "hint8";
  }
  if (i === 2)
    el6(
      "p",
      null,
      h,
      "Dönemler oyun içi sınıflandırmadır. Serbest envanter, tüm dönemleri ve ithalatı açar.",
    ).className = "hint8";
}
let turn8 = el6("div", "turn8", document.body);
turn8.innerHTML =
  "<div><b>IRON <i>SECTOR</i></b><em></em><strong>Telefonunu yatay çevir</strong><small>Ekran yönü kilidini kapatıp cihazını döndür.</small></div>";
let portrait8 = matchMedia("(orientation: portrait)");
portrait8.addEventListener("change", () => {
  if (portrait8.matches && mobileDevice && !demo && state === "play") pause();
});
let panel8 = el6("section", "factoryPanel8", $("drawer"));
panel8.hidden = true;
el6("h3", null, panel8, "Üretim ve sevkiyat");
el6("p", "funds8", panel8);
let origin8 = el6("select", "origin8", panel8);
for (let n of nations8) origin8.add(new Option(n.name));
origin8.onchange = refreshFactory8;
el6("select", "modelPicker8", panel8).onchange = price8;
btn6(panel8, "buy8", "Üret", () => {
  let a = all8.find((v) => v.title === $("modelPicker8").value);
  if (a) order8(a);
});
el6("p", "pending8", panel8);
btn6(panel8, "parade8", "Geçit düzeni", () => {
  let t = 0,
    s = current ? -1 : 1;
  for (let u of living(5, current).filter(
    (v) => !v.garrison && !v.aboard && !v.heli,
  )) {
    let i = t++;
    u.auto = false;
    u.stop = false;
    route(
      u,
      home(current) + s * (52 + Math.floor(i / 2) * 5),
      (i % 2 ? 1 : -1) * 1.83,
    );
  }
  setView(0);
  focus.set(home(current) + s * 51, 0, 0);
  span = zoomTarget = 43;
  tilt = 0.29;
  $("drawer").hidden = true;
  tell("Geçit düzeni • " + t + " birim");
});
btn6(panel8, null, "Atölyeyi göster", () => {
  setView(0);
  focus.set(home(current), 0, 19);
  span = zoomTarget = 21;
  $("drawer").hidden = true;
});
btn6(panel8, "track8", "Hava ve deniz teslimatlarını izle", () => {
  let a = [...patrol8, ...craft8].filter((v) => v.type !== "Vapur");
  if (!a.length) return tell("Henüz teslimat yok");
  setView(0);
  follow8 = a[trackIndex8++ % a.length];
  lens8 = "tracking";
  tilt = 0.37;
  span = zoomTarget = follow8.k ? 22 : 52;
  $("drawer").hidden = true;
});
let industrial8 = btn6($("tools"), "industrial8", "", factory8);
industrial8.setAttribute("aria-label", "Üretim ve sevkiyat");
industrial8.title = "Üretim ve sevkiyat";
industrial8.innerHTML =
  '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 21V4h4v9l7-5v5l7-5v13z M7 17h2m2 0h2m2 0h2"/></svg>';
$("tools").insertBefore(industrial8, $("pause"));
for (let [id, label] of [
  ["shoulder", "Omuz kamerası"],
  ["door", "Helikopter kapısı"],
  ["report", "Saha muhabiri"],
  ["free", "Serbest uçuş"],
])
  btn6($("camera5"), id + "8", label, () => chooseLens8(id));
btn6($("camera5"), "full8", "Tam ekran", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else {
      await document.documentElement.requestFullscreen();
      await screen.orientation.lock?.("landscape").catch(() => {});
    }
  } catch {
    tell("Tam ekran desteklenmiyor. Ana ekrana eklemeyi deneyin.");
  }
});
let atlasBtn8 = btn6($("worldPanel"), "points8", "Bölgelere git", () => {
  let d = $("locations8");
  d.hidden = !d.hidden;
  d.replaceChildren();
  for (let m of markers8)
    btn6(d, null, m.name, () => {
      setView(0);
      if (under) layer(false);
      focus.set(m.x, 0, m.z);
      span = zoomTarget = 74;
      tilt = 0.68;
      $("drawer").hidden = true;
    });
});
let places8 = el6("div", "locations8", $("worldPanel"));
places8.hidden = true;
let cut8 = el6("select", "cut8", $("worldPanel"));
for (let s of ["Metro", "Otopark", "Bodrum", "Kanalizasyon", "Mağara", "Maden"])
  cut8.add(new Option(s));
let enter8 = btn6($("worldPanel"), "enter8", "Örnek kesiti aç", () =>
  subview8($i("cut8")),
);
$("worldPanel").prepend(atlasBtn8, places8, cut8, enter8);
btn6($("ui"), "scene8", "Yüzeye dön", () => {
  subview8(0);
  $("scene8").hidden = true;
  focus.set(0, 0, 0);
}).hidden = true;
let quick8 = btn6($("ui"), "quick8", "", () => {
  let u = squad()[0];
  if (!u) return;
  if (u.heli) chooseLens8("door");
  else if (u.car) setView(3);
  else chooseLens8("shoulder");
});
quick8.hidden = true;
let metric8 = el6("div", "metrics8", $("ui")),
  last8 = performance.now(),
  next8 = 0;
document.addEventListener(
  "pointerdown",
  (e) => {
    last8 = performance.now();
    if (e.target.closest("button") && check6("haptic8"))
      navigator.vibrate?.(10);
  },
  { passive: true },
);
function hud8() {
  if (demo) return;
  let now = performance.now();
  sample8++;
  if (now - stamp8 > 850) {
    fps8 = Math.round((sample8 * 1000) / (now - stamp8));
    sample8 = 0;
    stamp8 = now;
  }
  if (now < next8) return;
  next8 = now + 220;
  let dir = ((Math.round((-angle * 180) / PI) % 360) + 360) % 360;
  metric8.textContent = [
    check6("showfps8") ? fps8 + " FPS" : "",
    ["K", "KD", "D", "GD", "G", "GB", "B", "KB"][Math.round(dir / 45) % 8] +
      " " +
      dir +
      "°",
    storm ? (cold ? "Kar" : "Yağış") : night5 ? "Gece" : "Açık",
  ]
    .filter(Boolean)
    .join("   ");
  let a = squad()[0];
  quick8.hidden =
    !a ||
    !selected6 ||
    under ||
    !!airFocus() ||
    !$("drawer").hidden ||
    mapView() ||
    now - last8 > 5500;
  if (a) quick8.textContent = a.heli ? "Kapı" : a.car ? "Takip" : "Omuz";
  if (!$("drawer").hidden && !panel8.hidden) refreshFactory8();
  if (
    now - last8 > 7600 &&
    !$("drawer").hidden &&
    !$("drawer").matches(":focus-within,:hover")
  )
    $("drawer").hidden = true;
}
let follow8 = null,
  trackIndex8 = 0;
let return8 = btn6($("ui"), "return8", "Serbest kameraya dön", () => {
  setView(0);
  follow8 = null;
  return8.hidden = true;
});
return8.hidden = true;
menuSeed8 = Math.floor(Math.random() * 3);
const installed8 = true;
let use8 = btn6(
  $("worldPanel"),
  "use8",
  "Geçit kur / geçidi kullan",
  usePassage8,
);
enter8.after(use8);
$("scene8").onclick = () => {
  if (sub8) subview8(0);
  else layer(false);
  $("scene8").hidden = true;
};
