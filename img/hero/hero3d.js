// Rev.Therapy hero: a real-time 3D muscle car (own design, geometry in car.bin). Used by home.js.
// makeCar(canvas, {bin}) -> {draw({yaw, pitch, power, boost, scroll}), color(css, tint), lighter()}
import * as T from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js";

function tex(w, h, fn, rx, ry) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; fn(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c); if (rx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); } t.anisotropy = 8; return t;
}

// Studio the paint reflects: a dark photo studio with soft-edged light boxes, red walls and a lit floor line.
function studio(r) {
  const s = new T.Scene(), soft = tex(128, 128, (x, w, h) => {
    const d = x.createImageData(w, h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const u = Math.min(i, w - 1 - i) / w, v = Math.min(j, h - 1 - j) / h, f = q => { q = Math.min(1, q / .2); return q * q * (3 - 2 * q); }, k = (j * w + i) * 4;
      d.data[k] = d.data[k + 1] = d.data[k + 2] = 255; d.data[k + 3] = 255 * f(u) * f(v);
    }
    x.putImageData(d, 0, 0);
  });
  const add = (w, h, x, y, z, c, k) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), alphaMap: soft, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: 2 }));
    m.position.set(x, y, z); m.lookAt(0, .6, 0); s.add(m);
  };
  s.add(new T.Mesh(new T.SphereGeometry(30, 32, 24), new T.ShaderMaterial({ side: 1, vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: "varying vec3 d; void main(){ float back = smoothstep(.3, -.9, d.z); vec3 c = mix(vec3(.010,.009,.013), vec3(.075,.006,.004), back * exp(-pow(max(d.y,0.) / .42, 2.))); c += vec3(.05,.045,.05) * exp(-pow((d.y - .02) / .05, 2.)) * smoothstep(-.4, .6, d.z); if (d.y < 0.) c *= .25; gl_FragColor = vec4(c, 1.); }" })));
  add(3.0, 13, -3.9, 7.4, 1.5, "#e8ecff", 2.9); add(3.0, 13, 3.9, 7.4, 1.5, "#e8ecff", 2.9);    // two long overhead boxes
  add(11, 1.5, 0, 6.2, 8.5, "#ffffff", 1.7);                                                    // one across the front
  add(5, 6, -10, 2.6, -3.5, "#ff2a18", .10); add(5, 6, 10, 2.6, -3.5, "#ff2a18", .10);
  add(9, .32, -9, 2.5, -4, "#ff3a22", 4); add(9, .32, 9, 2.5, -4, "#ff3a22", 4);          // narrow red strips: the crisp lines down the flanks
  add(20, .40, 0, 2.45, -9, "#ffe6e0", 3.2); add(22, .5, 0, 1.0, -9.5, "#ff2a18", .5);          // strip behind the car: draws the shine along hood, fenders and roof
  add(7, 5, 0, 9, 4.5, "#cdd6ff", .30);
  add(12, .5, 0, 1.5, 11, "#cfd6ff", 1.6);                                                     // low strip that shapes the nose          // red walls, behind
  add(2.4, 5, -10, 2.2, 6, "#ffd9d0", .55); add(2.4, 5, 10, 2.2, 6, "#ffd9d0", .55);
  const g = new T.PMREMGenerator(r), t = g.fromScene(s, .006).texture; g.dispose(); return t;
}

function geometry(buf) {
  const h = new DataView(buf), n = h.getUint32(0, true), out = []; let o = 4 + n * 8;
  for (let i = 0; i < n; i++) {
    const v = h.getUint32(4 + i * 8, true), t = h.getUint32(8 + i * 8, true), g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(new Int16Array(buf, o, v * 4), 4, true)); o += v * 8;
    const ib = new T.InterleavedBuffer(new Int8Array(buf, o, v * 4), 4); o += v * 4;
    g.setAttribute("normal", new T.InterleavedBufferAttribute(ib, 3, 0, true)); g.setAttribute("aLight", new T.InterleavedBufferAttribute(ib, 1, 3, true));   // aLight = baked soft shadow
    g.setIndex(new T.BufferAttribute(new Uint16Array(buf, o, t), 1)); o += t * 2 + (t % 2) * 2;
    g.boundingSphere = new T.Sphere(new T.Vector3(), 2); out.push(g);
  }
  return out;
}

const HEAD = `varying vec3 vP; varying float vL;
  float ln(float d, float w) { float f = fwidth(d) + 1e-5; return 1. - smoothstep(w - f, w + f, abs(d)); }
  float inside(float d) { float f = fwidth(d) + 1e-5; return 1. - smoothstep(-f, f, d); }
  float h3(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float halfw(float y) { return .775 - .235 * pow(clamp((y - .95) / .36, 0., 1.), 1.05); }
  float glassD(vec3 p) { float ax = abs(p.x);
    float wind = max(max(ax - halfw(p.y) + .066, p.y - 1.258), max(max(.985 - p.y, p.z - 1.09), .20 - p.z - .309 * ax * ax));
    float rear = max(max(ax - halfw(p.y) + .12, p.y - 1.205), max(1.045 - p.y, p.z + .55));
    float side = max(max(.45 - ax, 1.018 - p.y), max(p.y - 1.222, max(-.62 - p.z - (1.225 - p.y) * .9, p.z - .80 + (p.y - .985) * 1.75)));
    return min(wind, min(rear, side)); }`;
// what the headlights throw back at the car from the wet floor: on the nose (front) and along the flanks (side)
const FRONT = { value: new T.Color(0, 0, 0) }, SIDE = { value: new T.Color(0, 0, 0) };
const WASH = `{ vec3 V = normalize(vViewPosition), rw = inverseTransformDirection(reflect(-V, normal), viewMatrix); float fr = .06 + .94 * pow(1. - clamp(dot(normal, V), 0., 1.), 4.);
  float down = smoothstep(.02, -.16, rw.y); vec2 q = vP.xz + rw.xz * (vP.y / max(-rw.y, .05)), a = vec2(abs(q.x) - .62, q.y - 3.05);   // where the reflected ray lands on the floor
  float pool = down * exp(-a.x * a.x / .22 - a.y * a.y / .75) * smoothstep(.7, 2.0, vP.z), wash = down * exp(-dot(a, a) / 5.) * smoothstep(.7, 2.0, vP.z);
  outgoingLight += (uFront * (pool * .85 + wash * .10) * (.55 + 2. * fr) + uSide * smoothstep(.30, -.10, rw.y) * smoothstep(-.3, -.02, rw.y) * smoothstep(.15, .75, abs(rw.x)) * (.10 + fr)) * (.35 + .65 * vL); }`;
// shared hook: position + baked shadow in every car material, extra code per material
function hook(m, o) {
  m.onBeforeCompile = s => {
    s.uniforms.uFront = FRONT; s.uniforms.uSide = SIDE;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float aLight; varying vec3 vP; varying float vL;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvP = position * 2.6; vL = aLight;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 uFront, uSide;\n" + HEAD).replace("#include <opaque_fragment>", "outgoingLight *= mix(" + (o.min || ".12") + ", 1., vL * vL);\n" + WASH + "\n" + (o.end || "") + "\n#include <opaque_fragment>");
    for (const k in o.at || {}) s.fragmentShader = s.fragmentShader.replace("#include <" + k + ">", o.at[k]);
  };
  m.customProgramCacheKey = () => o.key; return m;
}

// Black paint with fine metal flake. Panel gaps are drawn from the position so they stay razor sharp; window areas are cut out.
const paint = () => hook(new T.MeshPhysicalMaterial({ color: 0x050506, metalness: 0, roughness: .55, specularIntensity: .35, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 1, side: 2 }), {
  key: "paint", min: ".07",
  at: {
    map_fragment: `
      vec3 p = vP; float ax = abs(p.x); if (glassD(p) < 0.) discard;
      float top = step(.80, p.y);
      float hood = max(ln(ax - .60 + (p.z - 1.) * .035, .0030) * step(1.02, p.z) * step(p.z, 2.225),
                   max(ln(p.z - 2.223 + .075 * ax * ax, .0032) * step(ax, .56), ln(p.z - 1.02 + .10 * ax * ax, .0036) * step(ax, .60) * step(p.y, 1.02))) * top;
      float door = max(ln(p.z - .80, .0032), ln(p.z + .38, .0032)) * step(.6, ax) * step(.27, p.y) * step(p.y, 1.0);
      door = max(door, ln(p.y - .27, .0032) * step(.6, ax) * step(-.38, p.z) * step(p.z, .80));
      float gap = max(hood, door), cave = step(p.z, 2.13) * step(1.90, p.z) * step(ax, .775) * step(.575, p.y) * step(p.y, .773);
      float gd = glassD(p), mw = min(1., step(.95, p.y) * inside(max(gd - .021, .004 - gd))) * (gl_FrontFacing ? 1. : 0.), rubber = ln(gd - .002, .0025) * step(.95, p.y), dark = max(max(gap, cave), max(rubber, gl_FrontFacing ? 0. : 1.));
      diffuseColor.rgb *= 1. + .25 * (h3(floor(p * 900.)) - .5);
      diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(.006), dark), vec3(.72,.73,.76), mw);`,
    roughnessmap_fragment: "float roughnessFactor = mix(roughness + .05 * (h3(floor(p * 900.) + 7.) - .5), .9, dark); roughnessFactor = mix(roughnessFactor, .10, mw);",
    metalnessmap_fragment: "float metalnessFactor = mix(metalness * (1. - dark), 1., mw);",
    normal_fragment_maps: "#include <normal_fragment_maps>\n{ vec3 gx = dFdx(-vViewPosition), gy = dFdy(-vViewPosition); float dx = dFdx(gd), dy = dFdy(gd); vec3 r1 = cross(gy, normal), r2 = cross(normal, gx); float dt = dot(gx, r1); vec3 gr = (dx * r1 + dy * r2) / (abs(dt) + 1e-9) * sign(dt); normal = normalize(normal + mw * gr * (gd - .0125) * 95.); }"
  },
  end: "outgoingLight *= 1. - dark * .9;"
});

function dot(stops) { return tex(256, 256, x => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); stops.forEach(s => g.addColorStop(s[0], "rgba(255,255,255," + s[1] + ")")); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }); }
// adds light to whatever is behind the canvas (the page) without making it opaque
const GLOW = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor, toneMapped: false };

export async function makeCar(canvas, opt) {
  const buf = await fetch(opt.bin).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); });
  const R = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; R.setClearColor(0, 0);
  const S = new T.Scene(), cam = new T.PerspectiveCamera(19, 1, .5, 60), env = studio(R), [gBody, gBump, gTrim, gMir] = geometry(buf);
  S.environment = env;
  const std = o => new T.MeshStandardMaterial(o), chrome = std({ color: 0xc9ccd2, metalness: 1, roughness: .07 }), chromeS = hook(std({ color: 0xc9ccd2, metalness: 1, roughness: .06 }), { key: "chrome", min: ".30" });
  const bright = hook(std({ color: 0xa9acb3, metalness: 1, roughness: .2 }), { key: "bright", min: ".45" });
  const black = std({ color: 0x040405, metalness: 0, roughness: .8, envMapIntensity: .35 }), bars = std({ color: 0x2b2d33, metalness: .85, roughness: .34 });
  const car = new T.Group(), shape = new T.Group(); car.add(shape); S.add(car);
  const put = (g, m, x, y, z, p = shape) => { const o = new T.Mesh(g, m); o.position.set(x || 0, y || 0, z || 0); p.add(o); return o; };
  [[gBody, paint()], [gBump, chromeS], [gTrim, bright], [gMir, chromeS]].forEach(([g, m]) => put(g, m).scale.setScalar(2.6));

  // window glass: the same surface again, only where the paint was cut out
  const glass = hook(new T.MeshPhysicalMaterial({ color: 0x020303, metalness: 0, roughness: .02, transparent: true, opacity: .42, envMapIntensity: 1.5, depthWrite: false }), {
    key: "glass", min: ".8", at: { map_fragment: "if (glassD(vP) > 0.) discard;" }, end: "float rim_ = pow(1. - abs(dot(normalize(vViewPosition), normal)), 3.); diffuseColor.a = clamp(.40 + max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)) * .9 + rim_ * .4, 0., 1.);"
  });
  const gl = put(gBody, glass); gl.scale.setScalar(2.6); gl.renderOrder = 3;
  // interior: dash, wheel, seats, mirror
  const vinyl = std({ color: 0x0c0a0a, roughness: .55, metalness: 0, envMapIntensity: .8 });
  const pad = (w, h, d, x, y, z, rx) => { const g = new T.BoxGeometry(w, h, d, 6, 6, 3), a = g.attributes.position, v = new T.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const u = v.x / w * 2, t = v.y / h * 2; v.z *= 1 - .45 * Math.max(u * u * u * u, t * t * t * t); v.x *= 1 - .10 * t * t * (t > 0 ? 1 : .2); a.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); const m = put(g, vinyl, x, y, z); m.rotation.x = rx || 0; return m; };
  put(new T.BoxGeometry(1.36, .12, .34), vinyl, 0, .935, .70); put(new T.CylinderGeometry(.05, .05, 1.34, 20), vinyl, 0, .985, .56).rotation.z = Math.PI / 2;
  [-.34, .34].forEach(x => { pad(.50, .62, .16, x, .86, -.18, -.22); pad(.50, .20, .55, x, .60, .08); }); pad(1.1, .5, .16, 0, .80, -.85, -.3);
  const wheel = new T.Group(); wheel.position.set(.34, .98, .40); wheel.rotation.x = -.42; shape.add(wheel);
  put(new T.TorusGeometry(.185, .011, 12, 48), vinyl, 0, 0, 0, wheel); [0, 2.094, 4.188].forEach(a => { const b = put(new T.BoxGeometry(.018, .18, .008), chrome, Math.sin(a) * .09, -Math.cos(a) * .09, 0, wheel); b.rotation.z = a; });
  const rv = put(new T.BoxGeometry(.21, .048, .02), black, 0, 1.205, .30); rv.rotation.x = .1; put(new T.BoxGeometry(.19, .036, .004), chrome, 0, 1.205, .288).rotation.x = .1;
  // wipers
  [[-.38, .30], [.12, .30]].forEach(([x, a]) => { const w = new T.Group(); w.position.set(x, .985, .985); w.rotation.set(-.98, 0, 0); shape.add(w); const b = put(new T.BoxGeometry(.40, .007, .007), black, .19, .035, .012, w); b.rotation.z = .10; put(new T.BoxGeometry(.24, .005, .006), chrome, .10, .018, .018, w).rotation.z = .13; });

  // grille: fine crate of bars, set back in the dark
  put(new T.PlaneGeometry(1.60, .24), black, 0, .674, 2.03);
  const bar = (n, g, f) => { const m = new T.InstancedMesh(g, bars, n), q = new T.Object3D(); for (let i = 0; i < n; i++) { f(q, i); q.updateMatrix(); m.setMatrixAt(i, q.matrix); } shape.add(m); };
  bar(9, new T.BoxGeometry(.81, .0045, .035), (q, i) => q.position.set(0, .582 + i * .023, 2.150)); bar(33, new T.BoxGeometry(.0035, .20, .025), (q, i) => q.position.set((i - 16) * .025, .674, 2.140));

  // four round sealed-beam lamps: chrome ring, bowl, moulded glass that glows from the bulb outwards
  const soft = dot([[0, 1], [.10, .50], [.30, .15], [.65, .03], [1, 0]]), glow = [];
  const lens = new T.ShaderMaterial({ uniforms: { c: { value: new T.Color() }, k: { value: 1 }, e: { value: 1 } }, vertexShader: "varying vec2 q; varying vec3 n, w; void main(){ q = position.xz; n = normalMatrix * normal; vec4 m = modelViewMatrix * vec4(position,1.); w = -m.xyz; gl_Position = projectionMatrix * m; }",
    fragmentShader: `varying vec2 q; varying vec3 n, w; uniform vec3 c; uniform float k, e;
      void main(){ vec2 u = q / .080; float r = length(u); vec3 N = normalize(n), V = normalize(w); float f = pow(1. - max(dot(N, V), 0.), 3.);
        float rib = .5 + .5 * cos(u.x * 40.), row = .5 + .5 * cos(u.y * 13. + .6), cell = mix(.38, 1., rib) * mix(.62, 1., row);
        vec2 o = u - V.xy * .55; float bulb = exp(-dot(o, o) * 13.), body = exp(-dot(o, o) * 1.7), edge = smoothstep(1., .90, r);
        vec3 hot = mix(c, vec3(1.), clamp(bulb * 1.3 + .12, 0., 1.));
        vec3 lit = hot * k * (body * cell * 1.25 + bulb * mix(.6, 1., cell) * 2.4) * edge + c * k * smoothstep(.80, .93, r) * edge * .5;
        vec3 off = vec3(.10,.105,.12) * mix(.35, 1., rib * row) + vec3(.55,.57,.62) * (f + smoothstep(.93, 1., dot(N, normalize(vec3(.15, .75, .65)))) * .8);
        gl_FragColor = vec4(lit + off * e, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const bowl = std({ color: 0x8a8c93, metalness: 1, roughness: .25, side: 2, envMapIntensity: .7 });
  [-.70, -.505, .505, .70].forEach(x => {
    const g = new T.Group(); g.position.set(x, .674, 2.168 - .07 * Math.abs(x)); shape.add(g);
    put(new T.LatheGeometry([[.079, -.05], [.081, .006], [.084, .014], [.090, .017], [.096, .012], [.099, -.002], [.099, -.05]].map(p => new T.Vector2(p[0], p[1])), 64), chrome, 0, 0, 0, g).rotation.x = Math.PI / 2;
    put(new T.LatheGeometry([[.094, -.02], [.118, -.032], [.122, -.08]].map(p => new T.Vector2(p[0], p[1])), 48), bars, 0, 0, 0, g).rotation.x = Math.PI / 2;
    const l = put(new T.SphereGeometry(.17, 48, 14, 0, 6.2832, 0, .492), lens, 0, 0, -.147, g); l.rotation.x = Math.PI / 2;
    [[0, 1], [2.1, 1], [4.2, 1]].forEach(([a]) => put(new T.SphereGeometry(.004, 8, 6), chrome, Math.cos(a) * .1, Math.sin(a) * .1, -.018, g));
    const s = new T.Sprite(new T.SpriteMaterial({ map: soft, ...GLOW })); s.position.z = .08; g.add(s); s.renderOrder = 5; glow.push(s);
  });
  // small amber parking lamps low in the nose
  const amber = new T.MeshPhysicalMaterial({ color: 0x2c1005, roughness: .3, clearcoat: 1, emissive: 0xff5a00, emissiveIntensity: .03 });
  [-.62, .62].forEach(x => { const m = put(new T.SphereGeometry(.075, 28, 10, 0, 6.2832, 0, .47), amber, x, .388, 1.972); m.rotation.x = Math.PI / 2 + .25; });

  // wheels: tread, ribbed sidewall, deep five-spoke rim with lug nuts
  const V2 = a => a.map(p => new T.Vector2(p[0], p[1]));
  const treadT = tex(128, 256, (x, w, h) => { x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.fillStyle = "#000"; [.17, .36, .62, .81].forEach(u => x.fillRect(0, u * h, w, h * .028)); x.lineWidth = 7; x.strokeStyle = "#000"; [[0, .17], [.2, .36], [.39, .62], [.65, .81], [.84, 1]].forEach(([a, b], i) => { x.beginPath(); x.moveTo(i % 2 ? 24 : 88, a * h); x.lineTo(i % 2 ? 70 : 44, b * h); x.stroke(); }); }, 64, 1);
  const wallT = tex(512, 128, (x, w, h) => { x.fillStyle = "#888"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; [.12, .20, .78, .86].forEach(v => x.fillRect(0, v * h, w, 3)); x.fillStyle = "#ddd"; for (let i = 0; i < 128; i++) x.fillRect(i * 4, h * .90, 2, h * .1); }, 6, 1);
  const tread = std({ color: 0x0d0d0e, roughness: .88, bumpMap: treadT, bumpScale: 9, envMapIntensity: .65 }), wall = std({ color: 0x0a0a0b, roughness: .72, bumpMap: wallT, bumpScale: 2.5, envMapIntensity: .65 });
  const rimM = std({ color: 0xb9bcc3, metalness: 1, roughness: .13, side: 2 }), spokeM = std({ color: 0x8d9098, metalness: 1, roughness: .22 });
  const sp = new T.Shape(); sp.moveTo(-.022, .05); sp.lineTo(-.030, .10); sp.quadraticCurveTo(-.030, .15, -.052, .192); sp.lineTo(.052, .192); sp.quadraticCurveTo(.030, .15, .030, .10); sp.lineTo(.022, .05);
  const spoke = new T.ExtrudeGeometry(sp, { depth: .018, bevelEnabled: true, bevelThickness: .007, bevelSize: .006, bevelSegments: 3, curveSegments: 10 });
  [1.40, -1.36].forEach(z => [-1, 1].forEach(s => {
    const w = new T.Group(); w.position.set(s * .762, .335, z); w.rotation.z = -s * Math.PI / 2; shape.add(w);
    put(new T.LatheGeometry(V2([[.322, -.112], [.333, -.095], [.336, -.05], [.337, 0], [.336, .05], [.333, .095], [.322, .112]]), 96), tread, 0, 0, 0, w);
    put(new T.LatheGeometry(V2([[.322, .112], [.312, .124], [.285, .133], [.255, .130], [.225, .118], [.214, .108]]), 96), wall, 0, 0, 0, w); put(new T.LatheGeometry(V2([[0, -.114], [.322, -.112]]), 48), black, 0, 0, 0, w);
    put(new T.LatheGeometry(V2([[.217, .112], [.215, .122], [.208, .122], [.203, .108], [.196, .02], [.190, -.06]]), 72), rimM, 0, 0, 0, w); put(new T.CylinderGeometry(.19, .19, .01, 40), black, 0, -.05, 0, w);
    const f = new T.Group(); f.rotation.x = -Math.PI / 2; f.position.y = .028; w.add(f);
    for (let i = 0; i < 5; i++) { const a = i * 1.2566 + .3, b = new T.Mesh(spoke, spokeM); b.rotation.z = a; f.add(b); const n = put(new T.CylinderGeometry(.009, .010, .022, 6), chrome, Math.cos(a) * .062, .062, Math.sin(a) * .062, w); n.rotation.y = a; }
    put(new T.LatheGeometry(V2([[0, .098], [.022, .096], [.032, .088], [.036, .060], [.075, .052], [.080, .03]]), 40), spokeM, 0, 0, 0, w);
  }));
  put(new T.BoxGeometry(1.25, .05, 3.4), black, 0, .21, -.1);

  // wet floor: a mirrored copy under a dark sheet
  const mirror = shape.clone(true); mirror.scale.y = -1; car.add(mirror); mirror.traverse(o => { if (o.isSprite || o.material === glass) o.visible = false; });
  const floor = new T.Mesh(new T.PlaneGeometry(16, 16), new T.ShaderMaterial({ transparent: true, uniforms: { c: { value: new T.Color() }, k: { value: 1 }, yaw: { value: 0 }, uf: { value: 1 } },
    vertexShader: "varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",
    fragmentShader: `varying vec3 w; uniform vec3 c; uniform float k, yaw, uf;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ float s = sin(yaw), o = cos(yaw); vec2 q = vec2(w.x*o - w.z*s, w.x*s + w.z*o);
        float under = exp(-pow(max(abs(q.x)-.66,0.)/.20,2.) - pow(max(abs(q.y+.05)-1.75,0.)/.26,2.));
        float l = 0.; for (int i=0;i<2;i++){ float x = i==0 ? -.6 : .6; vec2 d = vec2(q.x - x*(1.+.18*(q.y-2.3)), q.y-3.3); l += exp(-d.x*d.x/.18 - d.y*d.y/1.0); }
        float wet = n(w.xz*2.2)*.6 + n(w.xz*7.)*.3 + n(w.xz*90.)*.1;
        float a = mix(mix(.86,.96,wet), .992, under); vec3 col = (c*l*k*.26 + c*k*max(0., uf - 1.)*.05*exp(-dot(q,q)/9.) + vec3(.030,.010,.009)) * (.55 + .7*wet) * (1.-under*.95);
        a *= smoothstep(6.8, 3.0, length(w.xz)); gl_FragColor = vec4(col, a); }` }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = .001; floor.renderOrder = 2; S.add(floor);

  const red = (x, k) => { const l = new T.DirectionalLight(0xff2412, k); l.position.set(x, 2.8, -5); S.add(l); }; red(-6, .7); red(6, .7);
  const key = new T.DirectionalLight(0xdfe4ff, .9); key.position.set(-2, 7, 4); S.add(key);
  const spill = [-.6, .6].map(x => { const l = new T.PointLight(0xffffff, 1, 1.5, 2); l.position.set(x, .66, 2.55); shape.add(l); return l; });

  const ZOOM = 1.10;   // size of the car on the page: 1 = first version
  // one headlight look = colours + strengths; light() glides from what is on screen now to the new one
  const look = o => ({ glow: new T.Color(o.color), lens: new T.Color(1, 1, 1).lerp(new T.Color(o.lens || o.color), o.tint), n: [o.power, o.front, o.side, o.floor] });
  const mix = (a, b, u) => ({ glow: a.glow.clone().lerp(b.glow, u), lens: a.lens.clone().lerp(b.lens, u), n: a.n.map((v, i) => v + (b.n[i] - v) * u) });
  let A = null, B = null, t0 = 0, ms = 0; const now = () => { const u = ms ? Math.min(1, (performance.now() - t0) / ms) : 1; return u < 1 ? mix(A, B, u * u * (3 - 2 * u)) : B; };
  let W = 0, H = 0, ratio = 0;
  const dist = () => { const tall = cam.aspect < 1; return Math.max(tall ? 0 : 8.8, 2.1 + 1.9 / ((tall ? .80 : .50) * .3347 * cam.aspect)); };
  const api = {
    light(o, time) { A = B ? now() : look(o); B = look(o); t0 = performance.now(); ms = time || 0; },
    size() {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || (w === W && h === H)) return; W = w; H = h;
      R.setPixelRatio(ratio || Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.75)); R.setSize(W, H, false); cam.aspect = W / H; cam.zoom = ZOOM;
      const d = dist(), roof = Math.tan(Math.atan(.53 / (d - .2)) + Math.atan(.12 / d)) / Math.tan(cam.fov * Math.PI / 360);   // height of the roof line, -1..1
      cam.setViewOffset(W, H, 0, H * (.045 - (ZOOM - 1) * roof / 2), W, H);   // the car sits a little above the middle; the roof line stays put whatever the ZOOM, so it covers the big word the same way
    },
    lighter() { ratio = 1; W = 0; api.size(); },   // for slow graphics chips
    draw(s) {
      api.size();
      const d = dist() * (1 - s.scroll * .14);
      cam.position.set(0, .74 + s.pitch * .22, d); cam.lookAt(0, .62, 0);
      car.rotation.y = s.yaw; floor.material.uniforms.yaw.value = s.yaw; car.position.x = Math.sin(s.yaw) * -.8;
      const L = now(), p = s.power * (1 + s.boost * .8), beam = L.glow, n = L.n;
      lens.uniforms.c.value.copy(L.lens); lens.uniforms.k.value = .46 * p * n[0];
      FRONT.value.copy(beam).multiplyScalar(n[1] * p); SIDE.value.copy(beam).multiplyScalar(n[2] * p);
      glow.forEach(g => { g.material.color.copy(beam); g.material.opacity = Math.min(1, .46 * p); g.scale.setScalar(.70 + .35 * p); });
      spill.forEach(l => { l.color.copy(beam); l.intensity = .42 * p; });
      floor.material.uniforms.c.value.copy(beam); floor.material.uniforms.k.value = p * n[3]; floor.material.uniforms.uf.value = n[3];
      R.render(S, cam);
    }
  };
  api.size(); return api;
}
