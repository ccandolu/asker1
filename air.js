"use strict";
// Fixed-wing simulation. Local aircraft axes: +Z forward, +Y up.
let aviation = [],
  flightScale = 1,
  watch7 = -1,
  airAngle = 0,
  airTilt = 0.26,
  airTarget = V(),
  airEye = V(),
  airCut = true,
  airNoise,
  airHudTime = 0,
  skyShots = [],
  airMenu;
const airFocus = () => aviation.find((j) => j.id === watch7);
function exitAir() {
  if (watch7 < 0) return;
  startBlend7();
  watch7 = -1;
  flightScale = 1;
  $("airExit").hidden = true;
  span = zoomTarget = 54;
  tilt = 0.67;
  anchorZoom = null;
  angle = 0.68;
}
function watchAir(j) {
  setView(0);
  follow = false;
  cinema = false;
  atlasMode = false;
  under && layer(false);
  startBlend7();
  newStart = 0;
  span = zoomTarget = 42;
  watch7 = j.id;
  airCut = true;
  airAngle = (j.team ? 1 : -1) * (j.cargo ? -0.39 : 0.39);
  airTilt = 0.26;
  flightScale = 1;
  $("airExit").hidden = false;
  $("drawer").hidden = true;
  mode = "";
  anchorZoom = null;
}
function airGeo(j) {
  let g = new T.Group();
  world.add(g);
  j.g = g;
  const paint = j.team ? 0x8c8579 : 0x757f86,
    ink = 0x2c3337,
    trim = j.team ? 0xd38057 : 0x87c7cd;
  function piece(geo, col, x = 0, y = 0, z = 0, glow = false) {
    let mat = glow
      ? new T.MeshBasicMaterial({ color: col })
      : new T.MeshStandardMaterial({
          color: col,
          metalness: 0.39,
          roughness: 0.47,
          side: T.DoubleSide,
        });
    let m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    g.add(m);
    return m;
  }
  function shell(points, color, x, y, z) {
    let mesh = new T.LatheGeometry(
      points.map(([r, s]) => new T.Vector2(r, s)),
      16,
    );
    mesh.rotateX(PI / 2);
    return piece(mesh, color, x, y, z);
  }
  function panel(points, x, y, z, color) {
    let s = new T.Shape();
    points.forEach(([a, b], k) => (k ? s.lineTo(a, b) : s.moveTo(a, b)));
    s.closePath();
    let geo = new T.ExtrudeGeometry(s, { depth: 0.11, bevelEnabled: false });
    geo.rotateX(PI / 2);
    return piece(geo, color, x, y, z);
  }
  const big = j.cargo;
  shell(
    big
      ? [
          [0, -10],
          [0.7, -9.7],
          [1.54, -5],
          [1.55, 6],
          [1.31, 8],
          [0.56, 9.6],
          [0, 9.8],
        ]
      : [
          [0, -6],
          [0.9, -5.9],
          [1, -2.5],
          [0.77, 3],
          [0.47, 5],
          [0, 7.3],
        ],
    paint,
    0,
    0,
    0,
  );
  let cabin = piece(geos[4], 0x1c394c, 0, big ? 0.88 : 0.64, big ? 7.1 : 2.5);
  cabin.scale.set(big ? 2.55 : 1.23, big ? 1.37 : 1.01, big ? 2.95 : 3.4);
  cabin.material.roughness = 0.14;
  j.burn = [];
  j.gear = [];
  j.props = [];
  for (let side of [-1, 1]) {
    let wing = big
      ? [
          [0, 3],
          [12, 1],
          [12, -0.45],
          [0, -1.5],
        ]
      : [
          [0, 3.5],
          [5.75, -2.2],
          [5.75, -3.75],
          [1, -3.14],
          [0, -4.18],
        ];
    panel(
      wing.map(([x, z]) => [x * side, z]),
      0,
      big ? 0.83 : 0.06,
      0,
      paint,
    );
    panel(
      [
        [0, 1.2],
        [side * 3.42, -0.63],
        [side * 3.28, -1.44],
        [0, -0.76],
      ],
      0,
      big ? 1.48 : 0.09,
      big ? -8.3 : -5,
      paint,
    );
    let fin = panel(
      [
        [0, 1.5],
        [2.08, -0.54],
        [2.12, -1.26],
        [0, -1.04],
      ],
      side * (big ? 0.08 : 0.72),
      0.28,
      big ? -8.35 : -4.69,
      paint,
    );
    fin.rotation.z = side * 1.23;
    let stripe = panel(
      [
        [0, 0.42],
        [0.14, 0.33],
        [0.14, -0.7],
        [0, -0.63],
      ],
      side * (big ? 0.73 : 1.31),
      1.88,
      big ? -8.62 : -5,
      trim,
    );
    stripe.rotation.z = side * 1.23;
    let ex = big ? side * 4.35 : side * 0.59;
    shell(
      [
        [0.49, -1.34],
        [0.64, -0.35],
        [0.51, 1.4],
        [0, 1.45],
      ],
      ink,
      ex,
      big ? 0.44 : -0.11,
      big ? 1 : -4.71,
    );
    if (big) {
      let prop = piece(geos[0], ink, ex, 0.49, 2.61);
      prop.scale.set(0.16, 3.85, 0.11);
      j.props.push(prop);
    } else {
      let nozzle = shell(
        [
          [0, -2],
          [0.42, -0.45],
          [0.41, 0],
        ],
        0xffaf66,
        ex,
        -0.1,
        -6.02,
        true,
      );
      nozzle.material.transparent = true;
      nozzle.material.opacity = 0.72;
      j.burn.push(nozzle);
      let pod = piece(geos[3], 0xbcbdb5, side * 3.89, -0.21, -1.84);
      pod.rotation.x = PI / 2;
      pod.scale.set(0.15, 2.53, 0.15);
    }
    let light = piece(
      geos[4],
      side < 0 ? 0xff6252 : 0x6ef7ac,
      side * (big ? 12 : 5.72),
      big ? 0.83 : 0.11,
      big ? 0.26 : -2.6,
      true,
    );
    light.scale.setScalar(0.2);
    let tire = piece(
      geos[3],
      ink,
      side * (big ? 1.52 : 0.99),
      big ? -1.78 : -1.15,
      -1.35,
    );
    tire.scale.set(0.64, 0.23, 0.64);
    tire.rotation.z = PI / 2;
    j.gear.push(tire);
    let strut = piece(
      geos[0],
      0x737575,
      side * (big ? 1.52 : 0.99),
      big ? -1.14 : -0.68,
      -1.35,
    );
    strut.scale.set(0.11, big ? 1.4 : 1, 0.11);
    j.gear.push(strut);
    let strip = piece(
      geos[0],
      trim,
      side * (big ? 10.3 : 4.85),
      big ? 0.85 : 0.078,
      big ? 0.39 : -2.37,
    );
    strip.scale.set(big ? 0.45 : 0.26, 0.05, big ? 1.5 : 1.66);
    let band = piece(
      geos[0],
      ink,
      side * (big ? 9.9 : 4.59),
      big ? 0.85 : 0.078,
      big ? 0.37 : -2.25,
    );
    band.scale.set(0.1, 0.05, 1.66);
    let seam = piece(
      geos[0],
      ink,
      side * (big ? 5.4 : 2.87),
      big ? 0.85 : 0.074,
      big ? -0.57 : -2.92,
    );
    seam.rotation.y = (big ? -0.09 : 0.13) * side;
    seam.scale.set(big ? 7.7 : 3, 0.041, 0.046);
  }
  let nose = piece(geos[3], ink, 0, big ? -1.78 : -1.15, big ? 5 : 3.87);
  nose.rotation.z = PI / 2;
  nose.scale.set(0.52, 0.16, 0.52);
  j.gear.push(nose);
  let axle = piece(geos[0], ink, 0, big ? -1.17 : -0.71, big ? 5 : 3.87);
  axle.scale.set(0.1, big ? 1.3 : 0.96, 0.1);
  j.gear.push(axle);
  const shadow = new T.Group();
  world.add(shadow);
  j.sh = shadow;
  for (let [w, l, z] of [
    [big ? 3 : 1.7, big ? 19 : 13, 0],
    [big ? 24 : 10.6, big ? 3.5 : 2.7, -1],
    [6, 1.5, big ? -8 : -5],
  ]) {
    let m = new T.Mesh(
      new T.PlaneGeometry(w, l),
      new T.MeshBasicMaterial({
        color: 0x151c23,
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
        side: T.DoubleSide,
      }),
    );
    m.rotation.x = -PI / 2;
    m.position.z = z;
    shadow.add(m);
  }
  j.history = [];
  j.lines = [];
  for (let s of [-1, 1]) {
    let b = new T.BufferGeometry();
    b.setAttribute("position", new T.BufferAttribute(new Float32Array(120), 3));
    b.setDrawRange(0, 0);
    let line = new T.Line(
      b,
      new T.LineBasicMaterial({
        color: 0xf5f7f5,
        transparent: true,
        opacity: 0.46,
        depthWrite: false,
      }),
    );
    line.frustumCulled = false;
    world.add(line);
    j.lines.push(line);
  }
  let parachute = new T.Group();
  world.add(parachute);
  j.chute = parachute;
  let canopy = piece(
    new T.SphereGeometry(2.7, 14, 6, 0, PI * 2, 0, PI / 2),
    0xdfdbc5,
    0,
    3.4,
    0,
  );
  canopy.scale.y = 0.53;
  parachute.add(canopy);
  for (let k of [-1, 1]) {
    let strut = piece(geos[0], ink, k * 1.32, 1.83, 0);
    strut.scale.set(0.036, 4.09, 0.036);
    strut.rotation.z = -k * 0.68;
    parachute.add(strut);
  }
  let pilot = piece(geos[5], 0x383e2c, 0, 0, 0);
  pilot.scale.set(0.56, 1.55, 0.49);
  parachute.add(pilot);
  parachute.visible = false;
}
function flightRoute(j) {
  let s = j.team ? 1 : -1,
    h = j.cargo ? 157 : j.team ? 104 : 82;
  let coords = [
    [88, 0, 200],
    [0, 36, 202 + 14 * s],
    [-132, h, 163],
    [-256, h, 17],
    [-185, h, -135],
    [0, h, -160],
    [185, h, -130],
    [304, h, -20],
    [376, 72, 142],
    [323, 25, 197],
    [232, 0, 200],
  ];
  let phase=worldCode*.117+j.id*2.17+j.passes*1.73;
  for(let i=2;i<=8;i++){
    let v=coords[i],t=phase+i*.69;
    v[0]=clamp(v[0]*(.91+.18*Math.cos(phase))+69*Math.sin(t),-edge+40,edge-40);
    v[2]=v[2]*(1+.26*Math.sin(phase))+87*Math.cos(t*.87)+32*Math.sin(t);
    v[1]+=19*Math.cos(t)+j.id*5;
  }
  let c = new T.CatmullRomCurve3(
    coords.map(([x, y, z]) => V(x * s, y + j.level, z)),
  );
  c.arcLengthDivisions = 360;
  c.updateArcLengths();
  return c;
}
function airSetup(save) {
  blend7 = null;
  watch7 = -1;
  airCut = true;
  flightScale = 1;
  $("airList").replaceChildren();
  skyShots = [];
  aviation = [];
  $("airExit").hidden = true;
  airHudTime = 0;
  if ($i("airPlan") !== 2 && ($i("preset") === 0 || save?.air7?.length)) {
    for (let team of [0, 1])
      for (let k = 0; k < ($i("airPlan") ? 1 : 2); k++) {
        let id = team * 2 + k,
          s = team ? 1 : -1;
        let j = {
          id,
          team,
          cargo: !!k,
          level: k ? 2.18 : 1.56,
          name: (team ? "Kızıl" : "Kuzey") + (k ? " · N2" : " · J1"),
          p: V(s * 232, k ? 2.18 : 1.56, k ? 177 : 220),
          v: V(),
          dir: V(-s, 0, 0),
          bank: 0,
          state: "park",
          time: 0,
          hp: 100,
          wait: k ? 11 : 1.5,
          cd: 0,
          historyTime: 0,
          passes: 0,
        };
        let d = save?.air7?.find((a) => a.id === id);
        if (d) {
          Object.assign(j, d);
          for (let a of ["p", "v", "dir", "canopy"])
            if (d[a]) j[a] = V(...d[a]);
        }
        j.curve = flightRoute(j);
        j.duration = j.curve.getLength() / (k ? 44 : 62);
        airGeo(j);
        aviation.push(j);
      }
  }
  airPanel();
}
function airSave() {
  return aviation.map((j) => {
    let { id, state, bank, time, hp, wait, cd, passes, canopy, p, v, dir } = j;
    return {
      id,
      state,
      bank,
      time,
      hp,
      wait,
      cd,
      passes,
      p: p.toArray(),
      v: v.toArray(),
      dir: dir.toArray(),
      canopy: canopy?.toArray(),
    };
  });
}
function launchJet(j) {
  if (!j || j.state !== "park") return;
  if (
    aviation.some(
      (a) => a !== j && a.team === j.team && ["roll", "land"].includes(a.state),
    )
  ) {
    j.wait = 0.6;
    return tell("Pist meşgul");
  }
  if (
    aviation.some(
      (a) =>
        a.team === j.team && a.state === "cruise" && a.duration - a.time < 6,
    )
  ) {
    j.wait = 0.6;
    return tell("İniş için pist ayrıldı");
  }
  j.curve=flightRoute(j);j.duration=j.curve.getLength()/(j.cargo?44:62);j.state = "roll";
  j.time = 0;
  j.hp = 100;
  j.history = [];
  j.canopy = null;
  j.bank = 0;
  tell(j.name + " · Kalkış");
}
function airTick(dt) {
  if (demo && shown6 !== "main") return;
  for (let j of aviation) {
    let s = j.team ? 1 : -1;
    j.time += dt;
    j.cd -= dt;
    if (j.canopy && j.canopy.y > natural(j.canopy.x, j.canopy.z) + 1) {
      j.canopy.y -= dt * 4.9;
      j.canopy.addScaledVector(wind7, dt * 0.77);
    }
    if (j.state === "park") {
      if (!prep && !cease && !$i("aerialAI") && (j.wait -= dt) <= 0)
        launchJet(j);
      continue;
    }
    if (j.state === "wreck") continue;
    let prev = j.p.clone(),
      old = j.dir.clone();
    if (j.state === "roll" || j.state === "land") {
      let up = j.state === "roll",
        t = Math.min(1, j.time / 5),
        u = up ? t * t : 1 - (1 - t) ** 2;
      j.p.set(
        s * (232 - 144 * u),
        j.level,
        200 +
          (j.cargo ? -23 : 20) *
            (up ? 1 - smooth7(0, 0.65, t) : smooth7(0.35, 1, t)),
      );
      if (!up) j.p.x = s * (232 - 144 * u);
      if (t >= 1) {
        j.time = 0;
        if (up) {
          j.state = "cruise";
          j.p.x = 88 * s;
        } else {
          j.state = "taxi";
          j.wait = 18;
          stock[j.team].supply += j.cargo ? 80 : 0;
          tell(j.name + (j.cargo ? " · 80 ikmal ulaştı" : " · İndi"));
        }
      }
    } else if (j.state === "taxi") {
      j.p.x = s * (88 + 144 * smooth7(0, 13, j.time));
      if (j.time >= 13) {
        j.time = 0;
        j.state = "park";
        j.p.x = s * 232;
        j.v.setScalar(0);
        j.dir.set(-s, 0, 0);
        continue;
      }
    } else if (j.state === "cruise") {
      let t = Math.min(1, j.time / j.duration);
      j.curve.getPointAt(t, j.p);
      j.p.y = Math.max(
        j.p.y,
        ground(j.p.x, j.p.z) +
          j.level +
          smooth7(0, 0.1, t) * smooth7(0, 0.12, 1 - t) * 12,
      );
      if (t >= 1) {
        j.state = "land";
        j.time = 0;
        j.p.set(s * 232, j.level, 200);
        j.passes++;
      }
      if (!prep && !cease && !j.cargo && j.cd <= 0 && t > 0.09 && t < 0.79) {
        let target = aviation.find(
          (q) =>
            q.team !== j.team &&
            !q.cargo &&
            q.state === "cruise" &&
            q.p.distanceTo(j.p) < 205,
        );
        if (target) {
          j.cd = 4.1;
          skyShots.push({
            from: j.p.clone(),
            to: target.p.clone(),
            time: 0,
            source: j.id,
            target: target.id,
          });
          tell(j.name + " · Hava teması");
        }
      }
    } else if (j.state === "fall") {
      j.v.y -= 9.81 * dt;
      j.p.addScaledVector(j.v, dt);
      j.bank += dt * 2.3;
      if (j.p.y <= ground(j.p.x, j.p.z) + 0.68) {
        j.state = "wreck";
        j.p.y = ground(j.p.x, j.p.z) + 0.68;
        j.v.setScalar(0);
        j.bank = 1.24;
        cloud(j.p.x, j.p.y + 2, j.p.z, 8, "fire");
        shock7(j.p.x, j.p.z, 2);
        crater(j.p.x, j.p.z, 3);
        fires.push({ x: j.p.x, z: j.p.z, left: 36 });
        tell(j.name + " · Enkaz");
      } else if (Math.floor(j.time * 10) !== Math.floor((j.time - dt) * 10))
        cloud(j.p.x, j.p.y, j.p.z, 4, "smoke");
      continue;
    }
    let delta = j.p.clone().sub(prev);
    if (delta.lengthSq() > 0.000001) {
      j.v.copy(delta).divideScalar(dt);
      j.dir.copy(delta).normalize();
    }
    if (j.state === "taxi") {
      let yaw =
        Math.PI * s * (smooth7(0, 2, j.time) - smooth7(11, 13, j.time) - 0.5);
      j.dir.set(Math.sin(yaw), 0, Math.cos(yaw));
    }
    let roll =
      j.state === "cruise"
        ? clamp(((old.z * j.dir.x - old.x * j.dir.z) * 2.2) / dt, -0.99, 0.99)
        : 0;
    j.bank += (roll - j.bank) * Math.min(1, dt * 3.4);
    if ((j.historyTime -= dt) <= 0) {
      j.historyTime = 0.075;
      j.history.unshift([
        j.p.clone(),
        V(j.dir.z, 0, -j.dir.x).multiplyScalar(j.cargo ? 11 : 5.4),
      ]);
      if (j.history.length > 40) j.history.pop();
    }
  }
  for (let shot of skyShots) {
    shot.time += dt;
    if (shot.time > 0.46 && !shot.hit) {
      shot.hit = true;
      let j = aviation.find((v) => v.id === shot.target);
      if (j && j.state === "cruise" && !prep && !cease) {
        j.hp -= 42 + Math.floor(Math.random() * 17);
        cloud(j.p.x, j.p.y, j.p.z, 3, "fire");
        if (j.hp <= 0) {
          j.hp = 0;
          j.state = "fall";
          j.time = 0;
          j.canopy = j.p.clone();
          j.v.multiplyScalar(0.62);
          tell(j.name + " · Pilot atladı");
        }
      }
    }
  }
  skyShots = skyShots.filter((a) => a.time < 0.53);
}
function airCamera(dt) {
  let j = airFocus();
  if (!j || mapView()) {
    blendCamera7(dt);
    return;
  }
  focus.set(j.p.x, 0, j.p.z);
  const scale =
      (j.cargo ? 1.27 : 1) *
      flightScale *
      (innerHeight > innerWidth ? 1.34 : 1),
    a = Math.atan2(j.dir.x, j.dir.z) + airAngle;
  let view = V(
    -Math.sin(a) * Math.cos(airTilt),
    Math.sin(airTilt),
    -Math.cos(a) * Math.cos(airTilt),
  );
  let target = j.p.clone().addScaledVector(j.dir, 3),
    dest = j.p.clone().addScaledVector(view, scale * 24);
  dest.y = Math.max(dest.y, ground(dest.x, dest.z) + 2);
  let fade = airCut ? 1 : 1 - Math.exp(-dt * 9);
  airCut = false;
  airEye.lerp(dest, fade);
  airTarget.lerp(target, fade);
  cam.position.copy(airEye);
  cam.fov = 49;
  cam.near = 0.13;
  cam.lookAt(airTarget);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  scene.fog.near = 58;
  scene.fog.far = storm ? 390 : 1390;
  blendCamera7(dt);
}
function jetSound() {
  if (!ctx || !master || !sound || !clips[8] || demo) {
    if (airNoise) airNoise.g.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
    return;
  }
  if (!airNoise) {
    let src = ctx.createBufferSource(),
      g = ctx.createGain(),
      p = ctx.createStereoPanner(),
      f = ctx.createBiquadFilter();
    let buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    let d = buf.getChannelData(0);
    for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1;
    src.buffer = buf;
    src.loop = true;
    f.type = "lowpass";
    g.gain.value = 0;
    src.connect(f).connect(g).connect(p).connect(master);
    src.start();
    airNoise = { src, f, g, p };
  }
  let { src, g, f, p } = airNoise,
    t = ctx.currentTime,
    nearest = aviation
      .filter((a) => ["cruise", "roll", "land", "fall"].includes(a.state))
      .sort(
        (a, b) => a.p.distanceTo(cam.position) - b.p.distanceTo(cam.position),
      )[0];
  if (!nearest || frozen) return g.gain.setTargetAtTime(0, t, 0.08);
  let r = nearest.p.clone().sub(cam.position),
    d = r.length(),
    vr = nearest.v.dot(r.normalize());
  src.playbackRate.setTargetAtTime(343 / (343 + clamp(vr, -100, 100)), t, 0.05);
  f.frequency.setTargetAtTime(290 + 1300 / (1 + d * 0.014), t, 0.09);
  g.gain.setTargetAtTime(0.85 / (1 + d * 0.019), t, 0.15);
  p.pan.setTargetAtTime(clamp(r.x, -1, 1), t, 0.12);
}
function airRender() {
  jetSound();
  for (let j of aviation) {
    let g = j.g;
    g.position.copy(j.p);
    g.rotation.set(
      -Math.asin(clamp(j.dir.y, -1, 1)),
      Math.atan2(j.dir.x, j.dir.z),
      j.bank,
      "YXZ",
    );
    g.visible = !under && (!demo || shown6 === "main");
    let alt = j.p.y - ground(j.p.x, j.p.z);
    j.gear.forEach((w) => (w.visible = alt < 13));
    j.props.forEach(
      (w) => (w.rotation.z = elapsed * (j.state === "park" ? 1 : 35)),
    );
    j.burn.forEach((w) => {
      w.visible = j.state === "cruise" || j.state === "roll";
      w.scale.z = 1 + 0.12 * Math.sin(elapsed * 32);
    });
    let sx = j.p.x + alt * 0.89,
      sz = j.p.z + alt * 0.39;
    j.sh.position.set(sx, ground(sx, sz) + 0.17, sz);
    j.sh.rotation.y = g.rotation.y;
    j.sh.visible = g.visible && alt > 5 && !night5;
    j.chute.visible = !!j.canopy;
    if (j.canopy) j.chute.position.copy(j.canopy);
    j.lines.forEach((l, i) => {
      l.visible = g.visible && j.state === "cruise" && alt > 26;
      if (!l.visible) return;
      let a = l.geometry.attributes.position;
      j.history.forEach(([p, d], k) =>
        a.setXYZ(k, p.x + (i ? 1 : -1) * d.x, p.y, p.z + (i ? 1 : -1) * d.z),
      );
      a.needsUpdate = true;
      l.geometry.setDrawRange(0, j.history.length);
    });
  }
  let a = airFocus();
  if (a)
    $("airName").textContent =
      a.name +
      " · " +
      Math.max(0, Math.round(a.p.y - natural(a.p.x, a.p.z))) +
      " m · " +
      Math.round(a.v.length() * 3.6) +
      " km/h";
  if (
    performance.now() > airHudTime &&
    !$("drawer").hidden &&
    !airMenu.hidden
  ) {
    airPanel();
    airHudTime = performance.now() + 600;
  }
}
function airHUD() {
  if (demo || under || inPhoto || $("ui").hidden || reel) return;
  if (airFocus()) pen.clearRect(0, 0, innerWidth, innerHeight);
  for (let shot of skyShots) {
    let q = aviation.find((j) => j.id === shot.target);
    if (!q) continue;
    let a = shot.from.clone().lerp(q.p, clamp(shot.time / 0.46, 0, 1)),
      b = a.clone().lerp(shot.from, 0.15);
    let v = project(...a.toArray()),
      w = project(...b.toArray());
    if (v[0] < 0 || w[0] < 0) continue;
    pen.beginPath();
    pen.moveTo(...v);
    pen.lineTo(...w);
    pen.strokeStyle = "#ffdc8f";
    pen.lineWidth = 2;
    pen.stroke();
  }
  if (airFocus() || !check6("hud6")) return;
  for (let j of aviation) {
    if (j.state === "park" || j.state === "wreck") continue;
    let [x, y] = project(j.p.x, j.p.y, j.p.z);
    if (!mapView() && span < 90) continue;
    pen.save();
    pen.translate(x, y);
    pen.rotate(Math.atan2(j.dir.x, -j.dir.z) + angle);
    pen.beginPath();
    pen.moveTo(0, -8);
    pen.lineTo(7, 6);
    pen.lineTo(0, 3);
    pen.lineTo(-7, 6);
    pen.closePath();
    pen.fillStyle = teamColor(j.team);
    pen.fill();
    pen.restore();
  }
}
function airPanel() {
  let states = {
    park: "Park",
    roll: "Kalkış",
    cruise: "Uçuşta",
    fall: "Düşüş",
    taxi: "Taksi",
    land: "İniş",
    wreck: "Enkaz",
  };
  if (!$("airList")) return;
  if (!$("airList").children.length && aviation.length)
    for (let j of aviation) {
      let div = el6("div", null, $("airList"));
      el6("strong", "jTitle" + j.id, div);
      btn6(div, "jGo" + j.id, "Kalkış", () => {
        launchJet(j);
        airPanel();
      });
      btn6(div, "jView" + j.id, "İzle", () => watchAir(j));
    }
  for (let j of aviation) {
    $("jTitle" + j.id).textContent =
      j.name + " · " + states[j.state] + " · %" + j.hp;
    $("jGo" + j.id).disabled = j.state !== "park";
  }
  $("airEmpty").hidden = !!aviation.length;
}
function initAirUI() {
  airMenu = el6("section", "airPanel", $("drawer"));
  airMenu.hidden = true;
  el6("h3", null, airMenu, "Hava filosu");
  el6(
    "p",
    "airEmpty",
    airMenu,
    "Filo kapalı. Yeni dünya kurarken Karma kuvvet düzenini seçip hava filosunu açabilirsin.",
  );
  el6("div", "airList", airMenu);
  el6(
    "p",
    null,
    airMenu,
    "J1 avcı, N2 nakliye uçağıdır. Uçakları hazırlıkta kaldırabilirsin. Ateş yalnızca saha aktifken açılır. Nakliye inişte 80 ikmal getirir.",
  );
  let btn = btn6($("more"), "hangar7", "", () => {
    openDrawer("airPanel");
    $("drawer").scrollTop = 0;
    airPanel();
  });
  btn.setAttribute("aria-label", "Hava filosu");
  btn.title = "Hava filosu";
  btn.innerHTML =
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 4Q12 -1 13 4L14 9 22 14V16L14 14 13 19 16 21V22L12 21 8 22V21L11 19 10 14 2 16V14L10 9Z"/></svg>';
  let box = el6("div", "airExit", $("ui"));
  box.hidden = true;
  el6("span", "airName", box);
  btn6(box, "leaveAir", "Yere dön", exitAir);
}
initAirUI();

let blend7;
function startBlend7() {
  blend7 = {
    time: 0,
    pos: cam.position.clone(),
    q: cam.quaternion.clone(),
    f: cam.fov,
  };
}
function blendCamera7(dt) {
  if (!blend7) return;
  let b = blend7,
    t = smooth7(0, 0.95, (b.time += dt));
  cam.position.lerp(b.pos, 1 - t);
  cam.position.y = Math.max(
    cam.position.y,
    ground(cam.position.x, cam.position.z) + 1.4,
  );
  cam.quaternion.slerp(b.q, 1 - t);
  cam.fov += (b.f - cam.fov) * (1 - t);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  if (t >= 1) blend7 = null;
}
