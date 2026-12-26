// Rev.Therapy hero: a real-time 3D muscle car (own design, geometry in car.bin). Used by home.js.
// makeCar(canvas, {bin}) -> {draw({yaw, pitch, power, boost, scroll}), color(css), size()}
import * as T from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js";

// Studio the paint reflects: dark room, red side walls, thin white strips. This is what makes the body read as 3D when it turns.
function studio(r) {
  const s = new T.Scene(), add = (w, h, x, y, z, c, k) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: 2 }));
    m.position.set(x, y, z); m.lookAt(0, .6, 0); s.add(m);
  };
  s.background = new T.Color(0x050304);
  add(1.0, 11, -3.6, 7.2, 2.5, "#dfe6ff", 5.5); add(1.0, 11, 3.6, 7.2, 2.5, "#dfe6ff", 5.5);   // long overhead tubes
  add(9, .35, 0, 5.2, 8, "#ffffff", 4.0); add(7, 2.6, 0, 8, 6.5, "#aab4ff", .55);                                                      // thin strip in front
  add(5, 5.5, -10, 2.4, -3.5, "#ff2a18", 3.6); add(5, 5.5, 10, 2.4, -3.5, "#ff2a18", 3.6);         // red walls, behind
  add(1.2, 4, -9, 2, 5.5, "#ff5a40", 1.6); add(1.2, 4, 9, 2, 5.5, "#ff5a40", 1.6);
  add(30, 30, 0, -5, 0, "#120504", 1);
  const g = new T.PMREMGenerator(r), t = g.fromScene(s, .012).texture; g.dispose(); return t;
}

function geometry(buf) {
  const h = new DataView(buf), n = h.getUint32(0, true), out = []; let o = 4 + n * 8;
  for (let i = 0; i < n; i++) {
    const v = h.getUint32(4 + i * 8, true), t = h.getUint32(8 + i * 8, true), g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(new Int16Array(buf, o, v * 4), 4, true)); o += v * 8;
    g.setAttribute("normal", new T.BufferAttribute(new Int8Array(buf, o, v * 4), 4, true)); o += v * 4;
    g.setIndex(new T.BufferAttribute(new Uint16Array(buf, o, t), 1)); o += t * 2 + (t % 2) * 2;
    g.boundingSphere = new T.Sphere(new T.Vector3(), 2); out.push(g);
  }
  return out;
}

// Paint: panel gaps and window glass are drawn in the shader from the position, so they stay razor sharp.
function paint(env) {
  const m = new T.MeshPhysicalMaterial({ color: 0x07070a, metalness: .35, roughness: .34, clearcoat: 1, clearcoatRoughness: .045, envMap: env, envMapIntensity: 1 });
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vP;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvP = position * 2.6;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      varying vec3 vP; float gGlass, gGap;
      float ln(float d, float w) { float f = fwidth(d) + 1e-5; return 1. - smoothstep(w - f, w + f, abs(d)); }
      float inside(float d) { float f = fwidth(d) + 1e-5; return 1. - smoothstep(-f, f, d); }`)
    .replace("#include <map_fragment>", `
      vec3 p = vP; float ax = abs(p.x);
      float half_ = .775 - .235 * pow(clamp((p.y - .95) / .36, 0., 1.), 1.05);
      float wind = max(max(ax - half_ + .062, p.y - 1.262), max(.985 - p.y, .20 - p.z - .16 * ax * ax * 1.93));
      float side = max(max(.45 - ax, 1.015 - p.y), max(p.y - 1.225 , max(-.62 - p.z + (1.225 - p.y) * -.9, p.z - .80 + (p.y - .985) * 1.75)));
      gGlass = max(inside(wind), inside(side));
      float trimw = max(ln(wind, .008), ln(side, .006));
      float top = step(.80, p.y);
      gGap = max(ln(ax - .60 + (p.z - 1.) * .035, .0032) * step(1.02, p.z) * step(p.z, 2.245) * top,
             max(ln(p.z - 2.243 + .05 * ax * ax * 1.35, .0035) * step(ax, .60) * top, ln(p.z - 1.02 + .10 * ax * ax, .004) * step(ax, .60) * step(p.y, 1.02) * top));
      gGap = max(gGap, max(ln(p.z - .80, .0035), ln(p.z + .38, .0035)) * step(.6, ax) * step(.27, p.y) * step(p.y, .985));
      gGap = max(gGap, ln(p.y - .27, .0035) * step(.6, ax) * step(-.38, p.z) * step(p.z, .80));
      float hole = step(p.z, zfc(ax, p.y) - .03) * step(1.95, p.z) * step(ax, .775) * step(.58, p.y) * step(p.y, .765);
      hole = max(hole, step(p.z, zfc(ax, p.y) - .02) * step(1.95, p.z) * step(ax, .69) * step(.262, p.y) * step(p.y, .372));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.004), max(gGlass, max(gGap, hole)));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5), trimw * (1. - gGlass) * .8);
      float gDark = max(gGap, hole);`)
    .replace("#include <roughnessmap_fragment>", "float roughnessFactor = mix(roughness, .06, gGlass); roughnessFactor = mix(roughnessFactor, .95, gDark);")
    .replace("#include <metalnessmap_fragment>", "float metalnessFactor = mix(metalness, 0., max(gGlass, gDark)); metalnessFactor = mix(metalnessFactor, 1., trimw * (1. - gGlass) * .8);")
    .replace("#include <clearcoat_normal_fragment_begin>", "#include <clearcoat_normal_fragment_begin>")
    .replace("#include <opaque_fragment>", "outgoingLight *= 1. - gDark * .93;\n#include <opaque_fragment>")
    .replace("void main() {", `float zfc(float ax, float y) { return 2.30 - .05 * ax * ax * 1.352 - .05 * pow(clamp((ax - .6) / .28, 0., 1.), 2.) - .15 * pow(clamp((.84 - y) / .55, 0., 1.), 1.25); }
      void main() {`);
  };
  return m;
}

function dot(stops) {
  const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  stops.forEach(s => g.addColorStop(s[0], "rgba(255,255,255," + s[1] + ")")); x.fillStyle = g; x.fillRect(0, 0, 256, 256); return new T.CanvasTexture(c);
}
// adds light to whatever is behind the canvas (the page) without making it opaque
const GLOW = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor, toneMapped: false };

export async function makeCar(canvas, opt) {
  const buf = await fetch(opt.bin).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); });
  const R = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.setClearColor(0, 0);
  const S = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, .5, 60), env = studio(R), [gBody, gBump, gTrim, gMir] = geometry(buf);
  S.environment = env;
  const chrome = new T.MeshStandardMaterial({ color: 0x9a9ca3, metalness: 1, roughness: .12, envMapIntensity: .9 });
  const black = new T.MeshStandardMaterial({ color: 0x060607, metalness: .2, roughness: .6, envMapIntensity: .5 });
  const bars = new T.MeshStandardMaterial({ color: 0x23242a, metalness: .9, roughness: .3, envMapIntensity: .9 });
  const car = new T.Group(), shape = new T.Group(); car.add(shape); S.add(car);
  const put = (g, m, x, y, z, p = shape) => { const o = new T.Mesh(g, m); o.position.set(x || 0, y || 0, z || 0); p.add(o); return o; };
  const body = paint(env);
  [[gBody, body], [gBump, chrome], [gTrim, chrome], [gMir, chrome]].forEach(([g, m]) => put(g, m).scale.setScalar(2.6));
  // grille: back plate, slim bars
  put(new T.PlaneGeometry(1.62, .25), black, 0, .672, 2.045);
  for (let i = 0; i < 6; i++) put(new T.BoxGeometry(.80, .007, .03), bars, 0, .597 + i * .030, 2.17);
  for (let i = -4; i <= 4; i++) put(new T.BoxGeometry(.006, .17, .02), bars, i * .092, .672, 2.15);
  // four round lamps
  const ringM = new T.MeshBasicMaterial({ toneMapped: false }), coreM = new T.MeshBasicMaterial({ toneMapped: false }), glass = new T.MeshPhysicalMaterial({ color: 0x111114, metalness: 0, roughness: .03, transparent: true, opacity: .22, envMapIntensity: 1.6 });
  const bowl = new T.MeshStandardMaterial({ color: 0x55565c, metalness: 1, roughness: .22, side: 2, envMapIntensity: .5 });
  const soft = dot([[0, 1], [.12, .55], [.35, .16], [.7, .03], [1, 0]]), glow = [], lamps = [];
  [[-.70, .080], [-.505, .080], [.505, .080], [.70, .080]].forEach(([x, r]) => {
    const g = new T.Group(); g.position.set(x, .672, 2.175 - .06 * Math.abs(x)); shape.add(g); lamps.push(g);
    put(new T.TorusGeometry(r + .007, .0075, 12, 56), chrome, 0, 0, .008, g);
    put(new T.SphereGeometry(r * 1.25, 40, 16, 0, 6.2832, 0, .93), bowl, 0, 0, .02, g).rotation.x = -Math.PI / 2;
    put(new T.TorusGeometry(r * .80, .0062, 10, 56), ringM, 0, 0, .002, g);
    put(new T.CircleGeometry(r * .27, 32), coreM, 0, 0, -.012, g);
    const l = put(new T.SphereGeometry(r * 2, 40, 12, 0, 6.2832, 0, .52), glass, 0, 0, -.135, g); l.rotation.x = Math.PI / 2;
    const s = new T.Sprite(new T.SpriteMaterial({ map: soft, ...GLOW })); s.position.z = .06; s.scale.setScalar(.95); g.add(s); glow.push(s);
  });
  // wheels
  const tyre = new T.MeshStandardMaterial({ color: 0x030303, roughness: .9, envMapIntensity: .25 }), rim = new T.MeshStandardMaterial({ color: 0x2b2c31, metalness: 1, roughness: .28 });
  [1.40, -1.36].forEach(z => [-1, 1].forEach(s => {
    const w = new T.Group(); w.position.set(s * .765, .335, z); w.rotation.z = -s * Math.PI / 2; shape.add(w);
    const pr = [[.20, -.12], [.315, -.12], [.335, -.095], [.335, .095], [.315, .12], [.225, .122]].map(p => new T.Vector2(p[0], p[1]));
    put(new T.LatheGeometry(pr, 56), tyre, 0, 0, 0, w); put(new T.LatheGeometry([[.232, .118], [.222, .128], [.205, .105], [.19, .05], [.07, .035], [.055, .085], [0, .09]].map(p => new T.Vector2(p[0], p[1])), 48), rim, 0, 0, 0, w);
    for (let i = 0; i < 5; i++) { const b = put(new T.BoxGeometry(.052, .03, .15), rim, 0, .075, 0, w); b.position.applyAxisAngle(new T.Vector3(0, 1, 0), 0); const a = i * 1.2566; b.position.set(Math.sin(a) * .125, .078, Math.cos(a) * .125); b.rotation.y = a; }
  }));
  // wet floor: mirrored copy that fades with depth
  const mirror = shape.clone(true); mirror.scale.y = -1; car.add(mirror);
  mirror.traverse(o => { if (o.isSprite) o.visible = false; if (o.isMesh) { o.material = o.material.clone(); if (o.material.isMeshPhysicalMaterial && o.geometry === gBody) o.material.onBeforeCompile = body.onBeforeCompile; o.material.side = o.material.side === 2 ? 2 : T.FrontSide; } });
  const floor = new T.Mesh(new T.PlaneGeometry(14, 14), new T.ShaderMaterial({ transparent: true, uniforms: { c: { value: new T.Color() }, k: { value: 1 }, yaw: { value: 0 } },
    vertexShader: "varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",
    fragmentShader: `varying vec3 w; uniform vec3 c; uniform float k, yaw;
      void main(){ float s = sin(yaw), o = cos(yaw); vec2 q = vec2(w.x*o - w.z*s, w.x*s + w.z*o);
        float under = exp(-pow(max(abs(q.x)-.62,0.)/.26,2.) - pow(max(abs(q.y)-1.95,0.)/.30,2.));
        float l = 0.; for (int i=0;i<2;i++){ float x = i==0 ? -.6 : .6; vec2 d = vec2(q.x - x*(1.+.18*(q.y-2.3)), q.y-3.2); l += exp(-d.x*d.x/.16 - d.y*d.y/1.1); }
        float a = mix(.87, .985, under); vec3 col = c*l*k*.20*(1.-under);
        a *= smoothstep(6.4, 3.2, length(w.xz)); gl_FragColor = vec4(col + vec3(.012,.004,.004), a); }` }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = .001; floor.renderOrder = 2; S.add(floor);
  // red light from behind, a cold key from above, and the lamps' own light on the bumper
  const red = (x, k) => { const l = new T.DirectionalLight(0xff2412, k); l.position.set(x, 2.6, -5); S.add(l); }; red(-6, 5.5); red(6, 5.5);
  const key = new T.DirectionalLight(0xcdd8ff, .5); key.position.set(0, 8, 3); S.add(key);
  const spill = [-.6, .6].map(x => { const l = new T.PointLight(0xffffff, 1, 1.6, 2); l.position.set(x, .66, 2.62); shape.add(l); return l; });

  const beam = new T.Color(), white = new T.Color(1, 1, 1); let tint = .25, W = 0, H = 0, ratio = 0;
  const api = {
    color(css, t) { beam.set(css); tint = t; },
    size() {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || (w === W && h === H)) return; W = w; H = h;
      R.setPixelRatio(ratio || Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.75)); R.setSize(W, H, false); cam.aspect = W / H;
      // tall screens: the car fills the width and sits just above the middle; wide screens: bigger, lower
      cam.setViewOffset(W, H, 0, H * (W / H < 1 ? .045 : .035), W, H);
    },
    lighter() { ratio = 1; W = 0; api.size(); },   // for slow graphics chips
    draw(s) {
      api.size();
      const tall = cam.aspect < 1, d = Math.max(tall ? 0 : 7.3, 2.1 + 1.9 / ((tall ? .72 : .50) * .4251 * cam.aspect)) * (1 - s.scroll * .14);
      cam.position.set(0, .86 + s.pitch * .3, d); cam.lookAt(0, .60, 0);
      car.rotation.y = s.yaw; floor.material.uniforms.yaw.value = s.yaw; car.position.x = Math.sin(s.yaw) * -.8;
      const p = s.power * (1 + s.boost * .9);
      ringM.color.copy(white).lerp(beam, tint).multiplyScalar(Math.max(.03, 2.4 * p)); coreM.color.copy(white).lerp(beam, tint * .8).multiplyScalar(Math.max(.02, 2.0 * p));
      mirror.traverse(o => { if (o.isMesh && o.material.isMeshBasicMaterial) o.material.color.copy(ringM.color).multiplyScalar(.3); });
      glow.forEach((g, i) => { const f = Math.max(0, Math.cos(s.yaw)) ; g.material.color.copy(beam); g.material.opacity = Math.min(1, .52 * p * f); g.scale.setScalar(.8 + .35 * p); });
      spill.forEach(l => { l.color.copy(beam); l.intensity = .55 * p; });
      floor.material.uniforms.c.value.copy(beam); floor.material.uniforms.k.value = p;
      R.render(S, cam);
    }
  };
  api.size(); return api;
}
