"use strict";
const smooth7 = (a, b, x) => {
  let t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
let wind7 = V(),
  climate7 = 0,
  flash7,
  heat7,
  panorama7,
  fields7 = [],
  roads7 = [],
  trees7,
  terrainLight7,
  shockW7 = { value: V() },
  sway7 = { value: 0 },
  waves7 = [],
  eco7,
  sea7,
  nightGlow7,
  profile7,
  shade7;
const palette7 = () =>
  cold
    ? 0xb4b8b3
    : dry
      ? 0xb49970
      : [
          0x747a50, 0x65734d, 0x89825c, 0x99885a, 0xb3b5ad, 0x827b68, 0x87765f,
          0xa69169, 0x4f734b, 0x8f836e, 0xbb9467,
        ][climate7];
function init7() {
  climate7 = $i("biome");
  eco7 = $i("landscape") === 2 || check6("battery8");
  profile7 = eco7 ? 2 : $i("landscape");
  let a = worldCode * 0.13;
  wind7.set(Math.cos(a), 0, Math.sin(a)).multiplyScalar(storm ? 2.8 : 0.84);
  fields7 = [];
  roads7 = [];
  waves7 = [];
  shockW7.value.set(0, 0, 0);
  for (let side of [-1, 1])
    for (let band of [-1, 1]) {
      let off = side * (base - 88),
        z = band * 285;
      fields7.push({ x: off, z: band * 16, side, band });
      roads7.push({ side, band, off, z });
    }
}
function roadX7(r, z) {
  return (
    r.off +
    Math.sin(z * r.band * 0.04 + worldCode) * 12 +
    Math.sin(z * 0.074) * 3
  );
}
function exclude7(x, z) {
  if (
    (area8.sea && z > area8.coast - 21) ||
    (area8.channels === 2 && Math.abs(x - area8.side) < area8.width + 2)
  )
    return true;
  if (Math.abs(z + 200) < 42 && Math.abs(x) < 298) return true;
  if (Math.abs(Math.abs(x) - base) < 69 && Math.abs(z) < 34) return true;
  if (Math.abs(z - 200) < 76 && Math.abs(x) > 42 && Math.abs(x) < 302)
    return true;
  if (Math.abs(Math.abs(x) - (base - 88)) < 24 && Math.abs(z) < 32) return true;
  for (let a of roads7)
    if (z * a.band > 0 && z * a.band < 288 && Math.abs(x - roadX7(a, z)) < 4.4)
      return true;
  return false;
}
function terrainFX7(mat, near) {
  const old = mat.onBeforeCompile;
  mat.onBeforeCompile = (s) => {
    old.call(mat, s);
    s.uniforms.wet8 = terrain8;
    s.uniforms.base7 = { value: surfaces[0] };
    s.uniforms.clock7 = sway7;
    s.uniforms.wash7 = { value: new T.Color(palette7()) };
    s.vertexShader =
      "varying vec3 landPosition7;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nlandPosition7=position+modelMatrix[3].xyz;",
      );
    s.fragmentShader =
      "varying vec3 landPosition7;uniform float clock7;uniform vec3 wash7;uniform vec3 wet8;uniform sampler2D base7;\n" +
      s.fragmentShader.replace(
        "#include <roughnessmap_fragment>",
        `
 vec2 p7=landPosition7.xz;
 float v7=sin(p7.x*.018+sin(p7.y*.041)+clock7*.034)*.48+sin(p7.y*.034-p7.x*.012+clock7*.065)*.28+cos(p7.x*.075+p7.y*.061)*.18;
 float crag7=smoothstep(9.,40.,landPosition7.y);
 float sh7=.74+.26*smoothstep(-.65,.53,v7);
 float shade7=sin(p7.y*.17+v7*4.)*.034+cos(p7.x*.41-p7.y*.27)*.028;
 vec3 shared7=texture2D(base7,fract(p7*vec2(.067,-.067))).rgb;
 vec3 substrate7=wash7*(.64+v7*.14)+shared7*.51;
 diffuseColor.rgb=mix(diffuseColor.rgb,substrate7,${near ? "smoothstep(35.,82.,max(abs(p7.x-shift.x*200.),abs(p7.y+shift.y*200.)))" : "0.89"});
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.197,.166),crag7*.16);
 float road7=abs(p7.y-floor(p7.y/200.+.5)*200.);
 float lane7=(1.-smoothstep(3.9,4.6,road7))*smoothstep(12.,19.,abs(p7.x));
 float marking7=(1.-smoothstep(.04,.13,abs(road7-3.8)))+.56*(1.-smoothstep(.05,.11,road7))*step(.5,fract(p7.x*.125));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.108,.101,.091)+shared7*.18+.39*marking7,lane7*${near ? "smoothstep(36.,70.,max(abs(p7.x-shift.x*200.),abs(p7.y+shift.y*200.)))" : "1."});
 diffuseColor.rgb*=sh7+shade7;
 float patch8=smoothstep(.21,.76,.47+.18*sin(p7.x*.17+sin(p7.y*.31))+.21*sin(p7.y*.09+p7.x*.05));
 diffuseColor.rgb*=mix(vec3(1.),vec3(.62,1.02,.74),wet8.z*(1.-lane7));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.77,.8,.79)*sh7,clamp(wet8.y*patch8*(1.-lane7),0.,.86));
 diffuseColor.rgb*=1.-wet8.x*.29*patch8;
 #include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.21,wet8.x*patch8);`,
      );
  };
  mat.customProgramCacheKey = () => (near ? "ground7" : "ridge7");
  mat.needsUpdate = true;
}
function extend7(v, n) {
  const k = ((Math.abs(v) / edge) * (n + 80)) / 2 - n / 2;
  return (
    Math.sign(v) *
    (k <= 0
      ? edge + (k * 2 * edge) / n
      : edge + k * ((edge * 2) / n) + (k * k * (edge + 2100)) / 1000)
  );
}
function height7(x, z) {
  let h = natural(x, z),
    q = Math.max(Math.abs(x), Math.abs(z)) - edge;
  if (q < 0) return h;
  let fall = smooth7(10, 540, q);
  let m = Math.abs(
    Math.sin(x * 0.004 + worldCode) +
      Math.cos(0.006 * z) * 0.79 +
      Math.sin(z * 0.011 + x * 0.013) * 0.26,
  );
  let y =
    h +
    fall * (28 + 93 * m) * smooth7(30, 320, Math.min(Math.abs(x), Math.abs(z)));
  if (area8.sea && z > edge) y -= smooth7(0, 160, z - edge) * 450;
  return y;
}
function mesa7() {
  let range = edge * 5 + 2500;
  if (area8.sea) {
    sea7 = new T.Mesh(
      new T.PlaneGeometry(2 * range, range),
      new T.MeshStandardMaterial({
        color: 0x337a88,
        roughness: 0.26,
        metalness: 0.24,
      }),
    );
    sea7.rotation.x = -PI / 2;
    sea7.position.set(0, -1.4, edge + range * 0.5);
    world.add(sea7);
  }
  for (let s of [-1, 1]) {
    block(s * (edge + 740), -0.19, 0, 1480, 0.1, 8, 0x6a665c);
    for (let i = 0; i < 48; i++) {
      let x = s * (edge + 65 + i * 16),
        z = (i % 2 ? 1 : -1) * (12 + ((i * 13) % 19));
      block(x, height7(x, z) + 2, z, 8 + (i % 4), 4 + (i % 3), 7, 0x9c947a);
    }
  }
}
function scenery7() {
  for (let r of roads7) {
    let path = [];
    for (let i = 0; i <= 150; i++) {
      let z = r.band * i * 1.9,
        x = roadX7(r, z);
      path.push(V(x, natural(x, z), z));
    }
    for (let [width, dy, color] of [
      [6.7, 0.036, 0x857659],
      [4.6, 0.082, 0x605c51],
    ]) {
      let verts = [],
        idx = [];
      path.forEach((v, i) => {
        let dir = path[Math.min(i + 1, 150)]
          .clone()
          .sub(path[Math.max(0, i - 1)])
          .normalize();
        for (let s of [-1, 1]) {
          let x = v.x + dir.z * width * 0.5 * s,
            z = v.z - dir.x * width * 0.5 * s;
          verts.push(x, natural(x, z) + dy, z);
        }
        let j = i * 2;
        if (i) idx.push(j - 2, j - 1, j, j, j - 1, j + 1);
      });
      let geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      world.add(
        new T.Mesh(
          geo,
          new T.MeshLambertMaterial({ color, side: T.DoubleSide }),
        ),
      );
    }
    for (let j = 0; j < 5; j++) {
      let x = r.off + r.side * (j % 2 ? 19 : 29),
        z = r.band * (244 + j * 9),
        h = natural(x, z);
      block(x, h + 0.9, z, 7, 6.3, 6, 0xb7ad91);
      for (let k of [-1, 1])
        block(x, h + 4.8, z + k * 1.53, 7.7, 0.25, 3.5, 0x7e4c37, k * 0.4);
      for (let k of [-1, 1])
        block(
          x - r.side * 3.53,
          h + 2.68,
          z + k * 1.62,
          0.12,
          1.3,
          1.12,
          0x28393b,
        );
    }
  }
  for (let a of fields7) {
    let x = a.x - a.side * 38,
      z = a.band * 19;
    if (inside(x, z, 17)) continue;
    block(x, 0.036, z, 31, 0.05, 20, 0x6f563b);
    for (let i = -3; i <= 3; i++)
      for (let j = -2; j <= 2; j++) {
        let xx = x + i * 4,
          zz = z + j * 3.6;
        block(xx, 1, zz, 0.19, 2, 0.19, 0x573a28);
        block(
          xx,
          2.28,
          zz,
          2.5,
          2.7,
          2.2,
          dry ? 0x82773c : 0x556537,
          0,
          j,
          0.15,
          2,
        );
      }
    for (let i of [1, 2, 3]) {
      let xx = a.x + a.side * (20 + 5 * i);
      if (inside(xx, z, 7)) continue;
      block(xx, 1, z, 4, 2, 17, 0xbec5b2);
      for (let s of [-1, 1])
        block(xx + s, 2.43, z, 2.4, 0.13, 17.5, 0xd3d8c5, 0, 0, -s * 0.41);
      for (let j = -8; j < 9; j += 2)
        block(xx, 2, z + j, 4.1, 0.11, 0.07, 0x797967);
    }
  }
  for (let j = 0; j < (eco7 ? 38 : 105); j++) {
    let x = (j % 2 ? 1 : -1) * (82 + Math.sin(j * 7.32) * 19),
      z = 70 + Math.sin(j * 2.61) * 23,
      h = natural(x, z);
    block(
      x,
      h - 0.7,
      z,
      3 + (j % 7),
      3 + (j % 4),
      3 + (j % 6),
      0x706b61,
      j,
      j * 0.56,
      0.42,
      2,
    );
  }
  let x = 90,
    z = 86,
    y = natural(x, z);
  for (let j = 0; j < 11; j++) {
    let t = (PI * j) / 10;
    block(
      x + Math.cos(t) * 4.4,
      y + 4 * Math.sin(t),
      z,
      3,
      3.6,
      5,
      0x655e53,
      0.2,
      t,
      0.3,
      2,
    );
  }
  block(x, y + 1.15, z - 1.5, 6, 5, 0.4, 0x26241f);
  for (let a of houses) {
    if (a.h < 4) continue;
    let x = a.x + a.w * 0.29,
      z = a.z - a.d * 0.5 - 0.17;
    block(x, 2.55, z, 0.96, 0.53, 0.37, 0x989988);
    block(x, 2.55, z - 0.2, 0.38, 0.4, 0.04, 0x333830);
    block(a.x - a.w * 0.46, a.h * 0.5, z, 0.085, a.h, 0.085, 0x555755);
  }
  flush();
}
function build7() {
  lastPatch7 = "";
  terrainFX7(far6.material, false);
  terrainFX7(landMesh.material, true);
  mesa7();
  scenery7();
  for (let { g } of forest) {
    g.material.onBeforeCompile = (s) => {
      s.uniforms.clock7 = sway7;
      s.uniforms.blast7 = shockW7;
      s.vertexShader =
        "uniform float clock7;uniform vec3 blast7;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
 vec2 delta7=instanceMatrix[3].xz-blast7.xy;
 float force7=blast7.z*(1.-smoothstep(.0,23.,length(delta7)));
 transformed.x+=(.013*sin(clock7*1.8+instanceMatrix[3].x*.7)+.17*force7)*(position.y+.5);`,
        );
    };
  }
  let texture = surfaces[0].clone();
  texture.colorSpace = T.NoColorSpace;
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.repeat.set(36, 36);
  texture.needsUpdate = true;
  landMesh.material.bumpMap = texture;
  landMesh.material.bumpScale = 0.058;
  nightGlow7 = new T.PointLight(0xff832d, 0, 29);
  flash7 = new T.PointLight(0xffd39d, 0, 23);
  world.add(nightGlow7, flash7);
  let budget = eco7 ? 90 : mobileDevice ? 210 : 420;
  shade7 = new T.InstancedMesh(
    new T.BoxGeometry(0.034, 1, 0.03),
    new T.MeshLambertMaterial({ color: dry ? 0x98804b : 0x858151 }),
    budget,
  );
  shade7.frustumCulled = false;
  world.add(shade7);
  for (let j = 0; j < budget; j++) {
    let x = Math.sin(j * 345.8) * 23,
      z = Math.cos(j * 714.5) * 17;
    shade7.setMatrixAt(
      j,
      new T.Matrix4()
        .makeScale(1, 0.14 + (0.2 * (j % 7)) / 7, 1)
        .setPosition(x, 0, z),
    );
  }
  shade7.material.onBeforeCompile = (s) => {
    s.uniforms.t7 = sway7;
    s.uniforms.w7 = wash7;
    s.vertexShader =
      "uniform float t7;uniform vec3 w7;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
 vec2 d=(modelMatrix*instanceMatrix[3]).xz-w7.xy;
 transformed.x+=(position.y+.5)*(.08*sin(t7*3.+instanceMatrix[3].x)+.29*w7.z*(1.-smoothstep(1.,9.,length(d))));`,
      );
  };
}
const wash7 = { value: V() };
let lastPatch7 = "";
function frame7(dt) {
  sway7.value = elapsed;
  scene.fog.color
    .copy(scene.background)
    .lerp(new T.Color(0x91adb6), night5 ? 0 : 0.28);
  shockW7.value.z *= Math.exp(-dt * 6);
  flash7.intensity *= Math.exp(-dt * 8);
  let f = fires.find((a) => length(a, focus) < 100);
  nightGlow7.intensity = f
    ? (night5 ? 165 : 45) * (1 + 0.1 * Math.sin(elapsed * 28))
    : 0;
  if (f) nightGlow7.position.set(f.x, natural(f.x, f.z) + 2, f.z);
  let heli = units.find(
    (a) => a.heli && !a.landed && a.hp && length(a, focus) < 46,
  );
  wash7.value.set(heli?.x || 0, heli?.z || 0, heli ? 1 : 0);
  shade7.visible = span < 45 && !cold;
  let x = Math.round(focus.x / 8) * 8,
    z = Math.round(focus.z / 8) * 8,
    key = x + "/" + z + "/" + worldCode;
  if (shade7.visible && key !== lastPatch7) {
    lastPatch7 = key;
    shade7.position.set(x, 0, z);
    let m = new T.Matrix4();
    for (let j = 0; j < shade7.count; j++) {
      let a = x + Math.sin(j * 345.8) * 23,
        b = z + Math.cos(j * 714.5) * 17,
        h = 0.13 + (j % 7) * 0.04;
      if (
        Math.abs(wrap(b)) < 5 ||
        Math.abs(a) < 11 ||
        inside(a, b, 1) ||
        exclude7(a, b)
      )
        h = 0;
      shade7.setMatrixAt(
        j,
        m.makeScale(1, h, 1).setPosition(a - x, ground(a, b) + h * 0.5, b - z),
      );
    }
    shade7.instanceMatrix.needsUpdate = true;
  }
}
function shock7(x, z, p) {
  shockW7.value.set(x, z, Math.min(1, p));
  flash7.position.set(x, ground(x, z) + 2, z);
  flash7.intensity = check6("glare6") ? 400 * p : 0;
  for (let i = 0; i < 8; i++)
    cloud(
      x + Math.cos(i * 0.785) * p * 2,
      ground(x, z) + 1,
      z + Math.sin(i * 0.785) * p * 2,
      1.4 * p,
      "dust",
    );
}
function motion7(u, dt, moving) {
  let a = u.body.rotation.y,
    s = u.speed5 || 0,
    d = a - (u.lastA7 ?? a),
    turn = Math.atan2(Math.sin(d), Math.cos(d)) / Math.max(0.01, dt);
  u.roll7 =
    (u.roll7 || 0) +
    (clamp(turn * s * 0.009, -0.11, 0.11) - (u.roll7 || 0)) *
      Math.min(1, dt * 6);
  u.nod7 =
    (u.nod7 || 0) +
    (clamp((((u.lastS7 ?? s) - s) * 0.008) / Math.max(dt, 0.01), -0.08, 0.08) -
      (u.nod7 || 0)) *
      Math.min(1, dt * 6);
  if (u.car) {
    u.body.rotation.x += u.nod7;
    u.body.rotation.z += u.roll7;
  }
  if (u.heli && !u.landed) {
    u.body.rotation.z = 0.035 * Math.sin(elapsed * 1.7) + u.roll7 * 2;
    u.body.rotation.x = 0.018 * Math.cos(elapsed * 1.21) + (moving ? 0.09 : 0);
  }
  u.lastS7 = s;
  u.lastA7 = a;
}
function pose7(u, dt, moving, crouch) {
  if (u.prone || u.garrison || length(u, focus) > 50) return;
  let a = u.body.rotation.y,
    sa = Math.sin(a),
    ca = Math.cos(a),
    b = u.joints,
    y = ground(u.x, u.z);
  let slope = ground(u.x + sa * 0.6, u.z + ca * 0.6) - y;
  b.Spine.rotation.x +=
    clamp(slope * 0.4, -0.18, 0.27) + 0.026 * Math.sin(u.t + u.uid);
  for (let side of [-1, 1]) {
    let id = side > 0 ? "L" : "R",
      th = b["Thigh" + id],
      sh = b["Shin" + id],
      step = moving ? Math.sin(u.t) * 0.34 * side : 0.02;
    let dh =
      ground(
        u.x + sa * step + ca * side * 0.13,
        u.z + ca * step - sa * side * 0.13,
      ) - y;
    let k = clamp(dh, -0.13, 0.24);
    sh.rotation.x += k * 1.42;
    th.rotation.x -= k * 0.8;
    let last = u["gait7" + id] ?? th.rotation.x;
    th.rotation.x = u["gait7" + id] =
      last + (th.rotation.x - last) * Math.min(1, dt * 18);
  }
}
