/* =====================================================================
   Rev.Therapy — homepage engine
   Paste this in ONE Systeme.io Raw HTML block:

   <div id="rt-home"></div>
   <script src="https://oanthony21.github.io/revtherapy-assets/products.js"></script>
   <script src="https://oanthony21.github.io/revtherapy-assets/home.js"></script>

   To update the homepage, edit only the RT_HOME block below.
   ===================================================================== */

var RT_HOME = {

  // Where the wallpaper files live (this repo, on GitHub Pages)
  assets: "https://oanthony21.github.io/revtherapy-assets/",

  // Systeme.io opt-in page that gives the wallpaper after an email.
  // Leave "" and the buttons download the wallpaper directly (no email).
  optinUrl: "",

  socials: {
    facebook:  "https://www.facebook.com/rev.therapy",
    instagram: "https://www.instagram.com/rev.therapy",
    tiktok:    "https://www.tiktok.com/@rev.therapy"
  },

  // ---------- SOUND BATTLE (hero) ----------
  battle: {
    number: 1,
    a: { name: "Ferrari 812 Superfast",  spec: "6.5L V12 · 800 CV" },
    b: { name: "Lamborghini Aventador",  spec: "6.5L V12 · 700 CV" },
    video: ""   // Facebook link of the battle video (button "Watch & vote in the comments")
  },

  // ---------- LATEST VIDEOS ----------
  // Paste Facebook video/reel links, newest first. 3 or 6 look best.
  videos: [
    // { title: "Ferrari 812 vs Aventador", url: "https://www.facebook.com/reel/1234567890" },
  ],

  // ---------- WALLPAPERS ----------
  // file = name in the /wallpapers folder (without .png). First one = wallpaper of the week.
  wallpapers: [
    { file: "redline",    name: "Redline" },
    { file: "no-lift",    name: "No Lift" },
    { file: "sixth-gear", name: "Sixth Gear" },
    { file: "apex",       name: "Hit The Apex" }
  ],

  // ---------- CAR FACTS ----------
  facts: [
    { title: "812 isn't random", text: "Ferrari's 812 Superfast is named after its output: 800 CV from a 12-cylinder engine." },
    { title: "The middle seat", text: "The McLaren F1 puts the driver in the centre, with a passenger seat on each side, set slightly back." },
    { title: "Rotary wins Le Mans", text: "In 1991 the Mazda 787B became the only rotary-engined car ever to win the 24 Hours of Le Mans." },
    { title: "The name tells you", text: "Lamborghini's LP 700-4 code means: engine mounted lengthwise behind the driver, 700 CV, 4-wheel drive." },
    { title: "Best-seller of all time", text: "The Toyota Corolla is the best-selling car nameplate in history, with more than 50 million built." },
    { title: "Upside down, in theory", text: "At high speed an F1 car makes more downforce than it weighs — enough, on paper, to drive on a ceiling." }
  ],

  // ---------- ARTICLES ----------
  articles: [
    { title: "The car emergency kit you'll actually use", tag: "Emergency", url: "https://www.revtherapy.co/blog/car-emergency-kit",
      img: "https://m.media-amazon.com/images/I/91XD8iKU+dL._AC_SL1500_.jpg" },
    { title: "NOCO GB40: the jump starter that lives in your glovebox", tag: "Emergency", url: "https://www.revtherapy.co/blog/noco-boost",
      img: "https://m.media-amazon.com/images/I/91PF8cxu2ML._AC_SL1500_.jpg" },
    { title: "Meguiar's Hybrid Ceramic Wax: worth it?", tag: "Detailing", url: "https://www.revtherapy.co/blog/meguiar-hybrid-ceramic-wax-review",
      img: "https://m.media-amazon.com/images/I/81vFQ6edbOL._AC_SX679_.jpg" },
    { title: "The cheapest car detailing hack", tag: "Detailing", url: "https://www.revtherapy.co/blog/cheapest-car-detailing-hack",
      img: "https://m.media-amazon.com/images/I/71R0gev+0zL._AC_SL1500_.jpg" },
    { title: "Read your own engine codes with the ANCEL AD410", tag: "Diagnostics", url: "https://www.revtherapy.co/blog/ancel-obd2-scanner",
      img: "https://m.media-amazon.com/images/I/81S0XgJq1iL._AC_SL1500_.jpg" },
    { title: "Wireless CarPlay in 2 minutes", tag: "Tech", url: "https://www.revtherapy.co/blog/wireless-carplay",
      img: "https://m.media-amazon.com/images/I/61QCvBu+VcL._AC_SL1202_.jpg" }
  ],
  blogUrl: "https://www.revtherapy.co/blog",

  // ---------- GEAR STRIP ----------
  // Exact names from products.js. Hidden if products.js doesn't load.
  gear: [
    "NOCO Boost Plus GB40 Jump Starter",
    "Meguiar's Hybrid Ceramic Wax",
    "Carlinkit Wireless CarPlay Adapter",
    "AstroAI Digital Tire Pressure Gauge"
  ]
};

/* ===================== ENGINE — no need to edit below ===================== */
(function () {
  var C = RT_HOME;
  var RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function wpUrl(w) { return C.optinUrl || (C.assets + "wallpapers/" + w.file + ".png"); }
  function wpThumb(w) { return C.assets + "wallpapers/" + w.file + "-thumb.jpg"; }

  var CSS = "@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;700&family=Bebas+Neue&display=swap');" + [
    "#rt-home{--r:#E03E2D;--k:#0d0d0d;--w:#fff;--m:rgba(255,255,255,.62);--l:rgba(255,255,255,.1);background:var(--k);color:var(--w);font-family:Barlow,system-ui,sans-serif;font-size:17px;line-height:1.55;overflow-x:hidden;position:relative;-webkit-font-smoothing:antialiased}",
    "#rt-home *{box-sizing:border-box}#rt-home a{color:inherit;text-decoration:none}#rt-home img{display:block;max-width:100%}",
    ".rt-wrap{max-width:1180px;margin:0 auto;padding:0 24px}",
    ".rt-h{font-family:'Bebas Neue',Impact,sans-serif;font-weight:400;letter-spacing:.02em;line-height:.95;margin:0}",
    ".rt-kicker{font-weight:700;font-size:13px;letter-spacing:.22em;text-transform:uppercase;color:var(--r);display:flex;align-items:center;gap:10px;margin-bottom:14px}",
    ".rt-kicker:before{content:'';width:28px;height:2px;background:var(--r)}",
    ".rt-sec{padding:96px 0;position:relative}.rt-sec+.rt-sec{border-top:1px solid var(--l)}",
    ".rt-sechead{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;margin-bottom:40px;flex-wrap:wrap}",
    ".rt-sechead .rt-h{font-size:clamp(44px,6vw,76px)}",
    ".rt-link{font-weight:700;font-size:14px;letter-spacing:.14em;text-transform:uppercase;border-bottom:2px solid var(--r);padding-bottom:4px;transition:color .25s}.rt-link:hover{color:var(--r)}",
    ".rt-btn{display:inline-flex;align-items:center;gap:10px;font-weight:700;font-size:14px;letter-spacing:.14em;text-transform:uppercase;padding:15px 26px;border:2px solid var(--r);background:var(--r);color:var(--w);cursor:pointer;font-family:inherit;transition:transform .25s,background .25s,box-shadow .25s;clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%)}",
    ".rt-btn:hover{transform:translateY(-2px);box-shadow:0 10px 30px -8px rgba(224,62,45,.7)}",
    ".rt-btn.rt-ghost{background:transparent}.rt-btn.rt-ghost:hover{background:var(--r)}",
    /* progress + nav */
    ".rt-prog{position:fixed;top:0;left:0;height:3px;width:100%;background:var(--r);transform-origin:0 50%;transform:scaleX(0);z-index:100}",
    ".rt-nav{position:sticky;top:0;z-index:50;background:rgba(13,13,13,.82);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--l)}",
    ".rt-nav .rt-wrap{display:flex;align-items:center;justify-content:space-between;height:64px;gap:16px}",
    ".rt-logo{font-family:'Bebas Neue',Impact,sans-serif;font-size:30px;letter-spacing:.04em}.rt-logo b{color:var(--r);font-weight:400}",
    ".rt-menu{display:flex;gap:28px;font-weight:700;font-size:13px;letter-spacing:.16em;text-transform:uppercase}",
    ".rt-menu a{position:relative;padding:6px 0}.rt-menu a:after{content:'';position:absolute;left:0;bottom:0;height:2px;width:100%;background:var(--r);transform:scaleX(0);transform-origin:right;transition:transform .3s}",
    ".rt-menu a:hover:after{transform:scaleX(1);transform-origin:left}",
    ".rt-nav .rt-btn{padding:10px 18px;font-size:12px}",
    /* hero */
    ".rt-hero{position:relative;min-height:calc(100vh - 64px);min-height:min(900px,calc(100vh - 64px));display:flex;align-items:center;overflow:hidden;padding:70px 0}",
    ".rt-lines{position:absolute;inset:-20%;transform:rotate(-24deg);pointer-events:none;opacity:.9}",
    ".rt-lines i{position:absolute;height:2px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent);animation:rt-zoom linear infinite}",
    ".rt-lines i.rt-red{background:linear-gradient(90deg,transparent,var(--r),transparent)}",
    "@keyframes rt-zoom{from{transform:translateX(-60vw)}to{transform:translateX(160vw)}}",
    ".rt-glow{position:absolute;width:70vw;height:70vw;max-width:900px;max-height:900px;border-radius:50%;background:radial-gradient(circle,rgba(224,62,45,.28),transparent 62%);left:50%;top:50%;transform:translate(-50%,-50%);animation:rt-breathe 6s ease-in-out infinite}",
    "@keyframes rt-breathe{50%{opacity:.55;transform:translate(-50%,-50%) scale(1.08)}}",
    ".rt-hero .rt-wrap{position:relative;width:100%}",
    ".rt-hero-top{text-align:center;margin-bottom:46px}",
    ".rt-hero-top .rt-kicker{justify-content:center}.rt-hero-top .rt-kicker:after{content:'';width:28px;height:2px;background:var(--r)}",
    ".rt-hero-top .rt-h{font-size:clamp(64px,11vw,150px)}.rt-hero-top .rt-h span{color:var(--r)}",
    ".rt-hero-top p{color:var(--m);max-width:560px;margin:14px auto 0;font-size:18px}",
    ".rt-battle{display:grid;grid-template-columns:1fr auto 1fr;align-items:stretch;gap:0;max-width:980px;margin:0 auto}",
    ".rt-car{position:relative;border:1px solid var(--l);background:rgba(20,20,20,.82);backdrop-filter:blur(3px);padding:30px 28px;cursor:pointer;transition:border-color .3s,background .3s,transform .3s;text-align:left;color:var(--w);font-family:inherit;overflow:hidden}",
    ".rt-car.rt-b{text-align:right}.rt-car:hover{border-color:var(--r);background:rgba(224,62,45,.08);transform:translateY(-3px)}",
    ".rt-car .rt-tag{font-family:'Bebas Neue';font-size:110px;line-height:.8;color:transparent;-webkit-text-stroke:1.5px rgba(255,255,255,.18);position:absolute;bottom:-14px;right:16px}",
    ".rt-car.rt-b .rt-tag{right:auto;left:18px}",
    ".rt-car .rt-h{font-size:clamp(30px,3.6vw,46px);position:relative}.rt-car small{display:block;color:var(--m);font-weight:500;margin-top:8px;letter-spacing:.06em;position:relative}",
    ".rt-car .rt-pick{display:inline-block;margin-top:22px;font-weight:700;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--r);position:relative}",
    ".rt-bar{position:absolute;left:0;bottom:0;height:4px;background:var(--r);width:0;transition:width 1.2s cubic-bezier(.2,.8,.2,1)}.rt-car.rt-b .rt-bar{left:auto;right:0}",
    ".rt-pct{font-family:'Bebas Neue';font-size:40px;color:var(--r);position:relative;display:none;margin-top:12px}",
    ".rt-voted .rt-pct{display:block}.rt-voted .rt-pick{display:none}.rt-car.rt-mine{border-color:var(--r)}",
    ".rt-vs{width:96px;display:flex;align-items:center;justify-content:center;position:relative;z-index:2}",
    ".rt-vs span{width:84px;height:84px;border-radius:50%;background:var(--r);display:flex;align-items:center;justify-content:center;font-family:'Bebas Neue';font-size:38px;box-shadow:0 0 0 0 rgba(224,62,45,.6);animation:rt-pulse 2.2s infinite}",
    "@keyframes rt-pulse{70%{box-shadow:0 0 0 22px rgba(224,62,45,0)}100%{box-shadow:0 0 0 0 rgba(224,62,45,0)}}",
    ".rt-hero-cta{text-align:center;margin-top:34px;display:flex;gap:14px;justify-content:center;flex-wrap:wrap}",
    ".rt-hero-note{text-align:center;color:var(--m);font-size:14px;margin-top:14px;min-height:22px}",
    /* stats ticker */
    ".rt-ticker{border-top:1px solid var(--l);border-bottom:1px solid var(--l);overflow:hidden;white-space:nowrap;background:var(--r)}",
    ".rt-ticker div{display:inline-block;padding:14px 0;animation:rt-marq 50s linear infinite}",
    ".rt-ticker span{font-family:'Bebas Neue';font-size:24px;letter-spacing:.06em;margin:0 26px}.rt-ticker span:after{content:'\\25C6';margin-left:52px;font-size:12px;vertical-align:middle;opacity:.6}",
    "@keyframes rt-marq{to{transform:translateX(-50%)}}",
    /* videos */
    ".rt-vids{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}",
    ".rt-vid{position:relative;aspect-ratio:9/16;border:1px solid var(--l);background:#151515;overflow:hidden;transition:border-color .3s,transform .3s}",
    ".rt-vid:hover{border-color:var(--r);transform:translateY(-4px)}",
    ".rt-vid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}",
    ".rt-vid-ph{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;color:var(--m);text-align:center;padding:24px;background:repeating-linear-gradient(-24deg,transparent 0 22px,rgba(255,255,255,.025) 22px 23px)}",
    ".rt-play{width:74px;height:74px;border-radius:50%;border:2px solid var(--r);display:flex;align-items:center;justify-content:center;transition:background .3s,transform .3s}",
    ".rt-play:after{content:'';border-left:20px solid var(--w);border-top:12px solid transparent;border-bottom:12px solid transparent;margin-left:6px}",
    ".rt-vid:hover .rt-play{background:var(--r);transform:scale(1.08)}",
    ".rt-vid-t{position:absolute;left:0;right:0;bottom:0;padding:40px 18px 16px;background:linear-gradient(transparent,rgba(0,0,0,.85));font-family:'Bebas Neue';font-size:26px;pointer-events:none}",
    /* wallpapers */
    ".rt-wp{display:grid;grid-template-columns:minmax(260px,380px) 1fr;gap:64px;align-items:center}",
    ".rt-phone{position:relative;border-radius:44px;padding:12px;background:#1c1c1c;box-shadow:0 0 0 1px rgba(255,255,255,.12),0 40px 80px -30px rgba(224,62,45,.55);animation:rt-float 6s ease-in-out infinite;max-width:380px;margin:0 auto}",
    ".rt-phone img{border-radius:34px;width:100%;aspect-ratio:1080/2340;object-fit:cover;background:#111}",
    ".rt-phone:before{content:'';position:absolute;top:24px;left:50%;transform:translateX(-50%);width:90px;height:24px;border-radius:14px;background:#000;z-index:2}",
    "@keyframes rt-float{50%{transform:translateY(-14px) rotate(-1deg)}}",
    ".rt-wp-info .rt-h{font-size:clamp(52px,7vw,96px)}.rt-wp-info p{color:var(--m);max-width:460px;margin:16px 0 28px}",
    ".rt-thumbs{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:40px}",
    ".rt-thumb{position:relative;overflow:hidden;border:1px solid var(--l);aspect-ratio:9/19.5;transition:border-color .3s}",
    ".rt-thumb img{width:100%;height:100%;object-fit:cover;transition:transform .6s cubic-bezier(.2,.8,.2,1),filter .4s;filter:saturate(.9) brightness(.85)}",
    ".rt-thumb:hover{border-color:var(--r)}.rt-thumb:hover img{transform:scale(1.07);filter:none}",
    ".rt-thumb span{position:absolute;left:0;right:0;bottom:0;padding:22px 10px 10px;background:linear-gradient(transparent,rgba(0,0,0,.85));font-family:'Bebas Neue';font-size:20px;text-align:center;transform:translateY(100%);transition:transform .35s}",
    ".rt-thumb:hover span{transform:none}",
    /* facts */
    ".rt-facts{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--l);border:1px solid var(--l)}",
    ".rt-fact{background:var(--k);padding:34px 30px 38px;position:relative;overflow:hidden;transition:background .35s}",
    ".rt-fact:before{content:'';position:absolute;left:0;top:0;height:3px;width:100%;background:var(--r);transform:scaleX(0);transform-origin:left;transition:transform .5s cubic-bezier(.2,.8,.2,1)}",
    ".rt-fact:hover{background:#141414}.rt-fact:hover:before{transform:scaleX(1)}",
    ".rt-fact b{font-family:'Bebas Neue';font-weight:400;font-size:64px;line-height:1;color:var(--r);display:block;margin-bottom:14px}",
    ".rt-fact .rt-h{font-size:30px;margin-bottom:10px}.rt-fact p{color:var(--m);margin:0}",
    /* articles */
    ".rt-arts{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}",
    ".rt-art{display:flex;flex-direction:column;border:1px solid var(--l);background:#121212;transition:transform .35s,border-color .35s,box-shadow .35s}",
    ".rt-art:hover{transform:translateY(-6px);border-color:var(--r);box-shadow:0 24px 50px -24px rgba(224,62,45,.55)}",
    ".rt-art-img{aspect-ratio:16/10;background:#f2f2f2;overflow:hidden;position:relative}",
    ".rt-art-img img{width:100%;height:100%;object-fit:contain;padding:22px;transition:transform .6s cubic-bezier(.2,.8,.2,1)}",
    ".rt-art:hover .rt-art-img img{transform:scale(1.06)}",
    ".rt-art-img.rt-noimg{background:repeating-linear-gradient(-24deg,#151515 0 22px,#1a1a1a 22px 23px)}",
    ".rt-art-tag{position:absolute;top:14px;left:14px;background:var(--r);font-weight:700;font-size:11px;letter-spacing:.16em;text-transform:uppercase;padding:5px 10px}",
    ".rt-art-b{padding:22px 22px 26px;display:flex;flex-direction:column;flex:1}",
    ".rt-art-b .rt-h{font-size:30px;line-height:1;flex:1}",
    ".rt-art-b em{font-style:normal;font-weight:700;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--r);margin-top:18px;display:inline-flex;gap:8px;transition:gap .3s}",
    ".rt-art:hover em{gap:14px}",
    /* gear */
    ".rt-gear{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}",
    ".rt-g{border:1px solid var(--l);padding:16px;display:flex;gap:14px;align-items:center;transition:border-color .3s,background .3s}",
    ".rt-g:hover{border-color:var(--r);background:#141414}",
    ".rt-g img{width:64px;height:64px;object-fit:contain;background:#f2f2f2;padding:6px;flex:none}",
    ".rt-g strong{display:block;font-size:14px;line-height:1.25}.rt-g span{font-family:'Bebas Neue';color:var(--r);font-size:22px}",
    ".rt-disc{color:rgba(255,255,255,.4);font-size:12px;margin-top:18px}",
    /* follow + footer */
    ".rt-follow{text-align:center;padding:110px 0;overflow:hidden;position:relative}",
    ".rt-follow .rt-h{font-size:clamp(60px,10vw,140px)}.rt-follow .rt-h span{color:var(--r)}",
    ".rt-follow p{color:var(--m);margin:16px auto 30px;max-width:480px}",
    ".rt-socials{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}",
    ".rt-foot{border-top:1px solid var(--l);padding:28px 0;color:rgba(255,255,255,.45);font-size:13px}",
    ".rt-foot .rt-wrap{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}.rt-foot a:hover{color:var(--r)}",
    /* reveal */
    ".rt-rv{opacity:0;transform:translateY(34px);transition:opacity .9s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i,0)*90ms)}",
    ".rt-rv.rt-in{opacity:1;transform:none}",
    /* responsive */
    "@media(max-width:900px){.rt-menu{display:none}.rt-vids,.rt-arts,.rt-facts{grid-template-columns:1fr 1fr}.rt-gear{grid-template-columns:1fr 1fr}.rt-wp{grid-template-columns:1fr;gap:40px}.rt-wp-info{text-align:center}.rt-wp-info p{margin-left:auto;margin-right:auto}.rt-wp-info .rt-kicker{justify-content:center}}",
    "@media(max-width:600px){#rt-home{font-size:16px}.rt-sec{padding:70px 0}.rt-wrap{padding:0 18px}.rt-vids{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;margin:0 -18px;padding:0 18px 6px;scrollbar-width:none}.rt-vid{flex:0 0 68%;scroll-snap-align:center}.rt-vid-t{font-size:18px;padding:30px 10px 10px}.rt-arts,.rt-facts,.rt-gear{grid-template-columns:1fr}.rt-battle{grid-template-columns:1fr;gap:0}.rt-car,.rt-car.rt-b{text-align:center;padding:24px 20px}.rt-car.rt-a{padding-bottom:46px}.rt-car.rt-b{padding-top:46px}.rt-car .rt-tag{display:none}.rt-vs{width:auto;height:0;z-index:3}.rt-vs span{width:64px;height:64px;font-size:30px}.rt-car.rt-b .rt-bar{left:0;right:auto}.rt-thumbs{grid-template-columns:1fr 1fr}.rt-nav .rt-btn{display:none}.rt-hero{padding:50px 0}}",
    "@media(prefers-reduced-motion:reduce){#rt-home *,#rt-home *:before,#rt-home *:after{animation:none!important;transition:none!important}.rt-rv{opacity:1;transform:none}.rt-lines{display:none}}"
  ].join("");

  function lines() {
    var s = "", n = RM ? 0 : 18;
    for (var i = 0; i < n; i++) {
      var top = (i * 53) % 100, w = 120 + (i * 97) % 380, dur = 2.2 + (i * 37 % 30) / 10, del = -((i * 71) % 50) / 10;
      s += '<i class="' + (i % 4 === 0 ? "rt-red" : "") + '" style="top:' + top + "%;width:" + w + "px;animation-duration:" + dur + "s;animation-delay:" + del + 's"></i>';
    }
    return s;
  }

  function hero() {
    var b = C.battle;
    function car(side, d) {
      return '<button class="rt-car rt-' + side + ' rt-rv" style="--i:' + (side === "a" ? 2 : 3) + '" data-side="' + side + '" type="button">' +
        '<span class="rt-tag">' + side.toUpperCase() + "</span>" +
        '<h3 class="rt-h">' + esc(d.name) + "</h3><small>" + esc(d.spec) + "</small>" +
        '<span class="rt-pick">Tap to vote &rarr;</span><span class="rt-pct">0%</span><span class="rt-bar"></span></button>';
    }
    return '<section class="rt-hero" id="rt-battle"><div class="rt-glow"></div><div class="rt-lines">' + lines() + '</div><div class="rt-wrap">' +
      '<div class="rt-hero-top"><div class="rt-kicker rt-rv">Sound Battle #' + esc(b.number) + '</div>' +
      '<h1 class="rt-h rt-rv" style="--i:1">Which one <span>sounds</span> better?</h1>' +
      '<p class="rt-rv" style="--i:2">Two engines. One winner. Pick yours, then hear them both in the video.</p></div>' +
      '<div class="rt-battle">' + car("a", b.a) + '<div class="rt-vs rt-rv" style="--i:3"><span>VS</span></div>' + car("b", b.b) + "</div>" +
      '<div class="rt-hero-note" aria-live="polite"></div>' +
      '<div class="rt-hero-cta rt-rv" style="--i:4">' +
      (b.video ? '<a class="rt-btn" href="' + esc(b.video) + '" target="_blank" rel="noopener">&#9654; Watch the battle</a>' : "") +
      '<a class="rt-btn rt-ghost" href="#rt-walls">Free wallpapers</a></div></div></section>';
  }

  function ticker() {
    var items = ["New car videos every day", "Free 4K wallpapers", "Sound battles", "Car facts", "Gear that's worth it"];
    C.facts.forEach(function (f) { items.push(f.title); });
    var row = items.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
    return '<div class="rt-ticker" aria-hidden="true"><div>' + row + row + "</div></div>";
  }

  function head(kicker, title, link, href) {
    return '<div class="rt-sechead"><div><div class="rt-kicker rt-rv">' + kicker + '</div><h2 class="rt-h rt-rv" style="--i:1">' + title + "</h2></div>" +
      (link ? '<a class="rt-link rt-rv" style="--i:2" href="' + esc(href) + '"' + (/^http/.test(href) ? ' target="_blank" rel="noopener"' : "") + ">" + link + " &rarr;</a>" : "") + "</div>";
  }

  function videos() {
    var v = C.videos.slice(0, 6), cards = "";
    if (!v.length) v = [{}, {}, {}];
    v.forEach(function (x, i) {
      cards += '<div class="rt-vid rt-rv" style="--i:' + (i % 3) + '"' + (x.url ? ' data-fb="' + esc(x.url) + '"' : "") + ">" +
        '<div class="rt-vid-ph"><span class="rt-play"></span>' + (x.url ? "" : "<span>New video soon</span>") + "</div>" +
        (x.title ? '<div class="rt-vid-t">' + esc(x.title) + "</div>" : "") + "</div>";
    });
    return '<section class="rt-sec" id="rt-videos"><div class="rt-wrap">' + head("Latest drops", "Videos", "All videos on Facebook", C.socials.facebook) +
      '<div class="rt-vids">' + cards + "</div></div></section>";
  }

  function walls() {
    var w = C.wallpapers; if (!w.length) return "";
    var top = w[0], thumbs = "";
    w.forEach(function (x, i) {
      thumbs += '<a class="rt-thumb rt-rv" style="--i:' + i + '" href="' + esc(wpUrl(x)) + '"' + (C.optinUrl ? "" : ' download="revtherapy-' + esc(x.file) + '.png"') + ' target="_blank" rel="noopener">' +
        '<img loading="lazy" src="' + esc(wpThumb(x)) + '" alt="' + esc(x.name) + ' phone wallpaper"><span>' + esc(x.name) + "</span></a>";
    });
    return '<section class="rt-sec" id="rt-walls"><div class="rt-wrap"><div class="rt-wp">' +
      '<div class="rt-phone rt-rv"><img src="' + esc(wpThumb(top)) + '" alt="' + esc(top.name) + ' wallpaper"></div>' +
      '<div class="rt-wp-info"><div class="rt-kicker rt-rv">Wallpaper of the week</div><h2 class="rt-h rt-rv" style="--i:1">' + esc(top.name) + "</h2>" +
      '<p class="rt-rv" style="--i:2">Full-resolution phone wallpaper, made for your lock screen. Free — ' + (C.optinUrl ? "drop your email and it's yours." : "tap and it's yours.") + "</p>" +
      '<a class="rt-btn rt-rv" style="--i:3" href="' + esc(wpUrl(top)) + '"' + (C.optinUrl ? "" : ' download="revtherapy-' + esc(top.file) + '.png"') + ' target="_blank" rel="noopener">&#8595; Get it free</a></div></div>' +
      '<div class="rt-thumbs">' + thumbs + "</div></div></section>";
  }

  function facts() {
    var c = "";
    C.facts.forEach(function (f, i) {
      c += '<div class="rt-fact rt-rv" style="--i:' + (i % 3) + '"><b>' + (i < 9 ? "0" : "") + (i + 1) + '</b><h3 class="rt-h">' + esc(f.title) + "</h3><p>" + esc(f.text) + "</p></div>";
    });
    return '<section class="rt-sec" id="rt-facts"><div class="rt-wrap">' + head("Did you know", "Car facts") + '<div class="rt-facts">' + c + "</div></div></section>";
  }

  function articles() {
    var c = "";
    C.articles.slice(0, 6).forEach(function (a, i) {
      c += '<a class="rt-art rt-rv" style="--i:' + (i % 3) + '" href="' + esc(a.url) + '"><div class="rt-art-img' + (a.img ? "" : " rt-noimg") + '">' +
        (a.img ? '<img loading="lazy" src="' + esc(a.img) + '" alt="">' : "") + (a.tag ? '<span class="rt-art-tag">' + esc(a.tag) + "</span>" : "") +
        '</div><div class="rt-art-b"><h3 class="rt-h">' + esc(a.title) + "</h3><em>Read <span>&rarr;</span></em></div></a>";
    });
    return '<section class="rt-sec" id="rt-blog"><div class="rt-wrap">' + head("From the blog", "Articles", "All articles", C.blogUrl) + '<div class="rt-arts">' + c + "</div></div></section>";
  }

  function gear() {
    var P = (typeof RT_PRODUCTS !== "undefined") ? RT_PRODUCTS : window.RT_PRODUCTS; if (!P || !P.length || !C.gear.length) return "";
    var c = "";
    C.gear.forEach(function (n, i) {
      var p = P.filter(function (x) { return x.name === n; })[0]; if (!p) return;
      c += '<a class="rt-g rt-rv" style="--i:' + i + '" href="' + esc(p.url) + '" target="_blank" rel="sponsored nofollow noopener"><img loading="lazy" src="' + esc(p.img) + '" alt=""><div><strong>' + esc(p.name) + "</strong><span>" + esc(p.price) + "</span></div></a>";
    });
    if (!c) return "";
    return '<section class="rt-sec" id="rt-gear"><div class="rt-wrap">' + head("In the glovebox", "Gear we rate") + '<div class="rt-gear">' + c + "</div>" +
      '<p class="rt-disc">As an Amazon Associate, Rev.Therapy earns from qualifying purchases.</p></div></section>';
  }

  function follow() {
    var s = C.socials;
    return '<section class="rt-sec rt-follow"><div class="rt-glow"></div><div class="rt-wrap" style="position:relative"><div class="rt-kicker rt-rv" style="justify-content:center">Daily car therapy</div>' +
      '<h2 class="rt-h rt-rv" style="--i:1">Don\'t miss <span>the next one</span></h2><p class="rt-rv" style="--i:2">New videos and sound battles every day. Follow wherever you scroll.</p>' +
      '<div class="rt-socials rt-rv" style="--i:3">' +
      (s.facebook ? '<a class="rt-btn" href="' + esc(s.facebook) + '" target="_blank" rel="noopener">Facebook</a>' : "") +
      (s.instagram ? '<a class="rt-btn rt-ghost" href="' + esc(s.instagram) + '" target="_blank" rel="noopener">Instagram</a>' : "") +
      (s.tiktok ? '<a class="rt-btn rt-ghost" href="' + esc(s.tiktok) + '" target="_blank" rel="noopener">TikTok</a>' : "") +
      '</div></div></section><footer class="rt-foot"><div class="rt-wrap"><span>&copy; ' + new Date().getFullYear() + ' Rev.Therapy</span><a href="mailto:contact.revtherapy@gmail.com">contact.revtherapy@gmail.com</a></div></footer>';
  }

  function nav() {
    return '<div class="rt-prog"></div><nav class="rt-nav"><div class="rt-wrap"><a class="rt-logo" href="#rt-battle">REV<b>.</b>THERAPY</a>' +
      '<div class="rt-menu"><a href="#rt-videos">Videos</a><a href="#rt-walls">Wallpapers</a><a href="#rt-facts">Facts</a><a href="#rt-blog">Blog</a></div>' +
      (C.socials.facebook ? '<a class="rt-btn" href="' + esc(C.socials.facebook) + '" target="_blank" rel="noopener">Follow</a>' : "") + "</div></nav>";
  }

  /* ---------- behaviour ---------- */
  function vote(root) {
    var key = "rt-vote-" + C.battle.number, cars = root.querySelectorAll(".rt-car"), note = root.querySelector(".rt-hero-note");
    function show(side) {
      // No backend: we only remember this visitor's pick. The real vote is in the video comments.
      root.querySelector(".rt-battle").classList.add("rt-voted");
      Array.prototype.forEach.call(cars, function (c) {
        var sd = c.getAttribute("data-side"), mine = sd === side;
        c.classList.toggle("rt-mine", mine);
        c.querySelector(".rt-pct").textContent = mine ? "Your pick" : "";
        setTimeout(function () { c.querySelector(".rt-bar").style.width = mine ? "100%" : "0"; }, 30);
      });
      note.textContent = "You picked the " + C.battle[side].name + ". " + (C.battle.video ? "Defend it in the video comments." : "Next battle drops soon.");
    }
    Array.prototype.forEach.call(cars, function (c) {
      c.addEventListener("click", function () { var sd = c.getAttribute("data-side"); store(key, sd); show(sd); });
    });
    var prev = store(key); if (prev === "a" || prev === "b") show(prev);
  }

  function fbSrc(u) { return "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(u) + "&show_text=false&width=360&t=0"; }

  function observe(root) {
    var els = root.querySelectorAll(".rt-rv"), vids = root.querySelectorAll(".rt-vid[data-fb]");
    if (!("IntersectionObserver" in window) || RM) {
      Array.prototype.forEach.call(els, function (e) { e.classList.add("rt-in"); });
    } else {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("rt-in"); io.unobserve(e.target); } });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      Array.prototype.forEach.call(els, function (e) { io.observe(e); });
    }
    function load(v) { if (v.querySelector("iframe")) return; var f = document.createElement("iframe"); f.src = fbSrc(v.getAttribute("data-fb")); f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true; f.loading = "lazy"; f.title = "Rev.Therapy video"; v.appendChild(f); }
    if ("IntersectionObserver" in window) {
      var vo = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { load(e.target); vo.unobserve(e.target); } }); }, { rootMargin: "300px" });
      Array.prototype.forEach.call(vids, function (v) { vo.observe(v); });
    } else Array.prototype.forEach.call(vids, load);
  }

  function progress(root) {
    var bar = root.querySelector(".rt-prog"); if (!bar || RM) return;
    var ticking = false;
    function upd() { var h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, scrollY / h) : 0) + ")"; ticking = false; }
    addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  function smooth(root) {
    root.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
      var t = document.getElementById(a.getAttribute("href").slice(1)); if (!t) return;
      e.preventDefault(); scrollTo({ top: t.getBoundingClientRect().top + scrollY - 60, behavior: RM ? "auto" : "smooth" });
    });
  }

  function render() {
    var root = document.getElementById("rt-home"); if (!root || root.getAttribute("data-rt")) return;
    root.setAttribute("data-rt", "1");
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    root.innerHTML = nav() + hero() + ticker() + videos() + walls() + facts() + articles() + gear() + follow();
    vote(root); observe(root); progress(root); smooth(root);
  }

  window.rtRenderHome = render;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
