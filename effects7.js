"use strict";
let finish7,
  skyLight7,
  stone7,
  chips7,
  fragments7 = [];
function surface7(material) {
  if (profile7 !== 1) return;
  if (!stone7) {
    const size = 128,
      data = new Uint8Array(size * size * 4);
    let seed = 171;
    for (let k = 0; k < data.length; k += 4) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      data[k] = 96 + (seed & 63);
      data[k + 1] = 96 + ((seed >> 8) & 63);
      data[k + 2] = 250;
      data[k + 3] = 255;
    }
    stone7 = new T.DataTexture(data, size, size);
    stone7.wrapS = stone7.wrapT = T.RepeatWrapping;
    stone7.generateMipmaps = true;
    stone7.minFilter = T.LinearMipmapLinearFilter;
    stone7.magFilter = T.LinearFilter;
    stone7.needsUpdate = true;
  }
  material.normalMap = stone7;
  material.normalScale.setScalar(0.44);
  material.roughness = 0.83;
}
function optics7() {
  fragments7 = [];
  chips7 = new T.InstancedMesh(
    new T.TetrahedronGeometry(0.065),
    new T.MeshStandardMaterial({
      color: 0xb6d4da,
      metalness: 0.42,
      roughness: 0.19,
    }),
    96,
  );
  chips7.count = 0;
  chips7.frustumCulled = false;
  world.add(chips7);
  scene.environment = null;
  for (let { material: m } of mobileMeshes) {
    m.normalMap = null;
    surface7(m);
    m.needsUpdate = true;
  }
  if (
    profile7 !== 1 ||
    !renderer.capabilities.isWebGL2 ||
    !renderer.extensions.has("EXT_color_buffer_float")
  )
    return;
  if (!skyLight7) {
    const w = 128,
      h = 64,
      data = new Float32Array(w * h * 4);
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        let lat = (j / h - 0.5) * Math.PI,
          lon = (i / w - 0.5) * Math.PI * 2;
        let sky = smooth7(-0.2, 0.42, lat),
          sun = 8 * Math.exp(-((lat - 0.63) ** 2 + (lon - 2.7) ** 2) * 110);
        data.set(
          [
            0.057 + 0.052 * sky + sun,
            0.049 + 0.094 * sky + sun * 0.87,
            0.031 + 0.18 * sky + sun * 0.7,
            1,
          ],
          (j * w + i) * 4,
        );
      }
    let t = new T.DataTexture(data, w, h, T.RGBAFormat, T.FloatType);
    t.mapping = T.EquirectangularReflectionMapping;
    t.needsUpdate = true;
    let gen = new T.PMREMGenerator(renderer);
    skyLight7 = gen.fromEquirectangular(t);
    gen.dispose();
    t.dispose();
  }
  scene.environment = skyLight7.texture;
  if (finish7) return;
  let rt = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType });
  rt.depthTexture = new T.DepthTexture(1, 1);
  let u = {
    rgb7: { value: rt.texture },
    depth7: { value: rt.depthTexture },
    pixel7: { value: new T.Vector2() },
    lens7: { value: new T.Vector2() },
    jet7: { value: V() },
    tm7: sway7,
  };
  let pass = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  pass.add(
    new T.Mesh(
      new T.PlaneGeometry(2, 2),
      new T.ShaderMaterial({
        uniforms: u,
        depthTest: false,
        depthWrite: false,
        vertexShader:
          "varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",
        fragmentShader: `varying vec2 q;
 uniform sampler2D rgb7,depth7;
 uniform vec2 pixel7,lens7;
 uniform vec3 jet7;
 uniform float tm7;
 float z7(vec2 p){return lens7.x/(1.-texture2D(depth7,p).x*(1.-lens7.x/lens7.y));}
 void main(){
 float z=z7(q);vec2 uv7=q;
 float plume=(1.-smoothstep(.01,.088,distance(uv7,jet7.xy)))*jet7.z;
 uv7.x+=.0024*sin(q.y*219.+tm7*31.)*plume;
 vec3 c=texture2D(rgb7,uv7).rgb;
 float occ=0.;
 if(z<160.){
 float r=clamp(145./z,2.,14.);
 for(int i=0;i<6;i++){
 float a=float(i)*.523599;
 vec2 d=vec2(cos(a),sin(a))*pixel7*r*(.45+.55*mod(float(i),2.));
 float delta=min(z-z7(q+d),z-z7(q-d));
 float range7=clamp(z*.038,.14,1.8);
 occ+=smoothstep(.01,.22,delta/range7)*(1.-smoothstep(.3,1.8,delta/range7));
 }}
 c*=1.-.054*occ;
 c*=1.05-.28*dot(q-.5,q-.5);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
      }),
    ),
  );
  finish7 = { pass, camera, rt, u };
}
function burst7(p) {
  if (!chips7 || eco7) return;
  for (let i = 0; i < 12; i++) {
    if (fragments7.length === 96) fragments7.shift();
    fragments7.push({
      p: p.clone(),
      v: V(Math.random() * 6 - 3, Math.random() * 4, Math.random() * 6 - 3),
      life: 2.5,
    });
  }
}
function render7(dt) {
  if (chips7) {
    let m = new T.Matrix4();
    chips7.count = 0;
    fragments7 = fragments7.filter((f) => {
      if ((f.life -= dt) <= 0) return false;
      f.v.y -= dt * 9.81;
      f.p.addScaledVector(f.v, dt);
      let floor = ground(f.p.x, f.p.z) + 0.04;
      if (f.p.y < floor) {
        f.p.y = floor;
        f.v.y = Math.abs(f.v.y) * 0.32;
        f.v.x *= 0.7;
        f.v.z *= 0.7;
      }
      m.makeRotationX(f.life * f.v.z * 3)
        .scale(V(1, 1.8, 0.23))
        .setPosition(f.p);
      chips7.setMatrixAt(chips7.count++, m);
      return true;
    });
    chips7.visible = !under;
    if (chips7.count) chips7.instanceMatrix.needsUpdate = true;
  }
  if (profile7 !== 1 || !finish7) return renderer.render(scene, cam);
  scene.environment = night5 ? null : skyLight7.texture;
  let { rt, u, pass, camera } = finish7,
    w = renderer.domElement.width,
    h = renderer.domElement.height;
  rt.setSize(w, h);
  u.pixel7.value.set(1 / w, 1 / h);
  u.lens7.value.set(cam.near, cam.far);
  let j = airFocus(),
    v = u.jet7.value;
  v.z = 0;
  if (j && !j.cargo && ["roll", "cruise"].includes(j.state)) {
    v.copy(j.p).addScaledVector(j.dir, -9).project(cam);
    v.set(0.5 + 0.5 * v.x, 0.5 + 0.5 * v.y, Math.abs(v.z) < 1 ? 1 : 0);
  }
  renderer.setRenderTarget(rt);
  renderer.render(scene, cam);
  renderer.setRenderTarget(null);
  renderer.render(pass, camera);
}
