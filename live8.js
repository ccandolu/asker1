"use strict";
let flightHeight8 = 16,
  lens8 = "",
  stamp8 = 0,
  sample8 = 0,
  fps8 = 0,
  idleTime8 = 0,
  weather8 = 0,
  damage8 = [],
  menuScene8 = 0,
  menuSeed8 = 0,
  sub8 = false,
  roadLamp8,
  light8,
  report8 = 0;
function reset8(d) {
  passageStyle8 = d?.v8?.passage ?? 5;
  $("cut8").selectedIndex = passageStyle8;
  follow8 = null;
  return8.hidden = true;
  places8.hidden = true;
  lens8 = "";
  parade8 = 0;
  seaList8 = d?.v8?.boats || [];
  patrol8 = [];
  sub8 = false;
  menuScene8 = -1;
  idleTime8 = 0;
  weather8 = d?.v8?.weather || 0;
  damage8 = d?.v8?.scars || [];
  report8 = 0;
  $("drawer").hidden = true;
  $("quick8").hidden = true;
  $("scene8").hidden = true;
  underground.clear();
}
function start8(d) {
  for (let j of aviation) {
    let n = nation8(j.team),
      a = n.items.find((v) => v.k === 12 && eligible8(v));
    j.name = n.code + " · " + (j.cargo ? "N2" : a?.title || "J1");
  }
  for (let a of seaList8) ship8(a.x, a.z, a.type);
  for (let a of d?.v8?.patrol || []) newPatrol8(a);
  for (let q of damage8) fallen8(q);
  if (area8.ruin && !d) {
    for (let b of houses.slice(0, 8).filter((_, i) => i % 3 === 1))
      damage(b, 36, b.x, b.z, true);
  }
  light8 = new T.PointLight(0xffe6ad, 0, 14);
  world.add(light8);
  roadLamp8 = new T.SpotLight(0xffedcf, 0, 32, 0.42, 0.4);
  world.add(roadLamp8, roadLamp8.target);
  for (let i = 0; i < 20; i++) {
    let m = new T.Mesh(
      new T.CircleGeometry(1, 16),
      new T.MeshStandardMaterial({
        color: 0x6f8794,
        metalness: 0.44,
        roughness: 0.16,
        transparent: true,
        opacity: 0.63,
      }),
    );
    m.rotation.x = -PI / 2;
    m.visible = false;
    world.add(m);
    ponds8.push(m);
  }
  airPanel();
}
function store8() {
  return {
    passage: passageStyle8,
    boats: seaList8,
    patrol: patrol8.map(({ k, title, team, time }) => ({
      k,
      title,
      team,
      time,
    })),
    scars: damage8,
    weather: weather8,
  };
}
function fallen8(q) {
  let m = group(world, q.x, natural(q.x, q.z) + 0.4, q.z);
  m.rotation.y = q.x;
  if (q.type === "tree") {
    part(m, 0, 0, 0, 0.44, 6, 0.44, 0x635343, 3).rotation.x = PI / 2;
    part(m, 0, 0.13, 2, 2, 1.7, 3, 0x515738, 2);
  } else
    for (let i = -2; i <= 2; i++)
      part(m, i * 1.5, 0.4, Math.cos(i * q.z), 2.3, 2, 2.6, 0x716659, 2);
}
function impact8(x, z, p) {
  if (p < 0.78 || damage8.length >= 44) return;
  let a = { x, z, type: natural(x, z) > 5 ? "rock" : "tree" };
  if (a.type === "rock" || (Math.abs(wrap(z)) > 10 && Math.abs(x) > 12)) {
    damage8.push(a);
    fallen8(a);
  }
}
function idle8(u, moving) {
  let b = u.joints;
  b.Head.rotation.y = 0;
  if (
    moving ||
    u.prone ||
    u.job ||
    u.patient ||
    u.yielded ||
    u.garrison ||
    !prep ||
    !u.hp ||
    length(u, focus) > 48
  )
    return;
  let stage = Math.floor((elapsed + u.uid * 7) / 6) % 8,
    t = elapsed * 2 + u.uid;
  b.Head.rotation.y = 0.29 * Math.sin(t * 0.44);
  if (stage === 0) {
    b.Hips.position.y -= 0.34;
    b.ThighL.rotation.x = b.ThighR.rotation.x = -1.17;
    b.ShinL.rotation.x = b.ShinR.rotation.x = 1.54;
  }
  if (stage === 1 || stage === 4 || stage === 6) {
    b.ArmR.rotation.x = -1.05 + 0.2 * Math.cos(t);
    b.ElbowR.rotation.z = -0.72;
    b.Head.rotation.x = stage === 4 ? 0.16 : -0.12;
  }
  if (stage === 2) {
    b.ArmL.rotation.x = -0.96 + 0.29 * Math.sin(t);
    b.Head.rotation.y = 0.5;
  }
  if (stage === 3) {
    b.Spine.rotation.x += 0.25;
    b.ArmR.rotation.x = -0.81;
  }
  if (
    check6("smoke6") &&
    stage === 6 &&
    Math.sin(t) > 0.984 &&
    u.uid % 3 === 0 &&
    effects.length < 90 &&
    Math.abs(Math.sin(t - 0.1)) < 0.984
  )
    cloud(u.x, ground(u.x, u.z) + 1.65, u.z, 0.23, "smoke");
}
function simulation8(dt) {
  if (!demo && check6("credit8"))
    for (let s of stock) {
      s.money = 999999;
      s.men = 9999;
      s.fuel = s.wood = s.food = s.supply = 9999;
    }
  for (let a of patrol8) a.time += dt;
  weather8 = clamp(weather8 + (storm ? 0.012 : -0.004) * dt, 0, 1);
  if (elapsed < idleTime8) return;
  idleTime8 = elapsed + 1;
  if (
    !demo &&
    weather8 > 0.75 &&
    Math.floor(elapsed) % 75 === 0 &&
    damage8.length < 44
  )
    impact8(88, 84, 1);
  for (let u of units) {
    if (u.delivery8 && !u.path?.length) {
      u.delivery8 = false;
      u.auto = observing || u.team !== current;
    }
    if (
      !u.hp ||
      u.heavy ||
      u.job ||
      u.garrison ||
      u.aboard ||
      u.path.length ||
      !prep ||
      u.stop
    )
      continue;
    if ((u.uid + Math.floor(elapsed)) % 13 !== 0) continue;
    let wounded = units.find(
      (v) => v.team === u.team && v.wound && !v.hp && length(u, v) < 9,
    );
    if (wounded && !u.med) {
      route(u, wounded.x + 1, wounded.z + 1);
      u.profile.last = "Yaralının yanında";
      continue;
    }
    u.profile.last = [
      "Ekipman kontrolü",
      "Dinleniyor",
      "Su molası",
      "Sohbet",
      "Yemek molası",
    ][u.uid % 5];
  }
  if (!demo && lens8 === "report" && elapsed > report8) {
    report8 = elapsed + 5;
    let u =
      units.find((v) => v.hp && v.hit > 0 && seen(v)) ||
      units.filter((v) => v.hp && seen(v) && !v.aboard)[
        Math.floor(elapsed / 5) % Math.max(1, units.length)
      ];
    if (u) {
      solo = [u];
      follow = true;
      angle = u.body.rotation.y + PI + 0.52;
      span = zoomTarget = u.heavy ? 12 : 5;
    }
  }
}
function menu8(dt) {
  let i = (Math.floor(menuTime / 14) + menuSeed8) % 3;
  if (i !== menuScene8) {
    menuScene8 = i;
    if (i === 1 && aviation[0]) {
      let a = aviation[0];
      if (a.state === "park") launchJet(a);
      focus.set(a.p.x, 0, a.p.z);
      span = zoomTarget = 25;
    } else if (i === 2) {
      focus.set(-39, 0, 0);
      span = zoomTarget = 28;
      cloud(-53, 4, -18, 7, "smoke");
    } else {
      focus.set(home(current) - 5, 0, 1);
      span = zoomTarget = 16;
    }
  }
  if (i === 1 && aviation[0]) {
    let a = aviation[0];
    focus.copy(a.p);
    angle = 1.15;
    tilt = 0.33;
  }
  if (i === 2) {
    angle = -0.32 + 0.12 * Math.sin(menuTime * 0.27);
    tilt = 0.4;
  }
  let hour = new Date().getHours();
  sun.intensity = 0.59 + 1.78 * Math.max(0, Math.sin(((hour - 6) * PI) / 12));
}
function chooseLens8(id) {
  if (under) layer(false);
  setView(0);
  let v =
    id === "door"
      ? living().find((u) => u.heli)
      : id === "shoulder"
        ? squad().find((u) => !u.heavy && !u.aboard) ||
          living().find((u) => !u.heavy)
        : null;
  if (["door", "shoulder"].includes(id) && !v)
    return tell("Uygun birim bulunamadı");
  if (v) {
    solo = [v];
    follow = true;
    focus.set(v.x, 0, v.z);
    angle = v.body.rotation.y + PI;
    span = zoomTarget = id === "door" ? 9 : 3.4;
    tilt = 0.26;
  }
  if (id === "report") {
    report8 = 0;
    tilt = 0.26;
  }
  if (id === "free") {
    span = zoomTarget = 36;
    tilt = 0.2;
    flightHeight8 = 16;
  }
  lens8 = id;
  $("drawer").hidden = true;
}
function camera8(at, fp, high) {
  if (under || high || fp || airFocus()) return;
  if (lens8 === "tracking" && follow8) {
    let m = follow8.g || follow8.m;
    at.copy(m.position);
    focus.set(at.x, 0, at.z);
    cam.position
      .copy(at)
      .add(V(Math.sin(angle) * span, 0.44 * span, Math.cos(angle) * span));
    return;
  }
  let u = squad()[0];
  if (demo && menuScene8 === 1 && shown6 === "main" && aviation.length) {
    let a = aviation[0];
    at.copy(a.p);
    cam.position.copy(at).add(V(16, 5, 14));
    return;
  }
  if (follow && u && lens8 === "door" && u.heli) {
    let a = u.body.rotation.y,
      c = Math.cos(a),
      s = Math.sin(a);
    cam.position.set(
      u.x + 1.7 * c,
      ground(u.x, u.z) + u.body.position.y + 0.76,
      u.z - 1.7 * s,
    );
    at.copy(cam.position).add(V(c, -0.38, -s));
    cam.fov = 72;
    return;
  }
  if (follow && u && lens8 === "shoulder" && !u.heavy) {
    at.y = ground(u.x, u.z) + (u.prone ? 0.51 : 1.54);
    let d = clamp(span * 0.55, 1, 6);
    cam.position
      .copy(at)
      .add(
        V(
          Math.sin(angle) * d + 0.44 * Math.cos(angle),
          0.41,
          -0.44 * Math.sin(angle) + Math.cos(angle) * d,
        ),
      );
  }
  if (lens8 === "free") {
    let f = cam.position;
    f.y = Math.max(
      ground(f.x, f.z) + 1.8,
      ground(focus.x, focus.z) + flightHeight8,
    );
    at.y = f.y - span * Math.tan(Math.min(1.19, tilt));
    return;
  }
  if (span > 42) return;
  let ray = cam.position.clone().sub(at);
  for (let i = 1; i <= 16; i++) {
    let v = at.clone().addScaledVector(ray, i / 16);
    if (
      v.y < ground(v.x, v.z) + 0.3 ||
      trees8.some(
        (t) =>
          Math.abs(t.x - v.x) < 0.72 && Math.abs(t.z - v.z) < 0.72 && t.y > v.y,
      ) ||
      houses.some(
        (b) =>
          b.hp &&
          v.y < b.h + 0.2 &&
          Math.abs(v.x - b.x) < b.w * 0.5 + 0.2 &&
          Math.abs(v.z - b.z) < b.d * 0.5 + 0.2 &&
          !(
            Math.abs(at.x - b.x) < b.w * 0.5 && Math.abs(at.z - b.z) < b.d * 0.5
          ),
      )
    ) {
      cam.position.copy(at).addScaledVector(ray, Math.max(0.09, (i - 1) / 16));
      break;
    }
  }
}
function render8(dt) {
  return8.hidden =
    demo ||
    under ||
    airFocus() != null ||
    !["tracking", "door", "shoulder", "report", "free"].includes(lens8);
  stream8();
  terrain8.value.set(
    weather8,
    snow,
    area8.kind === "field" || area8.kind === "tea" || area8.kind === "palm"
      ? 1
      : 0,
  );
  for (let [j, line] of wire8.entries()) {
    let p = line.geometry.attributes.position;
    for (let k = 1; k < 14; k++)
      p.setZ(
        k,
        -6 + 0.16 * Math.sin(elapsed * 2 + j) * Math.sin((k * PI) / 14),
      );
    p.needsUpdate = true;
  }
  for (let a of gate8) {
    let op =
      queue.some((q) => q.product && q.team === a.t) ||
      units.some((u) => u.delivery8 && u.team === a.t);
    a.m.position.x +=
      ((op ? 9.7 : 4.25) * a.i - a.m.position.x) * Math.min(1, dt * 3.4);
  }

  for (let g of flags8) {
    let p = g.geometry.attributes.position;
    for (let j = 0; j < p.count; j++)
      p.setZ(
        j,
        0.16 * (p.getX(j) + 1.5) * Math.sin(p.getX(j) * 3 + elapsed * 4),
      );
    p.needsUpdate = true;
  }
  for (let m of windmills8) m.rotation.z = elapsed * (storm ? 1.5 : 0.58);
  for (let [i, m] of ponds8.entries()) {
    m.visible = weather8 > 0.12 && span < 94;
    if (m.visible) {
      let x = Math.floor(focus.x / 50) * 50 + Math.sin(i * 56) * 43,
        z = Math.round(focus.z / 200) * 200 + Math.cos(i * 24) * 3.9;
      m.position.set(x, ground(x, z) + 0.064, z);
      m.scale.set(((i % 3) + 1) * weather8, 0.57 * weather8, 1);
      m.visible = !river(x, z);
    }
  }
  for (let m of signs8) m.visible = length(m.position, focus) < 180;
  if (water) water.scale.x = 1 + 0.21 * weather8;
  let car = night5 && units.find((u) => u.hp && u.car && length(u, focus) < 50);
  roadLamp8.intensity = car ? 155 : 0;
  if (car) {
    let a = car.body.rotation.y;
    roadLamp8.position.set(
      car.x + 3 * Math.sin(a),
      ground(car.x, car.z) + 1.7,
      car.z + 3 * Math.cos(a),
    );
    roadLamp8.target.position.set(
      car.x + 16 * Math.sin(a),
      0,
      car.z + 16 * Math.cos(a),
    );
  }
  light8.intensity = 0;
  if (night5 && elapsed >= outage6) {
    let b = houses.find((q) => q.hp && length(q, focus) < 24);
    if (b) {
      light8.position.set(b.x, 2, b.z + b.d / 2 + 0.4);
      light8.intensity = 31;
    }
  }
}
function subview8(i) {
  if (under) {
    layer(false);
    sub8 = false;
    $("scene8").hidden = true;
    drawTunnel();
    return;
  }
  setView(0);
  sub8 = true;
  underground.clear();
  layer(true);
  focus.set(0, 0, 0);
  span = zoomTarget = 34;
  angle = 0.7;
  tilt = 0.78;
  let g = group(underground),
    w = [10, 15, 9, 6, 8, 7][i];
  part(g, 0, -0.22, 0, w, 0.36, 48, i > 3 ? 0x695742 : 0x787776);
  for (let s of [-1, 1]) {
    part(g, s * w * 0.5, 0.57, 0, 0.37, 1.28, 48, 0x544f48);
    for (let j = -22; j <= 22; j += 4) {
      part(
        g,
        s * (w * 0.5 - 0.67),
        1,
        j,
        0.44,
        2.8,
        0.46,
        i === 5 ? 0x714935 : 0xa59985,
      );
      if (i === 1)
        part(g, s * 4, 0.71, j, 3, 1.31, 1.86, j % 3 ? 0x475d61 : 0xad6947, 5);
      if (i === 2) part(g, s * 2, 0.64, j, 2.4, 1.31, 1.7, 0x936640);
      if (i === 4) part(g, s * 3, 0.72, j, 3.6, 4, 5.5, 0x786b59, 2);
      if (i === 0 || i === 5) part(g, 0, 0.07, j, 3, 0.15, 0.36, 0x604535);
    }
    if (i === 0 || i === 5)
      part(g, s * 0.89, 0.16, 0, 0.14, 0.23, 48, 0x333637);
    if (i === 3)
      part(g, s * 2, 0.75, 0, 0.71, 46, 0.71, 0x775644, 3).rotation.x = PI / 2;
  }
  if (i === 0) {
    part(g, 0, 1.62, -8, 3.3, 2.93, 17, 0x8eb3b1, 5);
    part(g, 0, 2.1, 0.54, 2.78, 1.05, 0.11, 0x213032);
  }
  if (i === 3) part(g, 0, 0.04, 0, 2.7, 0.09, 48, 0x316264);
  $("drawer").hidden = true;
  $("scene8").hidden = false;
}
let passageStyle8 = 5,
  trees8 = [];
function decorateTunnel8(room, l, box) {
  let i = passageStyle8,
    step = Math.max(i === 1 ? 5 : 3, l / 52);
  let width = [6, 7, 4.5, 3.1, 4, 3.3][i];
  for (let s of [-1, 1]) {
    box((s * (width + 2)) / 2, -0.125, l / 2, width - 2, 0.2, l, 0x64635b);
    if (i === 3)
      part(room, s * 1.65, 0.51, l / 2, 0.61, l, 0.61, 0x935535, 3).rotation.x =
        PI / 2;
    for (let j = step; j < l - 1; j += step) {
      if (i === 0) {
        box(s * 3, 0.11, j, 1.62, 0.36, step, 0xb7bbaa);
        box(s * 2.2, 0.32, j, 0.16, 0.04, step, 0xffc756);
        box(s * 4.5, 1.52, j, 0.41, 3.22, 0.44, 0xa2a3a4);
      }
      if (i === 1) {
        box(s * 4, 0.7, j, 3.69, 1.1, 1.87, 0x586974);
        box(s * 4, 1.36, j, 2.16, 0.77, 1.76, 0x273136);
        box(s * 4, 0.02, j + 1.6, 4, 0.04, 0.1, 0xeee9bb);
      }
      if (i === 2) {
        box(s * 3.21, 0.74, j, 1.9, 1.56, 2.66, 0x967254);
        box(s * 3.21, 1.63, j, 0.84, 0.61, 1.36, 0xb3916c);
      }
      if (i === 4)
        part(
          room,
          s * 3,
          0.97,
          j,
          3.3,
          3 + Math.sin(j),
          step * 1.5,
          0x675d53,
          2,
        );
    }
    if (!i || i === 5) box(s * 0.8, 0.08, l / 2, 0.13, 0.13, l, 0x3f413d);
  }
  if (i === 3) box(0, 0.05, l / 2, 1.72, 0.04, l, 0x2c6b70);
}
function usePassage8() {
  if (under) {
    layer(false);
    return;
  }
  if (tunnels.length < 2) {
    passageStyle8 = $i("cut8");
    chooseMode("tunnel");
    $("drawer").hidden = true;
    tell("İki açık nokta seç • En az 6 m aralık");
    return;
  }
  let near = squad().some(
    (u) => !u.heavy && tunnels.some((t) => length(u, t) < 5),
  );
  if (near) transfer8();
  else tell("Geçmek için seçili piyadeyi girişe yaklaştır");
  setView(0);
  layer(true);
  $("drawer").hidden = true;
  $("scene8").hidden = false;
}

function transportFrame8() {
  for (let a of craft8) {
    a.m.position.x =
      a.x + Math.sin(elapsed * 0.061) * Math.min(edge * 0.24, 110);
    a.m.rotation.y = Math.cos(elapsed * 0.061) > 0 ? PI / 2 : -PI / 2;
    a.m.position.y = 0.43 + 0.12 * Math.sin(elapsed);
  }
  for (let a of patrol8) {
    let t = a.time * 0.19 + a.team * PI,
      x = home(a.team) * 0.65 + 164 * Math.cos(t),
      z = 156 * Math.sin(t);
    a.g.position.set(
      x,
      Math.max(natural(x, z) + 26, 76 + Math.sin(t * 2) * 17),
      z,
    );
    a.g.rotation.set(0.02, -t, 0.21, "YXZ");
  }
}
