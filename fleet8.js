"use strict";
// Fictional era bands for sandbox balancing, not dates of real service.
const nations8 = [
  [
    "Türkiye",
    "TR",
    0x595e39,
    "Efe Ali Can Mert Arda İlker Yiğit Cem",
    "ALTAY:4:3,KİRPİ:2:2,COBRA II:2:2,COBRA II Ambulans:6:2,PARS:2:2,ATAK:3:2,GÖKBEY:3:3,Bayraktar TB2:11:2,AKINCI:11:3,ANKA:11:2,KAAN:12:4,HÜRJET:12:4,HÜRKUŞ:12:3,BARKAN:8:3,MİLGEM:13:2,TCG Anadolu:13:3,MPT-76:0:2,MPT-55:0:2",
  ],
  [
    "ABD",
    "US",
    0x938259,
    "Jack Eric Sam Alan Tom John Ben Paul",
    "Abrams:4,Bradley:2,Apache:3,F-35:12:2",
  ],
  [
    "Rusya",
    "RU",
    0x555e47,
    "İvan Boris Pavel Aleksey Yuri Viktor Oleg Lev",
    "T-90:4,BMP-3:2,Ka-52:3:2,Su-57:12:3",
  ],
  [
    "Almanya",
    "DE",
    0x43533d,
    "Felix Klaus Emil Finn Erik Hans Otto Paul",
    "Leopard 2:4,Puma:2:2,Boxer:2:1",
  ],
  [
    "Fransa",
    "FR",
    0x716748,
    "Marc Louis Hugo Paul Henri Jean Lucas Luc",
    "Leclerc:4,Rafale:12:1",
  ],
  [
    "Birleşik Krallık",
    "GB",
    0x414d42,
    "James George William Liam Henry Noah Oliver Jack",
    "Challenger 2:4,Warrior:2",
  ],
  [
    "Çin",
    "CN",
    0x52633f,
    "Li Chen Zhao Wei Zhang Wu Lin Tao",
    "Type 99:4:1,J-20:12:2",
  ],
  [
    "Güney Kore",
    "KR",
    0x4c5c53,
    "Min Kim Han Park Lee Kang Jin Yun",
    "K2:4:2,K21:2:1,KF-21:12:4",
  ],
  [
    "İtalya",
    "IT",
    0x6c6e43,
    "Marco Dante Luca Enzo Carlo Fabio Leo Bruno",
    "Ariete:4,Centauro:2",
  ],
  [
    "Japonya",
    "JP",
    0x4d5a48,
    "Ren Yuto Ken Riku Haru Akira Hiro Sora",
    "Type 10:4:2,Type 16:2:2",
  ],
].map(([name, code, color, names, list], id) => ({
  id,
  name,
  code,
  color,
  names: names.split(" "),
  items: list.split(",").map((s, i) => {
    let [title, k, e] = s.split(":");
    return { title, k: +k, e: +e || 0, id, i };
  }),
}));
let all8 = nations8.flatMap((n) => n.items),
  classes8 = [
    "Piyade",
    "Sıhhiye",
    "Zırhlı",
    "Helikopter",
    "Tank",
    "Personel",
    "Ambulans",
    "Kamyon",
    "Hafif araç",
    "Çekici",
    "İş makinesi",
    "İHA",
    "Uçak",
    "Gemi",
  ],
  eras8 = ["1990", "2000", "2010", "Günümüz", "Yakın gelecek"],
  galleryState8,
  parade8 = 0,
  seaList8 = [],
  patrol8 = [],
  hangar8;
const nation8 = (t) => nations8[$i("country8" + t)] || nations8[0],
  eligible8 = (a) => $i("mix8") || a.e <= $i("era8");
function assign8(u) {
  let n = u.origin8 != null ? nations8[u.origin8] : nation8(u.team);
  u.origin8 = n.id;
  let list = n.items.filter((a) => a.k === u.kind && eligible8(a));
  u.model8 = u.model8 || list[u.uid % list.length]?.title || classes8[u.kind];
  u.call = u.heavy
    ? u.model8 + " " + u.uid
    : (u.kind === 1 ? "Sıh. " : u.uid % 6 === 1 ? "Çvş. " : "Er ") +
      n.names[(u.uid + worldCode) % 8] +
      " " +
      u.uid;
  u.c = n.color;
}
function fit8(u) {
  let n = nations8[u.origin8],
    body = u.body;
  if (u.heli) {
    part(body, 0, 1.1, -2.15, 1.23, 0.19, 0.17, n.color);
    return;
  }
  if (!u.car) return;
  for (let s of [-1, 1]) {
    part(body, s * 1.12, 1.29, -1.4, 0.12, 0.46, 0.62, n.color, 5);
    part(
      body,
      s * 1.19,
      1.42,
      -1.35,
      0.025,
      0.1,
      0.45,
      u.team ? 0xf3ae87 : 0xb8efef,
    );
    if (u.kind === 2)
      for (let j = -1; j <= 1; j++)
        part(
          body,
          s * 1.34,
          1.23,
          j * 0.95,
          0.14,
          0.65,
          0.86,
          n.color,
          5,
        ).rotation.z = -s * 0.17;
    if (u.tank)
      for (let j = -3; j <= 3; j++)
        part(body, s * 1.63, 0.97, j * 0.78, 0.24, 0.4, 0.7, n.color, 5);
  }
  if (u.model8 === "BARKAN") body.scale.set(0.61, 0.62, 0.61);
  if (u.model8 === "PARS") body.scale.z *= 1.1;
}
function identity8(u, gear) {
  let j = u.joints,
    n = nations8[u.origin8];
  u.model.scale.x *= 0.94 + 0.02 * (u.uid % 7);
  gear(j.Spine, 0, 0.26, -0.26, 0.39, 0.37, 0.16, n.color, 5);
  gear(j.Head, 0, 0.18, -0.016, 0.27, 0.155, 0.3, n.color, 4);
  for (let s of [-1, 1]) {
    gear(j.Head, 0.116 * s, 0.06, 0, 0.044, 0.088, 0.055, 0x936b54, 4);
    if ($i("face6") === 1)
      gear(j.Head, 0.047 * s, 0.092, 0.176, 0.021, 0.013, 0.01, 0x25211c, 4);
  }
  gear(j.Head, 0, 0.053, 0.179, 0.038, 0.054, 0.028, 0xbd8763, 4);
  gear(
    j.Spine,
    0.227,
    0.36,
    0.03,
    0.032,
    0.077,
    0.126,
    u.team ? 0xb05937 : 0x92bdbe,
  );
}
function flag8(x, y, z, t) {
  let n = nation8(t),
    g = board8(x + 1.5, y, z, n.code, 3, 0, "#223342");
  let tx = g.material.map,
    c = tx.image,
    p = c.getContext("2d"),
    fill = (s, x, y, w, h) => {
      p.fillStyle = s;
      p.fillRect(x, y, w, h);
    },
    circle = (s, x, y, r) => {
      p.fillStyle = s;
      p.beginPath();
      p.arc(x, y, r, 0, 2 * PI);
      p.fill();
    };
  fill("#fff", 0, 0, 512, 112);
  let red = "#c52438",
    blue = "#1d4276";
  if (!n.id) {
    fill(red, 0, 0, 512, 112);
    circle("white", 195, 56, 39);
    circle(red, 214, 56, 31);
    p.fillStyle = "white";
    p.font = "58px sans-serif";
    p.fillText("★", 293, 76);
  } else if (n.id === 1) {
    for (let i = 0; i < 13; i += 2) fill(red, 0, i * 8.6, 512, 8.7);
    fill(blue, 0, 0, 207, 60);
    for (let j = 0; j < 5; j++)
      for (let i = 0; i < 10; i++) circle("white", 10 + 20 * i, 6 + 12 * j, 2);
  } else if (n.id === 9) circle(red, 256, 56, 37);
  else if (n.id === 6) {
    fill(red, 0, 0, 512, 112);
    p.fillStyle = "#f9db4e";
    p.fillText("★", 70, 57);
    for (let i = 0; i < 4; i++) circle("#f9db4e", 113, 13 + i * 15, 4);
  } else if (n.id === 7) {
    circle(red, 256, 54, 38);
    circle(blue, 256, 68, 26);
    for (let s of [-1, 1])
      for (let d of [-1, 1])
        for (let k = 0; k < 3; k++)
          fill("black", 256 + s * 107 - 23, 51 + d * 31 + k * 5, 46, 3);
  } else if (n.id === 5) {
    fill(blue, 0, 0, 512, 112);
    for (let s of [-1, 1]) {
      p.beginPath();
      p.moveTo(0, 56 + 56 * s);
      p.lineTo(512, 56 - 56 * s);
      p.lineWidth = 12;
      p.strokeStyle = "white";
      p.stroke();
    }
    fill(red, 222, 0, 68, 112);
    fill(red, 0, 46, 512, 20);
  } else if ([4, 8].includes(n.id)) {
    fill(n.id === 4 ? blue : "#18734e", 0, 0, 171, 112);
    fill(red, 341, 0, 171, 112);
  } else
    (n.id === 2 ? ["#fff", blue, red] : ["#191919", red, "#fdce52"]).forEach(
      (s, i) => fill(s, 0, 37.34 * i, 512, 38),
    );
  g.geometry.dispose();
  g.geometry = new T.PlaneGeometry(3, 1.85, 14, 3);
  tx.needsUpdate = true;
  flags8.push(g);
}
function miniature8(a) {
  let g = new T.Group(),
    c = nations8[a.id].color,
    k = a.k,
    ink = 0x202a30,
    glass = 0x304e5c;
  let b = (...args) => part(g, ...args),
    v = a.i % 3;
  if (k === 13) {
    b(0, 0.5, 0, 4, 1.2, 15, 0x5c7077, 5);
    b(0, 1.2, 0, 4.5, 0.22, 15, 0xb9c3bb);
    b(1, 2, -2, 1.65, 1.84, 4, 0x7d888a);
    b(1, 3.3, -2, 0.16, 3, 0.15, ink);
    b(1, 2.6, -0.1, 1.72, 0.38, 0.3, glass);
    return g;
  }
  if (k === 11 || k === 12 || k === 3) {
    b(0, 1, 0, k === 11 ? 0.7 : 1.55, 1.5, 8, c, 4);
    b(0, 1.57, 1.42, 1.16, 1.1, 2.8, glass, 4);
    for (let s of [-1, 1]) {
      let w = b(s * 2.3, 1, -0.35, 4.76, 0.19, k === 11 ? 0.76 : 2, c, 5);
      w.rotation.y = s * (k === 11 ? 0.08 : 0.5);
      let tail = b(s * 0.55, 1.63, -2.89, 0.16, 1.66, 1.3, c, 5);
      tail.rotation.z = -s * 0.49;
      b(s * 3.8, 1.11, -0.85, 0.16, 0.03, 0.77, 0xe2caaa);
      b(s * 0.55, 0.21, 0, 0.4, 0.17, 0.4, ink, 3).rotation.z = PI / 2;
    }
    if (k === 3) {
      b(0, 2, 0, 0.2, 1.8, 0.2, ink);
      for (let j = 0; j < 3; j++)
        b(0, 2.82, 0, 11, 0.08, 0.24, ink).rotation.y = (j * PI) / 3;
    }
    return g;
  }
  if (!k) {
    b(0, 1, 0, 0.34, 0.27, 2, ink, 5);
    b(0, 1, 1.46, 0.11, 0.11, 1.3, ink, 3).rotation.x = PI / 2;
    b(0, 0.73, 0.12, 0.29, 0.57, 0.37, c, 5);
    b(0, 1.25, 0, 0.16, 0.22, 0.49, ink, 5);
    b(0, 1, -1.34, 0.24, 0.42, 0.88, c, 5);
    return g;
  }
  let tank = k === 4;
  b(0, 0.98, 0, 2.52, 1.05, 5.4, c, 5);
  b(0, 1.51, -0.55, 2.3, tank ? 0.65 : 1.6, 3.7, c, 5);
  if (tank) {
    b(0, 1.97, 0, 2.26, 0.84, 2.43, c, 5);
    b(0, 1.99, 2.82, 0.2, 4, 0.2, ink, 3).rotation.x = PI / 2;
    b(0, 2.47, 0, 1.15, 0.23, 1.15, c, 3);
  } else {
    b(0, 1.97, 1.31, 1.94, 0.51, 0.11, glass);
    b(0, 1.33, 1.97, 2.16, 0.36, 1.36, c, 5);
  }
  for (let s of [-1, 1]) {
    if (tank) b(s * 1.22, 0.61, 0, 0.63, 1.08, 5.55, ink, 5);
    let count = tank ? 7 : v === 2 ? 4 : 2;
    for (let i = 0; i < count; i++) {
      let z = -2.05 + (i * 4.1) / (count - 1);
      for (let j = 0; j < 2; j++)
        b(
          s * (1.29 + j * 0.18),
          0.56,
          z,
          (tank ? 0.68 : 1.09) / (j + 1),
          0.42,
          (tank ? 0.68 : 1.09) / (j + 1),
          j ? c : ink,
          3,
        ).rotation.z = PI / 2;
    }
    for (let i = 0; i < 4; i++)
      b(
        s * 1.18,
        tank ? 1.36 : 1.96,
        0.75 - i * 0.84,
        0.1,
        0.4,
        0.64,
        tank ? 0x555745 : glass,
      );
    b(s * 0.84, 1, 2.73, 0.35, 0.16, 0.11, 0xf4dcaa);
  }
  return g;
}
function gallery8() {
  clear6();
  shown6 = "gallery";
  front.className = "show8";
  let box = el6("div", "stage8", front),
    panel = el6("div", "gallery8", front);
  let back = btn6(panel, "back8", "←  Ana menü", () => {
      galleryState8 = null;
      main6();
    }),
    n = el6("select", null, panel),
    select = el6("select", null, panel),
    info = el6("div", null, panel);
  for (let v of nations8) n.add(new Option(v.name));
  n.selectedIndex = nation8(0).id;
  let s = new T.Scene(),
    c = new T.PerspectiveCamera(34, innerWidth / innerHeight, 0.04, 200);
  s.background = new T.Color(0x17262c);
  s.fog = new T.Fog(0x17262c, 18, 65);
  s.add(new T.HemisphereLight(0xeef6ff, 0xffdfbc, 1.68));
  let light = new T.DirectionalLight(0xfff5df, 3.4);
  light.position.set(5, 7, 4);
  s.add(light);
  part(s, 0, -0.14, 0, 55, 0.22, 55, 0x253539);
  for (let i = -18; i <= 18; i += 2) {
    part(s, i, -0.024, 0, 0.015, 0.01, 42, 0x536469);
    part(s, 0, -0.024, i, 42, 0.01, 0.015, 0x536469);
  }
  let a = (galleryState8 = {
    s,
    c,
    angle: 0.71,
    pitch: 0.39,
    scale: 1,
    auto: true,
  });
  function pick() {
    let v = nations8[n.selectedIndex].items[select.selectedIndex];
    if (a.g) s.remove(a.g);
    a.g = exhibit8(v);
    s.add(a.g);
    a.range =
      v.k === 13
        ? 26
        : v.k === 0
          ? 7
          : v.k === 3
            ? 22
            : v.k >= 11
              ? 17
              : v.k === 4
                ? 16
                : 13;
    a.scale = 1;
    info.textContent =
      classes8[v.k] +
      " · " +
      eras8[v.e] +
      (v.e === 4 ? " · Konsept" : "") +
      " / Temsili model";
  }
  function change() {
    select.replaceChildren();
    for (let v of nations8[n.selectedIndex].items)
      select.add(new Option(v.title));
    pick();
  }
  change();
  n.onchange = change;
  select.onchange = pick;
  btn6(panel, "spin8", "Döndür / durdur", () => (a.auto = !a.auto));
  btn6(
    panel,
    null,
    "Yaklaş +",
    () => (a.scale = Math.max(0.54, a.scale * 0.83)),
  );
  btn6(
    panel,
    null,
    "Uzaklaş −",
    () => (a.scale = Math.min(1.8, a.scale * 1.2)),
  );
  box.onpointerdown = (e) => {
    a.auto = false;
    box.setPointerCapture(e.pointerId);
    a.down = true;
  };
  box.onpointermove = (e) => {
    if (a.down) {
      a.angle += e.movementX * 0.01;
      a.pitch = clamp(a.pitch + e.movementY * 0.01, 0.06, 1.5);
    }
  };
  box.onlostpointercapture = () => (a.down = false);
  box.onwheel = (e) => (a.scale = clamp(a.scale + e.deltaY * 0.001, 0.54, 1.8));
}
function drawGallery8() {
  let { c, s, range, scale, pitch, g } = galleryState8;
  if (galleryState8.auto) galleryState8.angle += 0.004;
  g.rotation.y = galleryState8.angle;
  c.aspect = innerWidth / innerHeight;
  c.setViewOffset(
    innerWidth,
    innerHeight,
    -Math.min(innerWidth * 0.17, 135),
    0,
    innerWidth,
    innerHeight,
  );
  let d = range * scale;
  c.position.set(0, 1 + d * Math.sin(pitch), d * Math.cos(pitch));
  c.lookAt(0, 1, 0);
  c.updateProjectionMatrix();
  renderer.render(s, c);
}
function order8(a) {
  let t = current,
    s = stock[t],
    imp = a.id !== nation8(t).id,
    cost =
      [150, 120, 380, 660, 540, 60, 280, 280, 180, 300, 420, 550, 800, 1250][
        a.k
      ] * (imp ? 1.5 : 1);
  if (a.k === 13 && !area8.sea)
    return tell("Gemi üretimi için kıyılı harita seç");
  if (!eligible8(a) || (imp && !$i("mix8"))) return tell("Envanter filtresi");
  if (s.money < cost && !check6("credit8")) return tell("Kredi yetersiz");
  if (!sites.some((b) => b.team === t && b.type === 4 && b.hp))
    return tell("Atölye çalışmıyor");
  if (
    units.length +
      patrol8.length +
      seaList8.length +
      queue.reduce((m, v) => m + v.n, 0) >=
    110
  )
    return tell("Birim sınırı");
  if (!check6("credit8")) s.money -= cost;
  queue.push({
    team: t,
    product: a.title,
    origin: a.id,
    kind: a.k,
    time: cost / 30,
    n: 1,
    x: home(t),
    z: 0,
  });
  tell(a.title + " sıraya alındı");
  refreshFactory8();
}
function deliver8(q) {
  let t = q.team,
    x = home(t),
    s = t ? -1 : 1,
    k = q.kind;
  if (k === 13) {
    let a = {
      x: x * 0.72,
      z: area8.coast + 30 + seaList8.length * 10,
      type: q.product,
    };
    seaList8.push(a);
    ship8(a.x, a.z, a.type);
  } else if (k === 12 || k === 11) {
    let a = { team: t, title: q.product, k, time: 0 };
    newPatrol8(a);
  } else {
    let u = spawn(t, k, x + s * 6, 11, undefined, q.product, q.origin);
    u.auto = false;
    route(u, x + 36 * s, 2);
    u.delivery8 = true;
  }
  tell(q.product + " teslim edildi");
}
function newPatrol8(data) {
  let a = { ...data, g: miniature8(all8.find((v) => v.title === data.title)) };
  world.add(a.g);
  patrol8.push(a);
}
function refreshFactory8() {
  let filter = $("origin8"),
    list = $("modelPicker8");
  if (!list) return;
  $("funds8").textContent =
    nation8(current).name +
    " · " +
    (check6("credit8")
      ? "Sınırsız"
      : Math.floor(stock[current].money) + " kredi");
  $("pending8").textContent = !sites.some(
    (b) => b.team === current && b.type === 4 && b.hp,
  )
    ? "Atölye devre dışı • Kuyruk bekliyor"
    : queue
        .filter((q) => q.team === current && q.product)
        .map((q) => q.product + " · " + Math.ceil(q.time) + " sn")
        .join(" / ") || "Üretim hattı boş";
  if (list.options.length && list.dataset.i === filter.value) return;
  list.replaceChildren();
  list.dataset.i = filter.value;
  for (let a of nations8[filter.selectedIndex].items.filter(eligible8))
    list.add(new Option(a.title + " · " + classes8[a.k], a.title));
  $("buy8").disabled = !list.options.length;
  price8();
}
function price8() {
  let a = all8.find((v) => v.title === $("modelPicker8").value);
  if (!a) return ($("buy8").textContent = "Döneme uygun ürün yok");
  let imp = a.id !== nation8(current).id,
    c =
      [150, 120, 380, 660, 540, 60, 280, 280, 180, 300, 420, 550, 800, 1250][
        a.k
      ] * (imp ? 1.5 : 1);
  $("buy8").textContent =
    (imp ? "İthal et" : "Üret") + " · " + c + " / " + Math.ceil(c / 30) + " sn";
}
function factory8() {
  last8 = performance.now();
  openDrawer("factoryPanel8");
  $("drawer").scrollTop = 0;
  $("origin8").selectedIndex = nation8(current).id;
  $("origin8").disabled = !$i("mix8");
  $("modelPicker8").replaceChildren();
  refreshFactory8();
}
function exhibit8(v) {
  if (![2, 3, 4, 6, 8].includes(v.k)) return miniature8(v);
  let oldSeed = seed,
    uid = serial;
  let u = spawn(0, v.k, 0, 0, undefined, v.title, v.id);
  units.pop();
  serial = uid;
  seed = oldSeed;
  u.lamps?.removeFromParent();
  u.root.removeFromParent();
  let g = u.body;
  g.removeFromParent();
  g.rotation.set(0, 0, 0);
  g.position.set(0, 0, 0);
  g.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  return g;
}
