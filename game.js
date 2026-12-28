"use strict";
const $ = (s) => document.getElementById(s),
  T = THREE,
  PI = Math.PI,
  clamp = (x, a, b) => Math.max(a, Math.min(b, x)),
  V = (...p) => new T.Vector3(...p);
const mobileDevice =
  matchMedia("(pointer: coarse)").matches ||
  (navigator.maxTouchPoints > 0 &&
    Math.min(screen.width, screen.height) <= 1024);
const mobileTier = () => [1, 2, 0, 3][$i("quality")] ?? 1;
let renderer,
  pixelLimit = 1,
  mobileSamples = 0,
  mobileMillis = 0,
  mobileStable = 0;
function targetFPS() {
  if ($("battery8")?.checked) return 24;
  if ($i("fps") === 3) return 45;
  if (!mobileDevice) return $i("fps") === 1 ? 30 : 60;
  if (demo) return shown6 === "main" ? 24 : 15;
  return $i("fps") === 2 ? 60 : 30;
}
function mobileScale(dt) {
  if (
    !mobileDevice ||
    demo ||
    $i("fps") !== 0 ||
    inPhoto ||
    mapView() ||
    dt <= 0
  )
    return;
  mobileMillis += dt;
  mobileSamples++;
  if (mobileMillis < 2) return;
  let avg = mobileMillis / mobileSamples,
    current = renderer.getPixelRatio();
  mobileStable = avg < 0.036 ? mobileStable + 1 : 0;
  let delta = avg > 0.043 ? -0.12 : mobileStable >= 4 ? 0.06 : 0;
  if (delta) {
    let next = clamp(current + delta, Math.min(0.72, pixelLimit), pixelLimit);
    if (Math.abs(next - current) > 0.01) renderer.setPixelRatio(next);
    mobileStable = 0;
  }
  mobileMillis = mobileSamples = 0;
}

try {
  renderer = new T.WebGLRenderer({
    canvas: $("view"),
    antialias: !mobileDevice,
    powerPreference: "high-performance",
  });
} catch (e) {
  $("error").textContent =
    "3D görünüm için WebGL destekli bir tarayıcıda donanım hızlandırmayı açın.";
  throw e;
}
const scene = new T.Scene(),
  cam = new T.PerspectiveCamera(36, 1, 0.045, 440),
  sun = new T.DirectionalLight(0xffdbab, 2.15);
scene.background = new T.Color(0xb5bfbe);
scene.fog = new T.Fog(0xc7c5ad, 235, 345);
scene.add(new T.HemisphereLight(0xfff6e9, 0xaabbd6, 1.26), sun);
sun.position.set(-83, 71, -40);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -107,
  right: 107,
  top: 105,
  bottom: -105,
  near: 1,
  far: 260,
});
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.bias = -0.00016;
sun.shadow.normalBias = 0.045;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
let seed = 132,
  r = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296,
  pick = (a) => a[Math.floor(r() * a.length)];
const geos = [
    new T.BoxGeometry(),
    new T.ConeGeometry(0.5, 1, 7),
    new T.DodecahedronGeometry(0.5),
    new T.CylinderGeometry(0.5, 0.5, 1, 18),
    new T.SphereGeometry(0.5, 16, 11),
    window.bevel(),
  ],
  mat = new T.MeshStandardMaterial({ roughness: 1, flatShading: true }),
  obj = new T.Object3D(),
  col = new T.Color(),
  batches = geos.map(() => []);
function block(x, y, z, w, h, d, c, rx = 0, ry = 0, rz = 0, g = 0) {
  if(h>=1.15&&Math.abs(y-h*.5)<1.25&&w<=28&&d<=30&&w>=.14&&d>=.14&&Math.abs(rx)<.08&&Math.abs(rz)<.08)prop9(x,z,w,d,ry);
  obj.position.set(x, y, z);
  obj.scale.set(w, h, d);
  obj.rotation.set(rx, ry, rz, "YXZ");
  obj.updateMatrix();
  batches[g].push([obj.matrix.clone(), c]);
}
function flush(material = mat) {
  batches.forEach((a, i) => {
    if (!a.length) return;
    let mesh = new T.InstancedMesh(geos[i], material, a.length);
    a.forEach(([m, c], j) => {
      mesh.setMatrixAt(j, m);
      mesh.setColorAt(j, col.set(c));
    });
    mesh.castShadow = mesh.receiveShadow = true;
    world.add(mesh);
    a.length = 0;
  });
}
const idx = (x, z) => [x, z],
  X = (i) => i[0],
  Z = (i) => i[1],
  wrap = (v) => v - Math.round(v / 200) * 200,
  home = (i) => (i ? base : -base);
let edge = 500,
  base = 400,
  prep = true,
  remaining = 0,
  sites = [],
  stock = [],
  queue = [],
  journal = [],
  solo = null,
  observing = false,
  marksList = [],
  tx = 0,
  tz = 0,
  landMesh,
  forest = [],
  offsetUV = { value: new T.Vector2() },
  aiClock = 0,
  autoClock = 0,
  patrols = [];
scene.add(sun.target);

let grids,
  houses = [],
  water,
  rain,
  region,
  cold,
  dry,
  atmosphere;
const world = new T.Group();
scene.add(world);
const $i = (id) => $(id).selectedIndex,
  opts = [
    "region",
    "side",
    "preset",
    "difficulty",
    "weather",
    "quality",
    "blood",
    "lens",
    "size",
    "prepTime",
    "economy",
    "intel",
    "control",
    "cycle",
    "season",
    "persona",
    "climate",
    "fps",
  ];
const atlas = new Image(),
  surfaces = [];
function tile(i) {
  let t = document.createElement("canvas");
  t.width = t.height = 600;
  let p = t.getContext("2d");
  p.drawImage(
    atlas,
    (i % 2) * 627 + 8,
    (i >> 1) * 627 + 8,
    611,
    611,
    0,
    0,
    600,
    600,
  );
  return t;
}
function mapTex(t) {
  let a = new T.CanvasTexture(t);
  a.colorSpace = T.SRGBColorSpace;
  a.anisotropy = 4;
  return a;
}
function surf(x, y, z, w, h, d, c, i, rx = 0) {
  let m = new T.Mesh(
    geos[0],
    new T.MeshStandardMaterial({ color: c, map: surfaces[i], roughness: 0.95 }),
  );
  m.scale.set(w, h, d);
  m.position.set(x, y, z);
  m.rotation.x = rx;
  m.castShadow = m.receiveShadow = true;
  world.add(m);
}
function river(x, z) {
  if (Math.abs(x) < 10 && broken.some((b) => Math.abs(z - b) < 5)) return true;
  if (extraWet8(x, z)) return true;
  if (wet(x, z)) return true;
  return (
    !dry &&
    Math.abs(x) < 9 &&
    Math.abs(wrap(z)) > 4.4 &&
    (!cold || Math.abs(wrap(z + 30)) > 4.4)
  );
}
function inside(x, z, pad = 0) {
  return houses.some(
    (b) =>
      b.hp > 0 &&
      Math.abs(x - b.x) < b.w / 2 + pad &&
      Math.abs(z - b.z) < b.d / 2 + pad,
  );
}
const foliage = mat.clone(),
  aimSpot = { value: new T.Vector3() },
  zoomLevel = { value: 1 };
foliage.onBeforeCompile = (sh) => {
  sh.uniforms.aimSpot = aimSpot;
  sh.uniforms.zoomLevel = zoomLevel;
  sh.vertexShader =
    "uniform vec3 aimSpot;uniform float zoomLevel;\n" +
    sh.vertexShader.replace(
      "#include <project_vertex>",
      `
 vec3 origin=instanceMatrix[3].xyz;
 if(zoomLevel<29.0&&distance(origin.xz,aimSpot.xz)<12.0) transformed*=0.001;
 #include <project_vertex>`,
    );
};
function initMap() {
  world.traverse((m) => {
    if (m.isInstancedMesh) m.dispose();
    m.material?.bumpMap?.dispose();
    if (m.material && m.material !== mat && m.material !== foliage) {
      if (!surfaces.includes(m.material.map)) m.material.map?.dispose();
      m.material.dispose();
    }
    if (m.geometry && !geos.includes(m.geometry)) m.geometry.dispose();
  });
  world.clear();
  mobileHouses.clear();
  houses = [];
  region = $i("region");
  cold = region === 2 || $i("season") === 3;
  dry = region === 1;
  atmosphere = $i("weather");
  cold ||= [4, 9].includes($i("biome"));
  dry = area8.channels === 0;
  cold ||= area8.snow;
  seed = worldCode + region * 415;
  sun.intensity = [2.25, 1.05, 1.35, 0.75][atmosphere];
  sun.color.set([0xffdeb1, 0xd2dfff, 0xfff3df, 0x94b8ff][atmosphere]);
  scene.children[0].intensity = atmosphere === 3 ? 0.46 : 1.32;
  scene.fog.color.set(atmosphere === 3 ? 0x18243a : 0xc5ced1);
  scene.fog.near = atmosphere === 0 ? 223 : 211;
  scene.fog.far = atmosphere === 0 ? 306 : 267;
  let high = [1, 3].includes($i("quality"));
  renderer.shadowMap.enabled = true;
  sun.shadow.mapSize.setScalar(
    mobileDevice
      ? [512, 1024, 1536, 2048][mobileTier()]
      : $i("quality") === 2
        ? 1024
        : high
          ? 4096
          : 2048,
  );
  if (sun.shadow.map) {
    sun.shadow.map.dispose();
    sun.shadow.map = null;
  }
  renderer.shadowMap.needsUpdate = true;
  const tex = document.createElement("canvas");
  tex.width = tex.height = mobileDevice
    ? high
      ? 2048
      : 1024
    : high
      ? 4096
      : 2048;
  let p = tex.getContext("2d");
  p.scale(tex.width / 200, tex.width / 200);
  p.translate(100, 100);
  const rect = (c, x, z, w, d) => {
    p.fillStyle = c;
    p.fillRect(x, z, w, d);
  };
  function fill(t, x, z, w, d, size) {
    let pat = p.createPattern(t, "repeat");
    pat.setTransform(new DOMMatrix().scale(size / 600));
    rect(pat, x, z, w, d);
  }
  fill(tile(0), -100, -100, 200, 200, 14);
  rect(
    dry ? "#dbb57177" : cold ? "#dae7ee9c" : "#725d3740",
    -100,
    -100,
    200,
    200,
  );
  for (let i = 0; i < 1350; i++) {
    let x = r() * 200 - 100,
      z = r() * 200 - 100,
      h = 1 + r() * 7,
      g = p.createRadialGradient(x, z, 0, x, z, h);
    g.addColorStop(0, pick(["#2f392439", "#34342040", "#eed4942a"]));
    g.addColorStop(1, "#00000000");
    rect(g, x - h, z - h, 2 * h, 2 * h);
  }
  for (let [x, z] of [
    [-77, 11],
    [25, -53],
    [-68, -58],
    [39, 23],
    [-49, 22],
  ]) {
    rect("#4d301c91", x, z, 25, 19);
    for (let i = 0; i < 42; i++) rect("#180d0570", x + i * 0.59, z, 0.25, 19);
  }
  for (let x of [-25, 48]) {
    rect("#876d4c67", x - 2.3, -100, 4.6, 200);
    for (let s of [-1, 1]) rect("#24160d32", x + s * 1.23, -100, 0.52, 200);
  }
  for (let z of cold ? [0, -30] : [0]) {
    rect("#392f2644", -100, z - 5.5, 200, 11);
    fill(tile(3), -100, z - 4.5, 200, 9, 12);
    rect("#36415247", -100, z - 4.5, 200, 9);
    for (let s of [-1, 1]) {
      rect("#eee5c997", -100, z + s * 4, 200, 0.12);
      for (let j of [1, 3]) rect("#00000022", -100, z + s * j, 200, 0.53);
    }
    for (let x = -100; x < 100; x += 5) rect("#dbcdb188", x, z, 2.4, 0.13);
  }
  for (let i = 0; i < (cold ? 950 : 0); i++) {
    let x = r() * 176 - 88,
      z = r() * 145 - 72;
    if (Math.abs(z) < 5) continue;
    for (let j = 0; j < 34; j++) {
      p.beginPath();
      p.ellipse(x + r() * 3, z + r() * 1.9, r() * 0.96, r() * 0.65, r(), 0, 7);
      p.fillStyle = "#e9edf0a7";
      p.fill();
    }
  }
  buildGround(mapTex(tex));
  water = null;
  if (!dry) {
    water = new T.Mesh(
      new T.PlaneGeometry(18.2, edge * 5 + 2100),
      new T.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
          night: { value: atmosphere === 3 ? 0.38 : 1 },
        },
        vertexShader:
          "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: `
 varying vec2 v;uniform float time,night;
 float hash(vec2 p){return fract(sin(dot(p,vec2(57.6,44.23)))*42568.1);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){vec2 a=vec2(v.x*18.,v.y*${edge * 5 + 2100}.+time*1.4);float q=n(a*1.2)+n(a*vec2(2.,6.)+time*.45)*.46+n(a*vec2(5.,16.))*.27;
 float e=smoothstep(.23,.49,abs(v.x-.5));vec3 color=mix(vec3(.09,.17,.18),vec3(.38,.52,.54),q*.66);color+=vec3(.31)*smoothstep(1.28,1.54,q+e*.22);color*=.68+.32*smoothstep(3.,7.,abs(v.y*${edge * 5 + 2100}.-100.));gl_FragColor=vec4(color*night,1.);}`,
      }),
    );
    water.rotation.x = -PI / 2;
    water.position.y = 0.016;
    world.add(water);
    for (let s of [-1, 1])
      for (let i = 0; i < 520; i++) {
        let z = r() * 175 - 87;
        if (Math.abs(z) < 5 || (cold && Math.abs(z + 30) < 5)) continue;
        let k = r() * 1.35;
        block(
          s * (7.1 + r() * 2.9 + 0.64 * Math.sin(z * 0.44)),
          0.02,
          z,
          k + 1,
          k,
          k + 1,
          pick([0x49474a, 0x6e6968, 0x827a6b, 0x999185, 0xb3b0a7]),
          r(),
          r(),
          r(),
          4,
        );
      }
    for (let z of bridges()) {
      surf(0, 0.04, z, 19, 0.075, 9.6, 0xadb6c4, 3);
      for (let s of [-1, 1]) {
        block(0, 0.29, z + s * 4.7, 20, 0.48, 0.6, 0x8e8a85);
        for (let y of [0.76, 1.22])
          block(0, y, z + s * 4.7, 20, 0.108, 0.12, 0xdb9d39);
        for (let x = -10; x <= 10; x += 2)
          block(x, 0.86, z + s * 4.7, 0.13, 0.85, 0.13, 0x705b42);
        block(0, 0.087, z + s * 4, 19, 0.014, 0.1, 0xccc8b4);
      }
      for (let x = -8; x < 9; x += 5)
        block(x, 0.084, z, 2.4, 0.01, 0.12, 0xd7cdab);
    }
  }
  for (let [x, z] of [
    [-16, -15],
    [-34, -14],
    [-48, -17],
    [-66, -14],
    [-39, 15],
    [-17, 26],
    [-39, -41],
    [-15, -41],
    [-36, 36],
    [18, -20],
    [34, -16],
    [62, -12],
    [39, 16],
    [18, 28],
    [63, 23],
    [33, 44],
    [-65, 46],
    [69, -42],
    ...(dry
      ? [
          [0, -14],
          [3, 16],
          [-3, 35],
          [15, 10],
        ]
      : []),
  ]) {
    if (!cold || r() > 0.26)
      building(x, z, 7 + r() * 4, 6 + r() * 2, r() > 0.47 ? 5.8 : 3.4);
  }
  flush();
  for (let i of [0, 1]) {
    baseCamp(i);
    let x = home(i);
    for (let k = 0; k < 840; k++) {
      let a = x + r() * 66 - 33,
        b = r() * 52 - 26;
      if (
        Math.abs(b) < 5.2 ||
        inside(a, b, 1) ||
        (Math.abs(a - x) > 14 && b > 2 && b < 17)
      )
        continue;
      block(
        a,
        0.14,
        b,
        0.09,
        0.14 + r() * 0.34,
        0.11,
        pick([0x827a44, 0x565433, 0xb2a572]),
        0,
        r(),
        r() - 0.5,
        1,
      );
    }
  }
  settle6();
  flush();
  grove();
  for (let i = 0; i < 4000; i++) {
    let x = r() * 152 - 76,
      z = r() * 120 - 60;
    if (!river(x, z) && Math.abs(z) > 5.3 && !inside(x, z))
      block(
        x,
        ground(x, z) + 0.12,
        z,
        0.16,
        r() * 0.56 + 0.12,
        0.21,
        pick([0x827a44, 0x60522f, 0xa59256]),
        0,
        r(),
        r() - 0.5,
        1,
      );
  }
  for (let x of [-55, -30, -11, 12, 31, 53]) {
    block(x, 3.1, -6, 0.18, 6.2, 0.18, 0x4d4135);
    block(x, 6, -6, 0.13, 0.14, 2, 0x67543e);
  }
  for (let [x, z] of [
    [-31, -8],
    [-20, -9],
    [13, 9],
    [29, -9],
    [-37, 9],
    [24, 16],
  ]) {
    for (let k = 0; k < 10; k++)
      for (let l = 0; l < 3; l++)
        block(
          x + k * 0.76,
          0.15 + l * 0.29,
          z,
          0.75,
          0.31,
          0.47,
          pick([0x84796c, 0x6a5e51, 0x9a8d7d]),
          0,
          r() * 0.1,
          0,
        );
  }
  flush();
  rain = null;
  if (atmosphere === 1 || atmosphere === 2) {
    let a = new Float32Array(4500);
    for (let i = 0; i < a.length; i++)
      a[i] = i % 3 === 1 ? r() * 22 : r() * 130 - 65;
    let geom = new T.BufferGeometry();
    geom.setAttribute("position", new T.BufferAttribute(a, 3));
    rain = new T.Points(
      geom,
      new T.PointsMaterial({
        color: 0xf0f5ff,
        size: atmosphere === 2 ? 2.6 : 1.5,
        transparent: true,
        opacity: 0.67,
      }),
    );
    world.add(rain);
  }
}
function bridges() {
  let a = [];
  for (let z = -Math.floor(edge / 200) * 200; z <= edge; z += 200) {
    a.push(z);
    if (cold && z - 30 > -edge) a.push(z - 30);
  }
  return a;
}
function relief(x, z) {
  return sculpt(x, z, natural(x, z));
}
function natural(x, z) {
  return geoY8(x, z, ridge7(x, z, worldCode, hill6));
}
function stream(force = false) {
  let x = Math.round(focus.x / 40) * 40,
    z = Math.round(focus.z / 40) * 40;
  if (!force && x === tx && z === tz) return;
  tx = x;
  tz = z;
  landMesh.position.set(x, 0, z);
  offsetUV.value.set(x / 200, -z / 200);
  let p = terrain.attributes.position;
  terrain.attributes.color.array.fill(1);
  for (let i = 0; i < p.count; i++)
    p.setY(i, relief(x + p.getX(i), z + p.getZ(i)));
  marks.clearRect(-101, -101, 202, 202);
  for (let a of marksList) paintMark(...a);
  for (let [a, b, d] of holes) deform(a, b, d, d * 0.33);
  for (let t of trenches) {
    t.built = 0;
    for (let i = 0; i < t.progress * t.l; i += 0.29) {
      deform(
        t.x + ((t.x2 - t.x) * i) / t.l,
        t.z + ((t.z2 - t.z) * i) / t.l,
        1.42,
        1.22,
        true,
      );
      t.built = i + 0.29;
    }
  }
  let saved = seed;
  trees8 = [];
  for (let { g, i, count } of forest) {
    let n = 0;
    for (let a = x - 80; a <= x + 80; a += 40)
      for (let b = z - 80; b <= z + 80; b += 40) {
        seed =
          (Math.imul(a + 5113, 73856093) ^
            Math.imul(b + 721, 19349663) ^
            (worldCode ^ (i * 83492791))) >>>
          0;
        for (let j = 0; j < Math.floor((count * wood6) / 25); j++) {
          let xx = a + r() * 40 - 20,
            zz = b + r() * 40 - 20,
            h = 3 + r() * 8;
          if (
            exclude7(xx, zz) ||
            (cold && i === 2) ||
            (!cold && i === 3) ||
            Math.abs(xx) < 10 ||
            Math.abs(wrap(zz)) < 7 ||
            (cold && Math.abs(wrap(zz + 30)) < 7) ||
            (Math.abs(Math.abs(xx) - base) < 32 && Math.abs(zz) < 26) ||
            inside(xx, zz, 2)
          )
            continue;
          for (let k = 0; k < 3; k++) {
            if (!k) trees8.push({ x: xx, z: zz, y: relief(xx, zz) + h });
            obj.position.set(xx, relief(xx, zz) + h * 0.46, zz);
            obj.rotation.set(-0.08, (k * PI) / 3 + 0.4, 0);
            obj.scale.set(h * 0.94, h, 1);
            obj.updateMatrix();
            g.setMatrixAt(n++, obj.matrix);
          }
        }
      }
    g.count = n;
    g.instanceMatrix.needsUpdate = true;
    g.frustumCulled = false;
  }
  seed = saved;
  terrain.computeVertexNormals();
  terrain.computeBoundingSphere();
  terrain.attributes.color.needsUpdate =
    p.needsUpdate =
    marks.tex.needsUpdate =
    renderer.shadowMap.needsUpdate =
      true;
}
function route(u, x, z) {
  x = clamp(x, -edge, edge);
  z = clamp(z, -edge, area8.sea ? area8.coast - 3 : edge);
  if (
    area8.channels === 2 &&
    Math.abs(x - area8.side) < area8.width &&
    Math.abs(wrap(z)) > 4
  )
    x = area8.side + (x < area8.side ? -1 : 1) * (area8.width + 1);
  if (prep && $i("preset") < 3) x = u.team ? Math.max(x, 0) : Math.min(0, x);
  let path = [],
    pad = u.car ? 3.05 : 0.54;
  function leg(a, b) {
    let xx = path.at(-1)?.[0] ?? u.x,
      zz = path.at(-1)?.[1] ?? u.z;
    let near = houses.filter(
      (q) =>
        q.hp &&
        Math.abs(q.x - (a + xx) / 2) < Math.abs(a - xx) / 2 + 12 &&
        Math.abs(q.z - (b + zz) / 2) < Math.abs(b - zz) / 2 + 12,
    );
    for (let n = 0; n < 12; n++) {
      let best = 1,
        ob;
      for (let q of near) {
        let dx = a - xx || 0.00001,
          dz = b - zz || 0.00001,
          h = q.w / 2 + pad,
          w = q.d / 2 + pad;
        let i = (q.x - xx - h) / dx,
          j = (q.x - xx + h) / dx,
          k = (q.z - zz - w) / dz,
          l = (q.z - zz + w) / dz;
        let enter = Math.max(Math.min(i, j), Math.min(k, l)),
          exit = Math.min(Math.max(i, j), Math.max(k, l));
        if (enter >= 0 && exit >= enter && enter < best) {
          best = enter;
          ob = q;
        }
      }
      if (!ob) break;
      let h = ob.w / 2 + pad + 0.35,
        w = ob.d / 2 + pad + 0.35;
      let sides = [];
      for (let i of [-1, 1])
        for (let j of [-1, 1]) {
          if ((xx - ob.x) * i < h - 0.36 && (zz - ob.z) * j < w - 0.36)
            continue;
          let cx = ob.x + i * h,
            cz = ob.z + j * w,
            d = Math.hypot(cx - xx, cz - zz);
          if (d < 0.01 || river(cx, cz)) continue;
          sides.push([cx, cz, d + Math.hypot(a - cx, b - cz)]);
        }
      if (!sides.length) break;
      [xx, zz] = sides.sort((p, q) => p[2] - q[2])[0];
      path.push([xx, zz]);
      if (Math.abs(a - ob.x) < h && Math.abs(b - ob.z) < w) return;
    }
    path.push([a, b]);
  }
  if (u.heli) path.push([x, z]);
  else {
    channelRoute8(u, x, z, path, leg);
    if (!dry && u.x * x < 0) {
      let bz = bridges()
          .filter((b) => !broken.includes(b))
          .sort(
            (a, b) =>
              Math.abs(a - u.z) +
              Math.abs(a - z) -
              Math.abs(b - u.z) -
              Math.abs(b - z),
          )[0],
        s = Math.sign(u.x);
      if (bz == null) {
        u.path = [];
        return;
      }
      leg(s * 11, bz);
      path.push([-s * 11, bz]);
      if (u.x < 0) channelRoute8(u, x, z, path, leg);
    }
    leg(x, z);
  }
  u.goal = path.at(-1);
  u.path = path.reverse();u.replan9=0;
}

let units = [],
  elapsed = 0,
  state = "menu",
  selected = 0,
  speed = 1,
  sound = true,
  ctx,
  notice = 0;
const names = ["ALFA", "BRAVO", "SIHHİYE", "ZIRH", "HAVA", "TÜMÜ"],
  dyn = new T.Group();
scene.add(dyn);
const mobileMeshes = geos.map((g) => {
  let paint = new T.MeshStandardMaterial({ roughness: 0.81, metalness: 0.14 });
  paint.onBeforeCompile = (sh) => {
    sh.vertexShader =
      "varying vec3 vPanel;\n" +
      sh.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvPanel=position*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));",
      );
    sh.fragmentShader =
      "varying vec3 vPanel;\n" +
      sh.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
 vec3 p=vPanel;
 float grit=fract(sin(dot(floor(p*115.),vec3(13.17,79.1,48.3)))*438.12);
 float camRatio=sin(p.x*6.2+p.y*4.+sin(p.z*8.))*cos(p.z*6.-p.y*3.5+sin(p.x*5.))+.23*sin(p.x*21.+p.y*24.+p.z*26.)+.13*sin(dot(p,vec3(71.,33.,56.)));
 if(diffuseColor.g<.21&&diffuseColor.r>.035&&diffuseColor.b<.14)diffuseColor.rgb*=camRatio>.46?vec3(1.42,1.26,1.08):camRatio<-.24?vec3(.51,.57,.62):vec3(1.);
 diffuseColor.rgb*=.84+.31*grit;`,
      );
  };
  let m = new T.InstancedMesh(g, paint, 7000);
  m.count = 0;
  m.castShadow = true;
  m.frustumCulled = false;
  m.receiveShadow = true;
  scene.add(m);
  return m;
});
dyn.visible = false;
function updateModels() {
  mobileMeshes.forEach((m) => (m.count = 0));
  dyn.updateWorldMatrix(true, false);
  for (let root of dyn.children)
    if (
      root.visible &&
      (!root.isGroup ||
        length(root.position, focus) < 154 ||
        root.position.lengthSq() === 0)
    ) {
      root.updateMatrixWorld(true);
      root.traverseVisible((b) => {
        if (!b.isMesh) return;
        let m = mobileMeshes[geos.indexOf(b.geometry)];
        if (m.count >= 7000) return;
        m.setMatrixAt(m.count, b.matrixWorld);
        m.setColorAt(m.count++, b.material.color);
      });
    }
  for (let m of mobileMeshes)
    if (m.count) {
      m.instanceMatrix.needsUpdate = true;
      m.instanceColor.needsUpdate = true;
    }
}
const paints = new Map();
function part(parent, x, y, z, w, h, d, color, g = 0) {
  if (!paints.has(color))
    paints.set(color, new T.MeshStandardMaterial({ color, flatShading: true }));
  let b = new T.Mesh(geos[g], paints.get(color));
  b.position.set(x, y, z);
  b.scale.set(w, h, d);
  parent.add(b);
  return b;
}
let tunnels = [],
  scan = 0,
  cooldown = 0;
let current = 0,
  mode = "",
  anchor = null,
  follow = false,
  cease = false,
  injuries = 0,
  saves = 0,
  trenches = [],
  effects = [],
  shots = [],
  serial = 0;
let clips = {},
  rotor,
  master,
  vol,
  pan;
const length = (u, v) => Math.hypot(u.x - v.x, u.z - v.z),
  height = (u) =>
    u.level ? 4 : u.heli ? u.body.position.y + 0.6 : u.car ? 2 : 1.25;
function tell(t) {
  $("notice").textContent = t;
  notice = 2.6;
  journal.unshift(clock(elapsed) + "  " + t);
  journal.length = Math.min(40, journal.length);
}
async function audioInit() {
  if (ctx) {
    if (sound) ctx.resume();
    return;
  }
  try {
    ctx = new AudioContext();
    await ctx.resume();
    master = ctx.createDynamicsCompressor();
    sound6 = ctx.createGain();
    sound6.connect(ctx.destination);
    sound6.gain.value = num6("volume6") / 100;
    master.connect(sound6);
    await Promise.all(
      [2, 3, 8].map(async (n) => {
        clips[n] = await ctx.decodeAudioData(
          await (await fetch(n + ".wav")).arrayBuffer(),
        );
      }),
    );
    rotor = ctx.createBufferSource();
    rotor.buffer = clips[8];
    rotor.loop = true;
    rotor.loopStart = 0.45;
    rotor.loopEnd = 7.45;
    vol = ctx.createGain();
    vol.gain.value = 0;
    pan = ctx.createStereoPanner();
    rotor.connect(vol).connect(pan).connect(master);
    rotor.start();
  } catch (e) {
    $("audioBtn").textContent = "Sessiz";
  }
}
function stereo(u) {
  let x = u.x - focus.x,
    z = u.z - focus.z;
  return clamp((x * Math.cos(angle) - z * Math.sin(angle)) / 32, -0.93, 0.93);
}
function bang(u, boom = false) {
  if (length(focus, u) > 185 || !sound || !clips[boom ? 3 : 2] || !master)
    return;
  let src = ctx.createBufferSource(),
    g = ctx.createGain(),
    p = ctx.createStereoPanner(),
    f = ctx.createBiquadFilter(),
    d = Math.hypot(
      u.x - cam.position.x,
      u.z - cam.position.z,
      cam.position.y - ground(u.x, u.z),
    );
  src.buffer = clips[boom ? 3 : 2];
  src.playbackRate.value = (boom ? 0.93 : u.car ? 0.66 : 0.94) + r() * 0.18;
  g.gain.value = (boom ? 0.85 : u.car ? 0.39 : 0.21) / (1 + d * 0.049);
  p.pan.value = stereo(u);
  if (inside(u.x, u.z)) echo5(f);
  f.frequency.value =
    (under || inside(cam.position.x, cam.position.z) ? 2400 : 14500) /
    (1 + d * 0.075);
  src.connect(f).connect(g).connect(p).connect(master);
  src.start(ctx.currentTime + d / 335, 0.045);
}
function ambient() {
  if (!vol) return;
  let h = units
    .filter((u) => u.heli && u.hp > 0)
    .sort((a, b) => length(a, focus) - length(b, focus))[0];
  vol.gain.setTargetAtTime(
    h && sound && state === "play"
      ? 0.5 /
          (1 +
            Math.hypot(
              cam.position.x - h.x,
              cam.position.z - h.z,
              cam.position.y - h.body.position.y,
            ) *
              0.056)
      : 0,
    ctx.currentTime,
    0.12,
  );
  if (h) pan.pan.setTargetAtTime(stereo(h), ctx.currentTime, 0.1);
}
function group(parent, x = 0, y = 0, z = 0) {
  let b = new T.Group();
  parent.add(b);
  b.position.set(x, y, z);
  return b;
}
function spawn(team, kind, x, z, id, model8, origin8) {
  const heli = kind === 3,
    tank = kind === 4,
    med = kind === 1 || kind === 6,
    car = [2, 4, 6].includes(kind) || kind >= 7,
    heavy = car || heli;
  const root = group(dyn, x, 0.11, z),
    body = group(root),
    legs = [],
    arms = [],
    dark = 0x202526,
    c = team
      ? pick([0x6f4938, 0x7e6648, 0x453d32])
      : pick([0x515840, 0x454c3b, 0x5f6044]),
    stripe = new T.Color(teamColor(team)).getHex();
  let max = heli ? 270 : tank ? 480 : car ? 330 : 100,
    u = {
      uid: ++serial,
      model8,
      origin8,
      team,
      kind,
      id: id ?? (heli ? 4 : car ? 3 : med ? 2 : 0),
      x,
      z,
      root,
      body,
      legs,
      arms,
      c,
      heli,
      car,
      heavy,
      tank,
      med,
      max,
      hp: max,
      path: [],
      auto: observing || team !== current,
      wait: r() * 1.3,
      t: r() * 6,
      v: heli ? 11 : tank ? 4 : car ? 5.9 : team ? 3.8 + r() : 3.2 + r(),
      think: r(),
      rescued: 0,
    };
  Object.assign(u, {
    ammo: heavy ? 40 : 96,
    fuel: 100,
    morale: 92,
    fatigue: 0,
    xp: 0,
    call:
      (heavy
        ? [
            "",
            "",
            "Pars",
            "Şahin",
            "Kaya",
            "",
            "Hayat",
            "Yük",
            "Poyraz",
            "Çekici",
            "Kepçe",
          ][kind]
        : pick([
            "Efe",
            "Ali",
            "Mert",
            "Cem",
            "Umut",
            "Eren",
            "Tan",
            "Can",
            "Kaan",
            "Bora",
          ])) +
      " " +
      serial,
    landed: heli && prep,
    level: 0,
  });
  assign8(u);
  units.push(u);
  turnOnLights(u);
  body.rotation.y = team ? -1.57 : 1.57;
  let sh = part(
    root,
    0,
    0.002,
    0,
    heavy ? 3 : 0.87,
    0.02,
    heavy ? 5 : 1.17,
    0x38372f,
    3,
  );
  u.shadow = sh;
  sh.visible = false;
  initProfile(u);
  if (kind >= 7) {
    truck(u);
  } else if (heli) {
    body.position.y = u.landed ? 1.48 : 8;
    part(body, 0, 0, 0, 2.62, 2.55, 6.8, c, 4);
    part(body, 0, 0.16, 1.65, 2.38, 2.21, 3.64, 0x243943, 4);
    part(body, 0, 0.6, -4.56, 0.63, 0.68, 6.5, c).rotation.x = 0.14;
    part(body, 0, 1.54, -7, 0.27, 2.4, 1, c).rotation.x = -0.35;
    part(body, 0, 1, -5.92, 3.1, 0.18, 0.65, c);
    part(body, 0, 1.66, 0, 0.19, 1.75, 0.19, dark, 3);
    u.blades = group(body, 0, 2.21, 0);
    u.tail = group(body, 0.28, 1.67, -7);
    for (let a of [0, 1.57]) {
      part(u.blades, 0, 0, 0, 12, 0.05, 0.21, dark).rotation.y = a;
      part(u.tail, 0, 0, 0, 0.09, 2.15, 0.13, dark).rotation.x = a;
    }
    for (let s of [-1, 1]) {
      part(body, s * 0.71, 1, -0.75, 0.8, 0.78, 2.7, c, 3).rotation.x = 1.57;
      part(body, s * 1.17, -1.4, 0, 0.1, 0.13, 4.6, dark);
      part(body, s * 1.1, 0, -0.45, 0.27, 1.54, 2.34, c);
      part(body, s * 1.25, 0.25, -0.37, 0.06, 0.71, 1.29, 0x233944);
      part(body, s * 1.3, -0.3, -0.43, 0.09, 0.13, 1.38, stripe);
      for (let j of [-1, 1])
        part(body, s * 0.94, -1, j * 1.21, 0.12, 1, 0.12, dark).rotation.z =
          s * 0.45;
    }
  } else if (car) {
    part(body, 0, 1.19, -0.15, 2.77, 1.11, 5.22, c);
    part(body, 0, 1.46, 2.46, 2.74, 0.63, 1.58, c).rotation.x = 0.52;
    part(body, 0, 1.865, -0.32, 2.52, 0.48, 4.6, c);
    for (let s of [-1, 1]) {
      for (let j = 0; j < 5; j++) {
        let z = -2.1 + j * 1.05;
        part(body, s * 1.35, 0.61, z, 1.04, 0.55, 1.04, dark, 3).rotation.z =
          PI / 2;
        part(body, s * 1.65, 0.61, z, 0.61, 0.09, 0.61, c, 3).rotation.z =
          PI / 2;
        part(body, s * 1.4, 1.41, z, 0.15, 0.5, 0.93, c);
      }
      if (tank) {
        part(body, s * 1.37, 0.2, 0, 0.64, 0.22, 5, dark);
        part(body, s * 1.47, 1.12, 0, 0.58, 0.24, 5.4, 0x333337);
      }
      for (let j = 0; j < 8; j++)
        part(body, s * 0.66, 2.13, -2.28 + j * 0.12, 1.05, 0.07, 0.06, dark);
      part(body, s * 0.94, 1.31, 3.25, 0.36, 0.17, 0.08, 0xf8e0a4);
      part(body, s * 1.5, 1.45, 0, 0.05, 0.24, 0.62, stripe);
    }
    part(body, 0.86, 2.9, -1.7, 0.04, 1.95, 0.04, dark);
    if (med) {
      part(body, 0, 2.42, -0.38, 2.56, 1.11, 3.6, 0xe1e1d6);
      for (let a of [0, 1.57])
        part(body, 0, 3, -0.4, 0.44, 0.06, 1.6, 0xb94132).rotation.y = a;
    } else {
      u.turret = group(body, 0, 2.26, 0);
      part(
        u.turret,
        0,
        0,
        0,
        tank ? 2.48 : 1.75,
        0.76,
        tank ? 2.48 : 1.75,
        c,
        3,
      );
      part(
        u.turret,
        0,
        0.13,
        tank ? 2.8 : 1.98,
        0.19,
        tank ? 4.3 : 3.5,
        0.19,
        dark,
        3,
      ).rotation.x = PI / 2;
      part(u.turret, 0.27, 0.45, 0, 0.93, 0.15, 0.93, 0x373e32, 3);
    }
    if (u.turret) {
      let q = u.turret;
      part(
        q,
        0,
        0.13,
        tank ? 4.79 : 3.59,
        0.26,
        0.45,
        0.26,
        dark,
        3,
      ).rotation.x = 1.57;
      part(q, -0.35, 0.53, -0.22, 0.36, 0.21, 0.47, dark);
      part(q, -0.35, 0.54, 0.02, 0.27, 0.1, 0.06, 0x344858);
      for (let j = 0; j < 6; j++)
        part(q, 0.53, 0.42, -0.47 + j * 0.113, 0.27, 0.04, 0.066, 0x252c20);
    }
    for (let k of [-1, 1]) {
      for (let j = 0; j < 7; j++) {
        part(
          body,
          k * 1.38,
          1.79,
          -2.25 + j * 0.68,
          0.34,
          0.28,
          0.61,
          j % 2 ? 0x59563e : 0x474734,
        );
        part(body, k * 1.56, 1.74, -2.19 + j * 0.68, 0.035, 0.087, 0.3, dark);
      }
      for (let j = 0; j < 5; j++)
        part(
          body,
          k * 1.72,
          0.61,
          -2.1 + j * 1.05,
          0.35,
          0.08,
          0.35,
          0x2e3428,
          3,
        ).rotation.z = Math.PI / 2;
    }
    if (kind === 2) {
      u.ramp = group(body, 0, 0.77, -2.84);
      part(u.ramp, 0, 0.58, 0, 1.72, 1.19, 0.12, 0x292f20);
      for (let j = 0; j < 5; j++)
        part(u.ramp, 0, 0.16 + j * 0.216, -0.072, 1.59, 0.054, 0.065, 0x545644);
    }
    for (let s of [-1, 1]) {
      part(body, s * 0.62, 1.9, 2.31, 0.86, 0.19, 0.63, 0x1a2a2d);
      part(body, s * 1.31, 1.8, -0.8, 0.22, 0.23, 1.9, 0x554838);
    }
  } else infantry(u);
  if (heavy) {
    if (kind < 7) detail(u);
    finishVehicle(u);
    fit8(u);
    trim9(u);
    u.body.traverse((m) => {
      if (m.geometry === geos[0] && Math.min(...m.scale.toArray()) > 0.21)
        m.geometry = geos[5];
    });
  }
  if(car&&blocked9(u.x,u.z,2.68))clearSpawn9(u);
  return u;
}
function living(i = 5, team = current) {
  return units.filter(
    (u) => u.team === team && u.hp > 0 && (i === 5 || i === u.id),
  );
}
function line(m, a, b, w) {
  m.position.copy(a).lerp(b, 0.5);
  m.scale.set(w, w, Math.max(0.01, a.distanceTo(b)));
  m.lookAt(b);
}
function streak(color) {
  return part(dyn, 0, 0, 0, 0.1, 0.1, 0.1, color);
}
function puff(x, y, z, n, fire = false) {
  for (let j = 0; j < n && effects.length < 175; j++) {
    let hot = fire && j % 2 === 0,
      t = hot ? 0.21 + r() * 0.29 : 0.48 + r() * 1.6;
    let m = part(
      dyn,
      x,
      y,
      z,
      0.1,
      0.1,
      0.1,
      hot ? 0xff8b26 : fire ? 0x4b4742 : 0x978972,
      2,
    );
    effects.push({
      m,
      t,
      max: t,
      dir: V(r() * 2 - 1, 1 + r() * 2, r() * 2 - 1),
      size: fire ? 2.6 : 0.53,
    });
  }
}
function stain(u) {
  if ($i("blood")) return;
  for (let i = 0; i < 15; i++) {
    let f = i < 5 ? 0.28 : 0.67;
    imprint(
      u.x + (r() - 0.5) * f * 2,
      u.z + (r() - 0.5) * f * 2,
      i < 5 ? 0.23 : r() * 0.135,
      "#541718d8",
    );
  }
}
function detach(u) {
  if (u.rope) dyn.remove(u.rope);
  u.rope = null;
  if (u.patient) u.patient.helper = null;
  u.patient = null;
  u.care = 0;
}
// Point masses connected by length constraints, with ground contact and friction.
function releaseRig(u) {
  if (!u.rig) return;
  dyn.remove(u.rig.group);
  u.rig = null;
  u.body.visible = false;
  u.joints.Hips.position.set(0, 0.92, 0);
  for (let b of Object.values(u.joints)) b.quaternion.identity();
}
function createRig(u, dx, dz) {
  let rig = (u.rig = {
    group: group(dyn),
    p: [],
    bones: [],
    age: 0,
    ox: u.x,
    oz: u.z,
  });
  let yaw = Math.atan2(dx, dz),
    s = Math.sin(yaw),
    c = Math.cos(yaw);
  u.model.scale.setScalar(1);
  u.body.visible = false;
  const point = (x, y, z = 0) => {
    let p = V(u.x + x * c + z * s, y + ground(u.x, u.z), u.z + z * c - x * s);
    rig.p.push({
      p,
      prev: p
        .clone()
        .sub(
          V(
            dx * (0.018 + y * 0.033) + (r() - 0.5) * 0.022,
            r() * 0.032,
            dz * (0.018 + y * 0.033) + (r() - 0.5) * 0.022,
          ),
        ),
    });
  };
  point(0, 0.98);
  point(0, 1.51);
  point(0, 1.82);
  for (let k of [-1, 1]) {
    point(0.16 * k, 0.61, 0.1);
    point(0.17 * k, 0.21);
    point(0.36 * k, 1.21, 0.15);
    point(0.29 * k, 1.13, 0.48);
  }
  function link(i, j, w, h, color) {
    let a = rig.p[i].p,
      b = rig.p[j].p;
    let mesh = w ? part(rig.group, 0, 0, 0, w, h, 1, color, 2) : null;
    rig.bones.push({ i, j, w, h, mesh, len: a.distanceTo(b) });
  }
  link(0, 1, 0.57, 0.47, u.c);
  link(1, 2, 0.4, 0.39, 0x343728);
  for (let k of [3, 7]) {
    link(0, k, 0.26, 0.27, u.c);
    link(k, k + 1, 0.24, 0.24, 0x383a2c);
    link(1, k + 2, 0.22, 0.23, u.c);
    link(k + 2, k + 3, 0.18, 0.2, u.c);
    link(0, k + 2);
    link(1, k);
  }
  link(3, 7);
  link(5, 9);
  link(0, 2);
  stepRig(u, 0);
}
function stepRig(u, dt) {
  let rig = u.rig;
  if (!rig) return;
  let dx = u.x - rig.ox,
    dz = u.z - rig.oz;
  rig.ox = u.x;
  rig.oz = u.z;
  if (dx || dz)
    for (let a of rig.p) {
      a.p.x += dx;
      a.prev.x += dx;
      a.p.z += dz;
      a.prev.z += dz;
    }
  if (rig.age > 2.1 && !dx && !dz) return;
  if (rig.age < 2.1) {
    rig.age += dt;
    for (let { p, prev } of rig.p) {
      let vx = p.x - prev.x,
        vy = p.y - prev.y,
        vz = p.z - prev.z;
      prev.copy(p);
      let damp = p.y < 0.32 ? 0.61 : 0.979;
      p.x += vx * damp;
      p.z += vz * damp;
      p.y += vy * 0.986 - 9.81 / 3600;
    }
    for (let i = 0; i < [7, 5, 3][$i("phys6")]; i++) {
      for (let b of rig.bones) {
        let a = rig.p[b.i].p,
          z = rig.p[b.j].p,
          dist = a.distanceTo(z) || 0.001,
          scale = ((dist - b.len) * 0.5) / dist;
        let x = (z.x - a.x) * scale,
          y = (z.y - a.y) * scale,
          h = (z.z - a.z) * scale;
        a.x += x;
        a.y += y;
        a.z += h;
        z.x -= x;
        z.y -= y;
        z.z -= h;
      }
      rig.p.forEach(
        ({ p }, j) =>
          (p.y = Math.max(ground(p.x, p.z) + (j < 3 ? 0.23 : 0.134), p.y)),
      );
    }
  }
  for (let b of rig.bones)
    if (b.mesh) {
      let a = rig.p[b.i].p,
        c = rig.p[b.j].p;
      line(b.mesh, a, c, b.w);
      b.mesh.scale.y = b.h;
      b.mesh.scale.z += 0.16;
    }
  syncFallen(u);
}
// IRON SECTOR • terrain, structures, effects and motion
const R = window.RAPIER,
  people = new T.Group(),
  smokes = new T.Group(),
  underground = new T.Group();
scene.add(people, smokes, underground);
let models,
  physics,
  trees = new Image(),
  terrain,
  groundDirty = false,
  marks,
  particles = [],
  fragments = [],
  holes = [],
  under = false,
  undergroundPath = [],
  lastShadow = 0,
  windTime = 0,
  selectedHouse = null;
let treeLoaded = new Promise((ok, fail) => {
  trees.onload = ok;
  trees.onerror = fail;
  trees.src = "./trees.png";
});
let seg = 380,
  stride = seg + 1,
  scale = seg / 200;
function ground(x, z) {
  if (!terrain || Math.abs(x - tx) >= 99 || Math.abs(z - tz) >= 99)
    return relief(x, z);
  x -= tx;
  z -= tz;
  let i = clamp((100 + x) * scale, 0, seg - 0.001),
    j = clamp((100 + z) * scale, 0, seg - 0.001),
    n = Math.floor(j) * stride + Math.floor(i),
    a = i % 1,
    b = j % 1,
    h = terrain.attributes.position;
  return (
    (1 - b) * ((1 - a) * h.getY(n) + a * h.getY(n + 1)) +
    b * ((1 - a) * h.getY(n + stride) + a * h.getY(n + stride + 1))
  );
}
function buildGround(gt) {
  if (mobileDevice) {
    seg = [160, 200, 252, 320][mobileTier()];
    stride = seg + 1;
    scale = seg / 200;
  }
  terrain = new T.PlaneGeometry(200, 200, seg, seg);
  terrain.rotateX(-PI / 2);
  let p = terrain.attributes.position,
    colors = new Float32Array(p.count * 3).fill(1);
  terrain.setAttribute("color", new T.BufferAttribute(colors, 3));
  tx = tz = 0;
  forest = [];
  marksList = [];
  patrols = [];
  terrain.computeBoundingSphere();
  let land = new T.Mesh(
    terrain,
    new T.MeshStandardMaterial({
      map: gt,
      vertexColors: true,
      roughness: 0.97,
    }),
  );
  landMesh = land;
  land.receiveShadow = true;
  world.add(land);
  physics?.free();
  physics = new R.World({ x: 0, y: -9.81, z: 0 });
  physics.createCollider(
    R.ColliderDesc.cuboid(edge, 0.2, edge).setTranslation(0, -0.2, 0),
  );
  if (marks?.tex) marks.tex.dispose();
  let c = document.createElement("canvas");
  c.width = c.height = mobileDevice ? 1024 : $i("quality") === 2 ? 1024 : 2048;
  marks = c.getContext("2d");
  marks.scale(c.width / 200, c.width / 200);
  marks.translate(100, 100);
  let tex = mapTex(c);
  tex.generateMipmaps = false;
  tex.minFilter = T.LinearFilter;
  marks.tex = tex;
  land.material.onBeforeCompile = (sh) => {
    sh.uniforms.shift = offsetUV;
    sh.uniforms.impressions = { value: tex };
    sh.uniforms.surfaceNoise = { value: surfaces[3] };
    sh.fragmentShader =
      "uniform vec2 shift;uniform sampler2D impressions;uniform sampler2D surfaceNoise;\n" +
      sh.fragmentShader.replace(
        "#include <map_fragment>",
        `
 vec2 full7=vMapUv+shift;
 vec2 uv7=fract(full7);
 vec3 land7=texture2D(map,uv7).rgb;
 float remote=smoothstep(1.14,1.25,abs(full7.y-.5));
 vec3 organic=texture2D(map,vec2(.49,.68)+.12*fract(full7*6.1)).rgb;
 land7=mix(land7,organic,remote);
 diffuseColor.rgb*=land7;
 vec4 details=texture2D(impressions,vMapUv);
 float grit=texture2D(surfaceNoise,fract(vMapUv*32.)).r;
 diffuseColor.rgb*=clamp(.69+grit*4.7,.76,1.34);
 diffuseColor.rgb=mix(diffuseColor.rgb,details.rgb,details.a);
 `,
      );
  };

  holes = [];
  particles = [];
  fragments = [];
  people.clear();
  smokes.clear();
  selectedHouse = null;
  under = false;
  underground.clear();
  undergroundPath = [];
  lastShadow = 0;
}
function imprint(...args) {
  if (marksList.length > 6500) marksList.splice(0, 1500);
  marksList.push(args);
  paintMark(...args);
}
function paintMark(x, z, size, c, angle = 0, h = size) {
  x -= tx;
  z -= tz;
  if (Math.abs(x) > 103 || Math.abs(z) > 103) return;
  marks.save();
  marks.fillStyle = c;
  marks.translate(x, z);
  marks.rotate(angle);
  marks.beginPath();
  marks.ellipse(0, 0, size, h, 0, 0, Math.PI * 2);
  marks.fill();
  marks.restore();
  marks.dirty = true;
}
function deform(x, z, radius, depth, trench = false) {
  if (!dry && Math.abs(x) < 9.5) return;
  x -= tx;
  z -= tz;
  let p = terrain.attributes.position,
    col = terrain.attributes.color;
  for (
    let j = Math.max(0, Math.floor((100 + z - radius) * scale));
    j <= Math.min(seg, Math.ceil((100 + z + radius) * scale));
    j++
  )
    for (
      let k = Math.max(0, Math.floor((100 + x - radius) * scale));
      k <= Math.min(seg, Math.ceil((100 + x + radius) * scale));
      k++
    ) {
      let i = k + j * stride,
        d = Math.hypot(p.getX(i) - x, p.getZ(i) - z) / radius;
      if (d > 1) continue;
      let h = trench
        ? -depth * clamp((0.91 - d) * 3, 0, 1)
        : -depth * (1 - d * d) ** 2;
      if (d > 0.81 && p.getY(i) > -0.1)
        p.setY(i, Math.max(p.getY(i), 0.04 + r() * 0.17));
      else p.setY(i, Math.min(h, p.getY(i)));
      let b = clamp(0.15 + d * 0.43 + r() * 0.09, 0.12, 1);
      col.setXYZ(i, b, b * 0.85, b * 0.71);
    }
  groundDirty = true;
}
function crater(x, z, size, save = true) {
  if ((!dry && Math.abs(x) < 9.5) || inside(x, z)) return;
  if (save && holes.length < 360) holes.push([x, z, size]);
  deform(x, z, size, size * 0.33);
  imprint(x, z, size * 0.8, "#211e1966");
  for (let i = 0; i < 24; i++) {
    let a = r() * 6.28,
      d = r() * size * 1.5;
    imprint(
      x + d * Math.sin(a),
      z + d * Math.cos(a),
      0.04 + r() * 0.23,
      "#2a241da9",
    );
  }
}
function cutDitch(t) {
  let d = t.progress * t.l;
  for (let i = t.built || 0; i <= d && d > 0; i += 0.29) {
    let x = t.x + ((t.x2 - t.x) * i) / t.l,
      z = t.z + ((t.z2 - t.z) * i) / t.l;
    deform(x, z, 1.42, 1.22, true);
    imprint(x, z, 0.86, "#2f201da0");
    t.built = i + 0.29;
  }
  t.m.scale.set(1, 1, Math.max(0.001, t.progress));
}
function grove() {
  for (let i = 0; i < 4; i++) {
    let tex = new T.Texture(trees);
    tex.colorSpace = T.SRGBColorSpace;
    tex.repeat.set(0.49, 0.49);
    tex.offset.set(0.005 + (i % 2) * 0.5, 0.505 - (i >> 1) * 0.5);
    tex.needsUpdate = true;
    let m = new T.MeshLambertMaterial({
      map: tex,
      alphaTest: 0.43,
      side: T.DoubleSide,
      color: 0xd2c8b8,
    });
    let count = Math.round((dry ? 48 : 165) * ($i("quality") === 3 ? 1.45 : 1)),
      g = new T.InstancedMesh(new T.PlaneGeometry(1, 1), m, count * 6);
    m.onBeforeCompile=(s)=>{
      s.uniforms.wind9=sway7;
      s.vertexShader="uniform float wind9;\n"+s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n transformed.x+=.012*pow(position.y+.5,2.)*sin(wind9*1.64+instanceMatrix[3].x*.46+instanceMatrix[3].z*.19);");
    };
    g.castShadow = g.receiveShadow = true;
    forest.push({ g, i, count });
    world.add(g);
    world.add(g);
  }
}
// Batch only structural box meshes. Keep original transforms for ray hits, doors and panel damage.
let mobileHouses = new Map();
const mobileFrustum = new T.Frustum(),
  projectionView = new T.Matrix4(),
  boundsMobile = new T.Sphere();
function drawMobileHouses() {
  for (const bucket of mobileHouses.values()) bucket.count = 0;
  for (const b of houses) {
    if (!b.root.visible) continue;
    let cut9=!under&&span<35&&cam.position.y<b.h+.6&&Math.abs(cam.position.x-b.x)<b.w/2+.3&&Math.abs(cam.position.z-b.z)<b.d/2+.3;
    b.root.updateMatrixWorld(true);
    b.root.traverseVisible((o) => {
      if (!o.userData.structure || (cut9&&o.matrixWorld.elements[13]>cam.position.y-.15)) return;
      const mat = o.material,
        key = mat.map || (mat.emissive.getHex() !== 0 ? "glass" : "plain");
      let mesh = mobileHouses.get(key);
      if (!mesh || mesh.count >= mesh.instanceMatrix.count) {
        const limit = mesh ? mesh.count * 2 : 512;
        const fresh = new T.InstancedMesh(
          geos[0],
          new T.MeshStandardMaterial({ map: mat.map, emissive: mat.emissive }),
          limit,
        );
        if (key !== "glass") surface7(fresh.material);
        fresh.frustumCulled = false;
        fresh.castShadow = fresh.receiveShadow = true;
        fresh.count = 0;
        if (mesh) {
          fresh.instanceMatrix.array.set(mesh.instanceMatrix.array);
          fresh.setColorAt(0, col);
          fresh.instanceColor.array.set(mesh.instanceColor.array);
          fresh.count = mesh.count;
          world.remove(mesh);
          mesh.material.dispose();
          mesh.dispose();
        }
        world.add(fresh);
        mobileHouses.set(key, fresh);
        mesh = fresh;
      }
      mesh.setMatrixAt(mesh.count, o.matrixWorld);
      mesh.setColorAt(mesh.count++, mat.color);
    });
  }
  for (const mesh of mobileHouses.values()) {
    mesh.visible = mesh.count > 0;
    if (mesh.visible) {
      mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
    }
  }
}
function building(x, z, w, d, h) {
  let b = {
    x,
    z,
    w,
    d,
    h,
    hp: 100,
    root: group(world, x, 0, z),
    panels: [],
    stage: 0,
    colliders: [],
  };
  houses.push(b);
  let roof = (b.roof = group(b.root)),
    c = pick([0xb8a58d, 0xfff1d6, 0xb9bcc0, 0xefdcbf]),
    tiles = pick([0xe4c9ad, 0xa1a29e, 0xffffff, 0xcaaf95]);
  let concrete = new T.MeshStandardMaterial({ color: c, map: surfaces[2] }),
    red = new T.MeshStandardMaterial({ color: tiles, map: surfaces[1] }),
    trim = new T.MeshStandardMaterial({ color: 0x3b3430 }),
    stone = new T.MeshStandardMaterial({ color: 0x8d8171 }),
    glass = new T.MeshStandardMaterial({
      color: atmosphere === 3 ? 0xffb764 : 0x253033,
      emissive: atmosphere === 3 ? 0x91580f : 0,
    });
  function cube(parent, m, x, y, z, w, h, d, rx = 0) {
    let a = new T.Mesh(geos[0], m);
    {
      a.userData.structure = true;
      m.visible = false;
    }
    a.scale.set(w, h, d);
    a.position.set(x, y, z);
    a.rotation.x = rx;
    a.castShadow = a.receiveShadow = true;
    parent.add(a);
    return a;
  }
  if (h > 5) {
    b.floor = cube(b.root, stone, 0, 2.8, 0, w - 0.38, 0.11, d - 0.38);
    cube(b.root, stone, 0, 2.8, d * 0.5 + 0.65, w * 0.62, 0.21, 1.54);
    cube(b.root, trim, 0, 3.69, d * 0.5 + 1.39, w * 0.62, 0.091, 0.091);
    for (let a = -2; a <= 2; a++)
      cube(b.root, trim, a, 3.22, d * 0.5 + 1.39, 0.05, 0.92, 0.05);
  }
  cube(b.root, stone, 0, 0.064, 0, w, 0.15, d);
  cube(
    b.root,
    new T.MeshStandardMaterial({ color: 0x796650, map: surfaces[2] }),
    0,
    0.18,
    0,
    w - 0.45,
    0.09,
    d - 0.45,
  );
  for (let j = 1; j < 9; j++)
    cube(b.root, trim, 0, 0.235, (j / 10 - 0.5) * d, w - 0.45, 0.02, 0.038);
  let table = (b.table = cube(
    b.root,
    trim,
    -1.24,
    0.59,
    1.22,
    1.39,
    0.14,
    0.76,
  ));
  for (let f of [-1, 1])
    cube(b.root, stone, -1.24 + f * 0.58, 0.38, 1.22, 0.12, 0.52, 0.56);
  for (let j = 0; j < 3; j++)
    cube(b.root, trim, w * 0.34, 0.56, -d * 0.31 + j * 0.67, 0.67, 0.74, 0.62);
  imprint(x, z, w * 0.68, "#231a124e", 0, d * 0.71);

  for (let k of [-1, 1]) {
    cube(
      roof,
      red,
      0,
      h + d * 0.115,
      k * d * 0.26,
      w + 0.9,
      0.24,
      d * 0.62,
      k * 0.44,
    );
    cube(roof, trim, 0, h - 0.08, k * d * 0.5, w + 0.63, 0.16, 0.17);
    if (k === 1)
      for (let j = 0; j < 6; j++)
        cube(roof, concrete, 0, h + j * d * 0.035, 0, w, 0.26, d * (1 - j / 6));
  }
  if((Math.round(x+z)&1)===0){
   cube(roof,trim,-w*.28,h+1.4,0,.064,2.8,.064);
   for(let j=0;j<3;j++)cube(roof,trim,-w*.28,h+2.25+j*.22,0,.78+j*.15,.045,.042);
  }
  cube(roof, stone, w * 0.27, h + 1, -0.83, 0.83, 2.98, 0.84);
  cube(roof, trim, w * 0.27, h + 2.48, -0.83, 0.97, 0.17, 0.97);
  for (let i = 0; i < 4; i++) {
    let face = group(b.root),
      side = i % 2 ? d : w;
    face.rotation.y = (i * PI) / 2;
    face.position.set(
      (Math.sin((i * PI) / 2) * (i % 2 ? w : d)) / 2,
      0,
      (Math.cos((i * PI) / 2) * (i % 2 ? w : d)) / 2,
    );
    let rb = physics.createCollider(
      R.ColliderDesc.cuboid(
        i % 2 ? 0.15 : w / 2,
        h / 2,
        i % 2 ? d / 2 : 0.15,
      ).setTranslation(x + face.position.x, h / 2, z + face.position.z),
    );
    b.colliders.push(rb);
    for (let j = 0; j < 3; j++) {
      let xx = ((j - 1) * side) / 3,
        m = group(face, xx, 0, 0);
      b.panels.push(m);
      cube(m, concrete, 0, h * 0.5, 0, side / 3 + 0.02, h, 0.28);
      cube(m, stone, 0, 0.34, 0.08, side / 3, 0.65, 0.24);
      for (let y = 1.68; y < h - 0.1; y += 2.8) {
        if (j === 1 && i === 0 && y < 2) {
          b.door = cube(m, trim, 0, 1.14, 0.18, 1.29, 2.29, 0.12);
          cube(m, stone, 0, 0.15, 0.46, 1.65, 0.3, 0.75);
          continue;
        }
        if(i===0&&j===0&&y<2){
          cube(m,stone,0,2.73,.42,1.04,.51,.48);
          for(let k=-1;k<=1;k++)cube(m,trim,0,2.73+k*.103,.67,.76,.043,.02);
        }
        cube(m, glass, 0, y, 0.155, 1.12, 1.38, 0.05);
        cube(m, stone, 0, y - 0.68, 0.2, 1.31, 0.1, 0.19);
        cube(m, trim, 0, y, 0.2, 0.07, 1.38, 0.08);
        cube(m, trim, 0, y + 0.18, 0.2, 1.12, 0.06, 0.09);
      }
    }
  }
  cube(b.root, stone, 0, 0.54, -0.7, w * 0.52, 0.78, 0.19);
  cube(b.root, stone, 1.4, 0.49, 0.32, 0.18, 0.89, 2);
}
function damage(b, amount, x, z, quiet = false) {
  if (!b.hp) return;
  b.hp = Math.max(0, b.hp - amount);
  let next = b.hp === 0 ? 12 : Math.floor((100 - b.hp) / 10);
  while (b.stage < next) {
    let panel = b.panels
      .filter((a) => a.visible)
      .sort(
        (a, c) =>
          a.getWorldPosition(V()).distanceTo(V(x, 0, z)) -
          c.getWorldPosition(V()).distanceTo(V(x, 0, z)),
      )[0];
    if (!panel) break;
    panel.visible = false;
    b.stage++;
    let p = panel.getWorldPosition(V());
    if (!quiet) {
      burst7(p);
      debris(p.x, 2, p.z, 4);
      cloud(p.x, 2, p.z, 1.7, "dust");
    }
    imprint(p.x, p.z, 1.4, "#221a1585");
    for (let k = 0; k < 6; k++) {
      let a = part(
        dyn,
        p.x + (r() - 0.5) * 2,
        0.24 + r() * 0.41,
        p.z + (r() - 0.5) * 1.61,
        r() * 0.9 + 0.39,
        r() * 0.88 + 0.29,
        r() * 0.76 + 0.36,
        pick([0x7f6f5f, 0x594737, 0xa99476]),
        2,
      );
      (b.rubble9??=[]).push(a);a.rotation.set(r(), r(), r());
    }
  }
  if (b.hp < 65) b.roof.visible = false;
  if (!b.hp) {
    for (let rb of b.colliders) physics.removeCollider(rb, true);
    for (let i = 0; i < 46; i++) {
      let a = part(
        dyn,
        b.x + (r() - 0.5) * b.w,
        0.25 + r() * 0.24,
        b.z + (r() - 0.5) * b.d,
        0.35 + r() * 1.42,
        0.25 + r() * 0.75,
        0.55 + r(),
        pick([0x696154, 0x574133, 0x867563]),
        2,
      );
      (b.rubble9??=[]).push(a);a.rotation.set(r(), r(), r());
    }
    if (!quiet) {
      cloud(b.x, 1, b.z, 5, "dust");
      bang(b, true);
      tell("Bina çöktü");
    }
  }
  renderer.shadowMap.needsUpdate = true;
}
function debris(x, y, z, n) {
  for (let i = 0; i < n && fragments.length < 80; i++) {
    let s = 0.07 + r() * 0.22,
      body = physics.createRigidBody(
        R.RigidBodyDesc.dynamic()
          .setTranslation(x + r() - 0.5, y + r(), z + r() - 0.5)
          .setLinvel((r() - 0.5) * 8, 1 + r() * 5, (r() - 0.5) * 8)
          .setAngvel({ x: r() * 8, y: r() * 9, z: r() * 8 }),
      );
    physics.createCollider(
      R.ColliderDesc.cuboid(s, s * 0.66, s * 0.88).setRestitution(0.3),
      body,
    );
    let m = part(
      dyn,
      x,
      y,
      z,
      s * 2,
      s * 1.32,
      s * 1.76,
      pick([0x916346, 0x988876, 0x46392e]),
    );
    fragments.push({ m, body, age: 0 });
  }
}
const cloudTexture = (() => {
  let a = document.createElement("canvas");
  a.width = a.height = 128;
  let c = a.getContext("2d");
  for (let i = 0; i < 110; i++) {
    let x = 32 + r() * 64,
      y = 32 + r() * 64,
      g = c.createRadialGradient(x, y, 0, x, y, 9 + r() * 23);
    g.addColorStop(0, "#ffffff50");
    g.addColorStop(1, "#ffffff00");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  }
  return new T.CanvasTexture(a);
})();
function cloud(x, y, z, size, kind) {
  if (particles.length > 140) return;
  let fire = kind === "fire",
    smoke = kind === "smoke",
    m = new T.Sprite(
      new T.SpriteMaterial({
        map: cloudTexture,
        depthWrite: false,
        blending: fire ? T.AdditiveBlending : T.NormalBlending,
        color: fire ? 0xff9231 : smoke ? 0x322e2b : 0xb8ac98,
        transparent: true,
        opacity: 0.86,
      }),
    );
  m.position.set(x, y, z);
  m.material.rotation = r() * PI;
  m.scale.setScalar(size * 0.3);
  smokes.add(m);
  let life = fire ? 0.65 : smoke ? 7.4 : 2.3;
  particles.push({
    m,
    life,
    time: 0,
    size,
    v: V(r() - 0.5 + wind7.x, smoke ? 2.22 : 1.17, r() - 0.5 + wind7.z),
  });
}
function blast(x, z, power = 1, skip = null) {
  shock5(x, z, power);
  let y = ground(x, z);
  if (length(focus, { x, z }) < 32) shake = 0.38 * power;
  crater(x, z, 1.62 * power);
  debris(x, y + 0.35, z, 8);
  for (let j = 0; j < 8; j++) {
    cloud(x + r() - 0.5, y + 0.98, z + r() - 0.5, 4 * power, "fire");
    cloud(
      x + r() * 3 - 1.5,
      y + 1.18,
      z + r() * 3 - 1.5,
      6 * power,
      j % 2 ? "smoke" : "dust",
    );
  }
  for (let b of houses) {
    let d = Math.hypot(
      Math.max(0, Math.abs(b.x - x) - b.w / 2),
      Math.max(0, Math.abs(b.z - z) - b.d / 2),
    );
    if (d < 4.7 * power)
      damage(b, Math.round(42 * power * (1 - d / (4.7 * power))), x, z);
  }
  for (let u of units) {
    if (u === skip || u.hp <= 0 || u.heli || u.aboard || u.trip) continue;
    let d = Math.hypot(u.x - x, u.z - z);
    if (d > 3.8 * power) continue;
    hurt(u, (1 - d / (3.8 * power)) * 64 * power, { x, z });
  }
}
function hurt(u, amount, from) {
  if (!u.hp || u.aboard || u.trip) return;
  impact5(u, amount, from);
  u.hp = Math.max(0, u.hp - amount);
  u.hit = 0.28;
  if (check6("stress6")) u.morale = Math.max(0, u.morale - amount * 0.68);
  if (!u.hp) {
    let d = length(u, from) || 1;
    down(u, (u.x - from.x) / d, (u.z - from.z) / d);
  } else if (!u.heavy && !$i("blood"))
    imprint(u.x, u.z, 0.092 + r() * 0.14, "#5b1011cd");
}
function cycleWorld(dt) {
  if (fragments.length) {
    physics.timestep = Math.max(0.001, dt);
    physics.step();
  }
  for (let j = fragments.length - 1; j >= 0; j--) {
    let f = fragments[j];
    f.m.position.copy(f.body.translation());
    f.m.quaternion.copy(f.body.rotation());
    f.age += dt;
    if (f.age > 4) {
      physics.removeRigidBody(f.body);
      if (f.m.position.y < 0.06) f.m.position.y = 0.1;
      fragments.splice(j, 1);
    }
  }
  for (let j = particles.length - 1; j >= 0; j--) {
    let a = particles[j];
    a.time += dt;
    let k = a.time / a.life;
    a.m.position.addScaledVector(a.v, dt);
    a.m.material.opacity = 0.89 * (1 - k);
    a.m.scale.setScalar(a.size * (0.42 + 1.5 * k));
    a.m.material.rotation += dt * 0.15;
    if (k >= 1) {
      smokes.remove(a.m);
      a.m.material.dispose();
      particles.splice(j, 1);
    }
  }
  if (
    groundDirty &&
    (!terrain.last || elapsed - terrain.last > 0.12 || elapsed < terrain.last)
  ) {
    terrain.last = elapsed;
    terrain.attributes.position.needsUpdate = true;
    terrain.attributes.color.needsUpdate = true;
    terrain.computeVertexNormals();
    terrain.computeBoundingSphere();
    groundDirty = false;
  }
  for (let b of houses)
    if (b.floor)
      b.floor.visible =
        b.hp > 40 && units.some((u) => u.hp && u.garrison === b && u.level);
  for (let b of houses)
    b.roof.visible =
      b.hp >= 65 &&
      !(span < 29 && length(focus, b) < 12) &&
      !units.some((u) => u.hp && !u.heli && u.garrison === b);
  if (marks.dirty && elapsed - windTime > 0.26) {
    marks.tex.needsUpdate = true;
    marks.dirty = false;
    windTime = elapsed;
  }
  if (
    elapsed - lastShadow >
    (mobileDevice
      ? [0.5, 0.24, 0.16, 0.1][mobileTier()]
      : $i("quality") === 2
        ? 0.48
        : 0.085)
  ) {
    renderer.shadowMap.needsUpdate = true;
    lastShadow = elapsed;
  }
}
function infantry(u) {
  let model = (u.model = cloneSoldier(models[u.team]));
  model.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = o.receiveShadow = true;
      o.frustumCulled = false;
    }
  });
  people.add(model);
  u.joints = {};
  model.traverse((o) => {
    if (o.isBone) u.joints[o.name] = o;
  });
  model.scale.setScalar(0.956 + r() * 0.091);
  dress6(u);
  model.rotation.y = u.body.rotation.y;
  u.body.visible = false;
  if (u.med) {
    let tag = new T.Mesh(geos[0], new T.MeshBasicMaterial({ color: 0xf3e9dc }));
    tag.scale.set(0.27, 0.19, 0.025);
    tag.position.set(0, 0.37, -0.412);
    u.joints.Spine.add(tag);
  }
}
function animateMan(u, dt, moving, crouch) {
  let b = u.joints,
    j = u.t,
    q = Math.sin(j),
    limp = u.hp < 48;
  u.model.position.set(
    u.x,
    ground(u.x, u.z) + (u.garrison ? 0.23 + u.level * 2.65 : 0.02),
    u.z,
  );
  let desired = u.body.rotation.y,
    rot = u.model.rotation.y;
  u.model.rotation.y +=
    Math.atan2(Math.sin(desired - rot), Math.cos(desired - rot)) *
    Math.min(1, dt * 11);
  b.Hips.position.y =
    0.92 +
    (moving ? Math.abs(q) * 0.058 : -0.045) -
    (crouch ? 0.32 : limp ? 0.09 : 0);
  b.Spine.rotation.set(
    (moving ? 0.26 : 0.09) +
      (u.hit > 0 ? -0.3 : 0) +
      (u.patient ? 0.41 : 0) +
      (u.job ? 0.5 + 0.22 * q : 0),
    0.08 * q,
    limp ? 0.13 : 0,
  );
  b.Head.rotation.y =
    moving || u.aim ? 0 : 0.32 * Math.sin(elapsed * 0.93 + u.uid);
  b.Spine.rotation.x += 0.014 * Math.sin(elapsed * 2.3 + u.uid);
  b.Head.rotation.x = -b.Spine.rotation.x * 0.57;
  for (let id of ["L", "R"]) {
    let sign = id === "L" ? 1 : -1,
      a = q * sign;
    b["Thigh" + id].rotation.x = moving
      ? a * (limp && id === "L" ? 0.32 : 0.64) - 0.23
      : crouch
        ? -1.1
        : -0.25 + sign * 0.17 * Math.cos(u.uid * 7);
    b["Shin" + id].rotation.x = moving
      ? 0.26 + 0.75 * Math.max(-a, 0)
      : crouch
        ? 1.86
        : 0.32 - sign * 0.08;
    b["Thigh" + id].rotation.z = moving ? 0 : sign * -0.13;
    b["Arm" + id].rotation.x = u.job
      ? 0.48 * Math.sin(elapsed * 9)
      : moving
        ? 0.18 * a
        : 0;
    b["Elbow" + id].rotation.z = 0.12 * sign;
    if (u.yielded) b["Arm" + id].rotation.x = -2.68;
    if (u.prone && !u.job && !u.garrison) {
      b.Hips.position.y = 0.22;
      b.Hips.rotation.x = 1.49;
      b.Spine.rotation.x = -0.12;
      b.Head.rotation.x = -0.99;
      b["Thigh" + id].rotation.x = a * 0.17;
      b["Shin" + id].rotation.x = 0.08;
      b["Arm" + id].rotation.x = -2.2 + a * 0.13;
    } else b.Hips.rotation.x = 0;
  }
  pose7(u, dt, moving, crouch);
  idle8(u, moving);
}
function syncFallen(u) {
  let p = u.rig.p,
    b = u.joints,
    model = u.model;
  model.position.set(0, 0, 0);
  model.rotation.set(0, 0, 0);
  b.Hips.position.copy(p[0].p);
  function align(bone, i, j, x, y, z) {
    let d = p[j].p.clone().sub(p[i].p).normalize();
    let parent = bone.parent.getWorldQuaternion(new T.Quaternion()).invert();
    bone.quaternion.copy(
      parent.multiply(
        new T.Quaternion().setFromUnitVectors(V(x, y, z).normalize(), d),
      ),
    );
  }
  align(b.Hips, 0, 1, 0, 1, 0);
  b.Spine.rotation.set(0, 0, 0);
  align(b.Head, 1, 2, 0, 1, 0);
  for (let k of [3, 7]) {
    let id = k === 3 ? "L" : "R";
    align(b["Thigh" + id], 0, k, 0, -1, 0);
    align(b["Shin" + id], k, k + 1, 0, -1, 0);
    align(b["Arm" + id], 1, k + 2, 0, -0.25, 0.12);
    align(b["Elbow" + id], k + 2, k + 3, 0, 0.06, 0.22);
  }
  u.rig.group.visible = false;
}
function tracks(u) {
  if (
    length(focus, u) > 116 ||
    u.heli ||
    (u.lastTrack && length(u, u.lastTrack) < (u.car ? 0.39 : 0.72))
  )
    return;
  u.lastTrack = { x: u.x, z: u.z };
  let a = -u.body.rotation.y;
  if (u.car)
    for (let k of [-1.35, 1.35])
      imprint(
        u.x + Math.cos(a) * k,
        u.z + Math.sin(a) * k,
        0.31,
        "#241c1780",
        a,
        0.21,
      );
  else {
    let k = (u.foot = !u.foot) ? 0.127 : -0.127;
    imprint(
      u.x + Math.cos(a) * k,
      u.z + Math.sin(a) * k,
      0.119,
      "#211a1577",
      a,
      0.21,
    );
  }
}
function drawTunnel() {
  underground.clear();
  if (tunnels.length !== 2) return;
  let [a, b] = tunnels,
    l = length(a, b),
    room = group(underground, a.x, 0, a.z);
  room.rotation.y = Math.atan2(b.x - a.x, b.z - a.z);
  let box = (x, y, z, w, h, d, c) => {
    let m = new T.Mesh(geos[0], new T.MeshLambertMaterial({ color: c }));
    m.scale.set(w, h, d);
    m.position.set(x, y, z);
    room.add(m);
  };
  decorateTunnel8(room, l, box);
  box(0, -0.12, l / 2, 4, 0.21, l + 1, 0x967753);
  for (let i = 0; i <= l; i += Math.max(2, l / 120)) {
    for (let s of [-1, 1]) {
      box(s * 2, 0.48, i, 0.24, 1.3, 2, 0x635748);
      box(s * 1.83, 0.67, i, 0.26, 1.54, 0.28, 0x473626);
    }
    box(0, 0.011, i, 3.8, 0.02, 0.084, 0x63523a);
    if (i % 6 === 0) box(1.65, 1.24, i, 0.26, 0.25, 0.24, 0xffd074);
  }
  for (let i of [0, l]) {
    box(0, -0.13, i, 6, 0.22, 5, 0x987754);
    for (let j = 0; j < 6; j++)
      box(-0.94, 0.1 + j * 0.16, i + j * 0.33 - 1, 1.5, 0.15, 0.32, 0x73726c);
  }
}
function layer(value) {
  under = value;
  if (!under) $("scene8").hidden = true;
  world.visible = !under;
  smokes.visible = !under;
  underground.visible = under;
  for (let m of mobileMeshes) m.visible = !under;
  $("layer").textContent = under ? "Yüzeye dön" : "Yeraltı";
  scene.background.set(under ? 0x0e1316 : 0xb5bfbe);
  if (under) {
    if (tunnels.length < 2) return;
    focus.set(
      (tunnels[0].x + tunnels[1].x) / 2,
      0,
      (tunnels[0].z + tunnels[1].z) / 2,
    );
    span = zoomTarget = clamp(12 + length(...tunnels) * 1.3, 19, 115);
  }
  renderer.shadowMap.needsUpdate = true;
}
function ride(u, dt) {
  let q = u.trip,
    a = tunnels[q.from],
    b = tunnels[1 - q.from];
  q.f = Math.min(1, q.f + (dt * 4) / length(a, b));
  u.x = a.x + (b.x - a.x) * q.f;
  u.z = a.z + (b.z - a.z) * q.f;
  u.t += dt * 9;
  u.body.rotation.y = Math.atan2(b.x - a.x, b.z - a.z);
  animateMan(u, dt, true, false);
  u.model.position.y = 0.08;
  if (q.f >= 1) {
    u.trip = null;
    tell("Geçiş tamamlandı");
  }
}
function loadCrew() {
  let apc =
    squad().find(
      (v) => [2, 3, 7, 8].includes(v.kind) && (!v.heli || v.landed),
    ) ||
    living(3)
      .filter((v) => [2, 3, 7, 8].includes(v.kind) && (!v.heli || v.landed))
      .sort(
        (a, b) =>
          length(a, squad()[0] || focus) - length(b, squad()[0] || focus),
      )[0];
  if (!apc) return tell("Zırhlı araç gerekli");
  let riders = units.filter((v) => v.aboard === apc);
  apc.rampTime = 3;
  if (riders.length) {
    unload(apc);
    return;
  }
  let a = squad()
    .filter((u) => !u.heavy && !u.trip && !u.aboard && length(apc, u) < 12)
    .slice(0, 6);
  if (!a.length) return tell("Araca yakın piyade seç");
  for (let u of a) {
    detach(u);
    u.job = null;
    u.path = [];
    u.aboard = apc;
    u.garrison = null;
  }
  tell(a.length + " asker araçta");
  select(apc.id);
  solo = [apc];
}
function unload(apc) {
  let a = apc.body.rotation.y,
    i = 0;
  for (let u of units.filter((u) => u.aboard === apc)) {
    let x = clamp(apc.x - 3.3 * Math.sin(a), -edge, edge),
      z = clamp(apc.z - 3.3 * Math.cos(a), -edge, edge);
    u.x = inside(x, z) || river(x, z) ? apc.x : x;
    u.z = inside(x, z) || river(x, z) ? apc.z : z;
    u.aboard = null;
    order(u, u.x + Math.cos(i) * 3, u.z + Math.sin(i) * 3);
    i++;
  }
}
function strike(v) {
  let b = houses.find(
    (b) =>
      b.hp > 0 &&
      Math.abs(v.x - b.x) < b.w / 2 + 1 &&
      Math.abs(v.z - b.z) < b.d / 2 + 1,
  );
  if (mode === "enter") {
    if (!b) return tell("Ayakta bir bina seç");
    let a = squad()
      .filter((u) => !u.heavy && !u.trip && !u.aboard)
      .slice(0, 6);
    a.forEach((u, j) => {
      order(
        u,
        b.x + Math.sin(b.root.rotation.y) * (b.d / 2 + 1),
        b.z + Math.cos(b.root.rotation.y) * (b.d / 2 + 1),
      );
      u.enter = b;
      u.slot = j;
    });
    mode = "";
    return tell(a.length ? "Bina girişi işaretlendi" : "Piyade seç");
  }
  if (prep) return tell("Hazırlıkta atış kapalı");
  if (cease) return tell("Önce ateşkesi kaldır");
  let u = squad().find(
    (u) =>
      u.heavy &&
      !u.landed &&
      u.ammo > 0 &&
      !u.med &&
      length(u, v) < 42 &&
      !u.reload,
  );
  if (!u) return tell("Yakındaki hazır zırhlı, tank veya helikopteri seç");
  u.reload = 1.6;
  let target = { x: v.x, z: v.z, groundShot: true, hp: 1 };
  u.body.rotation.y = Math.atan2(v.x - u.x, v.z - u.z);
  if (u.turret) u.turret.rotation.y = 0;
  fire(u, target);
  selectedHouse = b;
  tell("Atış • Yeniden dolum 1,6 sn");
}
function testRange() {
  spawn(current, 4, -22, 1);
  spawn(current, 2, -31, 1);
  for (let i = 0; i < 6; i++)
    spawn(current, 0, -26 + i * 1.32, 4, i < 3 ? 0 : 1);
  spawn(current, 1, -27, -3, 2);
  let v = spawn(current, 0, -16, -3);
  down(v, 1, 0);
  v.demo = true;
  let b = houses.find((b) => b.x === -16) || houses[0];
  damage(b, 43, b.x, b.z + 4, true);
  crater(-11, -8, 1.82);
  dig(-35, -6, -25, -6, 1);
  dig(-25, -6, -22, -9, 1);
  selectedHouse = b;
}

function down(u, dx, dz) {
  u.root.visible = true;
  u.pending = [];
  if (u.tow) {
    u.tow.towed = null;
    u.tow = null;
  }
  if (u.heavy) unload(u);
  if (u.heavy) {
    u.body.traverse((b) => {
      if (b.isMesh) {
        let clr = 0x272421;
        if (!paints.has(clr))
          paints.set(clr, new T.MeshStandardMaterial({ color: clr }));
        b.material = paints.get(clr);
      }
    });
  }
  u.profile.wounds++;
  u.hp = 0;
  u.path = [];
  detach(u);
  u.job = null;
  if (u.evac) dropPatient(u);
  if (u.heavy) {
    u.crash = true;
    u.vertical = 0;
    u.slide = V(dx * 2, 0, dz * 2);
    if (!u.heli) {
      puff(u.x, 1, u.z, 9, true);
      bang(u, true);
      debris(u.x, 1, u.z, 9);
      cloud(u.x, 1, u.z, 6, "fire");
      crater(u.x, u.z, 2.18);
    }
    return;
  }
  createRig(u, dx, dz);
  u.wound = 24;
  injuries++;
  u.fall = 0;
  u.velocity = V(dx * 1.83, 1.56, dz * 1.83);
  u.body.rotation.y = Math.atan2(dx, dz);
  stain(u);
}
function fallen(u, dt) {
  if (u.heavy) {
    if (u.heli && u.body.position.y > 0.85) {
      u.vertical -= 9.81 * dt;
      u.body.position.y += dt * u.vertical;
      u.body.rotation.z += dt;
      u.body.rotation.y += dt * 2;
      u.blades.rotation.y += dt * 18;
      if (u.body.position.y <= 0.85) {
        u.body.position.y = 0.82;
        puff(u.x, 1, u.z, 9, true);
        bang(u, true);
        debris(u.x, 1, u.z, 9);
        cloud(u.x, 1, u.z, 6, "fire");
        crater(u.x, u.z, 2.18);
      }
    }
    if (r() < dt * 4) {
      cloud(u.x, 1, u.z, 3, "smoke");
      cloud(u.x, 0.8, u.z, 1.5, "fire");
    }
    return;
  }
  u.fall = Math.min(1, u.fall + dt * 1.8);
  u.acc = (u.acc || 0) + dt;
  while (u.acc >= 1 / 60) {
    stepRig(u, 1 / 60);
    u.acc -= 1 / 60;
  }
  if (u.wound && !u.helper && !u.demo) {
    u.wound = Math.max(0, u.wound - dt);
    if (!u.wound) stain(u);
  }
  u.root.position.set(u.x, 0.12, u.z);
}
function aid(u, v) {
  detach(u);
  u.patient = v;
  v.helper = u;
  u.path = [];
  u.rope = streak(0xe6c187);
  u.care = 0;
}
function treat(u, dt) {
  let v = u.patient,
    d = length(u, v);
  if (!v.wound || d > 17) {
    detach(u);
    return;
  }
  if (v.fall < 1) return;
  u.body.rotation.y = Math.atan2(v.x - u.x, v.z - u.z);
  if (d > 1.85) {
    let k = (dt * 2.6) / d,
      x = v.x + (u.x - v.x) * k,
      z = v.z + (u.z - v.z) * k;
    if (
      inside(x, z) ||
      river(x, z) ||
      units.some((a) => a.car && a !== u && length(a, { x, z }) < 1.53)
    ) {
      detach(u);
      return;
    }
    if (!$i("blood")) imprint(v.x, v.z, 0.124, "#53161680");
    v.x = x;
    v.z = z;
    v.body.rotation.y = Math.atan2(u.x - v.x, u.z - v.z);
    line(
      u.rope,
      V(u.x, 0.94 + ground(u.x, u.z), u.z),
      v.rig?.p[1].p || V(v.x, 0.39, v.z),
      0.073,
    );
  } else {
    u.rope.visible = false;
    u.care += dt;
    if (u.care > (u.med ? 2.2 : 4)) {
      if ((u.transport || u.kind === 6) && evacuate(u, v)) return;
      u.profile.help++;
      releaseRig(v);
      v.wound = 0;
      v.hp = 52;
      v.demo = false;
      v.body.position.y = 0;
      v.body.rotation.set(0, 0, 0);
      v.arms.forEach((a) => (a.rotation.z = 0));
      v.legs.forEach((a) => (a.thigh.rotation.z = 0));
      v.rescued++;
      saves++;
      detach(u);
      if (u.team === current) tell("Yaralı yeniden görevde");
    }
  }
}
function dig(x, z, x2, z2, progress = 0) {
  let l = Math.hypot(x - x2, z - z2),
    m = group(dyn, x, -1.17, z);
  m.rotation.y = Math.atan2(x2 - x, z2 - z);
  part(m, 0, 0.02, l / 2, 1.31, 0.04, l, 0x30261d);
  for (let i = 0.28; i < l; i += 0.55) {
    part(m, 0, 0.038, i, 1.18, 0.05, 0.48, 0x5e4531);
    for (let s of [-1, 1]) {
      part(m, s * 0.99, 0.58, i, 0.23, 1.37, 0.56, 0x71553c, 0);
      part(m, s * 1.02, 1.31, i, 0.56, 0.26, 0.71, 0x95845d, 2);
    }
  }
  let tr = { x, z, x2, z2, l, m, progress };
  trenches.push(tr);
  cutDitch(tr);
  return tr;
}
function covered(u) {
  return (
    !u.heavy &&
    trenches.some((t) => {
      let f = clamp(
        ((u.x - t.x) * (t.x2 - t.x) + (u.z - t.z) * (t.z2 - t.z)) / (t.l * t.l),
        0,
        t.progress,
      );
      return (
        Math.hypot(u.x - t.x - f * (t.x2 - t.x), u.z - t.z - f * (t.z2 - t.z)) <
          1.19 && t.progress > 0.05
      );
    })
  );
}
function clearLine(a, b) {
  if (a.heli || b.heli) return true;
  if (a.garrison || b.garrison) return length(a, b) < (a.level ? 28 : 18);
  let d = length(a, b);
  for (let i = 0; i < d; i += 1)
    if (inside(a.x + ((b.x - a.x) * i) / d, a.z + ((b.z - a.z) * i) / d))
      return false;
  return true;
}
function fire(u, v) {
  if (prep || cease || u.landed || u.yielded || u.profile.engineOff) return;
  if ($i("economy") && u.ammo <= 0) return;
  if ($i("economy")) u.ammo--;
  u.xp++;
  let a = V(u.x, height(u) + ground(u.x, u.z), u.z),
    b = V(v.x, (v.groundShot ? 0.16 : height(v)) + ground(v.x, v.z), v.z),
    d = b.sub(a),
    duration = d.length() / (u.tank ? 53 : 93);
  d.x += (r() - 0.5) * 1.18;
  d.z += (r() - 0.5) * 1.18;
  shots.push({
    a,
    d,
    duration,
    t: 0,
    v,
    u,
    m: streak(u.team ? 0xff792f : 0xffec91),
  });
  bang(u);
  puff(u.x, a.y, u.z, 1);
  u.wait = (u.heavy ? 1.1 : 0.86) + r() * 0.69;
}
function fx(dt) {
  for (let j = shots.length - 1; j >= 0; j--) {
    let q = shots[j],
      { a, d, v, u, m } = q;
    q.t += dt;
    let f = Math.min(1, q.t / q.duration);
    let pos = a.clone().addScaledVector(d, f);
    pos.y += 4.905 * q.duration * q.duration * f * (1 - f);
    line(
      m,
      a.clone().addScaledVector(d, Math.max(0, f - 0.17)),
      pos,
      u.tank ? 0.113 : 0.052,
    );
    if (f >= 1) {
      if (v.groundShot) {
        blast(pos.x, pos.z, u.tank ? 1.32 : 1);
        bang(pos, true);
      } else if (
        v.hp > 0 &&
        !v.aboard &&
        !v.trip &&
        Math.hypot(v.x - pos.x, v.z - pos.z) < (v.heavy ? 2.1 : 0.92)
      ) {
        let dmg =
          (u.tank ? 56 : u.heli ? 18 : u.car ? 22 : 13) *
          (covered(v) ? 0.38 : v.stop ? 0.77 : 1) *
          (v.heavy && !u.heavy ? 0.52 : 1) *
          (v.garrison?.hp ? (v.garrison.barricade ? 0.4 : 0.54) : 1);
        hurt(v, dmg * scale9(), u);
        if (u.tank) blast(pos.x, pos.z, 0.8, v);
      }
      if (!v.groundShot) {
        puff(pos.x, 0.28, pos.z, u.tank ? 5 : 2, u.tank);
        if (!u.tank && r() < 0.32) imprint(pos.x, pos.z, 0.12, "#281f1cc8");
      }
      dyn.remove(m);
      shots.splice(j, 1);
    }
  }
  for (let j = effects.length - 1; j >= 0; j--) {
    let e = effects[j];
    e.t -= dt;
    e.m.position.addScaledVector(e.dir, dt);
    e.m.scale.setScalar(Math.sin((PI * e.t) / e.max) * e.size);
    if (e.t <= 0) {
      dyn.remove(e.m);
      effects.splice(j, 1);
    }
  }
}
function order(u, x, z) {
  if (u.trip || u.aboard || u.towed || u.evac) return;
  u.roam9=false;u.manual9=true;u.rest9=0;u.shift9=0;u.retreat = false;
  u.enter = null;
  u.garrison = null;
  u.level = 0;
  detach(u);
  u.pending = [];
  u.stop = false;
  u.auto = false;
  u.job = null;
  route(u, x, z);
}
function command(x, z) {
  let a = squad().filter((u) => !u.aboard && !u.trip),
    k = Math.ceil(Math.sqrt(a.length));
  a.forEach((u, i) =>
    order(
      u,
      x + ((i % k) - (k - 1) / 2) * 1.62,
      z + (Math.floor(i / k) - Math.floor((a.length - 1) / k) / 2) * 1.79,
    ),
  );
  tell(
    a.length ? "İntikal • " + a.length + " birim" : "Önce birlik ekle veya seç",
  );
}
function walk(u, dt) {
  if (
    u.yielded ||
    !u.path.length ||
    (u.heavy && u.fuel <= 0) ||
    (u.heli && u.body.position.y < 4)
  )
    return false;
  let k = u.path.at(-1),
    dx = X(k) - u.x,
    dz = Z(k) - u.z,
    d = Math.hypot(dx, dz),
    f = Math.min(
      1,
      (dt *
        pace(u, dt, d, dx, dz) *
        (u.fatigue > 80 ? 0.62 : 1) *
        (u.car && u.hp < u.max * 0.45 ? 0.5 : 1) *
        (u.hp < 48 ? 0.59 : 1)) /
        (d || 0.001),
    );
  if (d > 0.01 && !u.heavy && u!==pilot9){let a=Math.atan2(dx,dz)-u.body.rotation.y;u.body.rotation.y+=clamp(Math.atan2(Math.sin(a),Math.cos(a)),-dt*6,dt*6)}
  if(u.car && !pass9(u,dx*f,dz*f))return false;
  if (!u.heli && river(u.x + dx * f, u.z + dz * f)) {
    u.path = [];
    return false;
  }
  if(u===pilot9 && !u.heli)u.body.rotation.y=pilotYaw9;
  if (u.heavy && $i("economy")) u.fuel = Math.max(0, u.fuel - d * f * 0.01);
  u.x += dx * f;
  u.z += dz * f;
  if (f === 1) u.path.pop();
  u.t += dt * (u.prone ? 4 : 9 + (u.uid % 5) * 0.39);
  tracks(u);
  return true;
}
function hiddenUnit(u) {
  return (
    u.hp > 0 &&
    u.team === 1 &&
    scan <= 0 &&
    !u.heavy &&
    u.stop &&
    !u.patient &&
    !u.job &&
    u.wait < 0
  );
}
function tick(dt) {
  shake = Math.max(0, shake - dt * 2);
  elapsed += dt;
  manage(dt);
  simulation8(dt); step9(dt);
  sim5(dt);
  airTick(dt);
  notice -= dt;
  scan = Math.max(0, scan - dt);
  cooldown = Math.max(0, cooldown - dt);
  for (let u of units) {
    if (u.model) u.model.visible = !u.aboard && !!u.trip === under;
    if (careTick(u, dt)) continue;
    if (u.hp <= 0) {
      if (u.heavy) u.root.visible = true;
      fallen(u, dt);
      continue;
    }
    if (u.aboard) {
      u.x = u.aboard.x;
      u.z = u.aboard.z;
      u.root.visible = false;
      continue;
    }
    if (u.trip) {
      ride(u, dt);
      continue;
    }
    if (u.reload) u.reload = Math.max(0, u.reload - dt);
    if (u.ramp) {
      u.rampTime = Math.max(0, (u.rampTime || 0) - dt);
      u.ramp.rotation.x +=
        ((u.rampTime ? -2.15 : 0) - u.ramp.rotation.x) * Math.min(1, dt * 6);
    }
    if (u.hit) u.hit = Math.max(0, u.hit - dt);
    if (u.retreat && length(u, { x: home(u.team), z: 0 }) < 10) {
      u.retreat = false;
      u.morale = 62;
      u.auto = u.team !== current || observing;
    }
    if (u.enter && length(u, u.enter) < u.enter.d * 0.5 + 2.65) u.path = [];
    if (u.enter && !u.path.length) {
      let b = u.enter;
      if (b.hp && length(u, b) < b.d * 0.5 + 4) {
        u.garrison = b;
        if (b.door) {
          b.door.position.set(-0.65, 1.14, 0.78);
          b.door.rotation.y = 1.51;
        }
        u.x = b.x + ((u.slot % 3) - 1) * b.w * 0.31;
        u.z = b.z + (Math.floor(u.slot / 3) % 2 ? 1 : -1) * (b.d * 0.5 - 0.65);
        u.stop = true;
      }
      u.enter = null;
    }
    if (u.garrison && !u.garrison.hp) {
      u.garrison = null;
      u.level = 0;
      u.stop = false;
    }
    u.root.visible =
      !hiddenUnit(u) ||
      u.team === current ||
      living().some((v) => length(u, v) < 10);
    u.wait -= dt;
    u.think -= dt;
    let enemy = u.team !== current,
      active = !enemy || $i("difficulty") !== 3;
    if (u.heli) {
      if (u.profile.engineOff) {
        u.landed = true;
        u.path = [];
      }
      u.blades.rotation.y +=
        dt *
        (u.profile.engineOff ? 0 : u.landed ? 3 : 37) *
        (0.3 + 0.007 * u.parts.Rotor);
      u.tail.rotation.x += dt * 46;
      if (u.path.length) u.landed = false;
      u.body.position.y += clamp(
        (u.landed ? 1.48 : 8 + 0.21 * Math.sin(elapsed * 2)) -
          u.body.position.y,
        -dt * 2,
        dt * 2,
      );
    }
    if (u.think <= 0) {
      u.think = 0.34 + r() * 0.51; mind9(u);
      if (
        !u.patient &&
        !u.job &&
        u.med &&
        !u.stop &&
        (!u.path.length || u.auto)
      ) {
        let v = units.find(
          (v) =>
            v.team === u.team &&
            v.wound &&
            !v.helper &&
            length(u, v) < 14 &&
            clearLine(u, v),
        );
        if (v) aid(u, v);
      }
      let targets = units
        .filter(
          (v) =>
            v.hp > 0 &&
            !v.trip &&
            !v.yielded &&
            !v.aboard &&
            v.team !== u.team &&
            (!hiddenUnit(v) || length(u, v) < 10),
        )
        .sort((a, b) => length(u, a) - length(u, b));
      let range = u.heli ? 29 : u.car ? 25 : 19;
      u.aim =
        !cease && active && !u.med && !u.yielded && u.ammo > 0
          ? targets.find(
              (v) =>
                length(u, v) < (hiddenUnit(u) ? 10 : range) && clearLine(u, v),
            )
          : null;
      if (
        u.auto &&
        !u.retreat &&
        !u.evac &&
        !u.towed &&
        active &&
        !cease &&
        !u.patient &&
        !u.job &&
        !u.stop &&
        targets.length
      ) {
        if (u.aim) shift9(u);
        else if ((!u.path.length || u.refresh < elapsed) && elapsed >= (u.rest9||0)) {
          let v = decide(u, targets);
          if (!v) {
            u.path = [];
            continue;
          }
          u.refresh = elapsed + 4 + r() * 5;
          advance9(u,v);
        }
      }
    }
    let moving = false;
    if(u===pilot9)u.auto=false;
    if (u.patient) treat(u, dt);
    else if (u.job && (u.job.progress > 0 || length(u, u.job) < 1.1)) {
      let t = u.job;
      u.path = [];
      t.progress = Math.min(
        1,
        t.progress + (dt * (u.kind === 10 ? 3.8 : 1.5)) / t.l,
      );
      cutDitch(t);
      u.t += dt * 9;
      u.body.rotation.y = t.m.rotation.y;
      u.x = t.x + (t.x2 - t.x) * t.progress;
      u.z = t.z + (t.z2 - t.z) * t.progress;
      if (t.progress === 1) {
        u.job = null;
        if (u.pending?.length) {
          u.job = u.pending.shift();
          route(u, u.job.x, u.job.z);
        } else {
          u.stop = true;
          tell("Siper hazır");
        }
      }
    } else {
      moving = walk(u, dt);
      if (u.job && !moving && length(u, u.job) >= 1.1) {
        u.job = null;
        tell("Kazı noktasına ulaşılamadı");
      }
      let v = u.aim;
      if (
        v &&
        v.hp > 0 &&
        !v.aboard &&
        !v.trip &&
        !cease &&
        active &&
        !u.job &&
        clearLine(u, v)
      ) {
        let rot = Math.atan2(v.x - u.x, v.z - u.z);
        if (!moving && !u.turret && u!==pilot9){let a=rot-u.body.rotation.y;u.body.rotation.y+=clamp(Math.atan2(Math.sin(a),Math.cos(a)),-dt*6,dt*6)}
        if(u.turret){let a=rot-u.body.rotation.y-u.turret.rotation.y;u.turret.rotation.y+=clamp(Math.atan2(Math.sin(a),Math.cos(a)),-dt*2.8,dt*2.8)}
        if (u.wait <= 0 && (!u.turret||Math.cos(rot-u.body.rotation.y-u.turret.rotation.y)>.94)) {
          fire(u, v);
          if (enemy) u.wait *= [1, 1.52, 0.76, 1][$i("difficulty")];
        }
      }
    }
    let crouch = !moving && (u.stop || u.job || u.patient || covered(u));
    u.legs.forEach(({ thigh, knee }, i) => {
      let q = Math.sin(u.t + i * PI);
      thigh.rotation.x = moving ? q * 0.64 : crouch ? -0.87 : 0;
      knee.rotation.x = moving ? Math.max(0, q) * 0.71 : crouch ? 1.61 : 0.06;
    });
    if (!u.heavy) {
      u.body.position.y = crouch
        ? -0.25
        : moving
          ? Math.abs(Math.sin(u.t)) * 0.062
          : 0;
      u.arms.forEach(
        (a, i) =>
          (a.rotation.x = u.job
            ? 0.61 * Math.sin(elapsed * 8)
            : moving
              ? 0.2 * Math.sin(u.t + i * PI)
              : -0.08),
      );
    }
    motion(u, dt, moving);
    if (u.model && length(u, focus) < 159) {
      u.model.visible = u.root.visible && !under;
      animateMan(u, dt, moving, crouch);
    }
    u.root.position.set(u.x, 0.026 + (u.heli ? 0 : ground(u.x, u.z)), u.z);
    u.shadow.rotation.y = u.body.rotation.y;
    if (!u.heavy && u.team === 1 && u.stop && !u.patient)
      u.body.position.y = -0.285;
  }
  resolveContacts(dt);
  fx(dt);
  cycleWorld(dt);
  if (water) water.material.uniforms.time.value = elapsed;
  if (rain) {
    rain.position.set(focus.x, 0, focus.z);
    let a = rain.geometry.attributes.position;
    for (let i = 0; i < a.count; i++) {
      let y = a.getY(i) - dt * (atmosphere === 1 ? 26 : 3);
      a.setY(i, y < 0 ? 22 : y);
    }
    a.needsUpdate = true;
  }
}
function setup(save) {
  endFilm9();stopPilot9();props9.clear();treeCells9.clear();
  apply6(save?.six);
  atlasMode = false;
  if (save) opts.forEach((id, i) => ($(id).selectedIndex = save.options[i]));
  reset5(save);
  units = [];
  dyn.clear();
  effects = [];
  trenches = [];
  shots = [];
  serial = 0;
  tunnels = [];
  scan = cooldown = 0;
  follow = false;
  mode = "";
  anchor = null;
  elapsed = 0;
  injuries = saves = 0;
  prep = save ? save.prep : true;
  remaining = save
    ? save.remaining
    : [-1, 180, 300, 600, 900, 1800][$i("prepTime")];
  cease = prep;
  edge = [500, 1000, 2000, 4000, 5000, 10000][$i("size")] || 500;
  base = 200 * Math.floor((edge - 50) / 200);
  stock =
    save?.stock ||
    [0, 1].map(() => ({
      money: 2400,
      fuel: 600,
      supply: 900,
      wood: 650,
      men: 45,
      food: 600,
    }));
  queue = save?.queue || [];
  journal = save?.journal || [];
  sites = [];
  solo = null;
  aiClock = autoClock = 0;
  observing = save ? save.observing : [1, 3].includes($i("control"));
  current = $i("side");
  layout6(save);
  init7(save);
  reset8(save);
  initMap();
  makeChart();
  groups4 = {};
  boxStart = null;
  cinema = false;
  placeWorld();
  buildEnvironment();
  field5();
  land6();
  build7();
  optics7();
  buildAtlas8();
  windTime = 0;
  layer(false);
  let preset = $i("preset");
  if (save) {
    for (let e of edits) applyEdit(e, true);
    for (let a of save.extras) facility(...a);
    for (let [i, hp] of (save.buildings || []).entries()) {
      let b = houses[i];
      if (b) {
        damage(b, 100 - hp, b.x, b.z, true);
        if (save.barriers6?.[i]) table6(b);
      }
    }
    for (let h of save.holes || []) crater(...h);
    for (let t of save.tunnels || []) passage(t.x, t.z);
    current = save.current;
    elapsed = save.elapsed;
    saves = save.saves;
    autoClock = elapsed;
    cease = save.cease;
    for (let t of save.trenches) dig(...t);
    for (let d of save.units) {
      let u = spawn(
        d.team,
        d.kind,
        d.x,
        d.z,
        d.id,
        d.stats?.model8,
        d.stats?.origin8,
      );
      if (!d.hp && !d.stats?.recover) {
        down(u, 0, 0);
        u.wound = d.wound;
        u.demo = d.demo;
      }
      Object.assign(u, d.stats);
      u.hp = d.hp;
      u.pending = (d.pending || []).map((k) => trenches[k]);
      u.auto = d.auto;u.explicit9=d.explicit9;u.manual9=d.manual9;
      u.stop = d.stop;
      u.path = d.path;
      u.goal = d.goal;
      u.body.rotation.y = d.angle;
      if (d.job !== undefined && d.job >= 0) u.job = trenches[d.job];
    }
    save.units.forEach((d, i) => {
      let u = units[i];
      u.aboard = units[d.carrier];
      u.garrison = houses[d.room];
      u.enter = houses[d.enter];
      u.trip = d.trip;
    });
    injuries = save.injuries;
  } else if (preset === 4) {
    testRange();
  } else if (preset === 3) {
    let x = current ? 1 : -1;
    spawn(current, 1, x * 24, 0, 2);
    let v = spawn(current, 0, x * 13, 0, 0);
    down(v, 0, 0);
    v.demo = true;
  } else if (preset !== 2) {
    deploy(preset);
  }
  focus.set(
    ...(save?.view || [
      preset === 4 ? -22 : preset === 3 ? (current ? 22 : -22) : home(current),
      0,
      preset === 4 ? -7 : 0,
    ]),
  );
  angle = save?.angle ?? (current ? -0.69 : 0.69);
  span =
    save?.span ?? Math.min(45, Math.max(20, (27 * innerHeight) / innerWidth));
  zoomTarget = span;
  tilt = save?.tilt ?? 0.49;
  restore5(save);
  airSetup(save);
  start8(save);
  stream(true);
  start9(save);
  for (let u of units) if (observing) u.auto = true;
  speed = 1;
  $("speed").textContent = "1×";
  select(preset === 4 ? 3 : preset === 3 ? 2 : 0);
  resize();
  filter();
  selected6 = false;
  resume();
  tell(
    preset === 2
      ? "+ Birlik ile sahayı kur"
      : preset === 3
        ? "Sıhhiye • Otomatik kurtarma"
        : prep
          ? "Hazırlık • İki taraf da ateş etmiyor"
          : "Saha yüklendi",
  );
}
function snapshot() {
  return {
    when: Date.now(), nine:reserve9, fly9:fly.map(k=>[k.p.toArray(),k.a,k.t,k.s]),
    six: config6(),
    air7: airSave(),
    v8: store8(),
    outage6,
    barriers6: houses.map((b) => !!b.barricade),
    ...persist5(),
    view: focus.toArray(),
    span,
    angle,
    prep,
    remaining,
    observing,
    queue,
    stock,
    journal,
    extras: sites
      .filter((b) => b.extra)
      .map((b) => [b.team, b.type, b.x, b.z, true]),
    buildings: houses.map((b) => b.hp),
    holes,
    tunnels,
    options: opts.map($i),
    current,
    elapsed,
    injuries,
    saves,
    cease,
    trenches: trenches.map((t) => [t.x, t.z, t.x2, t.z2, t.progress]),
    units: units.map((u) => ({
      stats: {
        model8: u.model8,
        origin8: u.origin8,
        profile: u.profile,
        parts: u.parts,
        prone: u.prone,
        transport: u.transport,
        recover: u.recover,
        yielded: u.yielded,
        prepared: u.prepared,
        ammo: u.ammo,
        fuel: u.fuel,
        morale: u.morale,
        fatigue: u.fatigue,
        xp: u.xp,
        call: u.call,
        landed: u.landed,
        level: u.level,
        slot: u.slot,
      },
      carrier: units.indexOf(u.aboard),
      room: houses.indexOf(u.garrison),
      enter: houses.indexOf(u.enter),
      trip: u.trip,
      team: u.team,
      kind: u.kind,
      id: u.id,
      x: u.x,
      z: u.z,
      hp: u.hp,
      wound: u.wound,
      demo: u.demo,
      auto: u.auto, explicit9:u.explicit9,manual9:u.manual9,
      stop: u.stop,
      path: u.path,
      goal: u.goal,
      pending: (u.pending || []).map((t) => trenches.indexOf(t)),
      job: trenches.indexOf(u.job),
      angle: u.body.rotation.y,
    })),
  };
}
const focus = V(0, 0, 0),
  initial = () => Math.max(42, (54 * innerHeight) / innerWidth),
  overlay = $("labels"),
  pen = overlay.getContext("2d"),
  mini = $("map").getContext("2d"),
  ray = new T.Raycaster(),
  plane = new T.Plane(V(0, 1, 0), 0);
let angle = 0.34,
  span = initial(),
  keys = {},
  buttons = [],
  tags = [],
  last = 0;
let portrait = innerHeight > innerWidth;
function resize() {
  if (portrait !== innerHeight > innerWidth) {
    portrait = !portrait;
    if (state === "play" && !mobileDevice)
      zoomTarget = span = Math.min(58, initial());
    if (mobileDevice && state === "play") {
      clearTouch();
      anchorZoom = null;
      if (atlasMode) span = zoomTarget = maxSpan();
    }
  }
  pixelLimit = Math.min(
    devicePixelRatio,
    mobileDevice
      ? Math.min(
          [0.92, 1.22, 1.45, 1.75][mobileTier()],
          Math.sqrt(1350000 / (innerWidth * innerHeight)),
        )
      : [1.45, 2, 1, 2][$i("quality")],
  );
  renderer.setPixelRatio(pixelLimit);
  mobileMillis = mobileSamples = mobileStable = 0;
  renderer.setSize(innerWidth, innerHeight, false);
  let d = Math.min(devicePixelRatio, mobileDevice ? 1.6 : 2);
  overlay.width = innerWidth * d;
  overlay.height = innerHeight * d;
  pen.setTransform(d, 0, 0, d, 0, 0);
}
resize();
window.addEventListener("resize", resize);
let eye = 0,
  look = 0,
  eyeTilt = 0,
  tilt = 0.81,
  fly = [],
  flight = 0,
  autoView = false,
  press,
  dragView = false,
  anchorZoom = null,
  zoomTarget = 26,
  heldZoom = 0,
  frozen = false,
  history5 = [],
  reel = null,
  lastSnap = 0,
  vertical = null,
  prevSpan = 26,
  radios = true,
  routePoints = [],
  statsMode = 0,
  refresh5 = 0;
const maxSpan = () => edge * 2.18 * Math.max(1, innerHeight / innerWidth),
  mapView = () => atlasMode;
function setView(i) {
  lens8 = "";
  if (typeof exitAir === "function") exitAir();
  atlasMode = false;
  eye = 0;
  look = eyeTilt = 0;
  cinema = false;
  follow = false;
  flight = 0;
  let a = squad()[0];
  anchorZoom = null;
  if (i === 2 || i === 3 || i === 5) {
    a =
      squad().find((u) => u.heavy === (i !== 2)) ||
      living().find((u) => u.heavy === (i !== 2) && !u.aboard);
    if (i === 2 && !solo && a) {
      let dir = a.team ? -1 : 1;
      a =
        squad()
          .filter((v) => !v.heavy && !v.aboard)
          .sort((p, q) => dir * (q.x - p.x))[0] || a;
    }
    if (!a) {
      tell("Uygun birim yok");
      i = 0;
    } else {
      select(a.id);
      solo = [a];
      focus.set(a.x, 0, a.z);
      eye = i === 3 ? 0 : i;
      follow = true;
    }
  }
  if (i === 4) {
    cinema = follow = true;
  }
  if (i === 3) angle = 0;
  tilt = i === 1 ? 1.55 : i === 3 ? 0.42 : i === 4 ? 0.38 : 0.81;
  if (i === 3 || i === 4 || eye) span = zoomTarget = i === 3 ? 12 : 8;
  if (i === 0 || i === 1)
    span = zoomTarget =
      i === 1
        ? 42
        : Math.min(58, Math.max(23, (33 * innerHeight) / innerWidth));
  $("tilt").value = (tilt * 180) / PI;
  $("pov").selectedIndex = i;
}
function camera() {
  let aspect = innerWidth / innerHeight,
    a = squad()[0],
    fp = eye && a,
    high = mapView();
  focus.x = clamp(focus.x, -edge, edge);
  focus.z = clamp(focus.z, -edge, edge);
  if (fp) focus.set(a.x, 0, a.z);
  cam.aspect = aspect;
  cam.fov = fp
    ? clamp(64 + Math.log(span / 8) * 22, 22, 100)
    : high
      ? 32
      : 36 + 23 / (1 + span / 16);
  if (inPhoto) cam.fov = num6("fov6");
  cam.near = fp ? 0.045 : Math.max(0.045, span * 0.002);
  cam.far = edge * 20 + 8800;
  let radius = (span * 0.5) / Math.tan((cam.fov * PI) / 360),
    pitch = high
      ? PI / 2 - 0.0001
      : tilt + (1.41 - tilt) * smooth7(110, Math.min(1400, edge * 1.5), span),
    yaw = high ? 0 : angle;
  let at = focus.clone();
  at.y =
    high || under
      ? 0
      : ground(at.x, at.z) + clamp(1.65 - span * 0.088, 0, 1.27);
  if (fp) {
    let dir = a.body.rotation.y,
      z = a.heli ? 2.94 : a.car ? 1.38 : 0.28;
    cam.position.set(
      a.x + Math.sin(dir) * z,
      ground(a.x, a.z) +
        (a.heli
          ? a.body.position.y + 0.3
          : a.car
            ? 2.46
            : a.level * 2.65 + (a.prone ? 0.44 : a.stop ? 1.31 : 1.66)),
      a.z + Math.cos(dir) * z,
    );
    at.copy(cam.position).add(
      V(Math.sin(dir + look), Math.tan(eyeTilt), Math.cos(dir + look)),
    );
  } else {
    if ($i("pov") === 3 && a) yaw = angle + a.body.rotation.y + PI;
    cam.position
      .copy(at)
      .add(
        V(
          Math.sin(yaw) * Math.cos(pitch),
          Math.sin(pitch),
          Math.cos(yaw) * Math.cos(pitch),
        ).multiplyScalar(radius),
      );
  }
  if (!check6("motion6") && shake > 0 && !high)
    cam.position.x += Math.sin(elapsed * 122) * shake * 0.34;
  if (!high && !under && !fp)
    cam.position.y = Math.max(
      cam.position.y,
      ground(cam.position.x, cam.position.z) + 0.76,
    );
  camera8(at, fp, high);
  cam.lookAt(at);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  scene.fog.near = (fp ? 0 : radius) + (storm ? 4 : 23);
  scene.fog.far = scene.fog.near + Math.max(storm ? 175 : 710, span * 1.85);
  const w = clamp(span * 1.36, 17, 106);
  Object.assign(sun.shadow.camera, { left: -w, right: w, top: w, bottom: -w });
  sun.shadow.camera.updateProjectionMatrix();
}
function project(x, y, z) {
  let v = V(x, y, z).project(cam);
  if (v.z > 1 || v.z < -1) return [-10000, -10000];
  return [((1 + v.x) * innerWidth) / 2, ((1 - v.y) * innerHeight) / 2];
}
function unproject(x, y) {
  ray.setFromCamera(
    { x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 },
    cam,
  );
  let o = ray.ray.origin,
    d = ray.ray.direction,
    h = 0,
    p = V();
  for (let j = 0; j < (mapView() || under ? 1 : 3); j++) {
    p.copy(o).addScaledVector(
      d,
      clamp((o.y - h) / Math.max(0.002, -d.y), 0, edge * 14),
    );
    h = ground(p.x, p.z);
  }
  return p;
}
function zoom(f, x = innerWidth / 2, y = innerHeight / 2) {
  if (lens8 === "free") {
    flightHeight8 = clamp(flightHeight8 * f, 2, 750);
    span = zoomTarget = 25 + flightHeight8 * 0.55;
    return;
  }
  if (airFocus()) {
    flightScale = clamp(flightScale * f, 0.45, 4);
    return;
  }
  newStart = 0;
  if (atlasMode) atlasMode = false;
  if (!eye && !follow && state === "play")
    anchorZoom = { x, y, p: unproject(x, y) };
  zoomTarget = clamp(zoomTarget * f, 1.35, eye ? 62 : maxSpan());
}
function drive(dt) {
  if (heldZoom) zoom(Math.exp(heldZoom * dt * 2.25));
  if (flight && fly.length > 1) {
    let f = flight / 3,
      i = Math.floor(f),
      a = fly[i],
      b = fly[i + 1];
    if (!b) flight = 0;
    else {
      let k = f - i;
      focus.lerpVectors(a.p, b.p, k);
      angle = a.a + (b.a - a.a) * k;
      tilt = a.t + (b.t - a.t) * k;
      span = zoomTarget = a.s * (b.s / a.s) ** k;
      flight += dt;
    }
  }
  if (Math.abs(span - zoomTarget) > 0.001) {
    span += (zoomTarget - span) * (1 - Math.exp(-dt * 17));
    camera();
    if (anchorZoom && !follow && !eye) {
      let { p, x, y } = anchorZoom;
      focus.add(p.clone().sub(unproject(x, y)));
      focus.y = 0;
    }
  } else anchorZoom = null;
  $("zoom5").value =
    1000 * (1 - Math.log(span / 1.35) / Math.log(maxSpan() / 1.35));
}
function chart() {
  let c = pen,
    w = innerWidth,
    h = innerHeight,
    k = h / span;
  c.save();
  c.fillStyle = "#0a171c";
  c.fillRect(0, 0, w, h);
  c.translate(w / 2 - focus.x * k, h / 2 - focus.z * k);
  c.scale(k, k);
  c.fillStyle = dry ? "#574b36" : cold ? "#606e70" : "#253d36";
  c.fillRect(-edge, -edge, edge * 2, edge * 2);
  if (chartBitmap) c.drawImage(chartBitmap, -edge, -edge, edge * 2, edge * 2);
  c.fillStyle = "#316979";
  if (area8.sea) c.fillRect(-edge, area8.coast, 2 * edge, edge - area8.coast);
  if (area8.channels === 2)
    c.fillRect(area8.side - area8.width, -edge, area8.width * 2, edge * 2);
  c.strokeStyle = "#b7d5bd21";
  c.lineWidth = 1 / k;
  for (let x = -edge; x <= edge; x += 100) {
    c.beginPath();
    c.moveTo(x, -edge);
    c.lineTo(x, edge);
    c.moveTo(-edge, x);
    c.lineTo(edge, x);
    c.stroke();
  }
  border8(c, k);
  c.fillStyle = "#b4ac8888";
  for (let z of bridges().filter((v) => !area8.sea || v < area8.coast))
    c.fillRect(-edge, z - 4, edge * 2, 8);
  if (!dry) {
    c.fillStyle = "#285f79";
    c.fillRect(-9, -edge, 18, edge * 2);
    for (let z of bridges()) {
      c.fillStyle = broken.includes(z) ? "#d38464" : "#dec998";
      c.fillRect(-11, z - 4, 22, 8);
    }
  }
  for (let b of houses) {
    c.fillStyle = b.hp ? "#dfd8b6" : "#a04d37";
    c.fillRect(b.x - b.w / 2, b.z - b.d / 2, b.w, b.d);
  }
  for (let e of edits) {
    c.fillStyle = [
      "#987953",
      "#151b17",
      "#43859a",
      "#142d1b",
      "#e2bc85",
      "#b58d5e",
      "#baab82",
      "#43859a",
      "#cab892",
      "#a0a7a6",
      "#776d52",
    ][e.i];
    c.beginPath();
    c.arc(e.x, e.z, e.r, 0, 7);
    c.fill();
  }
  for (let u of units)
    if (u.hp && !u.aboard && seen(u)) {
      c.fillStyle = teamColor(u.team);
      c.beginPath();
      c.arc(u.x, u.z, Math.max(u.heavy ? 2 : 0.65, 3 / k), 0, 7);
      c.fill();
    }
  c.restore();
  for (let i of [0, 1])
    marker(...project(home(i), 0, -16), teamName(i), teamColor(i));
  marker(
    w * 0.5,
    h * 0.22,
    "KUZEY  ↑    " + Math.round(span) + " m",
    "#e4ede4",
  );
}
function openDrawer(id) {
  $("tray").hidden = true;
  $("wheel5").hidden = true;
  let hide = !$("drawer").hidden && !$(id).hidden;
  $("drawer").scrollTop = 0;
  last8 = performance.now();
  $("drawer").hidden = hide;
  for (let a of $("drawer").querySelectorAll("section")) a.hidden = a.id !== id;
  refresh5 = 0;
}
function ring(x, y) {
  let a = $("wheel5");
  a.hidden = false;
  let side =
    mobileDevice && innerWidth > innerHeight
      ? Math.min(56, (innerWidth - 222) / 2)
      : 0;
  a.style.left = clamp(x - 111, side, innerWidth - 222 - side) + "px";
  a.style.top =
    clamp(
      y - 111,
      mobileDevice ? 28 : 0,
      innerHeight - (mobileDevice ? 252 : 222),
    ) + "px";
  a.replaceChildren();
  (squad()[0]?.heavy
    ? [
        "stop",
        "engine6",
        "route5",
        "fix6",
        "tow",
        "follow",
        "auto",
        squad()[0].heli ? "landing" : "board",
        "cmd",
      ]
    : [
        "stop",
        "enter",
        "route5",
        "rescue",
        "dig",
        "follow",
        "auto",
        "board",
        "cmd",
      ]
  ).forEach((id, i) => {
    let b = document.createElement("button");
    b.textContent = id === "cmd" ? "Emirler" : $(id).textContent;
    b.style.left = 111 + (i === 8 ? 0 : 82 * Math.cos((i * PI) / 4)) + "px";
    b.style.top = 111 + (i === 8 ? 0 : 82 * Math.sin((i * PI) / 4)) + "px";
    b.onclick = () => {
      a.hidden = true;
      $(id).click();
    };
    a.append(b);
  });
}
for (let id of ["actions", "extra"]) $("command5").append($(id));
for (let id of ["record", "orbit"]) $("camera5").append($(id));
$("cmd").onclick = () => openDrawer("command5");
$("world5").onclick = () => openDrawer("worldPanel");
$("lens5").onclick = () => openDrawer("camera5");
$("dismiss").onclick = () => ($("drawer").hidden = true);
$("drawer").addEventListener("click", (e) => {
  if (e.target.closest("#command5 button")) $("drawer").hidden = true;
});
$("build").addEventListener("click", () => ($("drawer").hidden = true));
$("pov").onchange = () => setView($i("pov"));
$("tilt").oninput = (e) => (tilt = (+e.target.value * PI) / 180);
$("zoom5").oninput = (e) => {
  anchorZoom = null;
  zoomTarget = Math.min(
    eye ? 62 : maxSpan(),
    1.35 * (maxSpan() / 1.35) ** (1 - e.target.value / 1000),
  );
};
$("wide").onclick = () => {
  setView(0);
  atlasMode = true;
  span = maxSpan();
  zoomTarget = maxSpan();
  focus.set(0, 0, 0);
  $("drawer").hidden = true;
};
$("reset5").onclick = () => {
  setView(0);
  angle = 0.69;
  anchorZoom = null;
};
$("key5").onclick = () => {
  fly.push({ p: focus.clone(), t: tilt, a: angle, s: span });
  tell("Kamera noktası " + fly.length);
};
$("wipe5").onclick = () => {
  fly = [];
  flight = 0;
  tell("Rota silindi");
};
$("play5").onclick = () => {
  if (fly.length < 2) return tell("En az iki kamera noktası ekle");
  setView(0);
  flight = 0.001;
  $("drawer").hidden = true;
};
$("director").onclick = () => {
  $("director").classList.toggle("on", (autoView = !autoView));
};
$("freeze").onclick = () => {
  $("freeze").textContent = (frozen = !frozen) ? "Devam" : "Dondur";
};
$("clean").onclick = () => {
  $("drawer").hidden = $("ui").hidden = true;
};
$("route5").onclick = () => {
  if (mode === "route5") {
    finishPath();
    return;
  }
  routePoints = [];
  chooseMode("route5");
};
function finishPath() {
  for (let u of squad()) {
    if (!routePoints.length) break;
    let pile = [];
    for (let p of routePoints) {
      let a = pile.at(-1);
      let v = {
        x: a?.[0] ?? u.x,
        z: a?.[1] ?? u.z,
        team: u.team,
        heli: u.heli,
        car: u.car,
      };
      route(v, p.x, p.z);
      pile.push(...v.path.reverse());
    }
    order(u, u.x, u.z);
    u.path = pile.reverse();
    u.goal = u.path[0];
  }
  mode = "";
  routePoints = [];
  tell("Rota verildi");
}
$("crawl").onclick = () => {
  for (let u of squad()) if (!u.heavy) u.prone = !u.prone;
};
$("carry").onclick = () => {
  for (let u of squad()) u.transport = !u.transport;
  tell("Tahliye tercihi değişti • İple çek ile yaralı seç");
};
for (let [id, d] of [
  ["plus", -1],
  ["minus", 1],
]) {
  let b = $(id);
  b.onpointerdown = (e) => {
    b.setPointerCapture(e.pointerId);
    heldZoom = d;
  };
  b.onlostpointercapture =
    b.onpointerup =
    b.onpointercancel =
      () => (heldZoom = 0);
}
function marker(x, y, t, c) {
  if (
    !mapView() &&
    (y < 70 ||
      y > innerHeight - (innerWidth < 680 ? 104 : 90) ||
      x < 30 ||
      x > innerWidth - 48)
  )
    return;
  pen.font = "500 11px Inter";
  pen.textAlign = "center";
  let w = pen.measureText(t).width + 14;
  pen.fillStyle = "#0b110ee3";
  pen.fillRect(x - w / 2, y - 15, w, 19);
  pen.fillStyle = c;
  pen.fillText(t, x, y - 2);
  pen.beginPath();
  pen.moveTo(x - 5, y + 5);
  pen.lineTo(x + 5, y + 5);
  pen.lineTo(x, y + 10);
  pen.fill();
}
function hud() {
  let g = teamColor(current),
    red = teamColor(1 - current);
  tags = [];
  pen.clearRect(0, 0, innerWidth, innerHeight);
  if (inPhoto || demo || sub8) return;
  if (mapView()) chart();
  if (eye === 5) cockpit();
  if (reel) {
    drawReel();
    return;
  }
  if ($("ui").hidden) return;
  mini.fillStyle = dry ? "#665138" : cold ? "#737a77" : "#343e32";
  mini.fillRect(0, 0, 312, 248);
  mini.fillStyle = "#346c80";
  if (area8.sea) mini.fillRect(0, 124 + (124 * area8.coast) / edge, 312, 124);
  if (area8.channels === 2)
    mini.fillRect(155 + (156 * area8.side) / edge, 0, 3, 248);
  mini.fillStyle = "#938365";
  for (let z of bridges().filter((v) => !area8.sea || v < area8.coast))
    mini.fillRect(0, 124 + (z * 124) / edge - 1, 312, 2);
  if (!dry) {
    mini.fillStyle = "#508096";
    mini.fillRect(154, 0, 4, 248);
  }
  for (let b of houses)
    mini.fillRect(155 + (b.x * 156) / edge, 123 + (b.z * 124) / edge, 2, 2);
  for (let i of [0, 1]) {
    mini.strokeStyle = i === current ? g : red;
    mini.strokeRect(149 + (home(i) * 156) / edge, 117, 14, 14);
  }
  for (let t of trenches) {
    mini.strokeStyle = "#ecad59";
    mini.beginPath();
    mini.moveTo(156 + (t.x * 156) / edge, 124 + (t.z * 124) / edge);
    mini.lineTo(156 + (t.x2 * 156) / edge, 124 + (t.z2 * 124) / edge);
    mini.stroke();
  }
  for (let u of units) {
    if (!seen(u) || u.aboard || !!u.trip !== under || (u.hp <= 0 && !u.wound))
      continue;
    if (
      hiddenUnit(u) &&
      u.team !== current &&
      !living().some((v) => length(u, v) < 10)
    )
      continue;
    let c = u.team === current ? g : red;
    mini.fillStyle = c;
    mini.fillRect(153 + (u.x * 156) / edge, 121 + (u.z * 124) / edge, 6, 6);
    let [x, y] = project(
      u.x,
      u.heli ? u.body.position.y : ground(u.x, u.z),
      u.z,
    );
    if (pilot9 || !check6("hud6") || (!selected6 && !solo && !u.wound)) continue;
    if (u.yielded) marker(x, y - 24, "Teslim", "#ffffff");
    if (u.wound) {
      if (u.team === current)
        marker(x, y - 17, "✚ " + (u.demo ? "" : Math.ceil(u.wound)), "#ffbc69");
      continue;
    }
    if (
      !eye &&
      u.team === current &&
      (solo ? solo.includes(u) : selected === 5 || selected === u.id)
    ) {
      pen.strokeStyle = "#a3ffcfba";
      pen.lineWidth = 1.35;
      pen.beginPath();
      let s = clamp((innerHeight / span) * (u.heavy ? 2.9 : 0.72), 4, 70);
      pen.ellipse(x, y, s, s * 0.68, 0, 0, 7);
      pen.stroke();
      if (u.goal && u!==pilot9 && u.path.length && u === squad()[0]) {
        pen.strokeStyle = "#b4ffe4b0";
        pen.setLineDash([4, 6]);
        pen.beginPath();
        pen.moveTo(x, y);
        for (let i = u.path.length - 1; i >= 0; i -= 4)
          pen.lineTo(...project(X(u.path[i]), 0, Z(u.path[i])));
        pen.lineTo(...project(X(u.goal), 0, Z(u.goal)));
        pen.stroke();
        pen.setLineDash([]);
      }
    }
    let [a, b] = project(u.x, height(u) + 1.2 + ground(u.x, u.z), u.z);
    if (u.team !== current || u.hp < u.max) {
      pen.fillStyle = "#161a17";
      pen.fillRect(a - 7, b - 2, 14, 3);
      pen.fillStyle = c;
      pen.fillRect(a - 7, b - 2, (14 * u.hp) / u.max, 2);
    }
  }
  for (let i = 0; i < tunnels.length; i++) {
    let t = tunnels[i];
    if (current || scan) {
      marker(...project(t.x, 0.25, t.z), "T" + (i + 1), "#ffca86");
      mini.fillStyle = "#ffc783";
      mini.fillRect(153 + (t.x * 156) / edge, 121 + (t.z * 124) / edge, 7, 7);
    }
  }
  $("special").textContent = current
    ? tunnels.length === 2
      ? "Geç"
      : "Tünel"
    : scan
      ? "Tarama"
      : cooldown
        ? Math.ceil(cooldown) + " sn"
        : "Keşif";
  $("special").classList.toggle(
    "on",
    mode === "tunnel" || (!!scan && !current),
  );
  if (!under)
    for (let b of houses)
      if (b.hp < 100 && b.hp > 0)
        marker(
          ...project(b.x, b.hp >= 65 ? b.h + 2 : 1, b.z),
          "YAPI  %" + b.hp,
          "#ffc380",
        );
  if (anchor) marker(...project(anchor.x, 0, anchor.z), "A", "#ffcb88");
  for (let j = 0; j < 6; j++) {
    let a = living(j).filter((u) => !u.aboard && !!u.trip === under);
    buttons[j].lastChild.textContent = a.length || "–";
    buttons[j].disabled = !a.length;
    if (
      !check6("hud6") ||
      !a.length ||
      j === 5 ||
      pilot9 || span < 14 || span>480 ||
      mapView() ||
      eye
    )
      continue;
    let [x, y] = project(
      a.reduce((v, u) => v + u.x, 0) / a.length,
      j === 4 ? 10 : 3,
      a.reduce((v, u) => v + u.z, 0) / a.length,
    );
    y -= 16;
    for (let tag of tags)
      if (Math.abs(tag.x - x) < 60 && Math.abs(tag.y - y) < 30) y = tag.y - 31;
    tags.push({ x, y, id: j });
    marker(x, y, names[j], selected === j || selected === 5 ? g : "#fff");
  }
  mini.strokeStyle = "#fff";
  mini.lineWidth = 2;
  mini.beginPath();
  for (let [x, y] of [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ]) {
    let v = unproject(x * innerWidth, y * innerHeight);
    mini.lineTo(156 + (v.x * 156) / edge, 124 + (v.z * 124) / edge);
  }
  mini.closePath();
  mini.stroke();
  let a = squad(),
    u = a[0],
    t = a.find((u) => u.job);
  $("status").textContent = mode
    ? {
        edit: "Editör • " + $("brush").value,
        route5: "Parmağınla rota çiz",
        chain: anchor
          ? "Hat kaz • Devam noktası seç"
          : "Hat kaz • İlk noktayı seç",
        box: "Seçmek için bir alan çiz",
        facility: "Yapı için boş alan seç",
        attack: "Atış • Zemine veya binaya dokun",
        enter: "Giriş • Bir binaya dokun",
        tunnel: "Tünel " + (tunnels.length + 1) + " • Araziye dokun",
        place: "Konum seç",
        rescue: "Yakın yaralıya dokun",
        dig: anchor ? "Siperin bitişini seç" : "Siperin başlangıcını seç",
      }[mode]
    : (solo ? solo.length + " seçili" : names[selected]) +
      "  ·  " +
      (!a.length
        ? "Birlik yok"
        : a.some((u) => u.patient)
          ? "Kurtarıyor"
          : t
            ? "Kazı %" + Math.floor(t.job.progress * 100)
            : a.some((u) => u.path.length)
              ? "İlerliyor"
              : a.some((u) => u.aim?.hp > 0)
                ? "Temasta"
                : a.some(hiddenUnit)
                  ? "Gizleniyor"
                  : a.some(covered)
                    ? "Siperde"
                    : "Hazır");
  for (let id of ["dig", "rescue", "attack", "enter"])
    $(id).classList.toggle("on", mode === id);
  $("auto").classList.toggle("on", !!a.length && a.every((u) => u.auto));
  $("follow").classList.toggle("on", follow);
  $("truce").classList.toggle("on", cease);
  $("notice").hidden = notice <= 0;
  $("sector").textContent =
    teamName(current).toUpperCase() +
    "  /  " +
    Math.floor(elapsed / 60) +
    ":" +
    String(Math.floor(elapsed % 60)).padStart(2, "0");
  $("chain").classList.toggle("on", mode === "chain");
  $("box").classList.toggle("on", mode === "box");
  $("stop").textContent = current ? "Gizlen" : "Dur";
  extraHud();
  hud5();
  $("counts").textContent =
    "Biz " +
    living().length +
    "   •   Rakip " +
    living(5, 1 - current).length +
    "   •   ✚ " +
    units.filter((u) => u.team === current && u.wound).length;
}
function chooseMode(m) {
  mode = mode === m ? "" : m;
  anchor = null;
}
function select(i) {
  selected6 = true;
  solo = null;
  selected = i;
  mode = "";
  anchor = null;
  buttons.forEach((b, j) => b.classList.toggle("on", i === j));
}
names.forEach((name, i) => {
  let b = document.createElement("button");
  b.innerHTML = name + "<small></small>";
  $("row").append(b);
  buttons.push(b);
  b.onclick = () => {
    if (selected === i && living(i).length) {
      let u = living(i)[0];
      focus.set(u.x, 0, u.z);
    }
    select(i);
  };
});
function filter() {
  $("view").style.filter = [
    "none",
    "grayscale(1) sepia(1) hue-rotate(65deg) brightness(1.48) contrast(1.25)",
    "grayscale(1) invert(1) contrast(1.65)",
  ][$i("lens")];
  $("filter").textContent = $("lens").value;
}
function resume() {
  state = "play";
  $("screen").style.display = "none";
  if (!demo) {
    front.hidden = true;
    style6();
    shown6 = "game";
  }
  $("ui").hidden = demo;
  $("tray").hidden = true;
  last = performance.now();
  if (sound) ctx?.resume();
}
function pause() {
  endFilm9();stopPilot9();closeCard9();
  if (demo) return;
  if (inPhoto) return closePhoto6();
  if (state === "pause") {
    resume();
    return;
  }
  if (state !== "play") return;
  state = "pause";
  $("screen").className = "paused";
  $("screen").style.display = "flex";
  $("setup").hidden = true;
  $("help").hidden = false;
  $("load").hidden = true;
  $("restore").hidden = true;
  $("report").textContent =
    $("region").value +
    " • " +
    Math.floor(elapsed) +
    " sn • " +
    injuries +
    " yaralanma • " +
    saves +
    " kurtarma • " +
    trenches.length +
    " siper";
  $("saved").textContent = "";
  $("start").textContent = "DEVAM ET →";
  keys = {};
  points.clear();
  ctx?.suspend();
  pause6();
}
$("start").onclick = () => {
  audioInit();
  if (state === "pause") resume();
  else setup();
};
$("menu").onclick = () => location.reload();
$("pause").onclick = pause;
$("save").onclick = () => {
  try {
    localStorage.setItem(slotKey(), JSON.stringify(snapshot()));
    $("saved").textContent = "Saha bu tarayıcıya kaydedildi.";
  } catch {
    $("saved").textContent = "Tarayıcı depolama izni vermedi.";
  }
};
$("load").onclick = () => {
  audioInit();
  setup(JSON.parse(localStorage.getItem(slotKey())));
};
$("filter").onclick = () => {
  $("lens").selectedIndex = ($i("lens") + 1) % 3;
  filter();
};
$("audioBtn").onclick = () => {
  sound = !sound;
  $("audioBtn").textContent = sound ? "Ses ✓" : "Ses ×";
  if (sound) ctx?.resume();
  else ctx?.suspend();
};
$("speed").onclick = () => {
  let rates = [1, 2, 5, 15, 30, 0.25, 0.5];
  speed = rates[(rates.indexOf(speed) + 1) % rates.length];
  $("speed").textContent = speed + "×";
};
$("build").onclick = () => {
  $("tray").hidden = !$("tray").hidden;
  chooseMode("");
};
$("close").onclick = () => ($("tray").hidden = true);
$("place").onclick = () => {
  $("tray").hidden = true;
  chooseMode("place");
};
$("switch").onclick = () => {
  if ($i("control") === 2) return tell("Komutan modunda taraf sabit");
  current = 1 - current;
  select(5);
  for (let u of units) {
    u.auto = u.team !== current;
    if (!u.auto) u.path = [];
    else u.stop = false;
  }
  $("tray").hidden = true;
  follow = false;
  tell("Komuta değişti");
};
$("truce").onclick = () => {
  if (prep) return tell("Önce hazırlığı bitir");
  cease = !cease;
  for (let u of units) if (u.auto) u.path = [];
  tell(cease ? "Ateşkes başladı" : "Ateşkes bitti");
};
$("stop").onclick = () => {
  for (let u of squad()) {
    order(u, u.x, u.z);
    u.path = [];
    u.stop = true;
  }
  chooseMode("");
};
$("auto").onclick = () => {
  let a = squad(),
    flag = !a.every((u) => u.auto);
  for (let u of a) {
    u.stop = false;
    u.auto = flag;u.roam9=false;u.explicit9=!flag;u.manual9=false;
    if (!flag) u.path = [];
  }
  tell(flag ? "Otonom hareket açık" : "Manuel komuta");
};
$("follow").onclick = () => (follow = !follow);
$("dig").onclick = () => {
  if (!squad().some((u) => !u.heavy || u.kind === 10))
    return tell("Piyade seç");
  chooseMode("dig");
};
$("rescue").onclick = () => chooseMode("rescue");
function passage(x, z) {
  let g = group(dyn, x, 0.12, z);
  part(g, 0, 0.015, 0, 2, 0.06, 2, 0x181815, 3);
  for (let i = 0; i < 12; i++) {
    let a = (i * PI) / 6;
    part(
      g,
      Math.sin(a),
      0.13,
      Math.cos(a),
      0.53,
      0.32,
      0.27,
      0x63533e,
    ).rotation.y = a;
  }
  tunnels.push({ x, z });
  if (tunnels.length === 2) drawTunnel();
}
$("special").onclick = () => {
  if (!current) {
    if (cooldown > 0) return tell("Keşif hazırlanıyor");
    scan = 9;
    cooldown = 27;
    tell("Keşif • 9 saniye");
    return;
  }
  if (tunnels.length < 2) {
    chooseMode("tunnel");
    return;
  }
  transfer8();
};
function transfer8() {
  let a = squad().filter((u) => !u.heavy),
    n = 0;
  for (let u of a) {
    let i = tunnels.findIndex((t) => length(u, t) < 5);
    if (i < 0) continue;
    if (u.trip || u.aboard) continue;
    detach(u);
    u.path = [];
    u.job = null;
    u.auto = false;
    u.garrison = null;
    u.trip = { from: i, f: 0 };
    n++;
  }
  tell(n ? n + " asker tünele girdi" : "Piyadeyi bir girişe yaklaştır");
}
$("attack").onclick = () => chooseMode("attack");
$("enter").onclick = () => chooseMode("enter");
$("board").onclick = loadCrew;
$("layer").onclick = () => {
  if (tunnels.length === 2) layer(!under);
  else tell("İsyancılarla iki tünel girişi oluştur");
};
function tap(v, x, y, button) {
  if(film9||pilot9)return;
  if (airFocus()) return;
  if (mapView() && !mode && button === 0) {
    atlasMode = false;
    angle = 0.69;
    anchorZoom = null;
    focus.set(v.x, 0, v.z);
    span = zoomTarget = innerHeight > innerWidth ? 49 : 27;
    return;
  }
  if (mode === "edit") return editAt(v);
  if (under) return tell("Komuta için yüzeye dön");
  if (
    prep &&
    $i("preset") < 3 &&
    mode !== "place" &&
    mode !== "facility" &&
    v.x * (current ? 1 : -1) < 0
  )
    return tell("Hazırlıkta kendi bölgenden çıkamazsın");
  if (mode === "attack" || mode === "enter") {
    let hits = new T.Raycaster();
    hits.setFromCamera(
      { x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 },
      cam,
    );
    let hit = hits
      .intersectObjects(
        houses.filter((b) => b.hp).map((b) => b.root),
        true,
      )
      .find((h) => h.object.visible && h.object.parent.visible);
    if (hit) v = hit.point;
    if (Math.abs(v.x) < edge && Math.abs(v.z) < edge) strike(v);
    if (mode === "enter") mode = "";
    return;
  }

  if (mode === "rescue") {
    let victim = units.find(
      (u) =>
        u.wound &&
        u.team === current &&
        [0, 20].some((off) => {
          let [a, b] = project(u.x, 0, u.z);
          return Math.hypot(a - x, b - y - off) < 26;
        }),
    );
    if (!victim) return tell("Kendi yaralını seç");
    let u = squad()
      .filter(
        (u) =>
          (!u.heavy || u.kind === 6) &&
          !u.trip &&
          !u.aboard &&
          !u.job &&
          length(u, victim) < 17 &&
          clearLine(u, victim),
      )
      .sort((a, b) => length(a, victim) - length(b, victim))[0];
    if (!u) return tell("Yakında uygun piyade yok");
    if (victim.helper) detach(victim.helper);
    aid(u, victim);
    mode = "";
    return;
  }
  if (!mode && button === 0) {
    let a =
      tags.find((t) => Math.abs(t.x - x) < 30 && Math.abs(t.y - y - 5) < 17) ||
      living().find((u) => {
        let [a, b] = project(u.x, height(u) * 0.68, u.z);
        return Math.hypot(a - x, b - y) < 12;
      });
    if (a) {
      select(a.id);
      if (a.root) solo = [a];
      return;
    }
  }
  if (
    Math.abs(v.x) > edge ||
    Math.abs(v.z) > edge ||
    inside(v.x, v.z) ||
    river(v.x, v.z)
  )
    return tell("Açık zemin seç");
  if (mode === "tunnel") {
    if (
      (!dry && Math.abs(v.x) < 11) ||
      inside(v.x, v.z, 1.5) ||
      tunnels.some((t) => length(t, v) < 6)
    )
      return tell("Başka açık bir alan seç");
    passage(v.x, v.z);
    if (tunnels.length === 2) {
      mode = "";
      tell("İki giriş bağlı • Geç ile kullan");
    }
    return;
  }
  if (mode === "facility") return construct(v);
  if (mode === "place") {
    if ($i("control") === 2 && $i("team"))
      return tell("Komutan modunda yalnızca kendi tarafına ekleyebilirsin");
    let kind = $i("kind"),
      team = $i("team") ? 1 - current : current,
      n = kind === 0 ? 5 : kind === 1 ? 2 : 1;
    if (units.length + queue.reduce((n, q) => n + q.n, 0) + n > 110)
      return tell("110 birim sınırı");
    if ($i("economy")) return recruit(team, kind, n, v);
    let a;
    for (let i = 0; i < n; i++) {
      let x = v.x + (i % 3) * 1.32,
        z = v.z + Math.floor(i / 3) * 1.62;
      if (
        inside(x, z, 0.45) ||
        river(x, z) ||
        Math.abs(x) > edge ||
        Math.abs(z) > edge
      )
        continue;
      a = spawn(team, kind === 5 ? 0 : kind, x, z);
      if (kind === 5) {
        down(a, 0, 0);
        a.demo = true;
      }
    }
    if (!a) return tell("Daha açık alan seç");
    mode = "";
    if (team === current) select(a.id);
    tell("Sahaya eklendi");
    return;
  }
  if (mode === "dig" || mode === "chain") {
    if (!anchor) {
      if (!dry && Math.abs(v.x) < 10) return tell("Karada başla");
      anchor = v;
      return;
    }
    let d = length(anchor, v);
    if (d < 2 || d > 22) return tell("2–22 metre arası bir bitiş seç");
    for (let j = 0; j <= d + 0.4; j += 0.35) {
      let a = anchor.clone().lerp(v, Math.min(1, j / d));
      if ((!dry && Math.abs(a.x) < 10) || inside(a.x, a.z, 1))
        return tell("Su, köprü veya yapı üzerinde kazı yapılamaz");
    }
    let u = squad()
      .filter((u) => (!u.heavy || u.kind === 10) && !u.aboard && !u.trip)
      .sort((a, b) => length(a, anchor) - length(b, anchor))[0];
    if (!u) return tell("Piyade seç");
    if (mode === "chain") {
      if (!chainWorker || !chainWorker.hp) {
        chainWorker = u;
        order(u, anchor.x, anchor.z);
      }
      let w = chainWorker,
        newJob = dig(anchor.x, anchor.z, v.x, v.z);
      if (w.job) (w.pending ??= []).push(newJob);
      else {
        order(w, anchor.x, anchor.z);
        w.job = newJob;
      }
      anchor = v;
      tell("Sonraki noktayı seç veya Hat kaz ile bitir");
      return;
    }
    order(u, anchor.x, anchor.z);
    u.job = dig(anchor.x, anchor.z, v.x, v.z);
    mode = "";
    anchor = null;
    return;
  }
  command(v.x, v.z);
}
$("plus").onclick = () => zoom(0.8);
$("minus").onclick = () => zoom(1.25);
$("left").onclick = () => (angle += sensitivity9()*PI / 8);
$("right").onclick = () => (angle -= sensitivity9()*PI / 8);
$("map").onpointerdown = (e) => {
  follow = false;
  let m = $("map").getBoundingClientRect();
  if (eye) setView(0);
  anchorZoom = null;
  focus.set(
    ((e.clientX - m.x) / m.width) * 2 * edge - edge,
    0,
    ((e.clientY - m.y) / m.height) * 2 * edge - edge,
  );
};
const points = new Map();
let dragged = false,
  multiTouch = false;
function gap() {
  let [a, b] = points.values();
  return Math.hypot(a.x - b.x, a.y - b.y) || 1;
}
overlay.oncontextmenu = (e) => e.preventDefault();
overlay.onwheel = (e) => {
  e.preventDefault();
  zoom(Math.exp(e.deltaY * 0.0015), e.clientX, e.clientY);
};
overlay.onpointerdown = (e) => {
  if (state !== "play" || demo) return;
  if (reel) {
    reel = null;
    return;
  }
  if (!$("wheel5").hidden) {
    $("wheel5").hidden = true;
    return;
  }
  overlay.setPointerCapture(e.pointerId);
  points.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if ((e.shiftKey || mode === "box") && points.size === 1) {
    boxStart = [e.clientX, e.clientY];
    return;
  }
  multiTouch = points.size > 1;
  if (points.size > 1) {
    boxStart = null;
    $("rubber").hidden = true;
    clearTimeout(tapDelay6);
    lastTouch6 = null;
    routePoints = [];
    clearTimeout(press);
  }
  if (points.size === 3) {
    $("ui").hidden = !$("ui").hidden;
    clearTimeout(press);
    dragged = true;
    return;
  }
  dragged = points.size > 1;
  dragView = !!pilot9 || e.button === 2 || e.altKey || !!eye;
  clearTimeout(press);
  if (!dragged && mode === "route5")
    routePoints = [unproject(e.clientX, e.clientY)];
  if (!film9&&!pilot9&&!airFocus() && !inPhoto && !dragged && !mode && !dragView)
    press = setTimeout(() => {
      dragged = true;
      ring(e.clientX, e.clientY);
    }, 470);
};
overlay.onpointermove = (e) => {
  if (boxStart) {
    let [x, y] = boxStart;
    $("rubber").hidden = false;
    Object.assign($("rubber").style, {
      left: Math.min(x, e.clientX) + "px",
      top: Math.min(y, e.clientY) + "px",
      width: Math.abs(x - e.clientX) + "px",
      height: Math.abs(y - e.clientY) + "px",
    });
    return;
  }
  let t = points.get(e.pointerId);
  if (!t) return;
  if (airFocus() && points.size === 1) {
    airAngle += sensitivity9()*(e.clientX - t.x) * 0.008;
    airTilt = clamp(airTilt + (e.clientY - t.y) * 0.006, -0.18, 1.43);
    t.x = e.clientX;
    t.y = e.clientY;
    dragged = true;
    clearTimeout(press);
    return;
  }
  if (points.size > 2 || (multiTouch && points.size < 2)) return;
  if (points.size === 2) {
    let d = gap();
    let other = [...points.values()].find((k) => k !== t),
      da =
        Math.atan2(e.clientY - other.y, e.clientX - other.x) -
        Math.atan2(t.y - other.y, t.x - other.x);
    if (d > 30)
      angle += sensitivity9()*clamp(Math.atan2(Math.sin(da), Math.cos(da)), -0.23, 0.23);
    tilt = clamp(tilt + (e.clientY - t.y) * 0.002, 0.035, 1.54);
    t.x = e.clientX;
    t.y = e.clientY;
    let a = [...points.values()];
    zoom(
      Math.max(28, d) / Math.max(28, gap()),
      (a[0].x + a[1].x) / 2,
      (a[0].y + a[1].y) / 2,
    );
    return;
  }
  if (!dragged && Math.hypot(t.x - e.clientX, t.y - e.clientY) < 5) return;
  clearTimeout(press);
  dragged = true;
  if (dragView || mode === "route5") {
    if (mode === "route5") {
      let p = unproject(e.clientX, e.clientY);
      if (
        !routePoints.length ||
        length(p, routePoints.at(-1)) > Math.max(1, span * 0.035)
      )
        routePoints.push(p);
    } else if (eye) {
      look -= sensitivity9()*(e.clientX - t.x) * 0.006;
      eyeTilt = clamp(eyeTilt + (e.clientY - t.y) * 0.006, -1.2, 1.2);
    } else {
      angle += sensitivity9()*(e.clientX - t.x) * 0.009;
      tilt = clamp(tilt + (e.clientY - t.y) * 0.006, 0.035, 1.55);
    }
    t.x = e.clientX;
    t.y = e.clientY;
    return;
  }
  follow = false;
  anchorZoom = null;
  focus.add(unproject(t.x, t.y).sub(unproject(e.clientX, e.clientY)));
  t.x = e.clientX;
  t.y = e.clientY;
};
function clearTouch() {
  clearTimeout(press);
  clearTimeout(tapDelay6);
  points.clear();
  heldZoom = 0;
  lastTouch6 = null;
  dragged = true;
  boxStart = null;
  routePoints = [];
  $("rubber").hidden = $("wheel5").hidden = true;
}
overlay.onpointercancel = clearTouch;
overlay.onlostpointercapture = (e) => {
  if (points.has(e.pointerId)) clearTouch();
};
document.addEventListener("visibilitychange", () => {
  if (!mobileDevice || !document.hidden) return;
  clearTouch();
  if (inPhoto) closePhoto6();
  if (!demo && state === "play") pause();
  ctx?.suspend();
});
overlay.onpointerup = (e) => {
  clearTimeout(press);
  if (mode === "route5" && routePoints.length && points.size === 1) {
    points.clear();
    return finishPath();
  }
  if (boxStart) {
    points.clear();
    return boxFinish(e);
  }
  if (!points.delete(e.pointerId) || dragged || state !== "play") return;
  if ($("ui").hidden) {
    $("ui").hidden = false;
    return;
  }
  if (inPhoto) return;
  if (!mode && e.pointerType === "touch") {
    if (
      lastTouch6 &&
      performance.now() - lastTouch6.t < 280 &&
      Math.hypot(e.clientX - lastTouch6.x, e.clientY - lastTouch6.y) < 28
    ) {
      clearTimeout(tapDelay6);
      zoom(0.45, e.clientX, e.clientY);
      lastTouch6 = null;
      return;
    }
    lastTouch6 = { x: e.clientX, y: e.clientY, t: performance.now() };
  }
  let spot = unproject(e.clientX, e.clientY);
  if (e.pointerType === "touch" && !mode && !mapView()) {
    clearTimeout(tapDelay6);
    tapDelay6 = setTimeout(() => {
      if (state === "play" && !demo && !inPhoto)
        tap(spot, e.clientX, e.clientY, e.button);
    }, 285);
  } else tap(spot, e.clientX, e.clientY, e.button);
};
window.onkeydown = (e) => {
  if (demo) return;
  if (inPhoto && e.code === "Escape") return closePhoto6();
  if (e.target.matches("input,select") && e.code !== "Escape") return;
  if (e.code === "KeyF") {
    setView(0);
    return;
  }
  if (e.code === "KeyM") {
    $("wide").click();
    return;
  }
  if (e.code === "Space" || e.code === "Escape") {
    e.preventDefault();
    if (!e.repeat) pause();
    return;
  }
  if (state !== "play") return;
  if (e.ctrlKey && /^[1-5]$/.test(e.key)) {
    e.preventDefault();
    groups4[e.key] = squad();
    tell("Grup " + e.key + " kaydedildi");
    return;
  }
  if (e.shiftKey && groups4[e.key]) {
    select(5);
    solo = groups4[e.key].filter((u) => u.team === current);
    return;
  }
  if (e.code === "KeyH") $("ui").hidden = !$("ui").hidden;
  keys[e.code] = 1;
  if (/^[1-5]$/.test(e.key)) select(+e.key - 1);
};
window.onkeyup = (e) => (keys[e.code] = 0);
window.onblur = () => {
  if (mobileDevice) clearTouch();
  clearTimeout(press);
  heldZoom = 0;
  if (state === "play") pause();
};
function frame(t) {
  if (mobileDevice && (document.hidden || innerHeight > innerWidth)) {
    requestAnimationFrame(frame);
    return;
  }
  if (state === "play" && t - last < 1000 / targetFPS() - 1.5) {
    requestAnimationFrame(frame);
    return;
  }
  let dt = clamp((t - last) * 0.001, 0, 0.1);
  last = t;
  if (state === "play") {
    let key = (k) => keys["Key" + k] || 0,
      x = key("D") - key("A"),
      z = key("S") - key("W");
    angle -= (key("E") - key("Q")) * dt * 1.7 * sensitivity9();
    focus.x += (x * Math.cos(angle) + z * Math.sin(angle)) * dt * span;
    focus.z += (z * Math.cos(angle) - x * Math.sin(angle)) * dt * span;
    drive(dt);control9(dt);
    for (
      let d = frozen || reel || film9 ? 0 : dt * speed;
      d > 0 && state === "play";
      d -= 0.033
    )
      tick(Math.min(0.033, d));
    if (follow && squad().length) {
      let u = squad()[0];
      focus.lerp(V(u.x, 0, u.z), pilot9?.8:.18);
    }
    aimSpot.value.copy(focus);
    zoomLevel.value = span;
    if (cinema) angle += dt * 0.18;
    viewSix(dt);
    transportFrame8();
    camera();
    airCamera(dt);
    skyFrame6(dt);
    if (!mapView() && span < 198) stream();
    landMesh.visible = span < 198;
    sun.target.position.copy(focus);
    sun.position.copy(focus).add(V(-83, 71, -40));
    const detailRadius = mobileDevice
      ? Math.min(165, Math.max(55, span * 1.04))
      : 205;
    houses.forEach((b, i) => {
      b.root.visible =
        (span < (mobileDevice ? 218 : 320) &&
          length(b, focus) < detailRadius) ||
        i >= proxies6.count;
    });
    if (mobileDevice)
      mobileFrustum.setFromProjectionMatrix(
        projectionView.multiplyMatrices(
          cam.projectionMatrix,
          cam.matrixWorldInverse,
        ),
      );
    for (let u of units) {
      if (mobileDevice && u.model?.visible && u.hp && !u.aboard && !u.trip) {
        boundsMobile.center.copy(u.model.position);
        boundsMobile.center.y += 0.8;
        boundsMobile.radius = 1.9;
        if (!mobileFrustum.intersectsSphere(boundsMobile))
          u.model.visible = false;
      }
      if (length(u, focus) > 150 || !seen(u)) {
        u.root.visible = false;
        if (u.model) u.model.visible = false;
      }
    }
    ambient();
    bustle(); hud9();
    rewind9(dt);shadowUnits();
    draw5(dt);
    drawMobileHouses();
    renderSix(dt);
    render8(dt);
    frame7(dt);
    airRender(dt);
    updateModels();
    if (!mapView() && !reel && !galleryState8) render7(dt);
    if (shutter6) capture6();
    capture5();
    if(!film9)hud();else pen.clearRect(0,0,innerWidth,innerHeight);
    airHUD();
    hud8(dt);
  }
  if (typeof galleryState8 !== "undefined" && galleryState8) drawGallery8();
  requestAnimationFrame(frame);
}

atlas.onload = async () => {
  try {
    let [_, a, b] = await readyEngine;
    models = [a.scene, b.scene];
    models.forEach((m) =>
      m.traverse((q) => {
        if (q.isMesh) uniform(q.material);
      }),
    );
    await treeLoaded;
  } catch (e) {
    $("error").textContent =
      "Model veya fizik motoru yüklenemedi. Dosyaları HTTP ile açın.";
    console.error(e);
    if ($("stage6")) $("stage6").textContent = $("error").textContent;
    return;
  }
  while (typeof start6 !== "function")
    await new Promise((ok) => setTimeout(ok, 25));
  for (let i = 0; i < 4; i++) surfaces.push(mapTex(tile(i)));
  $("start").textContent = "SAHAYI AÇ　→";
  $("start").disabled = false;
  try {
    $("load").hidden = !localStorage.getItem(slotKey());
    $("restore").hidden = !localStorage.getItem("iron9auto");
  } catch {}
  while (typeof installed8 === "undefined")
    await new Promise((ok) => setTimeout(ok, 20));
  start6();
};
atlas.onerror = () => ($("error").textContent = "atlas.png yüklenemedi");
atlas.src = "atlas.png";
requestAnimationFrame(frame);

function clock(t) {
  return Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
}
function squad() {
  return solo
    ? solo.filter((u) => u.hp && u.team === current)
    : living(selected);
}
function seen(u) {
  return (
    u.team === current ||
    observing ||
    !$i("intel") ||
    scan > 0 ||
    units.some(
      (v) =>
        v.team === current &&
        v.hp &&
        !v.aboard &&
        length(u, v) < (v.heli && !v.landed ? 110 : v.level ? 75 : 48),
    )
  );
}
function facility(team, type, x, z, extra = false) {
  building(x, z, type === 4 ? 12 : 9, 7, type === 0 ? 5.8 : 3.4);
  let b = houses.at(-1);
  Object.assign(b, { type, team, extra });
  sites.push(b);
  let color = new T.Color(teamColor(team)).getHex();
  for (let a of [-1, 1]) block(x, 2.77, z + a * 3.72, b.w, 0.34, 0.08, color);
  if (type === 2)
    for (let a of [0, 1.57]) block(x, 5.5, z, 2.3, 0.18, 0.55, 0xc93721, 0, a);
  if (type === 0) {
    block(x + 3, 5, z + 0.6, 0.09, 10, 0.09, 0x363932);
    block(x + 4.1, 9, z + 0.6, 2.2, 1.14, 0.06, color);
  }
  if (type === 4) {
    block(x, 1.42, z + 3.8, 5.8, 2.84, 0.2, 0x37382e);
    for (let j = 0; j < 11; j++)
      block(x, 0.2 + j * 0.24, z + 3.93, 5.64, 0.21, 0.06, 0x686651);
  }
  if (type === 3 || type === 5)
    for (let j = 0; j < 4; j++)
      block(
        x - 3 + j * 1.8,
        1.15,
        z + 5,
        1.6,
        2.3,
        1.6,
        type === 5 ? 0x4d5b62 : 0x73654f,
        0,
        0,
        0,
        3,
      );
  if (type === 6) padMark(x + (team ? -3 : 3), z + 21);
  if (extra) {
    flush();
    renderer.shadowMap.needsUpdate = true;
  }
}
function padMark(x, z) {
  block(x, 0.028, z, 13, 0.05, 13, 0x595950);
  for (let k = 0; k < 48; k++) {
    let a = (k * PI) / 24;
    block(
      x + Math.sin(a) * 5,
      0.06,
      z + Math.cos(a) * 5,
      0.69,
      0.02,
      0.25,
      0xdacfb0,
      0,
      a,
    );
  }
  for (let k of [-1, 1]) block(x + k * 1.5, 0.06, z, 0.48, 0.02, 5, 0xfbf3da);
  block(x, 0.06, z, 3, 0.02, 0.53, 0xfbf3da);
}
function baseCamp(i) {
  let x = home(i),
    s = i ? -1 : 1;
  for (let [j, k, l] of [
    [0, -7, -17],
    [1, 7, -18],
    [2, 19, -17],
    [3, 21, 14],
    [4, 6, 17],
    [5, -8, 20],
    [6, -20, -12],
  ])
    facility(i, j, x + s * k, l);

  for (let a of [-1, 1]) {
    for (let k = -26; k <= 26; k++) {
      if (Math.abs(k) < 6) continue;
      for (let j = 0; j < 3; j++)
        block(
          x + a * 28,
          0.2 + 0.33 * j,
          k,
          0.76,
          0.44,
          1.21,
          pick([0x76684b, 0x998967, 0x897355]),
          0,
          0.04 * r(),
          0,
          4,
        );
    }
    for (let k = -28; k <= 28; k += 3) {
      block(x + k, 1.1, a * 25, 0.13, 2.2, 0.13, 0x494942);
      for (let j = 0; j < 4; j++)
        block(x + k + 1.5, 0.48 + j * 0.5, a * 25, 3, 0.038, 0.038, 0x484742);
    }
  }
  for (let k = 0; k < 9; k++) {
    let a = x + s * (12 + (k % 3) * 1.27),
      b = 10 + Math.floor(k / 3) * 1.2;
    block(a, 0.53, b, 1.2, 1.06, 1.1, 0x6b5739);
    for (let t of [-1, 1])
      block(a + t * 0.4, 0.54, b, 0.06, 1.1, 1.14, 0x282920);
  }
}
function construct(v) {
  let s = stock[current];
  if (
    Math.abs(v.x) < 18 ||
    inside(v.x, v.z, 8) ||
    Math.abs(wrap(v.z)) > 39 ||
    units.some((u) => length(u, v) < 7)
  )
    return tell("Düz ve geniş boş bir alan seç");
  if ($i("economy")) {
    if (s.wood < 120 || s.money < 250)
      return tell("250 kredi ve 120 malzeme gerekli");
    s.wood -= 120;
    s.money -= 250;
    totals.spent += 250;
  }
  facility(current, $i("site"), v.x, v.z, true);
  mode = "";
  tell("Tesis kuruldu");
}
function recruit(team, kind, n, v) {
  let s = stock[team],
    cost = [150, 110, 380, 680, 540, 30, 280, 280, 180, 300, 420][kind],
    type = [1, 2, 4, 6, 4, 2, 2, 4, 4, 4, 4][kind];
  if (
    !sites.some(
      (b) => b.team === team && b.type === type && b.hp && length(b, v) < 60,
    )
  )
    return tell($("site").options[type].text + " yakınında konum seç");
  if (check6("credit8")) {
    s.money = 999999;
    s.men = 9999;
  }
  if (s.money < cost || s.men < n) return tell("Kredi veya personel yetersiz");
  s.money -= cost;
  if (team === current) totals.spent += cost;
  s.men -= n;
  queue.push({ team, kind, n, x: v.x, z: v.z, time: cost / 25 });
  mode = "";
  tell("Üretim başladı");
}
function commence() {
  if ($i("control") === 4) {
    remaining = -1;
    return tell("İnşa modunda ateş kapalı");
  }
  prep = cease = false;
  remaining = 0;
  for (let u of units){
    if (u.roam9){u.roam9=false;u.path=[]}
    if(u!==pilot9&&free9(u)&&!u.manual9&&!u.stop&&!u.job&&!u.garrison&&!u.enter&&!u.aboard&&!u.patient&&!u.path.length)u.auto=true;
    if (u!==pilot9 && u.auto && !u.stop && !u.garrison && !u.job && !u.patient) {
      u.rest9=elapsed+r()*5;u.landed = false;
      u.stop = false;
      u.job = null;
      u.path = [];
    }
  }
  tell("Telsiz • Hazırlık tamamlandı. Saha aktif.");
  if (sound && radios && window.speechSynthesis) {
    let v = new SpeechSynthesisUtterance("Hazırlık tamam. Saha aktif.");
    v.lang = "tr-TR";
    v.volume = 0.55;
    window.speechSynthesis.speak(v);
  }
}
function manage(dt) {
  if ($i("control") === 4) remaining = -1;
  if (prep && remaining >= 0 && (remaining -= dt) <= 0) commence();
  if ($i("cycle")) {
    let daylight =
      0.5 -
      0.5 *
        Math.cos(
          (dateSix().getHours() * PI) / 12 +
            (dateSix().getMinutes() * PI) / 720,
        );
    sun.intensity = 0.24 + daylight * 2;
    scene.children[0].intensity = 0.36 + daylight;
  }
  for (let q of queue)
    if (
      (!q.product ||
        sites.some((b) => b.type === 4 && b.team === q.team && b.hp)) &&
      (q.time -= dt) <= 0
    ) {
      if (q.product) {
        deliver8(q);
        continue;
      }
      for (let j = 0; j < q.n; j++) {
        let u = spawn(
          q.team,
          q.kind === 5 ? 0 : q.kind,
          q.x + (j % 3) * 1.6,
          q.z + Math.floor(j / 3) * 1.8,
        );
        if (q.kind === 5) {
          down(u, 0, 0);
          u.demo = true;
        }
      }
      tell("Birlik hazır");
    }
  queue = queue.filter((q) => q.time > 0);
  if (!demo && elapsed > autoClock + 60) {
    autoClock = elapsed;
    try {
      localStorage.setItem("iron9auto", JSON.stringify(snapshot()));
    } catch {}
  }
  if (elapsed - aiClock < 1) return;
  aiClock = elapsed;
  for (let i of [0, 1]) {
    let a = living(5, i),
      f = sites.filter((b) => b.team === i && b.hp),
      s = stock[i],
      count = (t) => f.filter((b) => b.type === t).length,
      pow = count(5) ? 1 : 0.3;
    s.money += count(0) * pow * 5;
    if (i === current) totals.earned += count(0) * pow * 5;
    s.men += count(1) * 0.09;
    s.fuel += count(3);
    s.supply += count(3) * 3;
    s.wood += pow * count(4);
    s.food = Math.max(0, s.food + count(3) - a.length * 0.04);
    for (let u of a) {
      let near = (t) => f.some((b) => b.type === t && length(u, b) < 28);
      if (near(u.heavy ? 4 : 2)) {
        u.hp = Math.min(u.max, u.hp + 3);
        if (u.parts)
          for (let k in u.parts) u.parts[k] = Math.min(100, u.parts[k] + 6);
      }
      if ($i("economy") && near(3)) {
        let d = Math.min(s.supply, (u.heavy ? 40 : 96) - u.ammo),
          e = Math.min(s.fuel, 100 - u.fuel);
        u.ammo += d;
        s.supply -= d;
        u.fuel += e;
        s.fuel -= e;
      }
      u.fatigue = clamp(u.fatigue + (u.path.length ? 0.29 : -1.4), 0, 100);
      u.morale = clamp(
        u.morale + (!s.food && $i("economy") ? -0.5 : u.aim ? -0.12 : 0.5),
        0,
        100,
      );
      if (
        !prep &&
        !u.yielded &&
        !u.heavy &&
        u.morale < 26 &&
        !u.retreat &&
        !u.evac &&
        !u.towed &&
        !u.aboard &&
        !u.trip
      ) {
        order(u, home(i), 0);
        u.retreat = true;
      }
      if (
        !prep &&
        !u.heavy &&
        u.morale < 12 &&
        u.hp < 25 &&
        !u.patient &&
        !u.aboard &&
        !u.trip &&
        !u.yielded
      ) {
        u.stop = true;
        u.path = [];
        u.auto = false;
        u.yielded = true;
        u.retreat = false;
        tell(u.call + " teslim oldu");
      }
      if (u.heavy && u.hp < u.max * 0.45 && length(focus, u) < 100)
        cloud(u.x, 2, u.z, 1.4, "dust");
    }
    if (
      prep &&
      (observing || i !== current) &&
      $i("difficulty") !== 3 &&
      $i("preset") < 2
    ) {
      let s = i ? -1 : 1;
      for (let [j, u] of a.entries()) {
        if (u.prepared || u.heli || u.med) continue;
        u.prepared = true;
        route(
          u,
          home(i) + s * (u.car ? 34 : 37 + (j % 6) * 1.9),
          u.car ? (u.tank ? -5 : 5) : -3 + Math.floor(j / 6) * 8,
        );
        if (j === 0) u.job = dig(home(i) + s * 37, -3, home(i) + s * 37, 4);
      }
    }
  }
}
function motion(u, dt, moving) {
  if (!u.heavy) return;
  if (u.tow) {
    let t = u.tow;
    if (!t.hp || !u.hp) {
      t.towed = null;
      u.tow = null;
    } else if (length(u, t) > 6.7) {
      let a = Math.atan2(u.x - t.x, u.z - t.z);
      if(t.car&&blocked9(u.x-6.7*Math.sin(a),u.z-6.7*Math.cos(a),2.68)){u.path=[];return}
      t.x = u.x - 6.7 * Math.sin(a);
      t.z = u.z - 6.7 * Math.cos(a);
      t.path = [];
      t.body.rotation.y = a;
    }
  }
  if (u.car) {
    let a = u.body.rotation.y,
      x = Math.sin(a),
      z = Math.cos(a);
    u.body.rotation.x =
      clamp(
        (ground(u.x - 2 * x, u.z - 2 * z) - ground(u.x + 2 * x, u.z + 2 * z)) /
          4,
        -0.4,
        0.4,
      ) + (moving ? 0.018 * Math.sin(u.t) : 0);
    u.body.rotation.z = moving ? 0.016 * Math.cos(u.t * 0.7) : 0;
    if (moving) for (let w of u.wheels) w.rotation.x += dt * u.v * 1.8;
  }
  suspension(u, dt, moving);
  motion7(u, dt, moving);
  if (moving && length(u, focus) < 60 && r() < dt * 2)
    cloud(u.x, u.heli ? 0.35 : 0.54, u.z, u.heli ? 2 : 0.5, "dust");
}
function detail(u) {
  let b = u.body,
    c = u.c,
    d = 0x212421,
    m = 0x494b3e,
    q = u.turret;
  u.wheels = [];
  if (u.heli) {
    for (let s of [-1, 1]) {
      part(b, s * 0.91, 0.18, 2.24, 0.104, 1.78, 0.09, d).rotation.x = 0.42;
      part(b, s * 0.53, 0.9, 1.86, 1.16, 0.09, 0.12, d);
      part(b, s * 1.28, 0.08, 0.6, 0.08, 1.52, 0.09, d);
      part(b, s * 1.28, -0.67, -0.46, 0.09, 0.11, 2.32, d);
      part(b, s * 0.7, 1.13, -2.1, 0.65, 0.62, 0.82, d, 3).rotation.x = PI / 2;
      part(
        b,
        s * 1.27,
        0.4,
        -1.63,
        0.16,
        0.13,
        0.14,
        s > 0 ? 0xae2318 : 0x21c57a,
        4,
      );
      for (let j = 0; j < 3; j++)
        part(
          b,
          s * 1.1,
          -0.67,
          0.68 + j * 0.34,
          0.35,
          0.35,
          0.4,
          m,
          3,
        ).rotation.x = PI / 2;
      for (let a of [0, 1.57])
        part(
          u.blades,
          s * 5.81 * Math.cos(a),
          0.04,
          s * 5.81 * Math.sin(a),
          0.35,
          0.05,
          0.22,
          0xe4b23e,
        ).rotation.y = -a;
    }
    part(b, 0, 0.13, 2.82, 0.1, 1.65, 0.11, d).rotation.x = -0.61;
    part(b, 0, -0.68, 2.94, 0.68, 0.62, 0.71, d, 4);
    return;
  }
  for (let s of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      let z = -2.1 + j * 1.05,
        w = group(b, s * 1.78, 0.61, z);
      u.wheels.push(w);
      for (let k = 0; k < 6; k++) {
        let a = (k * PI) / 3;
        part(
          w,
          0,
          0.218 * Math.sin(a),
          0.218 * Math.cos(a),
          0.05,
          0.057,
          0.057,
          0x837c6b,
        );
      }
      if (u.tank)
        for (let k = 0; k < 5; k++)
          part(
            b,
            s * 1.37,
            0.123,
            z + (k - 2) * 0.21,
            0.79,
            0.11,
            0.147,
            0x323129,
          );
    }
    part(b, s * 1.05, 1.44, 3.05, 0.36, 0.23, 0.13, 0xf7deb1);
    part(b, s * 1.2, 1.28, -2.84, 0.27, 0.14, 0.08, 0x9e341c);
    part(b, s * 1.45, 2.25, 1.64, 0.065, 0.65, 0.064, m);
    part(b, s * 1.46, 2.56, 1.64, 0.22, 0.29, 0.11, d);
    for (let j = 0; j < 9; j++)
      part(b, s * 0.73, 2.126, -2.42 + j * 0.113, 0.86, 0.053, 0.063, d);
    if (q) {
      part(q, s * 0.86, 0.02, -0.59, 0.71, 0.68, 2.04, c).rotation.y = s * 0.17;
      for (let j = 0; j < 4; j++)
        part(
          q,
          s * 1.17,
          0.03,
          -0.96 + j * 0.51,
          0.35,
          0.51,
          0.47,
          j % 2 ? m : c,
        ).rotation.z = s * 0.33;
      for (let j = 0; j < 3; j++)
        part(
          q,
          s * 0.84,
          0.33,
          0.51 + j * 0.21,
          0.13,
          0.51,
          0.13,
          d,
          3,
        ).rotation.z = -s * 0.64;
      part(q, s * 0.96, 1.11, -1.15, 0.028, 1.88, 0.028, d);
    }
  }
  if (q) {
    part(q, 0, 0.13, 1.39, 0.34, 1.55, 0.34, c, 3).rotation.x = PI / 2;
    part(q, 0.45, 0.76, -0.42, 0.12, 0.52, 0.12, d, 3);
    part(q, 0.45, 0.98, -0.17, 0.21, 0.19, 0.89, m);
    part(q, 0.45, 0.98, 0.67, 0.07, 0.07, 1.05, d);
  }
}
function extraHud() {
  let u = squad()[0],
    s = stock[current];
  $("ready").textContent = prep
    ? "HAZIRIM · " + (remaining < 0 ? "∞" : clock(Math.ceil(remaining)))
    : cease
      ? "ATEŞKES"
      : "SAHA AKTİF";
  $("info").textContent =
    edge / 500 +
    " km  ·  " +
    (prep ? "HAZIRLIK" : observing ? "İZLEME" : "KOMUTA") +
    (u
      ? "\n" +
        u.call +
        "   " +
        Math.ceil((u.hp / u.max) * 100) +
        "%   ·   Moral " +
        Math.floor(u.morale) +
        "   ·   Yorgunluk " +
        Math.floor(u.fatigue)
      : "") +
    ($i("economy")
      ? "\nKredi " +
        ~~s.money +
        " · Malzeme " +
        ~~s.wood +
        " · Personel " +
        ~~s.men +
        "\nYakıt " +
        ~~s.fuel +
        " · Mühimmat " +
        ~~s.supply +
        " · Gıda " +
        ~~s.food +
        (u
          ? "\nBirim  " +
            ~~u.ammo +
            " mermi" +
            (u.heavy ? " · %" + ~~u.fuel + " yakıt" : "")
          : "")
      : "") +
    (queue.length ? "\nÜretim  " + Math.ceil(queue[0].time) + " sn" : "");
  if (!$("tray").hidden) $("log").textContent = journal.join("\n");
  if (
    !under &&
    !eye &&
    !mapView() &&
    span > 20 &&
    span < 145 &&
    check6("hud6") &&
    (innerWidth > 680 || !$("tray").hidden)
  )
    for (let b of sites)
      if (b.hp && length(b, focus) < 70 && (b.team === current || !$i("intel")))
        marker(
          ...project(b.x, b.h + 1, b.z),
          $("site").options[b.type].text,
          b.team === current ? "#e8daba" : "#fe9b77",
        );
}
$("ready").onclick = () => {
  if (prep) commence();
  else $("truce").click();
};
$("home").onclick = () => {
  follow = false;
  focus.set(home(current), 0, 0);
};
$("mid").onclick = () => {
  follow = false;
  focus.set(0, 0, 0);
};
for (let [id, act] of Object.entries({
  buildSite: () => chooseMode("facility"),
  returnBase: () => command(home(current), 0),
  floor: () => {
    for (let u of squad()) if (u.garrison?.h > 5) u.level = 1 - u.level;
  },
  exitB: () => {
    for (let u of squad())
      if (u.garrison) order(u, u.garrison.x, u.garrison.z + 6);
  },
  landing: () => {
    for (let u of squad())
      if (u.heli) {
        u.path = [];
        u.auto = false;
        u.landed = !u.landed;
      }
  },
  spectate: () => {
    observing = !observing;
    for (let u of units) {
      u.auto = observing || u.team !== current;
      if (u.auto) u.stop = false;
    }
    tell(observing ? "İzleme açık" : "Komuta sende");
  },
}))
  $(id).onclick = () => {
    $("tray").hidden = true;
    act();
  };
function download(blob, name) {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 8000);
}
$("export").onclick = () =>
  download(
    new Blob([JSON.stringify(snapshot())], { type: "application/json" }),
    "Iron-Sector-V9.json",
  );
$("import").onclick = () => $("file").click();
$("file").onchange = async (e) => {
  try {
    let d = JSON.parse(await e.target.files[0].text());
    if (
      !d.stock ||
      !Array.isArray(d.units) ||
      d.units.length > 225 ||
      d.options.length !== opts.length
    )
      throw Error();
    launch6(d);
    $("tray").hidden = true;
  } catch {
    tell("Geçersiz saha kaydı");
  }
};
let recorder;
$("record").onclick = () => {
  try {
    if (recorder?.state === "recording") {
      recorder.stop();
      return;
    }
    let stream = (vertical || $("view")).captureStream(30),
      chunks = [];
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => chunks.push(e.data);
    recorder.onstop = () => {
      download(
        new Blob(chunks, { type: recorder.mimeType }),
        "Saha." + (recorder.mimeType.includes("mp4") ? "mp4" : "webm"),
      );
      stream.getTracks().forEach((t) => t.stop());
      vertical = null;
      $("record").textContent = "Video kaydı";
    };
    recorder.start();
    $("record").textContent = "Kaydı bitir";
    $("tray").hidden = true;
    tell("Görüntü kaydı açık");
  } catch {
    tell("Tarayıcı kayıt desteklemiyor");
  }
};

$("restore").onclick = () => {
  audioInit();
  setup(JSON.parse(localStorage.getItem("iron9auto")));
};
let boxStart = null,
  groups4 = {},
  cinema = false,
  shake = 0,
  ruined = [],
  lastFrame = 0;
function placeWorld() {
  patrols = [];
  // Railway on the northern shelf
  for (let s of [-1, 1])
    block(0, 0.17, -200 + s * 0.81, edge * 2, 0.23, 0.11, 0x484645);
  for (let x = -edge; x < edge; x += 1.5)
    block(x, 0.09, -200, 0.32, 0.17, 2.6, 0x483525);
  block(0, 0.035, -200, edge * 2, 0.08, 3.6, 0x68635a);
  for (let i = 0; i < 6; i++) {
    let t = group(dyn);
    patrols.push({ t, i, rail: true });
    let col = i ? pick([0x7a4231, 0x4f6462, 0x8f744f]) : 0x943926;
    part(t, 0, 0.64, 0, 11, 0.42, 2.85, 0x252627);
    part(t, 0, 2, 0, 10.6, 2.46, 2.74, col, 5);
    for (let k of [-1, 1]) {
      for (let x of [-4, -3, 3, 4])
        part(t, x, 0.51, k * 1.12, 0.82, 0.31, 0.82, 0x202225, 3).rotation.x =
          PI / 2;
      if (i)
        for (let x = -5; x < 5; x += 0.55)
          part(t, x, 2, k * 1.38, 0.09, 2.35, 0.07, col);
      else
        for (let x of [-4, 4])
          part(t, x, 2.65, k * 1.38, 1.51, 0.7, 0.1, 0x223336);
    }
  }
  for (let i = 0; i < 7; i++) {
    let t = group(dyn);
    patrols.push({ t, i });
    let c = pick([0x9b4839, 0xb9b7a4, 0x5d6c71, 0x3e4845]);
    part(t, 0, 0.64, 0, 4.24, 0.78, 1.79, c, 5);
    part(t, -0.13, 1.15, 0, 2.64, 0.78, 1.65, 0x293336, 5);
    part(t, -0.13, 1.53, 0, 2.33, 0.11, 1.58, c);
    for (let s of [-1, 1])
      for (let a of [-1, 1])
        part(
          t,
          s * 1.34,
          0.41,
          a * 0.83,
          0.73,
          0.27,
          0.73,
          0x191d1f,
          3,
        ).rotation.x = PI / 2;
  }
  // runway and apron
  for (let x of [-160, 160]) {
    let z = 200;
    block(x, 0.018, z, 174, 0.07, 62, 0x797972);
    block(x, 0.045, z, 174, 0.1, 23, 0x4d5050);
    for (let j = -80; j < 85; j += 10)
      block(x + j, 0.11, z, 4, 0.015, 0.38, 0xe3dfca);
    for (let s of [-1, 1]) {
      block(x, 0.105, z + s * 10, 174, 0.01, 0.21, 0xd7ccaf);
      for (let j = 0; j < 9; j++)
        block(x + s * 79, 0.11, z - 8 + 2 * j, 9, 0.015, 0.9, 0xe3dfca);
      block(x + 42 * s, 3, z + 39, 21, 6, 14, 0x797969);
      block(x + 42 * s, 2.7, z + 31.9, 18, 5.4, 0.25, 0x383b3b);
    }
    block(x, 5, z + 36, 4, 10, 4, 0xaaa48f);
    block(x, 10, z + 36, 7, 2.3, 6, 0x344851);
    block(x, 11.3, z + 36, 7.7, 0.33, 6.7, 0xa6a897);
  }
  if (!dry) {
    for (let j = 0; j < 7; j++)
      block(0, j * 0.92, 95 + j * 0.52, 23, 0.97, 5.1 - j * 0.47, 0x868782);
    for (let j = -10; j <= 10; j += 4) block(j, 3.5, 94, 1.2, 8, 5, 0x797772);
    block(10, 0.1, -98, 12, 0.36, 36, 0x756654);
    for (let j = 0; j < 8; j++)
      block(
        13,
        1.45,
        -111 + j * 3.2,
        6,
        2.6,
        2.8,
        pick([0x98422f, 0x4f5e5b, 0x354757]),
      );
    block(2, 0.38, -99, 3.1, 0.78, 11, 0x353831, 5);
    block(2, 1.39, -101, 2.6, 1.72, 4, 0xcecbba);
    block(2, 1.94, -99, 2, 0.44, 0.12, 0x213336);
  }
  flush();
}
function bustle() {
  for (let a of patrols) {
    let d = a.i % 2 ? -1 : 1;
    if (a.rail)
      a.t.position.set(
        ((elapsed * 13 + edge) % (2 * edge)) - edge - a.i * 11.3,
        0.14,
        -200,
      );
    else {
      let x = a.x9 ?? d * ((a.i * 97 + edge) % (edge * 2) - edge);
      a.t.position.set(x, ground(x,a.z9??2*d)+0.04, a.z9??2*d);
      a.t.rotation.y = d < 0 ? PI : 0;
    }
    a.t.visible = !a.hidden9 && length(a.t.position, focus) < 148 && !area8.ruin;
  }
}
function boxFinish(e) {
  let [x, y] = boxStart;
  boxStart = null;
  $("rubber").hidden = true;
  let list = living().filter((u) => {
    let [a, b] = project(u.x, height(u) * 0.66 + ground(u.x, u.z), u.z);
    return (
      !u.aboard &&
      (a - x) * (a - e.clientX) <= 0 &&
      (b - y) * (b - e.clientY) <= 0
    );
  });
  if (list.length) {
    select(5);
    solo = list;
    tell(list.length + " birim seçildi");
  }
  mode = "";
}
$("box").onclick = () => chooseMode("box");
$("orbit").onclick = () => {
  cinema = !cinema;
  $("tray").hidden = true;
  follow = cinema;
  $("orbit").classList.toggle("on", cinema);
};
$("locate").onclick = () => {
  let [x, z] = [
    [0, -200],
    [-160, 200],
    [9, -98],
    [0, 96],
    [0, 0],
  ][$i("poi")];
  follow = false;
  focus.set(x, 0, z);
  $("tray").hidden = true;
};
$("tow").onclick = () => {
  let a = squad().find((u) => u.car);
  if (!a) return tell("Araç seç");
  if (a.tow) {
    a.tow.towed = null;
    a.tow = null;
    tell("Bağlantı ayrıldı");
  } else {
    let b = living().find(
      (u) => u !== a && u.car && !u.tow && !u.towed && length(u, a) < 14,
    );
    if (!b || a.towed) return tell("Yakında uygun araç yok");
    a.tow = b;
    b.towed = a;
    b.path = [];
    b.auto = false;
    tell("Araç bağlandı");
  }
  $("tray").hidden = true;
};
function turnOnLights(u) {
  if (!u.car || atmosphere !== 3) return;
  let m = new T.SpotLight(0xffe9bf, 95, 22, 0.53, 0.6, 1.4);
  m.position.set(0, 1.6, 3.2);
  m.target.position.set(0, 0, 14);
  let pivot = group(people);
  pivot.add(m, m.target);
  u.lamps = pivot;
}
function underFoot() {
  let c = document.createElement("canvas");
  c.width = c.height = 64;
  let p = c.getContext("2d"),
    g = p.createRadialGradient(32, 32, 1, 32, 32, 32);
  g.addColorStop(0, "#0b0804bb");
  g.addColorStop(0.5, "#0b080456");
  g.addColorStop(1, "#0b080400");
  p.fillStyle = g;
  p.fillRect(0, 0, 64, 64);
  let a = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1).rotateX(-PI / 2),
    new T.MeshBasicMaterial({
      map: mapTex(c),
      transparent: true,
      depthWrite: false,
    }),
    130,
  );
  a.frustumCulled = false;
  a.count = 0;
  scene.add(a);
  return a;
}
const contact = underFoot();
function shadowUnits() {
  let j = 0;
  for (let u of units) {
    let ok =
      !under &&
      !u.aboard &&
      !u.trip &&
      length(u, focus) < 120 &&
      seen(u) &&
      u.root.visible;
    if (u.lamps) {
      u.lamps.visible = ok && !!u.hp;
      u.lamps.position.copy(u.root.position);
      u.lamps.rotation.y = u.body.rotation.y;
    }
    if (!ok || (u.heli && !u.landed)) continue;
    obj.position.set(
      u.x,
      ground(u.x, u.z) + (u.garrison?.hp ? u.level * 2.65 + 0.27 : 0.036),
      u.z,
    );
    obj.rotation.set(0, u.body.rotation.y, 0);
    obj.scale.set(u.heavy ? 5.2 : 1.17, 1, u.heavy ? 8 : 1.32);
    obj.updateMatrix();
    contact.setMatrixAt(j++, obj.matrix);
  }
  contact.count = j;
  contact.instanceMatrix.needsUpdate = true;
}

let chainWorker = null;
$("chain").onclick = () => {
  chainWorker = null;
  chooseMode("chain");
};

let edits = [],
  broken = [],
  fires = [],
  evacs = [],
  worldCode = 524,
  chartBitmap,
  storm = false,
  snow = 0,
  waterLevel = 0,
  clock5 = 0,
  totals = {},
  crowd = [],
  lightPoles = [],
  wind = { value: 0 },
  tape = [],
  slotKey = () => "IS9slot" + $i("slot5"),
  teamName = (i) => $("name" + i).value.slice(0, 20) || "Takım " + (i + 1),
  teamColor = (i) => $("color" + i).value;
const metaIds = [
  "seed5",
  ...[0, 1].flatMap((i) => [
    "name" + i,
    "color" + i,
    "flag" + i,
    "zone" + i,
    ...Array.from({ length: 10 }, (_, k) => "n" + i + "_" + k),
  ]),
];
function reset5(d) {
  for (let k of metaIds) if (d?.config?.[k] != null) $(k).value = d.config[k];
  worldCode = clamp(parseInt($("seed5").value) || 524, 1, 999999);
  edits = d?.edits || [];
  broken = d?.broken || [];
  fires = d?.fires || [];
  evacs = [];
  history5 = [];
  reel = null;
  frozen = false;
  flight = eye = lastSnap = 0;
  fly = [];
  anchorZoom = null;
  storm = d?.storm ?? [1, 2].includes($i("weather"));
  snow = d?.snow || 0;
  waterLevel = d?.waterLevel || 0;
  clock5 = 0;
  totals = d?.totals || { earned: 0, spent: 0, admitted: 0, discharged: 0 };
  crowd = [];
  lightPoles = [];
  $("drawer").hidden = $("wheel5").hidden = true;
  $("pov").selectedIndex = 0;
}
function persist5() {
  return {
    config: Object.fromEntries(metaIds.map((k) => [k, $(k).value])),
    edits,
    broken,
    fires,
    storm,
    snow,
    waterLevel,
    tilt,
    totals,
    traces: marksList.slice(-750),
    evac: units.map((u) => [
      units.indexOf(u.evac),
      units.indexOf(u.tow),
      units.indexOf(u.patient),
    ]),
  };
}
function restore5(d) {
  if (!d) return;
  for (let m of d.traces || []) imprint(...m);
  d.evac?.forEach(([a, b, c], j) => {
    let u = units[j];
    if (units[a]) {
      u.evac = units[a];
      units[a].carrier = u;
    }
    if (units[b]) {
      u.tow = units[b];
      units[b].towed = u;
    }
    if (units[c]) aid(u, units[c]);
  });
}
function deploy(preset) {
  let order5 = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10];
  for (let i of [0, 1]) {
    let dir = i ? -1 : 1,
      x = [home(i), home(i) * 0.56, -dir * 90][$i("zone" + i)],
      all = 0,
      veh = 0;
    for (let [j, k] of order5.entries()) {
      if (preset && j > 1) break;
      let n = clamp(Math.floor(+$("n" + i + "_" + j).value), 0, 40);
      for (let m = 0; m < n && all < 55; m++, all++) {
        let a, b;
        if (k === 0) {
          a =
            x +
            dir * (3 + (m % 3) * 1.58 + r() * 0.35 + Math.floor(m / 12) * 5);
          b =
            -3 +
            (Math.floor(m / 3) % 2) * 1.8 +
            Math.floor((m % 12) / 6) * 6.4 +
            r() * 0.45;
        } else if (k === 1) {
          a = x - dir * (m % 4) * 1.35;
          b = -3 + Math.floor(m / 4) * 1.4;
        } else {
          let p = { 2: [-4, 1], 3: [-17, 9], 4: [6, -9], 6: [-10, -6] }[k];
          if (!p || m) {
            p = [-34 - 9 * Math.floor(veh / 5), -17 + (veh % 5) * 8];
            veh++;
          }
          a = x + dir * p[0];
          b = p[1];
        }
        let unit = spawn(
          i,
          k,
          a,
          b,
          k === 0 ? Math.floor(m / 6) % 2 : undefined,
        );
        unit.prepared = $i("zone" + i) > 0;
      }
    }
  }
}
function initProfile(u) {
  u.profile = {
    age: 20 + ((u.uid * 19) % 21),
    help: 0,
    wounds: 0,
    last: "Sağlıklı",
    events: [],
    skill: ["Sürücü", "Teknisyen", "Gözlemci", "İlk yardım"][u.uid % 4],
    clock: 0,
  };
  u.parts = u.heavy
    ? {
        Motor: 100,
        Aktarma: 100,
        [u.heli ? "Rotor" : u.tank ? "Palet" : "Lastik"]: 100,
        Gövde: 100,
        Cam: 100,
        Far: 100,
      }
    : null;
  u.style =
    [$i("persona") === 1 ? 0.68 : $i("persona") === 2 ? 1.17 : 1][0] *
    (0.88 + r() * 0.22);
  u.body.rotation.order = "YXZ";
  u.speed5 = 0;
  u.radius = u.heli ? 2 : u.car ? 1.74 : 0.345;
}
function impact5(u, a, from) {
  let p = u.profile,
    k = u.heavy
      ? pick(Object.keys(u.parts))
      : pick(["Omuz", "Bacak", "Kol", "Gövde"]);
  p.last = k;
  injury6(u, a, k);
  p.events.unshift(clock(elapsed) + " · " + k + " " + Math.ceil(a));
  p.events.length = Math.min(p.events.length, 7);
  if (u.heavy) {
    u.parts[k] = Math.max(0, u.parts[k] - a * 1.45);
    if (!u.parts[k]) debris(u.x, 1, u.z, 2);
  } else if (k === "Bacak") p.limp = elapsed + 45;
  if (u.team === current && a > 24)
    radio5(u.heavy ? "Araç hasarlı" : "Yaralı var");
  if (autoView && seen(u)) {
    focus.set(u.x, 0, u.z);
    span = zoomTarget = 16;
    follow = false;
  }
}
function pace(u, dt, d, x, z) {
  let desired = Math.atan2(x, z),
    a = u.body.rotation.y,
    delta = Math.atan2(Math.sin(desired - a), Math.cos(desired - a));
  let top = u.v * (u.prone ? 0.28 : u.profile.limp > elapsed ? 0.65 : 1);
  if (u.profile.engineOff) return (u.speed5 = 0);
  if (check6("loss6") && u.profile.loss)
    top *= u.profile.loss === "Bacak" ? 0.46 : 0.87;
  if(u===pilot9)return u.speed5=clamp(u.speed5+clamp(top*Math.abs(stick9.y||1)-u.speed5,-dt*8,dt*4),0,top);
  if (u.heavy) {
    let turn = dt * (u.tank ? 1.35 : u.heli ? 2 : 1.83);
    u.body.rotation.y += clamp(delta, -turn, turn);
    let condition = Math.min(
      u.parts.Motor,
      u.parts.Aktarma,
      Object.values(u.parts)[2],
    );
    top *=
      clamp(condition / 78, 0.12, 1) *
      clamp(1.2 - Math.abs(delta) * 0.63, 0.05, 1);
    if (storm && u.car && Math.abs(wrap(u.z)) > 5) top *= u.tank ? 0.88 : 0.64;
    if (u.path.length === 1) top = Math.min(top, Math.sqrt(7 * d));
  }
  u.speed5 += clamp(top - u.speed5, -dt * 8, dt * (u.heavy ? 3 : 10));
  return u.car && Math.abs(delta)>1.25 ? 0 : u.speed5;
}
function resolveContacts(dt) {
  let a = units.filter(
    (u) =>
      u.hp &&
      !u.aboard &&
      !u.trip &&
      !u.garrison &&
      !u.job &&
      !u.heli &&
      !u.enter,
  );
  for (let i = 0; i < a.length; i++) {
    let u = a[i];
    if (!u.path.length) u.speed5 = Math.max(0, u.speed5 - dt * 7);
    for (let j = 0; j < i; j++) {
      let v = a[j],
        x = u.x - v.x,
        z = u.z - v.z;
      if (Math.abs(x) > 7 || Math.abs(z) > 7 || u.towed === v || v.towed === u)
        continue;
      let d = Math.hypot(x, z);
      if (d < 0.001) {
        x = 1;
        z = 0;
        d = 1;
      }
      x /= d;
      z /= d;
      let rad = (w) =>
        w.radius +
        (w.car
          ? 1.27 *
            Math.abs(
              Math.sin(w.body.rotation.y) * x + Math.cos(w.body.rotation.y) * z,
            )
          : 0);
      let overlap = rad(u) + rad(v) - d;
      if (overlap <= 0) continue;
      let push = (w, f) => {
        let px = w.x + x * overlap * f,
          pz = w.z + z * overlap * f;
        if (!(w.car?(blocked9(px,pz,2.68)||laneBusy9(px,pz)):inside(px,pz,0.18)) && !river(px, pz)) {
          w.x = clamp(px, -edge, edge);
          w.z = clamp(pz, -edge, edge);
        }
      };
      let share = u.car === v.car ? 0.5 : u.car ? 0.04 : 0.96;
      push(u, share);
      push(v, share - 1);
      if (u.car && v.car) {
        u.speed5 *= 0.68;
        v.speed5 *= 0.68;
      }
      for (let w of [u, v])
        if (w.path.length && elapsed > (w.avoid || 0)) {
          let n = w.path.at(-1),
            dx = n[0] - w.x,
            dz = n[1] - w.z,
            len = Math.hypot(dx, dz);
          if (len < 0.85) {
            w.path.pop();
            continue;
          }
          if (len > 3) {
            let k = (w.car ? 3.7 : 1.2) / len,
              tx = w.x + dz * k + dx * 0.3 * k,
              tz = w.z - dx * k + dz * 0.3 * k;
            if (!inside(tx, tz, w.radius) && !river(tx, tz))
              w.path.push([tx, tz]);
            w.avoid = elapsed + 1.6;
          }
        }
    }
  }
}
function decide(u, targets) {
  if (u.yielded) return;
  if (u.med) {
    let v = units.find((v) => v.team === u.team && v.wound && !v.helper);
    return (
      v ||
      living(5, u.team).find((v) => !v.med && !v.aboard && length(v, u) > 20)
    );
  }
  let nearest = targets[0];
  if (u.style < 0.8 && u.hp < u.max * 0.5)
    return sites.find(
      (b) => b.hp && b.team === u.team && b.type === (u.heavy ? 4 : 2),
    );
  if (
    $i("intel") &&
    length(u, nearest) > 65 &&
    !units.some((v) => v.team === u.team && v.hp && length(v, nearest) < 60)
  )
    return { x: home(1 - u.team), z: 0 };
  return targets.filter(v=>length(u,v)<length(u,nearest)+9)[u.uid % Math.min(3,targets.filter(v=>length(u,v)<length(u,nearest)+9).length)] || nearest;
}
function evacuate(u, v) {
  let b = sites
    .filter((b) => b.type === 2 && b.team === u.team && b.hp)
    .sort((a, b) => length(a, u) - length(b, u))[0];
  if (!b) return false;
  detach(u);
  releaseRig(v);
  v.carrier = u;
  u.evac = v;
  u.auto = false;
  if (!u.car && !u.kit) {
    let g = (u.kit = group(dyn));
    part(g, 0, 0, 0, 1.96, 0.09, 0.62, 0x85744e);
    for (let i of [-1, 1])
      part(g, 0, 0.04, i * 0.31, 2.24, 0.06, 0.064, 0x372e21);
  }
  u.stop = false;
  route(u, b.x, b.z + 5);
  u.profile.help++;
  tell(u.call + " • Hastaneye tahliye");
  return true;
}
function dropPatient(u) {
  let v = u.evac;
  u.evac = null;
  v.carrier = null;
  v.x = u.x + 2;
  v.z = u.z;
  v.aboard = null;
  createRig(v, 0, 0);
  v.wound = 35;
  v.fall = 1;
}
function careTick(u, dt) {
  if (u.recover > 0) {
    u.model.visible = false;
    u.root.visible = false;
    u.recover -= dt;
    if (u.recover <= 0) {
      u.recover = 0;
      u.hp = 84;
      u.wound = 0;
      u.demo = false;
      u.rescued++;
      saves++;
      totals.discharged++;
      u.auto = u.team !== current;
      u.profile.last = "Rehabilitasyon tamam";
      tell(u.call + " taburcu oldu");
    }
    return true;
  }
  if (!u.carrier) return false;
  let v = u.carrier;
  u.x = v.x;
  u.z = v.z;
  u.model.visible = !v.heavy && !under && seen(v);
  u.model.position.set(v.x, ground(v.x, v.z) + 1.17, v.z);
  u.model.rotation.set(0, v.body.rotation.y, PI / 2, "YXZ");
  u.joints.Hips.position.set(0, 0.05, 0);
  let b = sites.find(
    (b) => b.team === v.team && b.type === 2 && b.hp && length(b, v) < 10,
  );
  if (b && units.filter((o) => o.recover > 0 && length(b, o) < 12).length < 6) {
    u.carrier = null;
    v.evac = null;
    u.x = b.x;
    u.z = b.z + 5;
    u.wound = 0;
    u.recover = 24;
    u.model.rotation.set(0, 0, 0);
    u.joints.Hips.position.set(0, 0.92, 0);
    v.auto = v.team !== current;
    totals.admitted++;
    tell("Hastane • Tedavi başladı");
  }
  return true;
}
function suspension(u, dt, moving) {
  if (!u.car) return;
  let a = u.body.rotation.y,
    dx = Math.cos(a),
    dz = -Math.sin(a);
  u.body.rotation.z =
    clamp(
      (ground(u.x + dx, u.z + dz) - ground(u.x - dx, u.z - dz)) * 0.48,
      -0.25,
      0.25,
    ) + (moving ? 0.012 * Math.sin(u.t) : 0);
  for (let w of u.wheels) {
    w.rest ??= w.position.y;
    let p = w.position,
      h =
        ground(u.x + dx * p.x - dz * p.z, u.z + dz * p.x + dx * p.z) -
        ground(u.x, u.z);
    p.y += (w.rest + clamp(h, -0.18, 0.18) - p.y) * Math.min(1, dt * 12);
  }
  if (u.kind === 10 && u.job) u.bucket.rotation.x = 0.38 * Math.sin(u.t);
  if (moving && r() < dt * 0.8 && length(focus, u) < 44)
    cloud(u.x + dz * 2.7, 0.9, u.z - dx * 2.7, 0.4, "smoke");
}
function sculpt(x, z, h) {
  for (let e of edits) {
    if (![0, 1, 2, 7, 10].includes(e.i)) continue;
    let sq = (e.x - x) ** 2 + (e.z - z) ** 2;
    if (sq > e.r ** 2) continue;
    let t = (1 - sq / e.r ** 2) ** 2;
    h =
      e.i === 10
        ? h * (1 - t)
        : e.i === 0
          ? h + t * 4
          : e.i === 1
            ? h - t * 2.4
            : Math.min(h, -t * 0.8);
  }
  return h;
}
function wet(x, z) {
  let a = false;
  for (let e of edits)
    if ([2, 7, 8].includes(e.i) && Math.hypot(x - e.x, z - e.z) < e.r)
      a = e.i !== 8;
  return a;
}
function editAt(v) {
  let i = $i("brush"),
    x = v.x,
    z = v.z;
  if (Math.abs(x) > edge || Math.abs(z) > edge) return;
  if (
    [4, 5, 9].includes(i) &&
    (inside(x, z, 9) || river(x, z) || Math.abs(ground(x, z)) > 0.5)
  )
    return tell("Boş ve düz bir yer seç");
  let add = (x, z) => {
    let e = {
      x,
      z,
      i,
      r: [12, 9, 12, 9, 5, 15, 3, 4, 6, 8, 15][i],
      a: $i("orient"),
    };
    edits.push(e);
    applyEdit(e);
  };
  if ([6, 7].includes(i) && anchor) {
    let d = length(anchor, v),
      n = Math.min(120, Math.ceil(d / 2.5));
    for (let k = 1; k <= n; k++)
      add(
        anchor.x + ((x - anchor.x) * k) / n,
        anchor.z + ((z - anchor.z) * k) / n,
      );
  } else add(x, z);
  anchor = [6, 7].includes(i) ? v : null;
  flush();
  stream(true);
  tell($("brush").value + " • Eklendi");
}
function applyEdit(e, load = false) {
  let { x, z, i, r: d, a } = e;
  if ([4, 5, 9].includes(i)) {
    let n = i === 5 ? 3 : 1;
    for (let j = 0; j < n; j++)
      for (let k = 0; k < n; k++) {
        let px = x + (j - (n - 1) / 2) * 15,
          pz = z + (k - (n - 1) / 2) * 15;
        if (inside(px, pz, 6) || river(px, pz)) continue;
        let w = i === 9 ? 14 : 8,
          h = i === 9 ? 5 : j % 2 ? 3.5 : 5.8;
        building(px, pz, w, w, h);
        houses.at(-1).root.rotation.y = (a * PI) / 2;
        if (i === 9) {
          block(px, 5, pz, w, 0.35, w, 0x696962);
          block(px - 4, 5, pz, 1.4, 12, 1.4, 0x91563c, 0, 0, 0, 3);
        }
      }
  }
  if (i === 3)
    for (let j = 0; j < 19; j++) {
      let px = x + Math.cos(j * 2.4) * Math.sqrt(j) * 2,
        pz = z + Math.sin(j * 2.4) * Math.sqrt(j) * 2,
        h = relief(px, pz);
      block(px, h + 2, pz, 0.27, 4, 0.27, 0x49382a);
      for (let k = 0; k < 3; k++)
        block(
          px,
          h + 3 + k,
          pz,
          3 - k * 0.65,
          3.3,
          3 - k * 0.65,
          0x344633,
          0,
          0,
          0,
          1,
        );
    }
  if (i === 6) imprint(x, z, d, "#59554d");
  if (i === 2 || i === 7)
    block(x, -0.04, z, d * 2, 0.08, d * 2, 0x3b727b, 0, 0, 0, 3);
  if (i === 8) {
    broken = broken.filter((b) => Math.abs(z - b) > 6);
    block(x, 0.15, z, 21, 0.29, 6, 0x867967, 0, (a * PI) / 2);
  }
  if (load) flush();
}
$("edit").onclick = () => {
  chooseMode("edit");
  $("drawer").hidden = true;
};
$("done5").onclick = () => {
  mode = "";
  anchor = null;
  $("drawer").hidden = true;
};
$("rain5").onclick = () => {
  storm = !storm;
  tell(storm ? "Yağış başladı" : "Yağış durdu");
};
function shock5(x, z, p) {
  shock7(x, z, p);
  impact8(x, z, p);
  if (Math.abs(x) < 10 && !dry && p > 1) {
    let a = bridges().find((b) => Math.abs(b - z) < 4.6);
    if (a != null && !broken.includes(a)) {
      broken.push(a);
      tell("Köprü ulaşıma kapandı");
      for (let u of units) if (u.goal && u.path.length) route(u, ...u.goal);
    }
  }
  if (!storm && fires.length < 24) fires.push({ x, z, left: 15 + p * 9 });
  for (let t of forest) {
    let m = new T.Matrix4();
    for (let k = 0; k < t.g.count; k++) {
      t.g.getMatrixAt(k, m);
      if (Math.hypot(m.elements[12] - x, m.elements[14] - z) < 3 * p) {
        m.scale(V(0.01, 0.01, 0.01));
        t.g.setMatrixAt(k, m);
      }
    }
    t.g.instanceMatrix.needsUpdate = true;
  }
}
function sim5(dt) {
  if (elapsed - lastSnap >= 0.19) {
    lastSnap = elapsed;
    history5.push({
      time: elapsed,
      p: units
        .filter(seen)
        .map((u) => [u.x, u.z, u.team, u.hp, u.heavy, u.body.rotation.y,u.uid,u.body.position.y]),
    });
    while (history5.length && elapsed - history5[0].time > 30) history5.shift();
  }
  if (clock5 > elapsed) return;
  clock5 = elapsed + 0.5;
  simSix();
  if (
    $i("climate") &&
    Math.floor(elapsed / 95) !== Math.floor((elapsed - 0.51) / 95) &&
    elapsed > 1
  )
    storm = !storm;
  snow = clamp(snow + (storm && cold ? 0.006 : -0.001), 0, 0.7);
  waterLevel = clamp(waterLevel + (storm ? 0.002 : -0.001), 0, 0.12);
  if (water) water.position.y = 0.016 + waterLevel;
  for (let f of [...fires]) {
    f.left -= storm ? 4 : 0.5;
    if (f.left <= 0) continue;
    if (length(f, focus) < 90) {
      cloud(f.x, 1, f.z, 1.6, "fire");
      cloud(f.x, 1.8, f.z, 3, "smoke");
    }
    if (!prep && !cease)
      for (let b of houses)
        if (b.hp && length(b, f) < 5) damage(b, 1, f.x, f.z);
    if (!storm && r() < 0.025 && fires.length < 18)
      fires.push({ x: f.x + r() * 4 - 2, z: f.z + 3, left: 6 });
  }
  fires = fires.filter((f) => f.left > 0);
  for (let u of units) {
    if (!u.hp || u.aboard) continue;
    if (
      !u.heavy &&
      prep &&
      !u.path.length &&
      !u.job &&
      !u.garrison &&
      !u.stop &&
      !u.patient &&
      !u.evac &&
      r() < 0.07
    ) {
      u.profile.activity = pick([
        "Dinleniyor",
        "Çevreyi izliyor",
        "Konuşuyor",
        "Ekipman kontrolü",
      ]);
      u.body.rotation.y += r() * 1.8 - 0.9;
    }
    if (!u.heavy && u.path.length && length(focus, u) < 10) footstep(u);
    if (u.evac && !u.path.length) {
      let b = sites.find((b) => b.type === 2 && b.hp && b.team === u.team);
      if (b) route(u, b.x, b.z + 5);
      else dropPatient(u);
    }
  }
}
function hud5() {
  let u = squad()[0];
  $("unit5").textContent = u
    ? u.call +
      " · %" +
      Math.ceil((u.hp * 100) / u.max) +
      (u.prone ? " · Yerde" : "")
    : "Birim yok";
  if (mode === "route5") {
    pen.strokeStyle = "#ffd585";
    pen.beginPath();
    for (let v of routePoints) pen.lineTo(...project(v.x, 0, v.z));
    pen.stroke();
  }
  if ($("drawer").hidden || performance.now() < refresh5) return;
  refresh5 = performance.now() + 350;
  let a = units.filter((v) => v.team === current),
    s = stock[current];
  let report = [
    teamName(current) + "   /   " + clock(elapsed),
    "Piyade   " +
      a.filter((v) => !v.heavy && v.hp).length +
      "   ·   Araç   " +
      a.filter((v) => v.heavy && v.hp).length,
    "Yaralı   " +
      a.filter((v) => v.wound).length +
      "   ·   Kayıp   " +
      a.filter((v) => !v.hp && !v.wound && !v.recover).length,
    "Hastane   " +
      a.filter((v) => v.recover > 0).length +
      " / " +
      sites.filter((b) => b.hp && b.team === current && b.type === 2).length *
        6,
    "Tedavi tamamlandı   " + totals.discharged,
    "Hasarlı araç   " + a.filter((v) => v.heavy && v.hp && v.hp < v.max).length,
    "Yıkılan bina   " +
      houses.filter((b) => !b.hp).length +
      "   ·   Krater   " +
      holes.length,
    "Gelir   " + Math.floor(totals.earned) + "   ·   Harcama   " + totals.spent,
    "Kredi   " + Math.floor(s.money) + "   ·   Stok   " + Math.floor(s.supply),
    "Yakıt   " + ~~s.fuel + "   ·   Malzeme   " + ~~s.wood,
    "",
    ...journal.slice(0, 7),
  ];
  if (statsMode && u) {
    let p = u.profile;
    report = [
      u.call + "   /   " + (u.heavy ? "Araç" : p.age + " yaş"),
      u.heavy
        ? "Bakım kartı"
        : (u.xp > 25 ? "Çavuş" : u.xp > 8 ? "Onbaşı" : "Er") + " · " + p.skill,
      "Tecrübe " + u.xp + "   ·   Kurtarma " + p.help,
      "Moral " + ~~u.morale + "   ·   Yorgunluk " + ~~u.fatigue,
      "Yara sayısı " + p.wounds + " · " + p.last,
      ...(p.friend ? ["Yakın arkadaş · " + p.friend] : []),
      ...(p.loss ? ["Kayıp · " + p.loss] : []),
      u.path.length ? "İlerliyor" : p.activity || "Hazır",
      ...(u.parts
        ? Object.entries(u.parts).map(([k, v]) => k + "   %" + ~~v)
        : []),
      ...p.events,
    ];
  }
  $("report5").textContent = report.join("\n");
}
$("unit5").onclick = () => {
  statsMode = 1;
  openDrawer("worldPanel");
  $("drawer").scrollTop = 400;
};
$("card5").onclick = () => {
  statsMode = 1;
  refresh5 = 0;
};
$("stats5").onclick = () => {
  statsMode = refresh5 = 0;
};
$("rad5").onclick = () => {
  $("rad5").textContent = (radios = !radios) ? "Telsiz açık" : "Telsiz kapalı";
};
$("slot5").onchange = () => {
  $("load").hidden = !localStorage.getItem(slotKey());
};
$("replay").onclick = () => {
  if (!history5.length) return;
  tape = history5.slice();
  reel = { index: 0, t: performance.now() };
  $("drawer").hidden = true;
};
function drawReel() {
  let dt = (performance.now() - reel.t) / 1000;
  while (
    reel.index < tape.length - 1 &&
    tape[reel.index + 1].time - tape[0].time < dt
  )
    reel.index++;
  let a = tape[reel.index],
    w = innerWidth,
    h = innerHeight,
    k = (Math.min(w, h) / edge) * 0.42;
  pen.fillStyle = "#08171df9";
  pen.fillRect(0, 0, w, h);
  if (chartBitmap)
    pen.drawImage(
      chartBitmap,
      w / 2 - edge * k,
      h / 2 - edge * k,
      edge * k * 2,
      edge * k * 2,
    );
  for (let [x, z, t, hp, b] of a.p) {
    pen.fillStyle = hp ? teamColor(t) : "#9c9d93";
    pen.beginPath();
    pen.arc(w / 2 + x * k, h / 2 + z * k, b ? 5 : 2.5, 0, 7);
    pen.fill();
  }
  marker(
    w / 2,
    h * 0.24,
    "HAREKET TEKRARI   " + clock(a.time) + "   ·   Dokun ve çık",
    "#fbce92",
  );
  if (dt > a.time - tape[0].time + 0.4) reel = null;
}
$("portrait5").onclick = () => {
  if (recorder?.state !== "recording") {
    vertical = document.createElement("canvas");
    vertical.width = 720;
    vertical.height = 1280;
  }
  $("record").click();
};
function capture5() {
  if (!vertical) return;
  let c = vertical.getContext("2d"),
    a = mapView() ? overlay : $("view"),
    w = a.width,
    h = a.height,
    d = Math.min(w, (h * 9) / 16);
  c.drawImage(
    a,
    (w - d) / 2,
    (h - (d * 16) / 9) / 2,
    d,
    (d * 16) / 9,
    0,
    0,
    720,
    1280,
  );
}
function makeChart() {
  chartBitmap?.close();
  chartBitmap = null;
  if (demo) return;
  if (!window.Worker) return;
  let w = new Worker("./relief.js");
  w.onmessage = (e) => {
    chartBitmap = e.data;
    w.terminate();
  };
  w.postMessage([edge, worldCode, cold, dry, hill6, area8]);
}
function echo5(f) {
  let d = ctx.createDelay(),
    g = ctx.createGain();
  d.delayTime.value = 0.13;
  g.gain.value = 0.16;
  f.connect(d).connect(g).connect(master);
}
function footstep(u) {
  if (!sound || !ctx || !master) return;
  let a = ctx.createOscillator(),
    g = ctx.createGain(),
    t = ctx.currentTime;
  a.type = "triangle";
  a.frequency.setValueAtTime(Math.abs(wrap(u.z)) < 5 ? 160 : 92, t);
  a.frequency.exponentialRampToValueAtTime(40, t + 0.08);
  g.gain.setValueAtTime(0.035, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
  a.connect(g).connect(master);
  a.start();
  a.stop(t + 0.09);
}

function truck(u) {
  let b = u.body,
    c = u.c,
    k = u.kind,
    d = 0x222622,
    s = k === 8 ? 0.79 : 1;
  u.wheels = [];
  b.scale.setScalar(s);
  part(b, 0, 0.81, 0, 2.19, 0.38, 5.85, d);
  part(b, 0, 1.26, 1.86, 2.37, 1.02, 2.22, c, 5);
  part(b, 0, 1.95, 1.66, 2.24, 0.97, 1.63, 0x263939, 5);
  part(b, 0, 2.47, 1.66, 2.41, 0.14, 1.91, c, 5);
  part(b, 0, 1.26, 3.02, 1.61, 0.66, 0.13, d);
  for (let j = 0; j < 6; j++)
    part(b, 0, 1.02 + j * 0.095, 3.09, 1.54, 0.035, 0.07, 0x706d5f);
  for (let m of [-1, 1]) {
    for (let z of [0.87, 2.43]) part(b, m * 1.12, 2, z, 0.11, 0.94, 0.14, c);
    part(b, m * 1.02, 1.3, 3, 0.31, 0.24, 0.08, 0xffe7a4);
    for (let z of k === 8 ? [-1.92, 1.93] : [-2.15, -0.88, 1.91]) {
      let w = group(b, m * 1.07, 0.58, z);
      u.wheels.push(w);
      for (let [x, t, f, color] of [
        [0, 1.15, 0.47, d],
        [0.24, 0.67, 0.06, c],
        [0.28, 0.39, 0.08, 0x303630],
      ])
        part(w, m * x, 0, 0, t, f, t, color, 3).rotation.z = PI / 2;
      for (let j = 0; j < 16; j++)
        part(
          w,
          0,
          0.548 * Math.cos((j * PI) / 8),
          0.548 * Math.sin((j * PI) / 8),
          0.5,
          0.084,
          0.14,
          0x292b29,
        ).rotation.x = (j * PI) / 8;
    }
    part(b, m * 1.14, 1.29, -1.1, 0.14, 0.62, 3.64, c);
    if (k === 7)
      for (let j = 0; j < 6; j++)
        part(b, m * 1.13, 1.93, -2.69 + 0.6 * j, 0.08, 1.72, 0.09, d);
  }
  part(b, 0, 1, -1.1, 2.28, 0.13, 3.62, c);
  if (k === 7) part(b, 0, 2, -1.11, 2.24, 1.71, 3.64, 0x656446, 5);
  if (k === 9) {
    part(b, 0, 2, -1, 0.41, 0.42, 4.4, 0xc27f33).rotation.x = 0.47;
    part(b, 0, 2, -2.96, 0.07, 1.84, 0.08, d);
    part(b, 0, 1.13, -2.96, 0.25, 0.27, 0.2, d, 4);
  }
  if (k === 10) {
    u.bucket = group(b, 0, 1, 2.79);
    for (let m of [-1, 1])
      part(
        u.bucket,
        m * 1.06,
        -0.29,
        0.69,
        0.2,
        0.24,
        1.55,
        0xdd9234,
      ).rotation.x = 0.37;
    part(u.bucket, 0, -0.44, 1.57, 3.12, 1.12, 0.21, 0xc88423).rotation.x =
      -0.31;
    part(u.bucket, 0, -0.88, 1.91, 3.12, 0.17, 0.94, d);
  }
}
function finishVehicle(u) {
  let b = u.body,
    q = u.turret;
  if (u.heli) {
    for (let s of [-1, 1]) {
      part(b, s * 0.48, 0.09, 3.11, 0.072, 1.36, 0.085, 0x141c1a).rotation.z =
        s * 0.31;
      part(b, s * 0.88, 0.35, 2.66, 0.11, 0.09, 1.69, u.c).rotation.y =
        -s * 0.42;
      part(b, s * 1.26, -0.38, -1.6, 0.12, 0.11, 1.64, 0x181c19);
      for (let j = 0; j < 6; j++)
        part(b, s * 1.22, 0.36, -1.82 + j * 0.094, 0.12, 0.44, 0.044, 0x252820);
    }
    return;
  }
  if (u.kind >= 7) return;
  for (let m of [-1, 1]) {
    for (let z of [-2.1, -1.05, 0, 1.05, 2.1]) {
      if (!u.tank)
        for (let j = 0; j < 14; j++) {
          let a = (j * PI) / 7;
          part(
            b,
            m * 1.37,
            0.61 + 0.51 * Math.cos(a),
            z + 0.51 * Math.sin(a),
            0.56,
            0.08,
            0.13,
            0x232727,
          ).rotation.x = a;
        }
    }
    part(b, m * 1.42, 1.13, 0, 0.73, 0.12, 5.58, u.c);
    if (q) {
      part(q, m * 0.88, 0.23, -1.47, 0.8, 0.47, 0.6, 0x464532, 5);
      for (let j = 0; j < 6; j++)
        part(
          q,
          m * (0.56 + j * 0.13),
          0.24,
          -1.47,
          0.045,
          0.52,
          0.66,
          0x2a3028,
        );
      part(q, m * 0.6, 0.15, 0.98, 1.19, 0.68, 0.74, u.c, 5).rotation.y =
        m * 0.38;
      part(q, m * 0.57, 0.38, 0.91, 0.92, 0.12, 0.8, u.c).rotation.x = 0.33;
    }
    for (let j = 0; j < 9; j++)
      part(b, m * 0.93, 1.64, 2.35 + j * 0.087, 0.43, 0.05, 0.054, 0x252c23);
  }
  if (u.tank) b.scale.set(1.07, 0.93, 1.19);
  else if (!u.med) b.scale.set(0.92, 0.97, 0.92);
}
function buildEnvironment() {
  for (let i of [0, 1]) {
    let dir = i ? -1 : 1,
      x = home(i) - dir * 7;
    let c = document.createElement("canvas");
    c.width = 256;
    c.height = 144;
    let p = c.getContext("2d");
    p.fillStyle = teamColor(i);
    p.fillRect(0, 0, 256, 144);
    p.fillStyle = "#fff";
    p.font = "96px sans-serif";
    p.textAlign = "center";
    p.fillText(["★", "☾", "≡", "◆"][$i("flag" + i)], 128, 105);
    let flag = new T.Mesh(
      new T.PlaneGeometry(2.3, 1.19),
      new T.MeshLambertMaterial({ map: mapTex(c), side: T.DoubleSide }),
    );
    flag.position.set(x + 4.1, 9, -16.34);
    world.add(flag);
    for (let j of [-1, 1]) {
      let a = home(i) + j * 22;
      block(a, 3.18, 6, 0.12, 6.36, 0.12, 0x555854);
      block(a, 6.3, 5.3, 0.13, 0.12, 1.45, 0x393835);
      block(a, 6.2, 4.66, 0.53, 0.16, 0.81, 0xe7c27e);
      let lamp = new T.PointLight(0xffb655, 0, 15);
      lamp.position.set(a, 5.98, 4.66);
      world.add(lamp);
      lightPoles.push({ i, lamp });
      for (let g = 0; g < 5; g++) {
        let p = a + j * 2,
          z = -12 + g * 1.86;
        block(p, 0.59, z, 1.36, 1.16, 1.7, 0x71644b);
        for (let k of [-1, 1])
          block(p + k * 0.44, 0.59, z, 0.062, 1.22, 1.74, 0x37372d);
      }
    }
  }
  for (let j = 0; j < [18, 0, 7, 36][$i("density6")]; j++) {
    let b = group(dyn),
      c = pick([0x78573b, 0x4b5a66, 0xc49d77, 0x853e38]);
    part(b, 0, 1.17, 0, 0.46, 0.67, 0.31, c, 5);
    part(b, 0, 1.67, 0, 0.29, 0.34, 0.29, 0xb98560, 4);
    part(b, 0, 1.8, -0.03, 0.3, 0.16, 0.31, 0x332b24, 4);
    let legs = [];
    for (let m of [-1, 1]) {
      let q = group(b, m * 0.111, 0.89, 0);
      part(q, 0, -0.44, 0, 0.173, 0.86, 0.18, 0x293643, 5);
      legs.push(q);
      part(b, m * 0.266, 1.19, 0, 0.114, 0.58, 0.13, c, 5);
    }
    crowd.push({
      b,
      legs,
      x: j % 2 ? 30 : -30,
      z: j % 3 ? 6 : -7,
      phase: j * 0.67,
    });
  }
  for (let i of [-1, 1]) {
    for (let j of [-1, 1]) {
      block(i * 23, 1.84, j * 5.5, 0.13, 3.68, 0.13, 0x3d3a34);
      block(i * 23, 3.46, j * 5.5, 0.52, 1.13, 0.46, 0x202325);
      for (let k = 0; k < 3; k++)
        part(
          group(dyn, i * 23, 3.8 - k * 0.33, j * 5.5),
          0.245,
          0,
          0,
          0.13,
          0.22,
          0.22,
          [0xcc4f32, 0xd0a231, 0x4b944a][k],
          4,
        );
    }
  }
  flush();
  let g = new T.BufferGeometry(),
    a = new Float32Array(2700);
  for (let i = 0; i < a.length; i++)
    a[i] = i % 3 === 1 ? r() * 18 : r() * 88 - 44;
  g.setAttribute("position", new T.BufferAttribute(a, 3));
  if (!rain) {
    rain = new T.Points(
      g,
      new T.PointsMaterial({
        color: 0xd3e6ed,
        size: 1.65,
        transparent: true,
        opacity: 0.55,
      }),
    );
    world.add(rain);
  }
}
function draw5(dt) {
  wind.value = elapsed * 1.33;
  if (rain) rain.visible = storm;
  if (landMesh)
    landMesh.material.color.setRGB(
      1 + snow * 0.6 - (storm ? 0.21 : 0),
      1 + snow * 0.8 - (storm ? 0.18 : 0),
      1 + snow - (storm ? 0.14 : 0),
    );
  let night = (night5 = sun.intensity < 0.86);
  fieldFrame(dt);
  scene.background.set(
    under ? 0x0e1316 : night ? 0x263443 : storm ? 0x879191 : 0xc2cfd2,
  );
  for (let { i, lamp } of lightPoles)
    lamp.intensity =
      night &&
      elapsed >= outage6 &&
      sites.some((b) => b.team === i && b.type === 5 && b.hp) &&
      length(lamp.position, focus) < 60
        ? 55
        : 0;
  for (let a of crowd) {
    let flee =
      units.some((u) => u.aim && length(u, a) < 34) ||
      fires.some((f) => length(f, a) < 35);
    let j = a.phase + elapsed * 0.14;
    a.b.position.set(
      a.x + Math.sin(j) * 16,
      0,
      a.z + (flee ? Math.sign(a.z) * Math.min(6, elapsed) : 0),
    );
    a.b.rotation.y = Math.cos(j) > 0 ? PI / 2 : -PI / 2;
    a.b.visible = length(a.b.position, focus) < 95;
    a.legs.forEach((l, i) => (l.rotation.x = Math.sin(j * 45 + i * PI) * 0.39));
  }
  if (eye && squad()[0]) {
    let a = squad()[0];
    if (a.model) a.model.visible = false;
    if (a.heavy) a.root.visible = false;
  }

  if ($i("quality") !== 1)
    for (let u of units)
      if (u.model && length(u, focus) > 95) u.model.visible = false;
}
function uniform(mat) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.fabric6 = fabric6;
    sh.uniforms.kit7 = sway7;
    sh.vertexShader =
      "uniform float kit7;varying vec3 clothPos;\n" +
      sh.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n clothPos=position; transformed.z+=.009*sin(kit7*4.+position.x)*smoothstep(.18,.34,-position.z)*smoothstep(.85,1.18,position.y);",
      );
    sh.fragmentShader =
      "uniform vec3 fabric6;varying vec3 clothPos;\n" +
      sh.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
 vec3 cp=floor(clothPos*230.)/230.;
 float a=sin(cp.x*82.+cp.y*32.+sin(cp.z*96.))*sin(cp.z*57.+cp.y*62.)+.36*sin(cp.y*156.+cp.x*69.)+.29*cos(cp.z*243.-cp.x*307.);
 float g=fract(sin(dot(cp,vec3(131.,413.,53.)))*3424.);
 if(diffuseColor.g>.065&&diffuseColor.b<.132)diffuseColor.rgb*=a<-.42?vec3(.43,.42,.36):a>.65?vec3(1.46,1.31,1.16):vec3(1.);
 if(diffuseColor.g>.045&&diffuseColor.b<.17)diffuseColor.rgb*=fabric6;diffuseColor.rgb*=.85+.23*g;`,
      );
  };
}

let engineSound = null,
  windSound = null,
  perfTime = 0,
  lowFrames = 0,
  lastRadio = -100,
  shadows5 = [],
  beds = [],
  signals = [],
  stores = [],
  trunks = [],
  night5 = false;
function sound5() {
  if (!master || !ctx || !sound) return;
  if (!engineSound) {
    let osc = ctx.createOscillator(),
      gain = ctx.createGain(),
      filter = ctx.createBiquadFilter();
    osc.type = "sawtooth";
    filter.frequency.value = 170;
    gain.gain.value = 0;
    osc.connect(filter).connect(gain).connect(master);
    osc.start();
    engineSound = { osc, gain };
    let buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate),
      a = buf.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
    let src = ctx.createBufferSource(),
      g = ctx.createGain(),
      f = ctx.createBiquadFilter();
    g.gain.value = 0;
    src.buffer = buf;
    src.loop = true;
    src.connect(f).connect(g).connect(master);
    src.start();
    windSound = { f, g };
  }
  let u = units
    .filter((v) => v.hp && v.car && v.path.length && length(v, focus) < 48)
    .sort((a, b) => length(a, focus) - length(b, focus))[0];
  engineSound.gain.gain.setTargetAtTime(
    u?.hp?.valueOf() ? 0.107 / (1 + length(u, focus) * 0.11) : 0,
    ctx.currentTime,
    0.19,
  );
  engineSound.osc.frequency.setTargetAtTime(
    u
      ? (u.tank ? 25 : 32) +
          (u.origin8 || 0) * 0.72 +
          (u.speed5 || 0) * (u.tank ? 4 : 7)
      : 26,
    ctx.currentTime,
    0.09,
  );
  windSound.f.frequency.value = storm ? 2600 : 440;
  windSound.g.gain.setTargetAtTime(storm ? 0.068 : 0.025, ctx.currentTime, 0.3);
}
function radio5(t) {
  if (
    !sound ||
    !radios ||
    !window.speechSynthesis ||
    elapsed - lastRadio < 10 ||
    speechSynthesis.speaking
  )
    return;
  lastRadio = elapsed;
  let msg = new SpeechSynthesisUtterance(t);
  msg.lang = "tr-TR";
  msg.volume = 0.47;
  msg.rate = 1.09;
  speechSynthesis.speak(msg);
}
function field5() {
  signals = [];
  stores = [];
  trunks = [];
  beds = [];
  lastRadio = -100;
  for (let i of [0, 1]) {
    let h = sites.find((b) => b.team === i && b.type === 2);
    if (h)
      for (let j = 0; j < 6; j++) {
        let x = h.x - 3 + (j % 3) * 2.74,
          z = h.z - 2 + Math.floor(j / 3) * 3.8;
        let t = group(dyn, x, 0.52, z);
        part(t, 0, 0, 0, 1.02, 0.24, 1.8, 0xc9c9b7, 5);
        part(t, 0, 0.18, -0.58, 0.81, 0.14, 0.46, 0xe8ebdd, 5);
        for (let k of [-1, 1])
          part(t, 0, -0.21, 0.71 * k, 0.89, 0.48, 0.064, 0x394346);
        beds.push({ h, t });
      }
  }
  for (let i of [-1, 1]) {
    for (let j of [-1, 1]) {
      let g = group(dyn, i * 23, 3.46, j * 5.5);
      signals.push({ g, phase: i === j ? 1 : 0 });
      for (let a = 0; a < 3; a++)
        part(
          g,
          -0.262,
          0.34 - a * 0.33,
          0,
          0.11,
          0.22,
          0.22,
          [0xff5638, 0xedd535, 0x38f351][a],
          4,
        );
    }
    for (let k = 0; k < 3; k++) {
      let x = i * (31 + k * 10),
        z = 200 + i * 17;
      building(x, z, 8, 8, 4);
      let b = houses.at(-1);
      if (i > 0) b.root.rotation.y = PI;
      let sign = document.createElement("canvas");
      sign.width = 512;
      sign.height = 80;
      let p = sign.getContext("2d");
      p.fillStyle = ["#315043", "#914b37", "#455562"][k];
      p.fillRect(0, 0, 512, 80);
      p.fillStyle = "#f6efdb";
      p.font = "bold 47px Arial";
      p.textAlign = "center";
      p.fillText(["MARKET", "FIRIN", "GARAJ"][k], 256, 58);
      let label = new T.Mesh(
        new T.PlaneGeometry(6.8, 1.02),
        new T.MeshLambertMaterial({ map: mapTex(sign) }),
      );
      label.position.set(0, 3, 4.21);
      b.root.add(label);
      stores.push(b);
    }
  }
  for (let j = 0; j < 4; j++) {
    let t = group(dyn),
      fire = j === 0,
      bus = j === 1;
    part(
      t,
      0,
      1.14,
      0,
      bus ? 9 : 5,
      2,
      2.23,
      fire ? 0xb33321 : bus ? 0xa47b42 : 0xe9e7da,
      5,
    );
    for (let i of [-1, 1]) {
      part(t, 0, 1.65, i * 1.12, bus ? 8.67 : 4.76, 0.74, 0.07, 0x1c333c);
      for (let k of [-1, 1])
        part(
          t,
          k * (bus ? 3.21 : 1.7),
          0.52,
          i * 1.04,
          0.93,
          0.32,
          0.93,
          0x222626,
          3,
        ).rotation.x = 1.57;
      if (!bus)
        part(
          t,
          0,
          0.95,
          i * 1.14,
          4.95,
          0.13,
          0.05,
          fire ? 0xe1dcbd : 0xd73b34,
        );
    }
    if (fire)
      for (let k of [-1, 1])
        part(t, 0, 2.3, k * 0.33, 5.4, 0.12, 0.125, 0xcacbc5);
    if (!bus) part(t, 1.37, 2.25, 0, 0.36, 0.15, 1.64, 0x499edd);
    patrols.push({ t, i: 7 + j });
  }
}
function fieldFrame(dt) {
  let phase = Math.floor(elapsed / 7) % 2;
  for (let { g, phase: p } of signals)
    g.children.forEach((m, j) => (m.visible = (p === phase ? 2 : 0) === j));
  for (let b of stores)
    if (b.door) {
      b.door.rotation.y = night5 ? 0 : 1.5;
      b.door.position.x = night5 ? 0 : -0.65;
    }
  for (let b of beds) b.t.visible = b.h.hp > 0;
  for (let u of units)
    if (u.kit) {
      let on = u.evac && u.hp && !u.car && seen(u) && !under;
      u.kit.visible = !!on;
      if (on) {
        u.kit.position.set(u.x, ground(u.x, u.z) + 1.04, u.z);
        u.kit.rotation.y = u.body.rotation.y;
      }
    }
  mobileScale(dt);
  if (!mobileDevice && $i("fps") === 0) {
    perfTime += dt;
    lowFrames += dt > 0.041 ? 1 : -0.3;
    lowFrames = Math.max(0, lowFrames);
    if (perfTime > 2) {
      let r = renderer.getPixelRatio();
      if (lowFrames > 8 && r > 0.75)
        renderer.setPixelRatio(Math.max(0.75, r - 0.2));
      perfTime = lowFrames = 0;
    }
  }
  sound5();
}
function cockpit() {
  let w = innerWidth,
    h = innerHeight,
    p = pen,
    u = squad()[0];
  if (!u) return;
  p.save();
  p.strokeStyle = "#17211f";
  p.lineWidth = w * 0.036;
  for (let i of [-1, 1]) {
    p.beginPath();
    p.moveTo(w * (0.5 + i * 0.51), h * 0.86);
    p.lineTo(w * (0.5 + i * 0.37), 0);
    p.stroke();
  }
  p.fillStyle = "#18201f";
  p.beginPath();
  p.moveTo(0, h);
  p.lineTo(0, h * 0.76);
  p.lineTo(w * 0.28, h * 0.72);
  p.lineTo(w * 0.66, h * 0.72);
  p.lineTo(w, h * 0.79);
  p.lineTo(w, h);
  p.fill();
  for (let i of [-1, 1]) {
    let x = w * (0.5 + i * 0.23),
      y = h * 0.865,
      r = Math.min(w, h) * 0.09;
    p.fillStyle = "#091215";
    p.beginPath();
    p.arc(x, y, r, 0, 7);
    p.fill();
    p.strokeStyle = "#9eab92";
    p.lineWidth = 2;
    for (let j = 0; j < 17; j++) {
      let a = j * 0.28 + 2.5;
      p.beginPath();
      p.moveTo(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8);
      p.lineTo(x + Math.cos(a) * r * 0.96, y + Math.sin(a) * r * 0.96);
      p.stroke();
    }
    p.fillStyle = "#bce9ce";
    p.font = "bold " + Math.max(11, r * 0.29) + "px monospace";
    p.textAlign = "center";
    p.fillText(
      i === 1 ? "%" + Math.round(u.fuel) : Math.round(u.speed5 * 3.6) + " km/h",
      x,
      y + 4,
    );
  }
  p.restore();
}
function savePersistent() {
  if (!demo && state !== "menu")
    try {
      localStorage.setItem("iron9auto", JSON.stringify(snapshot()));
    } catch {}
}
window.addEventListener("pagehide", savePersistent);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) savePersistent();
});
if ("serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(() => {});
