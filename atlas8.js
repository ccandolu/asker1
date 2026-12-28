"use strict";
// Fictional landscapes. Index, relief, canopy, settlement multiplier, water, coast, signature.
const zones8 = [
  ["Özel dünya", 0, 1, 1, 1, 1, 0, "village"],
  ["İstanbul", 5, 0.53, 0.46, 1.6, 1, 1, "sky"],
  ["Ankara", 3, 0.7, 0.37, 1.4, 0, 0, "civic"],
  ["Sakarya Ovası", 0, 0.18, 1.12, 1, 2, 0, "field"],
  ["Konya Ovası", 3, 0.045, 0.17, 0.6, 0, 0, "grain"],
  ["Kapadokya", 7, 1.43, 0.15, 0.69, 0, 0, "cone"],
  ["Erzurum", 9, 1.12, 0.6, 0.65, 0, 0, "snow"],
  ["Trabzon", 8, 1.27, 1.27, 0.9, 1, 1, "tea"],
  ["İzmir", 2, 0.52, 0.57, 1.42, 0, 1, "port"],
  ["Çanakkale", 2, 0.77, 1, 0.75, 1, 1, "fort"],
  ["Şanlıurfa", 7, 0.35, 0.36, 0.84, 0, 0, "stone"],
  ["Bursa", 1, 0.93, 0.84, 1.22, 1, 0, "mill"],
  ["Antalya", 2, 0.96, 1, 1.1, 0, 1, "resort"],
  ["Toroslar", 1, 1.37, 1, 0.5, 0, 0, "peak"],
  ["Karadeniz", 8, 1, 1.31, 0.7, 2, 1, "tea"],
  ["Akdeniz", 2, 1, 0.7, 1, 0, 1, "port"],
  ["Metropol", 5, 0.42, 0.31, 1.75, 0, 0, "sky"],
  ["Orta Doğu", 10, 1, 0.31, 0.7, 0, 0, "oil"],
  ["Doğu Anadolu", 9, 1.24, 0.7, 0.65, 0, 0, "snow"],
  ["Anadolu kırsalı", 3, 0.54, 0.42, 0.76, 0, 0, "grain"],
  ["Takımadalar", 2, 0.7, 1, 0.52, 2, 1, "island"],
  ["Sanayi", 6, 0.4, 0.38, 1.16, 1, 0, "mill"],
  ["Tropikal", 8, 0.66, 1.43, 0.54, 2, 1, "palm"],
  ["Terk edilmiş şehir", 5, 0.54, 0.72, 1.2, 0, 0, "ruin"],
  ["Kanyon", 7, 1.85, 0.17, 0.31, 1, 0, "cone"],
];
let area8 = {},
  markers8 = [],
  tiles8 = new Map(),
  lastTile8 = "",
  signs8 = [],
  craft8 = [],
  flags8 = [],
  ponds8 = [],
  lamps8 = [],
  floor8,
  windmills8 = [];
function geography8() {
  const i = $i("place8"),
    [name, biome, h, f, d, n, sea, kind] = zones8[i];
  hill6 *= h;
  wood6 *= f;
  let water = num6("water8"),
    channels = water
      ? $i("river8")
        ? $i("river8") - 1
        : i
          ? n
          : [3, 7, 10].includes($i("biome")) || $i("region") === 1
            ? 0
            : 1
      : 0;
  area8 = {
    name,
    kind,
    density: d,
    channels,
    sea: !!(
      water && ($i("sea8") ? $i("sea8") === 2 : i ? sea : $i("biome") === 2)
    ),
    snow: kind === "snow",
    water,
    coast: edge * (0.94 - 0.0028 * water),
    side: Math.round(edge * 0.52),
    width: 3 + water * 0.055,
    ruin: kind === "ruin" || $i("infra8") === 3,
  };
  if (kind === "island") area8.coast = edge * 0.64;
  if ($i("infra8") === 2) area8.density *= 0.5;
}
function geoY8(x, z, y) {
  if (area8.sea) y *= 1 - smooth7(area8.coast - 70, area8.coast, z);
  if (area8.channels === 2)
    y *= smooth7(area8.width, area8.width + 22, Math.abs(x - area8.side));
  return y;
}
function extraWet8(x, z) {
  return (
    (area8.sea && z > area8.coast) ||
    (area8.channels === 2 &&
      Math.abs(x - area8.side) < area8.width &&
      Math.abs(wrap(z)) > 4)
  );
}
function channelRoute8(u, x, z, path, leg) {
  if (area8.channels !== 2 || (x - area8.side) * (u.x - area8.side) >= 0)
    return;
  let s = Math.sign(u.x - area8.side),
    b = clamp(Math.round((u.z + z) / 400) * 200, -edge + 10, edge - 10);
  if (u.x < 0 && x > area8.side && path.length === 0) return;
  leg(area8.side + s * 11, b);
  path.push([area8.side - s * 11, b]);
}
function board8(x, y, z, t, w = 6, rot = 0, bg = "#184447", parent = world) {
  let c = document.createElement("canvas");
  c.width = 512;
  c.height = 112;
  let p = c.getContext("2d");
  p.fillStyle = bg;
  p.fillRect(0, 0, 512, 112);
  p.strokeStyle = "#dbe3cc";
  p.lineWidth = 4;
  p.strokeRect(6, 6, 500, 100);
  p.textAlign = "center";
  p.fillStyle = "#fff9db";
  p.font = "bold 52px sans-serif";
  p.fillText(t, 256, 74, 474);
  let tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  let g = new T.Mesh(
    new T.PlaneGeometry(w, w * 0.219),
    new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide }),
  );
  g.position.set(x, y, z);
  g.rotation.y = rot;
  parent.add(g);
  signs8.push(g);
  return g;
}
function beacon8(name, x, z) {
  markers8.push({ name, x, z });
}
function arch8(x, z) {
  let y = natural(x, z);
  for (let side of [-1, 1]) {
    block(x + side * 6, y + 3, z, 2, 6, 16, 0x6e6c63);
    block(x + side * 5, y + 5.6, z, 3, 0.7, 16, 0xb1aa96, 0, 0, -side * 0.45);
  }
  block(x, y + 6.6, z, 14, 1.3, 17, 0x887e68);
  block(x, y + 0.1, z, 10, 0.2, 22, 0x575558);
  for (let i = -6; i <= 6; i += 3)
    block(x, y + 5.94, z + i, 2, 0.14, 0.3, 0xffdc86);
}
function blockDistrict8(x, z, k) {
  const y = natural(x, z),
    put = (a, b, c, w, h, d, color, g = 0) =>
      block(x + a, y + b, z + c, w, h, d, color, 0, 0, 0, g);
  if (k === "cone" || k === "peak") {
    for (let i = -4; i < 5; i++) {
      let h = 12 + Math.sin(i * 2) * 6;
      put(i * 8, h * 0.45, 0, 7, h, 8, 0xc79e76, 1);
      put(i * 8, h * 0.88, 0, 4, 3, 4, 0x735443, 2);
    }
    return;
  }
  if (k === "grain" || k === "tea" || k === "field" || k === "village") {
    for (let j = -4; j <= 4; j++)
      put(
        j * 7,
        0.06,
        0,
        6.8,
        0.11,
        21,
        [0xab8f43, 0x697134, 0x90734c][(j + 6) % 3],
      );
    for (let i of [-1, 1]) {
      put(i * 16, 6, 0, 6, 12, 6, 0xc3b599, 3);
      put(i * 16, 13, 0, 6, 2, 6, 0x75695b, 1);
    }
    put(0, 1, 0, 2.4, 1.4, 4, 0x97542f);
    put(0, 2, -0.7, 2, 1.4, 2, 0x365158);
    for (let i of [-1, 1])
      for (let j of [-1, 1])
        block(
          x + 1.2 * i,
          y + 0.85,
          z + 1.32 * j,
          1.72,
          0.59,
          1.72,
          0x202322,
          0,
          0,
          PI / 2,
          3,
        );
    return;
  }
  if (["mill", "oil", "port"].includes(k)) {
    for (let j = 0; j < 4; j++) {
      put(j * 6 - 12, 6, 0, 5, 12, 5, 0xb1aea4, 3);
      for (let l = 0; l < 4; l++)
        put(
          13 + j * 2,
          4 + l * 5,
          -6,
          1.8,
          6,
          1.8,
          l % 2 ? 0xbd5243 : 0xd9d5c1,
          3,
        );
    }
    put(0, 3, 10, 32, 6, 9, 0x626b6e);
    return;
  }
  if (k === "civic" || k === "stone" || k === "fort") {
    put(0, 1, 0, 42, 2, 19, 0xbfb19a);
    put(0, 6, -3, 34, 9, 11, 0xd4c6a9);
    put(0, 11, 0, 39, 1.5, 16, 0xb2a488);
    for (let j = -8; j <= 8; j++) put(j * 2, 6, 6, 0.9, 9, 0.94, 0xe9dbc3, 3);
    return;
  }
  for (let j = -2; j <= 2; j++) {
    let h =
      (k === "sky" ? 23 : k === "resort" ? 14 : 8) +
      (Math.sin(j * 2 + worldCode) * 0.5 + 0.5) * (k === "sky" ? 25 : 7);
    if (k === "ruin") h *= 0.58;
    let a = j * 14;
    put(
      a,
      h / 2,
      0,
      11,
      h,
      12,
      [0x989381, 0x78868c, 0xc5b8a4, 0x8d908e, 0xab9282][j + 2],
    );
    for (let m = 2; m < h; m += 3)
      for (let s of [-1, 1]) {
        put(a, m, s * 6.05, 9, 1.55, 0.14, 0x304048);
        put(a, m - 0.93, s * 6.26, 11, 0.22, 0.6, 0xc2b59d);
      }
    put(a, h + 0.67, -2, 4, 1.4, 5, 0x736d63);
  }
}
function ship8(x, z, type) {
  let m = group(world, x, 0.36, z),
    big = type !== "Vapur",
    c = big ? 0x596b71 : 0xfff1d8;
  part(m, 0, 0, 0, 6, 2.1, 24, 0x374449, 5);
  part(m, 0, 1, 0, 6.4, 0.35, 24, 0xbbb6a9);
  part(m, 0, 2.3, -2, 5.4, 2.6, 14, c, 5);
  part(m, 0, 4.25, -0.7, 4.5, 1.6, 7, c);
  part(m, 0, 4.43, 2.84, 4.22, 0.65, 0.1, 0x182c38);
  for (let s of [-1, 1]) part(m, s * 2.73, 2.55, -2, 0.1, 0.73, 13, 0x233745);
  part(m, 0, 6, -2, 0.3, 6, 0.3, 0x343939);
  part(m, 0, 8, -2, 3, 0.3, 0.4, 0x999b9a);
  if (type === "TCG Anadolu") {
    part(m, -2, 4, 0, 12, 0.55, 33, 0x545f62);
    part(m, -3, 4.3, 0, 0.2, 0.05, 30, 0xf1e5b3);
  }
  m.rotation.y = PI / 2;
  craft8.push({ m, x, z, type });
  return m;
}
function buildAtlas8() {
  markers8 = [];
  signs8 = [];
  craft8 = [];
  flags8 = [];
  lamps8 = [];
  ponds8 = [];
  windmills8 = [];
  tiles8.clear();
  lastTile8 = "";
  let { kind, sea, coast, channels, side, width } = area8;
  beacon8(area8.name, 0, 0);
  if (channels === 2) {
    block(side, 0.08, 0, width * 2, 0.12, edge * 2, 0x397688);
    for (let z of bridges())
      block(side, 0.16, z, width * 2 + 3, 0.14, 8, 0x7c7870);
  }
  if (sea) {
    block(0, 0.026, (edge + coast) / 2, edge * 2, 0.07, edge - coast, 0x346c80);
    for (let j = 0; j < 6; j++)
      block(80 + j * 13, 0.45, coast + 7, 4, 0.9, 22, 0x83694c);
    beacon8("İskele", 105, coast);
    ship8(5, coast + 37, "Vapur");
    block(159, 8, coast - 5, 5, 16, 5, 0xede2ce, 0, 0, 0, 3);
    block(159, 16, coast - 5, 6, 2, 6, 0xbd5042, 0, 0, 0, 3);
    if (kind === "island")
      for (let j = 0; j < 14; j++)
        block(
          Math.sin(j * 14) * edge * 0.89,
          -3,
          coast + 60 + (j % 4) * 17,
          57,
          13,
          47,
          0x697843,
          0,
          j,
          0,
          4,
        );
  }
  let site =
    kind === "sky"
      ? "Finans merkezi"
      : kind === "grain"
        ? "Tahıl siloları"
        : kind === "cone"
          ? "Kaya vadisi"
          : kind === "civic"
            ? "Meydan"
            : kind === "field"
              ? "Ova çiftliği"
              : "Yeni mahalle";
  blockDistrict8(-143, -219, kind);
  beacon8(site, -143, -219);
  blockDistrict8(
    154,
    -218,
    kind === "sky" ? "port" : kind === "grain" ? "field" : "mill",
  );
  beacon8("Sanayi", 154, -218);
  for (let i of [-1, 1]) {
    let x = home(i > 0 ? 1 : 0);
    beacon8(i > 0 ? "Doğu üssü" : "Batı üssü", x, 0);
    let a = x - i * 39;
    board8(
      a,
      4,
      6,
      area8.name.toLocaleUpperCase("tr-TR") + "   ↑",
      6,
      (-i * PI) / 2,
    );
    for (let t of [-1, 1]) block(a, 0.99, 6 + t * 2.6, 0.16, 5, 0.16, 0x767870);
    let pole = x + i * 21;
    block(pole, 5, 16, 0.17, 10, 0.17, 0x929995, 0, 0, 0, 3);
    flag8(pole, 9, 16, i > 0 ? 1 : 0);
    block(x, 5.98, 29, 21, 0.38, 14, 0x797d77);
    block(x, 3, 35.5, 21, 6, 0.38, 0x3e4647);
    for (let h of [-1, 1]) block(x + h * 10, 3, 29, 0.4, 6, 14, 0x7f8584);
    board8(
      x,
      5.54,
      20.35,
      nation8(i > 0 ? 1 : 0).name.toLocaleUpperCase("tr-TR") + " • ATÖLYE",
      10,
      PI,
    );
    let xx = i * 266;
    arch8(xx, -219);
    beacon8("Alt geçit", xx, -219);
    for (let j = 0; j < 3; j++) {
      let a = i * (126 + j * 47),
        z = 112,
        y = natural(a, z);
      block(a, y + 15, z, 1.6, 30, 1.6, 0xdddcd5, 0, 0, 0, 3);
      let m = group(world, a, y + 30, z + 1.3);
      for (let k = 0; k < 3; k++) {
        let blade = group(m);
        blade.rotation.z = (k * PI * 2) / 3;
        part(blade, 0, 6, 0, 0.76, 12, 0.4, 0xf3ecda, 5);
      }
      windmills8.push(m);
    }
  }
  if (kind === "sky" || kind === "fort") {
    for (let a of [-12, 12])
      for (let b of [-5, 5]) {
        block(a, 12, b, 1, 24, 1.1, 0xc6c5bc);
        block(a, 21, 0, 1, 0.9, 11, 0xc6c5bc);
        for (let t = 1; t <= 8; t++) {
          let x = a + t * Math.sign(a) * 3,
            y = 23 - t * 2.65;
          block(x, y, b, 4, 0.22, 0.24, 0x434952, 0, 0, -Math.sign(a) * 0.72);
          block(x, y / 2, b, 0.09, y, 0.09, 0x676967);
        }
      }
  }
  let topics = [
    "Eczane",
    "Mahalle Fırını",
    "Aile Sağlığı",
    "Çay Bahçesi",
    "Belediye",
    "Okul",
    "Market",
    "Oto Servis",
  ];
  for (let [i, b] of houses.slice(0, 8).entries()) {
    let s = Math.sign(b.z);
    board8(
      b.x,
      2.68,
      b.z - s * (b.d / 2 + 0.27),
      topics[i],
      4.2,
      s > 0 ? PI : 0,
      i === 0 ? "#ae4139" : "#285765",
    );
    for (let t of [-1, 1]) {
      block(b.x + t * 2.2, b.h + 0.49, b.z, 1, 0.8, 1, 0x596e75, 0, 0, 0, 3);
    }
  }
  let x = -90,
    z = -26;
  block(x, 3, z, 12, 6, 13, 0xd0c4ac);
  block(x, 6, z, 11, 9, 11, 0x6d8b84, 0, 0, 0, 4);
  block(x - 7, 8, z, 1.45, 16, 1.45, 0xd2bf9f, 0, 0, 0, 3);
  block(x - 7, 18, z, 1.8, 5, 1.8, 0x477976, 0, 0, 0, 1);
  beacon8("Cami", x, z);
  network8();
  crossroads8();
  flush();
}
function stream8() {
  let x = Math.floor(focus.x / 128),
    z = Math.floor(focus.z / 128),
    q = span < 360 && !under,
    key = q ? x + " " + z : "off";
  if (key === lastTile8) return;
  lastTile8 = key;
  for (let [id, m] of tiles8)
    if (
      !q ||
      Math.abs(m.userData.x - x) > 1 ||
      Math.abs(m.userData.z - z) > 1
    ) {
      world.remove(m);
      m.dispose();
      tiles8.delete(id);
    }
  if (!q) return;
  for (let a = x - 1; a <= x + 1; a++)
    for (let b = z - 1; b <= z + 1; b++) {
      let id = a + "/" + b;
      if (tiles8.has(id)) continue;
      let m = new T.InstancedMesh(geos[0], mat, 96),
        n = 0;
      m.userData = { x: a, z: b };
      let seed = (worldCode ^ Math.imul(a, 213911) ^ Math.imul(b, 63749)) >>> 0;
      let r = () =>
        (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
      for (let j = 0; j < 48; j++) {
        let u = (a + r()) * 128,
          v = (b + r()) * 128,
          h = 0.16 + r() * 0.58;
        if (
          Math.abs(u) > edge ||
          Math.abs(v) > edge ||
          Math.abs(wrap(v)) < 8 ||
          exclude7(u, v) ||
          river(u, v) ||
          inside(u, v, 2)
        )
          continue;
        obj.position.set(u, natural(u, v) + h * 0.15, v);
        obj.rotation.set(0.15, r() * PI, 0.2);
        obj.scale.set(h * 1.5, h * 0.6, h * 0.95);
        obj.updateMatrix();
        m.setMatrixAt(n, obj.matrix);
        m.setColorAt(n++, col.set(j % 3 ? 0x7b7765 : 0x696333));
      }
      m.count = n;
      m.receiveShadow = true;
      world.add(m);
      tiles8.set(id, m);
    }
}
function crossroads8() {
  let { kind, sea, coast, water } = area8;
  // Procedural outskirts and roads at ground level.
  for (let s of [-1, 1]) {
    let a = home(s > 0 ? 1 : 0),
      z = -22;
    for (let j = 0; j < 3; j++) {
      let x = a + s * (42 + j * 15);
      if (Math.abs(x) > edge - 12) continue;
      block(x, 2, z, 12, 4, 11, 0x958c7b);
      block(x, 4.38, z, 12.8, 0.7, 11.8, 0x66695d);
      for (let i = -2; i <= 2; i++)
        block(x + 2 * i, 2, z + 5.57, 1.57, 2.55, 0.12, 0x263d44);
      board8(x, 3.6, z + 5.81, ["Sanayi", "Oto servis", "İstasyon"][j], 6);
      block(x, 0.12, -11, 13, 0.19, 10, 0x787774);
    }
    let f = a + s * 49;
    block(f, 4.06, 11, 14, 0.49, 8, 0xbf4531);
    block(f, 3.75, 11, 13.8, 0.25, 7.9, 0xffefcc);
    for (let t of [-1, 1]) {
      block(f + 4 * t, 2, 11, 0.37, 4, 0.37, 0xdddcca);
      block(f + 4 * t, 1, 10, 1.33, 2, 0.86, 0xb54438);
    }
    for (let j = 0; j < 5; j++)
      block(f - 10 + s * 4 * j, 0.064, 0, 1.92, 0.06, 0.16, 0xeee8d8);
  }
  if (
    kind === "sky" ||
    kind === "civic" ||
    kind === "resort" ||
    kind === "ruin" ||
    $i("infra8") === 1
  ) {
    for (let i = -7; i <= 7; i++) {
      let x = -146 + i * 13,
        z = -182 + 2 * Math.sin(i),
        h = 7 + (1 + Math.sin(i * 3.4 + worldCode)) * 8;
      if (kind === "sky" && i % 3 === 0) h += 17;
      block(x, h / 2, z, 11, h, 10, i % 2 ? 0x958678 : 0x9eafb2);
      block(x, h + 0.34, z, 11.4, 0.68, 10.7, 0x575956);
      for (let j = 2; j < h; j += 3)
        for (let b of [-1, 1]) {
          block(x, j, z + b * 5.09, 9.4, 1.61, 0.18, 0x2d4858);
          for (let k of [-1, 1])
            block(x + k * 3, j, z + b * 5.21, 0.18, 1.68, 0.26, 0xb6b8b0);
        }
    }
    for (let a of [-1, 1])
      block(-145, 0.16, -200 + 5.8 * a, 209, 0.28, 2.75, 0x9b9385);
  }
  if (sea) {
    for (let j = 0; j < 15; j++) {
      let x = j * 9 - 64,
        z = coast - 10;
      block(x, 1.73, z, 7, 3.5, 7, j % 2 ? 0xbdaa90 : 0xb98969);
      block(x, 3.75, z, 8, 0.5, 8, 0x805047);
      for (let s of [-1, 1])
        block(x + s * 1.96, 2, z + 3.52, 1.5, 1.6, 0.14, 0x283b48);
      if (kind === "palm" || kind === "resort" || kind === "port") {
        block(x, 3.4, z + 5, 0.4, 7, 0.44, 0x69513c, 0, 0, 0.07, 3);
        for (let k = 0; k < 6; k++)
          block(
            x - 0.25,
            6.71,
            z + 5,
            0.83,
            0.29,
            5,
            0x546c36,
            0,
            k * 0.53,
            0.17,
            4,
          );
      }
    }
    block(0, 0.061, coast - 19, edge * 1.66, 0.12, 8, 0x696556);
  }
  if (["grain", "field", "tea", "village"].includes(kind)) {
    for (let j = 0; j < 8; j++)
      for (let s of [-1, 1]) {
        let x = s * (127 + j * 21),
          z = 20;
        if (inside(x, z, 14)) continue;
        block(
          x,
          0.036,
          z,
          20,
          0.06,
          20,
          [0x8b854a, 0x847047, 0x9a8950, 0x877951][j % 4],
        );
        for (let t = 0; t < 12; t++)
          block(
            x + 1.6 * t - 9,
            0.1,
            z,
            0.6,
            0.13,
            19,
            kind === "field" ? 0x56713a : 0xbca056,
          );
      }
  }
  // Wind farm, solar array, quarry, depot and road materials.
  for (let k = 0; k < 6; k++)
    for (let j = 0; j < 4; j++) {
      let x = 80 + k * 6,
        z = 208 + j * 4;
      block(x, 0.74, z, 5.32, 0.16, 3.45, 0x233746, -0.25);
      block(x, 0.42, z, 0.21, 0.83, 0.2, 0x736549);
    }
  beacon8("Güneş santrali", 99, 214);
  for (let j = 0; j < 5; j++) {
    let x = -74 - j * 11,
      z = -297,
      y = natural(x, z);
    for (let k = 0; k <= j; k++)
      block(x, y + k * 1.26, z - k * 3.4, 11.1, 2.57, 5, 0x87796a);
  }
  beacon8("Taş ocağı", -96, -295);
  for (let k = 0; k < 23; k++) {
    let x = -98 + k * 9,
      z = 9 + Math.sin(k * 2) * 3;
    if (inside(x, z, 3) || river(x, z)) continue;
    for (let j = -1; j <= 1; j++)
      block(x + j * 1.5, 0.51, z, 0.1, 1.1, 0.12, 0x836d58);
    for (let j of [0.3, 0.82]) block(x, j, z, 4, 0.13, 0.09, 0x78664e);
  }
}
let roads8 = [],
  gate8 = [],
  joints8 = [],
  wire8 = [],
  terrain8 = { value: new T.Vector3() };
function network8() {
  roads8 = [];
  gate8 = [];
  joints8 = [];
  wire8 = [];
  let maxZ = area8.sea ? area8.coast - 19 : edge;
  for (let s of [-1, 1]) {
    let x = home(s > 0 ? 1 : 0),
      g = group(world, x, 0, 20.6);
    for (let i of [-1, 1]) {
      let leaf = part(g, i * 4.25, 2.57, 0, 8.5, 5.1, 0.23, 0x46565b, 5);
      gate8.push({ m: leaf, i, t: s > 0 ? 1 : 0 });
      for (let j = -3; j <= 3; j++)
        part(leaf, 0, j * 0.12, -0.58, 0.94, 0.012, 0.2, 0x2b3435);
      part(leaf, 0, 0.15, -0.632, 0.83, 0.088, 0.3, 0x283138);
    }
    let seed = worldCode * 0.052;
    for (let pass = 0; pass < (edge >= 1700 ? 2 : 1); pass++) {
      let z0 = -edge,
        h = Math.min(2600, Math.ceil((maxZ - z0) / 2.8)),
        list = [];
      let baseline =
        s * (pass ? edge * (pass === 1 ? 0.34 : 0.76) : edge * 0.69);
      for (let i = 0; i <= h; i++) {
        let z = z0 + ((maxZ - z0) * i) / h,
          x =
            baseline +
            Math.sin(z * 0.016 + seed) * 18 +
            Math.sin(z * 0.041 - seed) * 4;
        let y = natural(x, z);
        list.push([x, y, z]);
      }
      roads8.push(list);
      let vertices = [];
      for (let [i, [a, y, z]] of list.entries()) {
        for (let dx of [-5, -4.14, -3.97, -0.093, 0.093, 3.97, 4.14, 5]) {
          vertices.push(a + dx, natural(a + dx, z) + 0.122, z);
        }
      }
      // Use individual strips for asphalt, shoulders and dashed centre paint.
      let p = [],
        idx = [],
        c = [];
      for (let i = 1; i < list.length; i++) {
        let k = i * 8;
        for (let j = 0; j < 7; j++) {
          let color =
            j === 0 || j === 6
              ? 0x967e5d
              : j === 1 || j === 5 || (j === 3 && i % 3 === 0)
                ? 0xd1c49a
                : 0x585854;
          let v = p.length / 3;
          for (let q of [k - 8 + j, k - 7 + j, k + j, k + 1 + j]) {
            p.push(vertices[q * 3], vertices[q * 3 + 1], vertices[q * 3 + 2]);
            col.set(color);
            c.push(col.r, col.g, col.b);
          }
          idx.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
        }
      }
      let geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(p, 3));
      geo.setAttribute("color", new T.Float32BufferAttribute(c, 3));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      let strip = new T.Mesh(
        geo,
        new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true }),
      );
      strip.receiveShadow = true;
      world.add(strip);
      for (let j = 0; j < list.length; j += 12) {
        let [a, y, z] = list[j];
        if (Math.abs(wrap(z)) < 9) continue;
        block(
          a - 5.3,
          natural(a - 5.3, z) + 0.46,
          z,
          0.14,
          0.92,
          0.16,
          0xdfd7bd,
        );
      }
    }
  }
  for (let x = -55; x < 40; x += 15) {
    let line = new T.Line(
      new T.BufferGeometry().setFromPoints(
        Array.from({ length: 15 }, (_, i) =>
          V(x + (i * 15) / 14, 5.9 - 0.59 * Math.sin((i / 14) * PI), -6),
        ),
      ),
      new T.LineBasicMaterial({ color: 0x24262a }),
    );
    wire8.push(line);
    world.add(line);
    block(x, 3, -6, 0.12, 6, 0.12, 0x443933);
  }
  for (let [x, z] of [
    [-123, -166],
    [166, -170],
    [-120, -35],
    [121, 32],
  ]) {
    if (area8.kind === "grain") continue;
    let h = natural(x, z);
    for (let j = 0; j < 6; j++) {
      let a = x + 3.15 * j,
        y = natural(a, z);
      block(a, y + 1.6, z, 0.28, 3.6, 0.26, 0x5d4734, 0, 0, 0, 3);
      block(a, y + 3.6, z, 2.8, 4.25, 2.9, 0x425f31, 0, j, 0.054, 2);
    }
  }
  if (
    area8.kind === "sky" ||
    area8.kind === "resort" ||
    area8.kind === "civic"
  ) {
    for (let j = 0; j < 14; j++) {
      let a = -221 + j * 12,
        z = -172;
      block(a, 0.26, z, 11, 0.42, 4, 0x96958c);
      block(
        a,
        1.04,
        z,
        2.4,
        1.4,
        3.88,
        [0x404f5b, 0x924535, 0xcad0c7][j % 3],
        0,
        0.54,
        0,
        5,
      );
      block(a, 1.62, z, 2, 1.1, 2.69, 0x273640, 0, 0.54, 0, 5);
    }
    for (let a of [-245, -44]) {
      block(a, 0.14, -181, 6, 0.24, 37, 0x51504e);
      block(a, 0.22, -164, 10, 0.38, 10, 0x797359, 0, 0, 0, 3);
      block(a, 0.46, -164, 6, 0.49, 6, 0x616e3b, 0, 0, 0, 3);
    }
    block(-145, 0.14, -164, 201, 0.24, 6, 0x575859);
  }
}
function border8(c, k) {
  c.lineWidth = Math.max(4, 1.3 / k);
  c.strokeStyle = "#c9bc99";
  for (let path of roads8) {
    c.beginPath();
    for (let j = 0; j < path.length; j += 3) {
      let [x, y, z] = path[j];
      if (j) c.lineTo(x, z);
      else c.moveTo(x, z);
    }
    c.stroke();
  }
}
