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

  // "Subscribe" button: opens a popup showing this Systeme.io opt-in page (name + email form).
  // Leave "" and the button shows "Follow" (Facebook) instead.
  subscribeUrl: "https://www.revtherapy.co/subscribe",

  socials: {
    facebook:  "https://www.facebook.com/rev.therapy",
    instagram: "https://www.instagram.com/rev.therapy",
    tiktok:    "https://www.tiktok.com/@rev.therapy"
  },

  // ---------- HERO: the dark car ----------
  // Real-time 3D: img/hero/hero3d.js draws our own muscle car design (car.bin); smoke.webp is the smoke, car.webp the still for browsers without 3D. "lights" are the headlight colours to pick from; the first one is on at load.
  hero: {
    art: "https://oanthony21.github.io/revtherapy-assets/img/hero/",
    word: ["REV.", "THERAPY"],
    title: "Every car has a soul",
    text: "Real specs, sound battles, driving games and free 4K wallpapers.",
    // color = glow, lens = colour inside the lamp, tint = how coloured the lamp is; front / side / floor = strength of the reflections on the nose, the flanks and the ground; bg = [colour, strength] of the gentle change behind the car
    lights: [
      { name: "Xenon",  color: "#cfe2ff", lens: "#bcd6ff", tint: .45, power: 1,    front: .032, side: 0,   floor: 1,    bg: ["#7f9dff", .07] },
      { name: "Demon",  color: "#ff2413", lens: "#ff0a03", tint: .99, power: 1.15, front: .12, side: .32, floor: 2.1,  bg: ["#ff1608", .17] },
      { name: "Amber",  color: "#ff9a1f", lens: "#ff8a0a", tint: .95, power: 1,    front: .042, side: .04, floor: 1.05, bg: ["#ff8a1c", .11] }
    ]
  },

  // ---------- SOUND BATTLE (tile) ----------
  battle: {
    number: 2,
    a: { name: "BMW M3 E92",       spec: "4.0L V8 · No turbo" },
    b: { name: "Mercedes C63 AMG", spec: "6.2L V8 · No turbo" },
    video: "https://www.tiktok.com/@rev.therapy/video/7722185666888600854"   // the battle video (button "Watch the battle")
  },
  // Stats: Umami website ID (cloud.umami.is > Settings > Websites > your site > Website ID).
  // Leave "" for no stats. If the Umami script is already on the page, this is ignored.
  umamiId: "1e17a963-95de-4431-a020-7de53ec30127",

  // Real vote counting: the Google Apps Script web-app link (ends in /exec). See vote-counter.gs.
  // Leave "" and the site only remembers each visitor's own pick.
  voteApi: "https://script.google.com/macros/s/AKfycbyEoi7Lqpx5OzzZ1mHiWAUU-BJUhW0KEdK06CxCD9kJtPMSz2GWAnQaXA0nKAwpVndQ/exec",

  // ---------- LATEST VIDEOS ----------
  // Paste TikTok, Instagram, Facebook or YouTube Shorts links, newest first. 3 or 6 look best.
  // TikTok: use the full link from a computer (tiktok.com/@rev.therapy/video/123...),
  // not the short vm.tiktok.com link from the app.
  videos: [
    { title: "BMW M Power",          url: "https://www.tiktok.com/@rev.therapy/video/7708331639788588310" },
    { title: "Shelby GT500",         url: "https://www.tiktok.com/@rev.therapy/video/7705737650015063318" },
    { title: "Audi S7 V8",           url: "https://www.tiktok.com/@rev.therapy/video/7710229767928220950" },
    { title: "Mustang Dark Horse",   url: "https://www.tiktok.com/@rev.therapy/video/7707733381404052758" },
    { title: "Lamborghini Revuelto", url: "https://www.tiktok.com/@rev.therapy/video/7715084853695270166" },
    { title: "Ferrari SF90",         url: "https://www.tiktok.com/@rev.therapy/video/7718024191911431446" }
  ],
  videosShown: 3,   // how many videos from the list appear on the homepage
  videosLink: "https://www.instagram.com/rev.therapy",   // "All videos" button

  // ---------- WALLPAPERS ----------
  // The homepage shows the first `wallpapersShown`; a "Show all" button reveals the rest.
  wallpapersShown: 6,
  // First one = wallpaper of the week. Two ways to add one:
  //   { file: "redline", name: "Redline" }   -> uses wallpapers/redline.png + wallpapers/redline-thumb.jpg in this repo
  //   { img: "https://i.postimg.cc/xxxx/my-wallpaper.png", name: "My Wallpaper" }   -> any image link (e.g. postimages.org)
  // Best size: 1080 x 2340 (phone, vertical).
  // Homepage teaser only — thumbnails pull straight from the live wallpaper site.
  // The whole section links out to wallsUrl, so just show your best 6 here.
  wallpapers: [
    { img: "https://walls.revtherapy.co/img/porsche-gt2-rs-wallpaper.jpg",      name: "Code Red" },
    { img: "https://walls.revtherapy.co/img/dodge-challenger-wallpaper.jpg",    name: "Demon Eyes" },
    { img: "https://walls.revtherapy.co/img/lamborghini-aventador-wallpaper.jpg", name: "Raging Bull" },
    { img: "https://walls.revtherapy.co/img/mustang-taillight-wallpaper.jpg",   name: "After Hours" },
    { img: "https://walls.revtherapy.co/img/bmw-m4-wallpaper.jpg",              name: "Blue Steel" },
    { img: "https://walls.revtherapy.co/img/toyota-supra-wallpaper.jpg",        name: "Legend Reborn" }
  ],

  // ---------- CAR FACTS ----------
  // A pool of facts. The site shows `factsShown` of them and moves to the next batch
  // automatically every `factsEveryDays` days, then loops. Add more facts to make the loop longer.
  // Photos: Wikimedia Commons, free licences — keep the credit (by / lic / src).
  factsShown: 3,   // 3 = one row on the homepage
  factsEveryDays: 14,
  factsStart: "2026-12-14",
  facts: [
    { title: "812 isn't random", text: "Ferrari's 812 Superfast is named after its output: 800 CV from a 12-cylinder engine.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Ferrari_812_Superfast_IMG_8829.jpg/960px-Ferrari_812_Superfast_IMG_8829.jpg", by: "Alexander-93", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Ferrari_812_Superfast_IMG_8829.jpg" },
    { title: "The middle seat", text: "The McLaren F1 puts the driver in the centre, with a passenger seat on each side, set slightly back.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/McLaren_F1_BMW_road_car_DSC_0757_%281%29_%2851728585078%29.jpg/960px-McLaren_F1_BMW_road_car_DSC_0757_%281%29_%2851728585078%29.jpg", by: "Bill Abbott", lic: "CC BY-SA 2.0", src: "https://commons.wikimedia.org/wiki/File:McLaren_F1_BMW_road_car_DSC_0757_(1)_(51728585078).jpg" },
    { title: "Rotary wins Le Mans", text: "In 1991 the Mazda 787B became the only rotary-engined car ever to win the 24 Hours of Le Mans.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Mazda_787B_in_the_Mazda_Museum.jpg/960px-Mazda_787B_in_the_Mazda_Museum.jpg", by: "NAParish", lic: "CC BY-SA 2.0", src: "https://commons.wikimedia.org/wiki/File:Mazda_787B_in_the_Mazda_Museum.jpg" },
    { title: "The name tells you", text: "Lamborghini's LP 700-4 code means: engine mounted lengthwise behind the driver, 700 CV, 4-wheel drive.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Lamborghini_Aventador_LP700-4_IMG_0004.jpg/960px-Lamborghini_Aventador_LP700-4_IMG_0004.jpg", by: "Alexander Migl", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_LP700-4_IMG_0004.jpg" },
    { title: "Best-seller of all time", text: "The Toyota Corolla is the best-selling car nameplate in history, with more than 50 million built.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/2023_Toyota_Corolla_Hybrid_%28E210%29_hatchback_IMG_9877.jpg/960px-2023_Toyota_Corolla_Hybrid_%28E210%29_hatchback_IMG_9877.jpg", by: "Alexander-93", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:2023_Toyota_Corolla_Hybrid_(E210)_hatchback_IMG_9877.jpg" },
    { title: "Upside down, in theory", text: "At high speed an F1 car makes more downforce than it weighs — enough, on paper, to drive on a ceiling.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/2022_Formula_One_car_at_the_2021_British_Grand_Prix_%2851350002179%29.jpg/960px-2022_Formula_One_car_at_the_2021_British_Grand_Prix_%2851350002179%29.jpg", by: "Jen Ross", lic: "CC BY 2.0", src: "https://commons.wikimedia.org/wiki/File:2022_Formula_One_car_at_the_2021_British_Grand_Prix_(51350002179).jpg" },
    { title: "Over 400 km/h", text: "In 2005 the Bugatti Veyron's quad-turbo W16 made it the first production car to pass 400 km/h.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Bugatti_Veyron_16.4_%E2%80%93_Frontansicht_%281%29%2C_5._April_2012%2C_D%C3%BCsseldorf.jpg/960px-Bugatti_Veyron_16.4_%E2%80%93_Frontansicht_%281%29%2C_5._April_2012%2C_D%C3%BCsseldorf.jpg", by: "M 93", lic: "CC BY-SA 3.0 de", src: "https://commons.wikimedia.org/wiki/File:Bugatti_Veyron_16.4_%E2%80%93_Frontansicht_(1),_5._April_2012,_D%C3%BCsseldorf.jpg" },
    { title: "Key on the left", text: "Porsche puts the ignition left of the wheel. The legend: at Le Mans starts, drivers could turn the key with the left hand while shifting with the right.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Porsche_992_Carrera_S_coupe_IMG_5838.jpg/960px-Porsche_992_Carrera_S_coupe_IMG_5838.jpg", by: "Alexander Migl", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Porsche_992_Carrera_S_coupe_IMG_5838.jpg" },
    { title: "Tractors first", text: "Before the supercars, Ferruccio Lamborghini built tractors. The tractor company came first and still exists.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Lamborghini_tractor_-_orange.jpg/960px-Lamborghini_tractor_-_orange.jpg", by: "Cjp24", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Lamborghini_tractor_-_orange.jpg" },
    { title: "15 million Model Ts", text: "Ford built more than 15 million Model Ts between 1908 and 1927, on the moving assembly line it made famous.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/1924_Ford_Model_T_Flivver_IAA_2023_1X7A0610.jpg/960px-1924_Ford_Model_T_Flivver_IAA_2023_1X7A0610.jpg", by: "Alexander-93", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:1924_Ford_Model_T_Flivver_IAA_2023_1X7A0610.jpg" },
    { title: "21.5 million Beetles", text: "The original VW Beetle stayed in production until 2003 in Mexico, with more than 21.5 million built.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Red_Volkswagen_Beetle_side_view.jpg/960px-Red_Volkswagen_Beetle_side_view.jpg", by: "Renée Kools", lic: "CC BY 4.0", src: "https://commons.wikimedia.org/wiki/File:Red_Volkswagen_Beetle_side_view.jpg" },
    { title: "The first Ferrari", text: "The first car to wear the Ferrari name was the 125 S of 1947, powered by a small 1.5-litre V12.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Ferrari_125_S_fl.jpg/960px-Ferrari_125_S_fl.jpg", by: "Herranderssvensson", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Ferrari_125_S_fl.jpg" },
    { title: "One man, one engine", text: "Mercedes-AMG engines are hand-built by a single technician, who signs a plaque on the engine.",
      img: "https://upload.wikimedia.org/wikipedia/commons/e/ec/2003MY_Mercedes_AMG_3.2_litre_V6_supercharged_engine._October_2012.jpg", by: "Pinback66", lic: "CC BY-SA 3.0", src: "https://commons.wikimedia.org/wiki/File:2003MY_Mercedes_AMG_3.2_litre_V6_supercharged_engine._October_2012.jpg" },
    { title: "Built by Takumi", text: "Every Nissan GT-R R35 engine is hand-assembled by one of a small team of master craftsmen called Takumi.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Nissan_GT-R_R35_at_the_2026_Adelaide_Motorsport_Festival_%28DSCF2567%29.jpg/960px-Nissan_GT-R_R35_at_the_2026_Adelaide_Motorsport_Festival_%28DSCF2567%29.jpg", by: "Yu Chu Chin", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Nissan_GT-R_R35_at_the_2026_Adelaide_Motorsport_Festival_(DSCF2567).jpg" },
    { title: "British body, American V8", text: "The Cobra was Carroll Shelby's idea: drop a Ford V8 into the light British AC Ace roadster.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/AC_Cobra_427.jpg/960px-AC_Cobra_427.jpg", by: "JoachimKohler-HB", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:AC_Cobra_427.jpg" },
    { title: "Countach means wow", text: "'Countach' is an exclamation of amazement in the Piedmontese dialect, said when the prototype was first seen.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Lamborghini_Countach_LP_5000S_1983.jpg/960px-Lamborghini_Countach_LP_5000S_1983.jpg", by: "Palauenc05", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Lamborghini_Countach_LP_5000S_1983.jpg" },
    { title: "Wheelie from the factory", text: "Guinness recognised the 2018 Dodge Challenger SRT Demon for the longest wheelie from a standing start by a production car.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/2018_Dodge_Challenger_SRT_Demon.jpg/960px-2018_Dodge_Challenger_SRT_Demon.jpg", by: "Calreyn88", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:2018_Dodge_Challenger_SRT_Demon.jpg" },
    { title: "Quattro changed rallying", text: "Audi brought four-wheel drive to the World Rally Championship in 1981. Within a few years, every top team followed.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Audi_Quattro_Rally_3.jpg/960px-Audi_Quattro_Rally_3.jpg", by: "Calreyn88", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Audi_Quattro_Rally_3.jpg" },
    { title: "M is for Motorsport", text: "BMW's M badge comes from BMW Motorsport GmbH, the racing division founded in 1972.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/BMW_M3_%28E30%29_of_Peter_Brock_at_the_2025_Adelaide_Grand_Final.jpg/960px-BMW_M3_%28E30%29_of_Peter_Brock_at_the_2025_Adelaide_Grand_Final.jpg", by: "Yu Chu Chin", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:BMW_M3_(E30)_of_Peter_Brock_at_the_2025_Adelaide_Grand_Final.jpg" },
    { title: "Born in 1964", text: "The Ford Mustang was revealed in April 1964 at the New York World's Fair and created the 'pony car' class.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Ford_Mustang_GT_BJ_1965_4290435.jpg/960px-Ford_Mustang_GT_BJ_1965_4290435.jpg", by: "Ermell", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Ford_Mustang_GT_BJ_1965_4290435.jpg" },
    { title: "Senna's input", text: "Ayrton Senna tested the Honda NSX during development, and his feedback pushed Honda to stiffen the chassis.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/1991_Honda_NSX_%28NA1%29_Coupe.jpg/960px-1991_Honda_NSX_%28NA1%29_Coupe.jpg", by: "Coolalabright", lic: "CC BY 4.0", src: "https://commons.wikimedia.org/wiki/File:1991_Honda_NSX_(NA1)_Coupe.jpg" },
    { title: "5,410 km in a day", text: "The Le Mans distance record is 5,410 km, set by Audi in 2010 — all of it in 24 hours.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Porsche_936_%281977_24_Hours_of_Le_Mans%2C_No.4%29_in_the_Porsche-Museum_%282009%29_1X7A0361.jpg/960px-Porsche_936_%281977_24_Hours_of_Le_Mans%2C_No.4%29_in_the_Porsche-Museum_%282009%29_1X7A0361.jpg", by: "Alexander Migl", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Porsche_936_(1977_24_Hours_of_Le_Mans,_No.4)_in_the_Porsche-Museum_(2009)_1X7A0361.jpg" },
    { title: "Why gullwing doors", text: "The 300 SL's tube-frame chassis ran high along the sides, so normal doors wouldn't fit. Mercedes hinged them in the roof.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Mercedes-Benz_W198_300_SL_Gullwing_Genf_2019_1Y7A4987.jpg/960px-Mercedes-Benz_W198_300_SL_Gullwing_Genf_2019_1Y7A4987.jpg", by: "Alexander Migl", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_W198_300_SL_Gullwing_Genf_2019_1Y7A4987.jpg" },
    { title: "No paint", text: "The DeLorean DMC-12's body panels are brushed stainless steel, left unpainted from the factory.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/DeLorean_DMC-12_BW_2017-07-16_15-10-09.jpg/960px-DeLorean_DMC-12_BW_2017-07-16_15-10-09.jpg", by: "Berthold Werner", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:DeLorean_DMC-12_BW_2017-07-16_15-10-09.jpg" }
  ],

  // ---------- ARTICLES ----------
  // Newest first. The homepage shows the first 6; the blog page shows all of them.
  // img = the article's cover image (right-click the cover on the blog > Copy image address).
  articles: [
    { title: "The $70 Pump That Tops Up All Four Tires in Your Driveway", tag: "Safety", url: "https://www.revtherapy.co/blog/fanttik-x8-apex-review",
      img: "https://m.media-amazon.com/images/I/613P25HnihL._AC_SL1500_.jpg",
      ex: "Set your PSI, press start, it stops by itself. The ad says 17 tires per charge. Here's the real number." },
    { title: "Check Engine Light On But Car Runs Fine? 7 Causes, Ranked by Cost", tag: "Diagnostics", url: "https://www.revtherapy.co/blog/check-engine-light-on-car-runs-fine",
      go: [{ k: "Garage Lab", t: "Loss of power or smoke? Common turbo symptoms", u: "https://lab.revtherapy.co/how-does-a-turbocharger-work/#symptoms" },
           { k: "Garage Lab", t: "How car parts really work, animated", u: "https://lab.revtherapy.co/" },
           { k: "Car Vault", t: "Full specs and history, car by car", u: "https://cars.revtherapy.co/" }],
      img: "https://oanthony21.github.io/revtherapy-assets/img/blog/check-engine-light.jpg",
      ex: "Steady light, car feels normal? The 7 usual causes, from a free fix to a $2,000 one, with the dash lights and code for each." },
    { title: "The Spray That Beat WD-40 in Every Test", tag: "Maintenance", url: "https://www.revtherapy.co/blog/rocket-tt-lubricant-review",
      img: "https://m.media-amazon.com/images/I/81VICVdMlSL._SL1500_.jpg",
      ex: "Rocket TT is a gel lubricant that stays where you spray it. Frees seized bolts, kills squeaks, keeps rust off." },
    { title: "The $40 Tool That Reads Your Check Engine Light", tag: "Diagnostics", url: "https://www.revtherapy.co/blog/ancel-obd2-scanner",
      go: [{ k: "Garage Lab", t: "Loss of power or smoke? Common turbo symptoms", u: "https://lab.revtherapy.co/how-does-a-turbocharger-work/#symptoms" },
           { k: "Garage Lab", t: "How a turbocharger works, animated", u: "https://lab.revtherapy.co/how-does-a-turbocharger-work/" },
           { k: "Car Vault", t: "Full specs and history, car by car", u: "https://cars.revtherapy.co/" }],
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/6ae8a76acbbcf9.97046811_images_1.43_1.png",
      ex: "The $40 ANCEL AD410 reads your check engine light, clears codes and shows live data. No app, no garage fee." },
    { title: "The Cleanest Way to Mount Your Phone in Any Car", tag: "Tech", url: "https://www.revtherapy.co/blog/lisen-car-mount",
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/6a86ec2e63d5d6.75147914_61EgpJ9dL._AC_SL1000__1.43_1.png",
      ex: "Suction cups leave marks, clamps block your vents. The cleanest phone mount is magnetic, flush and one-handed." },
    { title: "The $8 Tool That Could Prevent a Blowout", tag: "Safety", url: "https://www.revtherapy.co/blog/astroai",
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/6a79f59e14d7f8.36210119_71k7ETf0DAL._SL1500__1.43_1.png",
      ex: "Underinflated tires cause blowouts, waste fuel and wear out faster. This $8 gauge catches it in seconds." },
    { title: "Car Emergency Kit Essentials: 5 Things Every Driver Needs", tag: "Emergency", url: "https://www.revtherapy.co/blog/car-emergency-kit",
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/6a675face44a19.79935173_nischal-kanishk-i5W5r1IQ6wA-unsplash_1.43_1.png",
      ex: "Forget the 142-piece junk boxes. These 5 essentials actually cover a breakdown." },
    { title: "The 1000-Amp Box That Saves You From a $150 Tow", tag: "Emergency", url: "https://www.revtherapy.co/blog/noco-boost",
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/6a60aaaa988ee1.61355494_91PF8cxu2ML._AC_SL1500__1.43_1.png",
      ex: "NOCO Boost Plus GB40 review: restart a dead battery with no second car. How to use it, real limits, honest cons." },
    { title: "Meguiar's Hybrid Ceramic Wax Review: The $15 Ceramic Spray", tag: "Detailing", url: "https://www.revtherapy.co/blog/meguiar-hybrid-ceramic-wax-review",
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/6a4bf1d816cdf6.99423154_pexels-photo-6873177_1.43_1.png",
      ex: "The spray-on, rinse-off ceramic wax that makes water bead off your paint. Real durability, honest cons." },
    { title: "This $44 Device Converts Your Car to Wireless CarPlay", tag: "Tech", url: "https://www.revtherapy.co/blog/wireless-carplay",
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/6a2d1f018334a9.31412741_vadym-kudriavtsev-I3cOqvPflbU-unsplash_1.43_1.png",
      ex: "Wired CarPlay in your car? This adapter makes it wireless for good. Plug in, pair once, done." },
    { title: "The $9 Tool Every Driver Needs in Their Car", tag: "Safety", url: "https://www.revtherapy.co/blog/tool-every-driver-needs",
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/6a160306be0449.21953343_sippakorn-yamkasikorn-etT-7AqYKOA-unsplash_1.43_1.png",
      ex: "Breaks car windows and cuts seat belts. Every driver needs one and almost nobody has it." },
    { title: "The Cheapest Car Detailing Hack Nobody Talks About", tag: "Detailing", url: "https://www.revtherapy.co/blog/cheapest-car-detailing-hack",
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/6a0c5a6b5e0796.01909785_vitali-adutskevich-gAm_dPRQqvQ-unsplash_1.43_1.png",
      ex: "The $10 gel pro detailers use on every job: vents, cup holders and every tight gap in minutes." },
    { title: "Best Men's Grooming Kits of 2026", tag: "Grooming", url: "https://www.revtherapy.co/blog/best-grooming-kit-2026",
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/6a02308d3ef8a2.56777978_andrea-donato-V3NNg858vkA-unsplash_1.43_1_1.43_1.png",
      ex: "Two kits, one complete 10-minute routine: body, beard and skin. Under $90 combined." },
    { title: "How to Remove Small Scratches From Car Paint at Home", tag: "Detailing", url: "https://www.revtherapy.co/blog/remove-scratches-from-car",
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/69fc92e4f0cfc9.05789383_pexels-gustavo-fring-6870296_1.43_1.png",
      ex: "Most small scratches can be fixed at home in under an hour. The exact steps, and the one product that works." },
    { title: "Top 10 Budget Cars For New Drivers in 2026", tag: "Buying guide", url: "https://www.revtherapy.co/blog/budget-cars-2026",
      go: [{ k: "Car Vault", t: "Toyota Corolla: today's model, full specs", u: "https://cars.revtherapy.co/toyota/corolla/" },
           { k: "Car Vault", t: "Honda Civic: today's model, full specs", u: "https://cars.revtherapy.co/honda/civic/" },
           { k: "Car Vault", t: "Compare any two cars side by side", u: "https://cars.revtherapy.co/compare/" }],
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/69f9e85df31cd4.58580219_pexels-freestockpro-9822745_1.43_1.png",
      ex: "The 10 best first cars under $15,000: reliability, insurance costs, fuel economy and what to watch for." },
    { title: "Best Budget Detailing Kit Under €50", tag: "Detailing", url: "https://www.revtherapy.co/blog/best-budget-detailing-kit",
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/69f35c6c2b0c67.32403813_nik-phP5Qa0CauQ-unsplash_1.43_1.png",
      ex: "" },
    { title: "How to Detail Your Car at Home Like a Pro", tag: "Detailing", url: "https://www.revtherapy.co/blog/how-to-detail-your-car-at-home",
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/69f35bf7b82944.97249196_deniz-demirci-4mUNFO4Kjyk-unsplash_1.43_1.png",
      ex: "" },
    { title: "Best Car Accessories on Amazon 2026", tag: "Buying guide", url: "https://www.revtherapy.co/blog/best-car-accessories-amazon-2026",
      img: "https://d1yei2z3i6k35z.cloudfront.net/2567790/69f35ba6a30438.81840719_waldemar-brandt-c-xuKGftep4-unsplash_1.43_1.png",
      ex: "" }
  ],
  // End of every article: 3 links into the rest of the site. An article can have its own with
  // go: [{ k: "label", t: "text", u: "link" }] in the list above, when a page really matches the topic.
  goDefault: [
    { k: "Car Vault",  t: "Specs, history and head-to-heads",  u: "https://cars.revtherapy.co/" },
    { k: "Garage Lab", t: "How car parts really work, animated", u: "https://lab.revtherapy.co/" },
    { k: "Wallpapers", t: "Free 4K car wallpapers",             u: "https://walls.revtherapy.co/" }
  ],
  blogUrl: "https://www.revtherapy.co/blog-index",
  vaultUrl: "https://cars.revtherapy.co/",   // Car Vault: menu link + homepage section (leave "" to hide both)
  wallsUrl: "https://walls.revtherapy.co/",  // Wallpapers site: menu link + homepage section links out (leave "" to use the on-page section)
  // The 3 cars shown in the homepage Car Vault section (file names from the Vault's data/cars folder).
  // Leave [] to show 3 random cars on each visit.
  vaultCars: ["lamborghini-revuelto", "nissan-gt-r-r35", "porsche-911-gt3-rs"],
  homeUrl: "https://www.revtherapy.co/",

  // Quiz page (homepage tile + facts CTA point here).
  quizUrl: "https://www.revtherapy.co/quiz",

  // Garage Lab (explainers): homepage tile. Leave "" to show the tile as "Soon".
  labUrl: "https://lab.revtherapy.co/",

  // My Garage / Dream Garage (on the Vault): homepage tile. Leave "" to show the tile as "Soon".
  garageUrl: "https://cars.revtherapy.co/garage/",

  // Fixed artwork for the Car Vault / Wallpapers / Quiz tiles (text stripped; the tile writes its own title).
  tileImg: {
    vault: "https://oanthony21.github.io/revtherapy-assets/img/tiles/vault.jpg",
    wallpapers: "https://oanthony21.github.io/revtherapy-assets/img/tiles/wallpapers.jpg",
    quiz: "https://oanthony21.github.io/revtherapy-assets/img/tiles/quiz.jpg",
    lab: "https://oanthony21.github.io/revtherapy-assets/img/tiles/lab.jpg",
    garage: "https://oanthony21.github.io/revtherapy-assets/img/tiles/garage.jpg"
  },

  // ---------- GAMES (games.revtherapy.co) ----------
  // The homepage "Games" section. Add a game: title, one-line tag, its page URL and cover image.
  gamesUrl: "https://games.revtherapy.co/",   // "All games" button
  games: [
    { title: "Strada: Passo Sera", tag: "24 km of wet Alpine road, from a mountain lake down to the Italian coast.",
      url: "https://games.revtherapy.co/strada-passo-sera/", img: "https://games.revtherapy.co/img/strada-passo-sera/cover.webp" },
    { title: "Sete Colinas", tag: "Free-roam a full-size Lisbon, from the red bridge to the tram lines of the old town.",
      url: "https://games.revtherapy.co/sete-colinas/", img: "https://games.revtherapy.co/img/sete-colinas/cover.webp" }
  ],

  // ---------- GEAR STRIP ----------
  // Exact names from products.js. Hidden if products.js doesn't load.
  gearUrl: "https://www.revtherapy.co/gear",   // "All gear" button (the page with <div id="rt-gear-page">)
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
  function wpFull(w) { return w.img || (C.assets + "wallpapers/" + w.file + ".png"); }
  function wpUrl(w) { return C.optinUrl || wpFull(w); }
  function wpThumb(w) { return w.thumb || w.img || (C.assets + "wallpapers/" + w.file + "-thumb.jpg"); }
  function wpName(w) { return "revtherapy-" + String(w.file || w.name || "wallpaper").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".png"; }

  var CSS = "@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;700&family=Bebas+Neue&display=swap');" + [
    ".rt-root{--r:#E03E2D;--k:#0d0d0d;--w:#fff;--m:rgba(255,255,255,.62);--l:rgba(255,255,255,.1);background:var(--k);color:var(--w);font-family:Barlow,system-ui,sans-serif;font-size:17px;line-height:1.55;overflow-x:hidden;position:relative;-webkit-font-smoothing:antialiased}",
    ".rt-root *{box-sizing:border-box}.rt-root a{color:inherit;text-decoration:none}.rt-root img{display:block;max-width:100%}",
    ".rt-wrap{max-width:1180px;margin:0 auto;padding:0 24px}",
    ".rt-h{font-family:'Bebas Neue',Impact,sans-serif;font-weight:400;letter-spacing:.02em;line-height:.95;margin:0}",
    ".rt-kicker{font-weight:700;font-size:13px;letter-spacing:.22em;text-transform:uppercase;color:var(--r);display:flex;align-items:center;gap:10px;margin-bottom:14px}",
    ".rt-kicker:before{content:'';width:28px;height:2px;background:var(--r)}",
    ".rt-sec{padding:60px 0;position:relative}.rt-sec+.rt-sec{border-top:1px solid var(--l)}",
    ".rt-sechead{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;margin-bottom:30px;flex-wrap:wrap}",
    ".rt-sechead .rt-h{font-size:clamp(44px,6vw,76px)}",
    ".rt-sechead .rt-h span{color:var(--r)}",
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
    ".rt-menu a{white-space:nowrap}@media(min-width:901px) and (max-width:1060px){.rt-menu{gap:16px;font-size:12px;letter-spacing:.08em}}",
    ".rt-menu a:hover:after{transform:scaleX(1);transform-origin:left}",
    ".rt-nav .rt-btn{padding:10px 18px;font-size:12px}",
    ".rt-burger{display:none;flex-direction:column;justify-content:center;gap:6px;width:46px;height:46px;padding:0;border:0;background:transparent;cursor:pointer}",
    ".rt-burger span{display:block;width:28px;height:3px;margin:0 auto;border-radius:2px;background:#fff;transition:transform .3s,opacity .3s}",
    ".rt-nav.rt-open .rt-burger span:nth-child(1){transform:translateY(7px) rotate(45deg)}",
    ".rt-nav.rt-open .rt-burger span:nth-child(2){opacity:0}",
    ".rt-nav.rt-open .rt-burger span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}",
    ".rt-menu-sub{display:none;color:var(--r);background:transparent;border:0;font:inherit;font-weight:700;letter-spacing:.16em;text-transform:uppercase;cursor:pointer}",
    /* hero */
    ".rt-hero{position:relative;height:calc(100vh - 64px);height:calc(100svh - 64px);min-height:560px;max-height:980px;overflow:hidden;isolation:isolate;background:radial-gradient(62% 74% at 50% 46%,#a31a10 0,#6b0f0a 34%,#2a0806 66%,#0d0d0d 100%);touch-action:pan-y}",
    ".rt-hz{position:absolute;inset:0;pointer-events:none}",
    ".rt-smoke{position:absolute;inset:-6% -14%;background-size:cover;background-position:50% 50%;opacity:.8;will-change:transform}.rt-smoke i{position:absolute;inset:0;background:inherit;animation:rt-drift 38s ease-in-out infinite alternate}",
    ".rt-smoke.rt-s2{opacity:.55;transform:scaleX(-1)}.rt-smoke.rt-s2 i{animation-duration:27s;animation-direction:alternate-reverse}@keyframes rt-drift{from{transform:translate3d(-5%,2%,0) scale(1.02)}to{transform:translate3d(5%,-3%,0) scale(1.16)}}",
    ".rt-amb{position:absolute;inset:0;background-color:transparent;opacity:0;mix-blend-mode:screen;-webkit-mask:radial-gradient(60% 62% at 50% 46%,#000 0,transparent 100%);mask:radial-gradient(60% 62% at 50% 46%,#000 0,transparent 100%);transition:background-color .65s ease-in-out,opacity .65s ease-in-out}",
    ".rt-word{position:absolute;left:0;right:0;top:3%;text-align:center;font-family:'Bebas Neue',Impact,sans-serif;font-size:min(24.2vw,56vh);line-height:.86;letter-spacing:-.005em;color:#f6efe9;white-space:nowrap;will-change:transform}",
    ".rt-3d{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .5s}.rt-3d.rt-on{opacity:1}.rt-3d-still{position:absolute;left:50%;bottom:4%;width:min(96vw,1100px);transform:translateX(-50%);-webkit-mask:radial-gradient(52% 56% at 50% 42%,#000 70%,transparent 100%);mask:radial-gradient(52% 56% at 50% 42%,#000 70%,transparent 100%)}",
    ".rt-hfade{position:absolute;left:0;right:0;bottom:0;height:30%;background:linear-gradient(transparent,rgba(13,13,13,.8) 60%,#0d0d0d);pointer-events:none}",
    ".rt-hbar{position:absolute;left:0;right:0;bottom:30px;z-index:3}.rt-hbar .rt-wrap{display:grid;grid-template-columns:1fr auto 1fr;gap:28px;align-items:end}",
    ".rt-hmid{text-align:center}.rt-hmid .rt-h{font-size:clamp(38px,4vw,58px)}.rt-hmid p{color:#d6d0cc;font-size:17px;margin-top:6px}",
    ".rt-lights{display:flex;flex-direction:column;gap:10px}.rt-lights>span{font-size:15px;font-weight:600;color:#d6d0cc}.rt-lights b{color:var(--w)}.rt-lights div{display:flex;gap:6px;margin-left:-6px}",
    ".rt-lights button{width:44px;height:44px;padding:0;border:0;background:none;cursor:pointer;display:grid;place-items:center;border-radius:50%}.rt-lights button i{width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 38% 34%,#fff 0,var(--c) 46%);box-shadow:0 0 14px -2px var(--c);transition:transform .25s}",
    ".rt-lights button:hover i{transform:scale(1.12)}.rt-lights button[aria-pressed=true]{box-shadow:inset 0 0 0 2px rgba(255,255,255,.85)}.rt-lights button:focus-visible{outline:2px solid #fff;outline-offset:2px}",
    ".rt-hero-cta{display:flex;gap:12px;justify-content:flex-end;flex-wrap:wrap}",
    ".rt-hero-note{color:var(--m);font-size:14px;min-height:21px;margin-top:14px}.rt-hero-note a{color:var(--r);font-weight:700}",
    ".rt-glow{position:absolute;width:70vw;height:70vw;max-width:900px;max-height:900px;border-radius:50%;background:radial-gradient(circle,rgba(224,62,45,.28),transparent 62%);left:50%;top:50%;transform:translate(-50%,-50%);animation:rt-breathe 6s ease-in-out infinite}",
    "@keyframes rt-breathe{50%{opacity:.55;transform:translate(-50%,-50%) scale(1.08)}}",
    /* sound battle tile */
    ".rt-tile.rt-bt{height:482px;margin-bottom:16px;padding:0;flex-direction:row;justify-content:space-between;background:radial-gradient(90% 120% at 82% 50%,#3a0f0b 0,#151515 62%)}.rt-tile.rt-bt:hover{transform:none;box-shadow:none;border-color:var(--l)}",
    ".rt-bt-l{flex:1;padding:34px 40px;display:flex;flex-direction:column;justify-content:center}.rt-bt-l .rt-h{font-size:clamp(44px,5vw,72px)}.rt-bt-l .rt-h span{color:var(--r)}.rt-bt-l>p{color:var(--m);margin:6px 0 24px}",
    ".rt-bt-v{position:relative;height:100%;aspect-ratio:9/16;flex:none;background:#000}.rt-bt-v iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.rt-bt-v .rt-retry{top:12px;right:12px}",
    ".rt-bt .rt-battle{max-width:none;margin:0;width:100%}.rt-bt .rt-car{padding:22px 24px;border-radius:10px}.rt-bt .rt-car .rt-h{font-size:clamp(26px,2.7vw,38px)}.rt-bt .rt-vs{width:56px}.rt-bt .rt-vs span{width:56px;height:56px;font-size:26px;flex:none}.rt-bt .rt-car .rt-pick{margin-top:14px}.rt-bt .rt-pct{font-size:32px;margin-top:8px}.rt-bt .rt-car .rt-tag{font-size:84px}",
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
    /* facts */
    ".rt-facts{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}",
    ".rt-fact{background:#121212;border:1px solid var(--l);position:relative;overflow:hidden;transition:transform .35s,border-color .35s,box-shadow .35s}",
    ".rt-fact:hover{transform:translateY(-6px);border-color:var(--r);box-shadow:0 24px 50px -24px rgba(224,62,45,.55)}",
    ".rt-fact-img{position:relative;aspect-ratio:16/10;overflow:hidden;background:#1a1a1a}",
    ".rt-fact-img img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.2,.8,.2,1),filter .5s;filter:saturate(.85) contrast(1.05)}",
    ".rt-fact:hover .rt-fact-img img{transform:scale(1.07);filter:none}",
    ".rt-fact-img:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 55%,rgba(13,13,13,.75));pointer-events:none}",
    ".rt-fact-img b,.rt-fact-n{position:absolute;top:12px;left:14px;font-family:'Bebas Neue';font-weight:400;font-size:30px;line-height:1;background:var(--r);padding:6px 10px 3px;z-index:1}",
    ".rt-fact-n{position:static;display:inline-block;margin:24px 0 0 24px}",
    ".rt-cred{position:absolute;right:8px;bottom:6px;font-size:10px;color:rgba(255,255,255,.6);z-index:1;max-width:90%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rt-cred:hover{color:var(--w)}",
    ".rt-fact-b{padding:22px 24px 26px}.rt-fact .rt-h{font-size:30px;margin-bottom:8px}.rt-fact p{color:var(--m);margin:0}",
    ".rt-quiz-cta{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;margin-top:28px;background:#151515;border:1px solid var(--l);border-left:3px solid var(--r);border-radius:12px;padding:22px 26px;transition:border-color .2s}",
    ".rt-quiz-cta:hover{border-color:var(--r)}",
    ".rt-qc-k{display:block;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--r);margin-bottom:6px}",
    ".rt-quiz-cta b{font-family:'Bebas Neue',Impact,sans-serif;font-weight:400;font-size:26px;letter-spacing:.5px;color:#f0f0ee;line-height:1}",
    ".rt-qc-btn{flex-shrink:0;background:var(--r);color:#fff;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;padding:13px 22px;border-radius:3px;white-space:nowrap}",
    "@media(max-width:600px){.rt-quiz-cta{padding:20px}.rt-quiz-cta b{font-size:23px}.rt-qc-btn{width:100%;text-align:center}}",
    /* gear */
    ".rt-gear{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}",
    ".rt-g{border:1px solid var(--l);background:#121212;display:flex;flex-direction:column;transition:transform .35s,border-color .35s,box-shadow .35s}",
    ".rt-g:hover{transform:translateY(-6px);border-color:var(--r);box-shadow:0 24px 50px -24px rgba(224,62,45,.55)}",
    ".rt-g-img{position:relative;display:block;aspect-ratio:1/1;background:#f2f2f2;overflow:hidden}",
    ".rt-g-img img{width:100%;height:100%;object-fit:contain;padding:26px;transition:transform .6s cubic-bezier(.2,.8,.2,1)}.rt-g:hover .rt-g-img img{transform:scale(1.07)}",
    ".rt-g-b{padding:18px 18px 20px;display:flex;flex-direction:column;flex:1}",
    ".rt-g-b h3{font-family:'Bebas Neue';font-weight:400;font-size:26px;line-height:1;margin:0 0 8px}.rt-g-b p{color:var(--m);font-size:15px;margin:0 0 12px}",
    ".rt-g-meta{display:flex;align-items:baseline;gap:12px;margin-top:auto;padding-top:6px}.rt-g-price{font-family:'Bebas Neue';color:var(--r);font-size:30px;line-height:1}",
    ".rt-g-rate{font-size:13px;color:var(--w)}.rt-g-rate i{font-style:normal;color:var(--m)}",
    ".rt-g-btns{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}.rt-g-btns .rt-btn{padding:11px 14px;font-size:11px;flex:1;justify-content:center}",
    ".rt-disc{color:rgba(255,255,255,.4);font-size:12px;margin-top:18px}",
    /* gear page */
    ".rt-gp-hero{position:relative;overflow:hidden;padding:90px 0 30px}.rt-gp-hero .rt-h{font-size:clamp(64px,10vw,140px)}.rt-gp-hero .rt-h span{color:var(--r)}.rt-gp-hero p{color:var(--m);max-width:520px;margin:12px 0 28px}",
    ".rt-chips{display:flex;gap:10px;flex-wrap:wrap}",
    ".rt-chip{font-family:inherit;font-weight:700;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--w);background:transparent;border:1px solid var(--l);padding:11px 16px;cursor:pointer;transition:border-color .25s,background .25s}",
    ".rt-chip i{font-style:normal;color:var(--r);margin-left:4px}.rt-chip:hover{border-color:var(--r)}.rt-chip.rt-on{background:var(--r);border-color:var(--r)}.rt-chip.rt-on i{color:var(--w)}",
    /* stats ticker */
    ".rt-ticker{border-top:1px solid var(--l);border-bottom:1px solid var(--l);overflow:hidden;white-space:nowrap;background:var(--r)}",
    ".rt-ticker div{display:inline-block;padding:14px 0;animation:rt-marq 50s linear infinite}",
    ".rt-ticker span{font-family:'Bebas Neue';font-size:24px;letter-spacing:.06em;margin:0 26px}.rt-ticker span:after{content:'\\25C6';margin-left:52px;font-size:12px;vertical-align:middle;opacity:.6}",
    "@keyframes rt-marq{to{transform:translateX(-50%)}}",
    /* videos */
    ".rt-vids{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}",
    ".rt-vid{position:relative;aspect-ratio:9/16;border:1px solid var(--l);background:#151515;overflow:hidden;transition:border-color .3s,transform .3s}",
    ".rt-vid:hover{border-color:var(--r);transform:translateY(-4px)}",
    ".rt-vid iframe{position:absolute;inset:0;width:100%;height:100%;border:0;z-index:3;background:#000}",
    ".rt-vid[data-fb]{cursor:pointer}.rt-vid-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.75;transition:opacity .4s,transform .8s cubic-bezier(.2,.8,.2,1)}.rt-vid:hover .rt-vid-img{opacity:1;transform:scale(1.05)}",
    ".rt-vid-n{font-family:'Bebas Neue';font-size:120px;line-height:.8;color:transparent;-webkit-text-stroke:1.5px rgba(224,62,45,.55);position:absolute;top:18px;left:18px}",
    ".rt-playing .rt-vid-t,.rt-playing .rt-vid-ph{display:none}",
    ".rt-retry{position:absolute;top:10px;right:10px;z-index:4;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(13,13,13,.75);color:#fff;font-size:19px;line-height:1;cursor:pointer;opacity:.55;transition:opacity .2s,background .2s}.rt-retry:hover{opacity:1;background:var(--r)}",
    ".rt-pv{position:relative}.rt-pv .rt-retry{top:18px;right:18px}",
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
    ".rt-thumbs{display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:14px;margin-top:40px}",
    ".rt-thumb{position:relative;overflow:hidden;border:1px solid var(--l);aspect-ratio:9/19.5;transition:border-color .3s}",
    ".rt-thumb img{width:100%;height:100%;object-fit:cover;transition:transform .6s cubic-bezier(.2,.8,.2,1),filter .4s;filter:saturate(.9) brightness(.85)}",
    ".rt-thumb:hover{border-color:var(--r)}.rt-thumb:hover img{transform:scale(1.07);filter:none}",
    ".rt-thumbs:not(.rt-open) .rt-more{display:none}.rt-more-wrap{text-align:center;margin-top:28px}",
    ".rt-thumb span{position:absolute;left:0;right:0;bottom:0;padding:22px 10px 10px;background:linear-gradient(transparent,rgba(0,0,0,.85));font-family:'Bebas Neue';font-size:20px;text-align:center;transform:translateY(100%);transition:transform .35s}",
    ".rt-thumb:hover span{transform:none}",
    /* car vault */
    ".rt-vcards{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}",
    ".rt-vc-s{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;border-top:1px solid var(--l);margin-top:14px;padding-top:12px}",
    ".rt-vc-s b{display:block;font-family:'Bebas Neue',Impact,sans-serif;font-weight:400;font-size:22px;line-height:1.1}",
    ".rt-vc-s span{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--m)}",
    ".rt-vc-k{font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--r);margin-bottom:6px}",
    ".rt-vault-cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:30px}",
    ".rt-vcards .rt-art-img.rt-ph{animation:rt-pulse 1.4s ease-in-out infinite}@keyframes rt-pulse{50%{opacity:.5}}",
    /* articles */
    ".rt-arts{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}",
    ".rt-art{display:flex;flex-direction:column;border:1px solid var(--l);background:#121212;transition:transform .35s,border-color .35s,box-shadow .35s}",
    ".rt-art:hover{transform:translateY(-6px);border-color:var(--r);box-shadow:0 24px 50px -24px rgba(224,62,45,.55)}",
    ".rt-art-img{aspect-ratio:16/10;background:#1a1a1a;overflow:hidden;position:relative}",
    ".rt-art-img img{width:100%;height:100%;object-fit:cover;transition:transform .6s cubic-bezier(.2,.8,.2,1)}",
    ".rt-art-b p{color:var(--m);font-size:15px;margin:10px 0 0}",
    ".rt-art-big{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)}.rt-art-big .rt-art-img{aspect-ratio:auto;min-height:340px}.rt-art.rt-art-big .rt-art-b{padding:40px;justify-content:center}.rt-art.rt-art-big .rt-art-b .rt-h{font-size:clamp(36px,4vw,56px);flex:none}",
    /* subscribe modal */
    ".rt-modal{background:transparent;overflow:visible;position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;padding:18px;opacity:0;transition:opacity .3s}.rt-modal.rt-open{opacity:1}",
    ".rt-modal-bg{position:absolute;inset:0;background:rgba(0,0,0,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}",
    ".rt-modal-box{position:relative;width:100%;max-width:460px;max-height:calc(100vh - 36px);overflow:auto;background:var(--k);border:1px solid var(--l);border-top:4px solid var(--r);padding:34px 30px 26px;transform:translateY(24px) scale(.97);transition:transform .4s cubic-bezier(.2,.8,.2,1);box-shadow:0 40px 90px -30px rgba(224,62,45,.6)}",
    ".rt-open .rt-modal-box{transform:none}.rt-modal-box .rt-h{font-size:52px}.rt-modal-box .rt-h span{color:var(--r)}.rt-modal-box p{color:var(--m);margin:10px 0 18px}",
    ".rt-modal-box iframe{display:block;width:100%;height:330px;border:0;background:transparent}",
    ".rt-x{position:absolute;top:10px;right:12px;width:40px;height:40px;background:none;border:0;color:var(--w);font-size:30px;line-height:1;cursor:pointer;opacity:.7}.rt-x:hover{opacity:1;color:var(--r)}",
    ".rt-art:hover .rt-art-img img{transform:scale(1.06)}",
    ".rt-art-img.rt-noimg{background:repeating-linear-gradient(-24deg,#151515 0 22px,#1a1a1a 22px 23px)}",
    ".rt-art-tag{position:absolute;top:14px;left:14px;background:var(--r);font-weight:700;font-size:11px;letter-spacing:.16em;text-transform:uppercase;padding:5px 10px}",
    ".rt-art-b{padding:22px 22px 26px;display:flex;flex-direction:column;flex:1}",
    ".rt-art-b .rt-h{font-size:30px;line-height:1;flex:1}",
    ".rt-art-b em{font-style:normal;font-weight:700;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--r);margin-top:18px;display:inline-flex;gap:8px;transition:gap .3s}",
    ".rt-art:hover em{gap:14px}",
    /* follow + footer */
    ".rt-follow{text-align:center;padding:70px 0;overflow:hidden;position:relative}",
    ".rt-follow .rt-h{font-size:clamp(40px,8vw,104px);white-space:nowrap}.rt-follow .rt-h span{color:var(--r)}",
    ".rt-follow p{color:var(--m);margin:14px auto 26px;max-width:640px}",
    ".rt-socials{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}",
    ".rt-foot{border-top:1px solid var(--l);padding:28px 0;color:rgba(255,255,255,.45);font-size:13px}",
    ".rt-foot .rt-wrap{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}.rt-foot a:hover{color:var(--r)}",
    /* tiles (bento launcher) */
    ".rt-tiles{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:150px;gap:16px;grid-auto-flow:dense}",
    ".rt-tile{position:relative;border:1px solid var(--l);background:#151515;border-radius:14px;padding:22px 24px;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;color:var(--w);transition:border-color .3s,transform .3s,box-shadow .3s}",
    ".rt-tile:hover{border-color:var(--r);transform:translateY(-4px);box-shadow:0 24px 50px -24px rgba(224,62,45,.55)}",
    ".rt-tile .rt-tk{font-family:'Bebas Neue',Impact,sans-serif;font-weight:400;font-size:30px;line-height:.95;position:relative;z-index:2}",
    ".rt-tile .rt-ts{font-size:14px;color:var(--m);margin-top:5px;position:relative;z-index:2}",
    ".rt-tile.rt-big{grid-column:span 2;grid-row:span 2}.rt-tile.rt-w{grid-column:span 2}.rt-tile.rt-tall{grid-column:span 2;grid-row:span 3}.rt-tile.rt-full{grid-column:span 4}",
    ".rt-tile.rt-big .rt-tk{font-size:clamp(40px,4.4vw,58px)}.rt-tile.rt-big .rt-ts{font-size:16px}",
    ".rt-tile-img{position:absolute;inset:0;z-index:0;background:#1a1a1a}.rt-tile-img img{width:100%;height:100%;object-fit:cover;filter:saturate(.9) brightness(.82);transition:transform .8s cubic-bezier(.2,.8,.2,1)}",
    ".rt-tile:hover .rt-tile-img img{transform:scale(1.06)}",
    ".rt-tile-img:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 32%,rgba(13,13,13,.92))}",
    ".rt-tile.rt-ph .rt-ts{color:#dcdcda}",
    ".rt-tile.rt-fact-t .rt-tile-img:after{background:linear-gradient(rgba(11,11,11,.74),rgba(11,11,11,.52))}",
    ".rt-tile.rt-fact-t .rt-fk{font-size:13px;letter-spacing:.2em}",
    ".rt-soon{position:absolute;top:16px;right:16px;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--r);border:1px solid rgba(224,62,45,.55);border-radius:20px;padding:3px 11px;z-index:3}",
    ".rt-tile.rt-fact-t{justify-content:space-between}",
    ".rt-fk{font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--r);position:relative;z-index:2}",
    ".rt-ft{font-weight:500;font-size:18px;line-height:1.32;color:#fff;position:relative;z-index:2;margin:6px 0}",
    ".rt-fm{font-size:12px;color:var(--m);position:relative;z-index:2}",
    /* games */
    ".rt-gms{display:grid;grid-template-columns:repeat(2,1fr);gap:22px}",
    ".rt-gm{position:relative;border:1px solid var(--l);border-radius:14px;overflow:hidden;min-height:230px;display:flex;flex-direction:column;justify-content:flex-end;padding:28px;color:var(--w);background:#151515;transition:border-color .3s,transform .3s,box-shadow .3s}",
    ".rt-gm:hover{border-color:var(--r);transform:translateY(-4px);box-shadow:0 24px 50px -24px rgba(224,62,45,.55)}",
    ".rt-gm-img{position:absolute;inset:0;z-index:0;background:#1a1a1a}.rt-gm-img img{width:100%;height:100%;object-fit:cover;filter:saturate(.95) brightness(.72);transition:transform .8s cubic-bezier(.2,.8,.2,1)}.rt-gm:hover .rt-gm-img img{transform:scale(1.05)}",
    ".rt-gm-img:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 28%,rgba(13,13,13,.92))}",
    ".rt-gk{position:relative;z-index:2;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--r);margin-bottom:10px}",
    ".rt-gm .rt-h{position:relative;z-index:2;font-size:clamp(34px,4vw,44px)}",
    ".rt-gm p{position:relative;z-index:2;color:#cfcfca;font-size:15px;margin:8px 0 0;max-width:430px}",
    ".rt-gplay{position:relative;z-index:2;margin-top:16px;font-weight:700;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#fff;display:inline-flex;gap:8px;transition:gap .3s}.rt-gm:hover .rt-gplay{gap:14px}",
    "@media(max-width:900px){.rt-tiles{grid-template-columns:repeat(2,1fr)}.rt-tile.rt-big{grid-column:span 2;grid-row:span 2}.rt-tile.rt-tall{grid-column:span 2;grid-row:span 2}.rt-tile.rt-full{grid-column:span 2}.rt-gms{grid-template-columns:1fr}}",
    "@media(max-width:600px){.rt-tiles{grid-auto-rows:132px;gap:12px}.rt-tile{padding:16px 18px}.rt-tile .rt-tk{font-size:24px}.rt-tile.rt-big .rt-tk{font-size:38px}.rt-ft{font-size:16px}.rt-vtile .rt-tk{font-size:28px}}",
    /* video swiper tile */
    ".rt-vtile{padding:0;background:#0b0b0b}",
    ".rt-vswipe{position:absolute;inset:0;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}.rt-vswipe::-webkit-scrollbar{display:none}",
    ".rt-vslide{position:relative;flex:0 0 100%;scroll-snap-align:center;display:flex;align-items:center;justify-content:center;background:#0b0b0b;overflow:hidden}",
    ".rt-vslide iframe{width:100%;height:100%;border:0;background:#000;z-index:2}",
    ".rt-vph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(-24deg,transparent 0 22px,rgba(255,255,255,.03) 22px 23px)}",
    ".rt-vcap{position:absolute;left:0;right:0;bottom:0;padding:34px 14px 12px;background:linear-gradient(transparent,rgba(0,0,0,.85));font-family:'Bebas Neue';font-size:22px;pointer-events:none;z-index:1}",
    ".rt-vmore{flex-direction:column;gap:8px;text-decoration:none;color:var(--w);background:#151515}.rt-vmore .rt-tk{font-family:'Bebas Neue',Impact,sans-serif;font-size:34px}.rt-vmore .rt-ts{color:var(--r);font-weight:700;letter-spacing:.1em;text-transform:uppercase;font-size:13px}",
    ".rt-varr{position:absolute;top:50%;transform:translateY(-50%);z-index:5;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(11,11,11,.72);color:#fff;font-size:24px;line-height:38px;text-align:center;padding:0;cursor:pointer;opacity:.55;transition:opacity .2s,background .2s}.rt-varr:hover{opacity:1;background:var(--r)}",
    ".rt-vprev{left:10px}.rt-vnext{right:10px}",
    ".rt-vlabel{position:absolute;top:12px;left:14px;z-index:5;font-family:'Bebas Neue';font-size:20px;color:#fff;background:rgba(11,11,11,.6);padding:3px 11px;border-radius:6px;pointer-events:none}",
    ".rt-vdots{position:absolute;bottom:12px;left:0;right:0;display:flex;gap:7px;justify-content:center;z-index:5;pointer-events:auto}",
    ".rt-vdot{width:7px;height:7px;border-radius:50%;border:0;padding:0;background:rgba(255,255,255,.4);cursor:pointer}.rt-vdot.rt-on{background:var(--r)}",
    /* reveal */
    ".rt-rv{opacity:0;transform:translateY(34px);transition:opacity .9s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i,0)*90ms)}",
    ".rt-rv.rt-in{opacity:1;transform:none}",
    /* responsive */
    "@media(max-width:900px){.rt-burger{display:flex}.rt-menu{display:flex;position:fixed;top:64px;left:0;right:0;flex-direction:column;gap:0;background:#0d0d0d;border-bottom:1px solid var(--l);padding:6px 18px 16px;opacity:0;transform:translateY(-8px);pointer-events:none;transition:opacity .25s,transform .25s;z-index:60}.rt-nav.rt-open .rt-menu{opacity:1;transform:none;pointer-events:auto}.rt-menu a{padding:15px 2px;font-size:14px;border-bottom:1px solid rgba(255,255,255,.08)}.rt-menu a:after{display:none}.rt-menu-sub{display:block;text-align:left;width:100%;padding:15px 2px}.rt-vids,.rt-arts,.rt-facts,.rt-vcards{grid-template-columns:1fr 1fr}.rt-gear{grid-template-columns:repeat(2,minmax(0,1fr))}.rt-hero-grid{grid-template-columns:minmax(0,1fr);grid-template-areas:'top' 'vid' 'side'}.rt-hero-top{text-align:center}.rt-hero-top .rt-kicker{justify-content:center}.rt-hero-vid{margin-bottom:32px;max-width:300px}.rt-hero-note{text-align:center}.rt-hero-cta{justify-content:center}.rt-wp{grid-template-columns:1fr;gap:40px}.rt-wp-info{text-align:center}.rt-wp-info p{margin-left:auto;margin-right:auto}.rt-wp-info .rt-kicker{justify-content:center}}",
    "@media(max-width:600px){.rt-root{font-size:16px}.rt-sec{padding:44px 0}.rt-follow .rt-h{white-space:normal}.rt-wrap{padding:0 18px}.rt-vids{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;margin:0 -18px;padding:0 18px 6px;scrollbar-width:none}.rt-vid{flex:0 0 68%;scroll-snap-align:center}.rt-vid-t{font-size:18px;padding:30px 10px 10px}.rt-arts,.rt-facts,.rt-vcards{grid-template-columns:1fr}.rt-art-big{display:flex}.rt-art-big .rt-art-img{aspect-ratio:16/10;min-height:0}.rt-art-big .rt-art-b{padding:22px}.rt-gear{gap:12px}.rt-g-b{padding:12px 12px 14px}.rt-g-b h3{font-size:20px}.rt-g-b p{display:none}.rt-g-price{font-size:24px}.rt-g-rate{display:none}.rt-g-img img{padding:14px}.rt-g-btns .rt-btn{padding:10px 8px;font-size:10px;letter-spacing:.08em}.rt-battle{grid-template-columns:1fr;gap:0}.rt-car,.rt-car.rt-b{text-align:center;padding:24px 20px}.rt-car.rt-a{padding-bottom:46px}.rt-car.rt-b{padding-top:46px}.rt-car .rt-tag{display:none}.rt-vs{width:auto;height:0;z-index:3}.rt-vs span{width:64px;height:64px;font-size:30px}.rt-car.rt-b .rt-bar{left:0;right:auto}.rt-thumbs{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.rt-nav .rt-btn{display:none}.rt-bt .rt-car.rt-a{padding-bottom:42px}.rt-bt .rt-car.rt-b{padding-top:42px}.rt-bt .rt-vs{width:auto;height:0}}",
    "@media(max-width:900px){.rt-s2{display:none}.rt-hero{min-height:680px}.rt-tile.rt-bt{height:auto;flex-direction:column;align-items:stretch}.rt-bt-l{padding:28px 20px 24px}.rt-bt .rt-bt-v{order:-1;flex:none;height:min(560px,72vh);aspect-ratio:9/16;align-self:center;border-width:0}" +
    ".rt-word{font-size:min(36vw,24vh);line-height:.82;top:2.5%;white-space:normal}.rt-word span{display:block}.rt-hfade{height:44%;background:linear-gradient(transparent,rgba(13,13,13,.86) 30%,#0d0d0d 62%)}" +
    ".rt-hbar{bottom:22px}.rt-hbar .rt-wrap{grid-template-columns:1fr;gap:16px;justify-items:center}.rt-hmid{order:-1}.rt-hero-cta{justify-content:center}.rt-lights{flex-direction:row;align-items:center;order:2}.rt-lights>span{min-width:112px}.rt-hero-cta .rt-btn{padding:14px 18px;font-size:13px;letter-spacing:.08em}}",
    "@media(max-width:380px){.rt-hero-cta .rt-ghost{display:none}}",
    "@media(prefers-reduced-motion:reduce){.rt-root *,.rt-root *:before,.rt-root *:after{animation:none!important;transition:none!important}.rt-rv{opacity:1;transform:none}.rt-lines{display:none}}"
  ].join("");

  // The dark car. Everything decorative sits in .rt-hz (aria-hidden); the picker, title and buttons sit on top.
  function hero() {
    var H = C.hero, smoke = "background-image:url('" + esc(H.art) + "smoke.webp')";
    return '<section class="rt-hero" id="rt-top"><div class="rt-hz" aria-hidden="true">' +
      '<div class="rt-smoke" data-m="-30" style="' + smoke + '"><i></i></div><div class="rt-amb"></div>' +
      '<div class="rt-word" data-m="-18"><span>' + H.word.map(esc).join("</span><span>") + "</span></div>" +
      '<canvas class="rt-3d"></canvas>' +
      '<div class="rt-smoke rt-s2" style="' + smoke + ';opacity:.12"><i></i></div><div class="rt-hfade"></div></div>' +
      '<div class="rt-hbar"><div class="rt-wrap">' +
        '<div class="rt-lights"><span>Headlights: <b>' + esc(H.lights[0].name) + '</b></span><div role="group" aria-label="Headlight colour">' + H.lights.map(function (l, i) {
          return '<button type="button" style="--c:' + esc(l.color) + '" aria-label="' + esc(l.name) + '" aria-pressed="' + (i === 0) + '"><i></i></button>'; }).join("") + "</div></div>" +
        '<div class="rt-hmid"><h1 class="rt-h">' + esc(H.title) + "</h1><p>" + esc(H.text) + "</p></div>" +
        '<div class="rt-hero-cta"><a class="rt-btn" href="#rt-tiles">Explore the garage</a></div>' +
      "</div></div></section>";
  }

  // The car follows the mouse, or a finger dragged sideways, and sways by itself when left alone. Stops when off screen.
  function heroMotion(root) {
    var h = root.querySelector(".rt-hero"); if (!h) return;
    var L = C.hero.lights, name = h.querySelector(".rt-lights b"), btns = h.querySelectorAll(".rt-lights button"), cv = h.querySelector("canvas"), deep = h.querySelectorAll("[data-m]"), amb = h.querySelector(".rt-amb"), word = h.querySelector(".rt-word");
    var car = null, pick = 0, tx = -.5, ty = 0, x = -.5, y = 0, last = -1e4, idle0 = 0, boost = 0, seen = true, raf = 0, born = 0, blink = 0, drag = null, slow = 0, prev = 0;
    var START = [[0, 0], [260, .7], [330, .04], [560, 1], [640, .2], [860, .3], [960, 1]];   // lights stutter on: [ms, power]
    function light(i, first) {
      pick = i; name.textContent = L[i].name; amb.style.backgroundColor = L[i].bg[0]; amb.style.opacity = L[i].bg[1]; if (car) car.light(L[i], first || RM ? 0 : 650);
      Array.prototype.forEach.call(btns, function (b, n) { b.setAttribute("aria-pressed", n === i); });
    }
    // Phones and tablets: the two-line word ends just behind the roof, so THERAPY stays readable. Same camera sums as hero3d.js (dist, roof).
    function fit() {
      var w = h.offsetWidth, H = h.offsetHeight, a = w / H; if (innerWidth > 900) { word.style.top = word.style.fontSize = ""; return; }
      var d = Math.max(a < 1 ? 0 : 8.8, 2.1 + 1.9 / ((a < 1 ? .80 : .50) * .3347 * a)), n = Math.tan(Math.atan(.53 / (d - .2)) + Math.atan(.12 / d)) / .16734;
      var roof = H * (.455 - n / 2), fs = Math.min(w * .36, (roof - 10) / 1.42);
      word.style.fontSize = fs + "px"; word.style.top = Math.max(0, roof - fs * 1.42) + "px";
    }
    fit(); addEventListener("resize", fit);
    function paint(p, sc) { car.draw({ yaw: x * (cv.clientWidth < 700 ? .18 : .21), pitch: y, power: p, boost: boost, scroll: sc || 0 }); }
    Array.prototype.forEach.call(btns, function (b, i) { b.addEventListener("click", function () { light(i); if (RM && car) paint(1); track("hero-lights", { color: L[i].name }); }); });
    h.addEventListener("pointermove", function (e) {
      var r = h.getBoundingClientRect();
      if (e.pointerType === "touch") { if (drag) { tx = Math.max(-1, Math.min(1, drag.x + (e.clientX - drag.at) / r.width * 2.6)); last = performance.now(); } return; }
      tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * -2; last = performance.now();
    }, { passive: true });
    h.addEventListener("pointerdown", function (e) { if (e.target.closest("a,button")) return; boost = 1; if (e.pointerType === "touch") drag = { x: x, at: e.clientX }; });
    ["pointerup", "pointercancel"].forEach(function (n) { h.addEventListener(n, function () { drag = null; }); });
    function frame(t) {
      raf = 0; if (!car || !seen || document.hidden) { prev = 0; return; }
      if (!born) { born = t; blink = t + 7000; cv.classList.add("rt-on"); }
      if (t - last > 2600 && !drag) { if (!idle0) idle0 = t - Math.asin(Math.max(-1, Math.min(1, x / .8))) * 2600; tx = Math.sin((t - idle0) / 2600) * .8; ty = Math.sin(t / 3400) * .3; } else idle0 = 0;
      x += (tx - x) * .075; y += (ty - y) * .075; boost *= .93;
      if (t > blink) { boost = 1; blink = t + 8000 + Math.random() * 6000; }
      var p = 1, sc = Math.min(1, Math.max(0, scrollY / h.offsetHeight)); START.forEach(function (k) { if (t - born >= k[0]) p = k[1]; });
      paint(p, sc);
      Array.prototype.forEach.call(deep, function (d) { d.style.transform = "translate3d(" + (x * d.getAttribute("data-m") * Math.min(1, h.offsetWidth / 1300)) + "px," + (y * 6 - sc * 30) + "px,0)"; });
      if (prev && t - born > 1500 && slow < 40) { slow = t - prev > 30 ? slow + 1 : Math.max(0, slow - 1); if (slow === 40) car.lighter(); }   // weak phone: fewer pixels
      prev = t; go();
    }
    function go() { if (!raf && !RM) raf = requestAnimationFrame(frame); }
    function still() { var i = new Image(); i.className = "rt-3d-still"; i.alt = ""; i.src = C.hero.art + "car.webp"; cv.parentNode.replaceChild(i, cv); }
    try {
      import(new URL(C.hero.art + "hero3d.js", location.href).href).then(function (m) { return m.makeCar(cv, { bin: C.hero.art + "car.bin" }); }).then(function (c) {
        car = c; light(pick, true); if (RM) { paint(1); cv.classList.add("rt-on"); addEventListener("resize", function () { paint(1); }); } else go();
      }).catch(still);
    } catch (e) { still(); }
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; if (seen) go(); }).observe(h);
    document.addEventListener("visibilitychange", go);
  }

  // Sound Battle: full-width tile above the grid. vote() finds its buttons by class.
  function battleTile() {
    var b = C.battle;
    function car(side, d) {
      return '<button class="rt-car rt-' + side + '" data-side="' + side + '" type="button"><span class="rt-tag">' + side.toUpperCase() + "</span>" +
        '<h3 class="rt-h">' + esc(d.name) + "</h3><small>" + esc(d.spec) + "</small>" +
        '<span class="rt-pick">Tap to vote &rarr;</span><span class="rt-pct"></span><span class="rt-bar"></span></button>';
    }
    return '<div class="rt-tile rt-bt rt-rv" id="rt-battle" style="--i:0"><div class="rt-bt-l"><div class="rt-kicker">Sound Battle #' + esc(b.number) + "</div>" +
      '<h2 class="rt-h">Which one <span>sounds</span> better?</h2><p>Turn the sound up, hit play, then pick your winner.</p>' +
      '<div class="rt-battle">' + car("a", b.a) + '<div class="rt-vs"><span>VS</span></div>' + car("b", b.b) + '</div><div class="rt-hero-note" aria-live="polite"></div></div>' +
      (b.video ? '<div class="rt-bt-v rt-vid" data-fb="' + esc(b.video) + '"></div>' : "") + "</div>";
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
    var v = C.videos.slice(0, C.videosShown || 3), cards = "";
    if (!v.length) v = [{}, {}, {}];
    v.forEach(function (x, i) {
      cards += '<div class="rt-vid rt-rv" style="--i:' + (i % 3) + '"' + (x.url ? ' data-fb="' + esc(x.url) + '"' : "") + ">" +
        '<div class="rt-vid-ph"><span class="rt-play"></span>' + (x.url ? "" : "<span>New video soon</span>") + "</div>" +
        (x.title ? '<div class="rt-vid-t">' + esc(x.title) + "</div>" : "") + "</div>";
    });
    return '<section class="rt-sec" id="rt-videos"><div class="rt-wrap">' + head("Most watched", "Videos", "All videos", C.videosLink || C.socials.tiktok || C.socials.facebook) +
      '<div class="rt-vids">' + cards + "</div></div></section>";
  }

  // Car Vault teaser: the cards are filled from cars.json on the Vault site, so new cars appear on their own.
  function vault() {
    if (!C.vaultUrl) return "";
    var ph = "";
    for (var i = 0; i < 3; i++) ph += '<div class="rt-art"><div class="rt-art-img rt-ph"></div><div class="rt-art-b"><div class="rt-vc-k">&nbsp;</div><h3 class="rt-h">&nbsp;</h3></div></div>';
    var u = C.vaultUrl.replace(/\/?$/, "/");
    return '<section class="rt-sec" id="rt-vault"><div class="rt-wrap">' + head("Specs, stories, head-to-heads", "The Car <span>Vault</span>", "Open the Vault", u) +
      '<div class="rt-vcards">' + ph + '</div><div class="rt-vault-cta rt-rv"><a class="rt-btn" href="' + esc(u) + 'compare/">Compare any two cars</a>' +
      '<a class="rt-btn rt-ghost" href="' + esc(u) + '">Browse all cars</a></div></div></section>';
  }
  function vaultLoad(root) {
    var sec = root.querySelector("#rt-vault"); if (!sec) return;
    var u = C.vaultUrl.replace(/\/?$/, "/");
    fetch(u + "cars.json").then(function (r) { return r.json(); }).then(function (D) {
      var all = D.cars || [], by = {}; all.forEach(function (c) { by[c.id] = c; });
      var pick = (C.vaultCars || []).map(function (id) { return by[id]; }).filter(Boolean);
      if (pick.length < 3) {
        var rest = all.filter(function (c) { return pick.indexOf(c) < 0; }).sort(function () { return Math.random() - .5; });
        pick = pick.concat(rest).slice(0, 3);
      }
      if (!pick.length) throw new Error("no cars");
      sec.querySelector(".rt-vcards").innerHTML = pick.map(function (c, i) {
        var stats = [[c.power, "Power"], [c.zero100, "0\u2013100"], [c.top, "Top speed"], [c.torque, "Torque"], [c.drivetrain, "Drive"]]
          .filter(function (x) { return x[0]; }).slice(0, 3)
          .map(function (x) { return "<div><b>" + esc(x[0]) + "</b><span>" + x[1] + "</span></div>"; }).join("");
        var url = /^https?:/.test(c.url) ? c.url : u + c.url.replace(/^\//, "");
        return '<a class="rt-art rt-rv rt-in" style="--i:' + i + '" href="' + esc(url) + '"><div class="rt-art-img"><img loading="lazy" src="' + esc(c.img) + '" alt="' + esc(c.name) + '"></div>' +
          '<div class="rt-art-b"><div class="rt-vc-k">' + esc(c.make) + (c.years ? " · " + esc(c.years) : "") + '</div><h3 class="rt-h">' + esc(c.model) + "</h3>" +
          '<div class="rt-vc-s">' + stats + "</div></div></a>";
      }).join("");
    }).catch(function () { sec.parentNode.removeChild(sec); });
  }

  function walls() {
    var w = C.wallpapers; if (!w.length) return "";
    var top = w[0], shown = C.wallpapersShown || 6, more = C.wallsUrl || "#rt-walls", thumbs = "";
    w.slice(0, shown).forEach(function (x, i) {
      thumbs += '<a class="rt-thumb rt-rv" style="--i:' + i + '" href="' + esc(more) + '" target="_blank" rel="noopener">' +
        '<img loading="lazy" src="' + esc(wpThumb(x)) + '" alt="' + esc(x.name) + ' phone wallpaper"><span>' + esc(x.name) + "</span></a>";
    });
    return '<section class="rt-sec" id="rt-walls"><div class="rt-wrap"><div class="rt-wp">' +
      '<div class="rt-phone rt-rv"><img src="' + esc(wpThumb(top)) + '" alt="' + esc(top.name) + ' wallpaper"></div>' +
      '<div class="rt-wp-info"><div class="rt-kicker rt-rv">Free 4K wallpapers</div><h2 class="rt-h rt-rv" style="--i:1">' + esc(top.name) + "</h2>" +
      '<p class="rt-rv" style="--i:2">Full-resolution phone wallpapers for your lock screen — browse the whole collection and download any one free.</p>' +
      '<a class="rt-btn rt-rv" style="--i:3" href="' + esc(more) + '" target="_blank" rel="noopener">Browse all wallpapers &#8594;</a></div></div>' +
      '<div class="rt-thumbs" style="--n:' + Math.min(w.length, shown) + '">' + thumbs + "</div>" +
      "</div></section>";
  }

  // Picks this fortnight's facts from the pool (rotates every factsEveryDays, then loops).
  function currentFacts() {
    var all = C.facts, n = Math.min(C.factsShown || 6, all.length); if (!n) return [];
    var start = new Date((C.factsStart || "2026-12-14") + "T00:00:00").getTime();
    var period = Math.max(0, Math.floor((Date.now() - start) / ((C.factsEveryDays || 14) * 864e5)));
    var batches = Math.ceil(all.length / n), first = (period % batches) * n, out = [];
    for (var i = 0; i < n; i++) { var k = (first + i) % all.length; out.push({ f: all[k], k: k }); }
    return out;
  }

  function facts() {
    var c = "";
    currentFacts().forEach(function (x, i) {
      var f = x.f;
      c += '<div class="rt-fact rt-rv" style="--i:' + (i % 3) + '">' +
        (f.img ? '<div class="rt-fact-img"><img loading="lazy" src="' + esc(f.img) + '" alt="' + esc(f.title) + '"><b>#' + (x.k < 9 ? "0" : "") + (x.k + 1) + "</b>" +
          (f.by ? '<a class="rt-cred" href="' + esc(f.src || "#") + '" target="_blank" rel="noopener">Photo: ' + esc(f.by) + (f.lic ? " · " + esc(f.lic) : "") + "</a>" : "") + "</div>"
          : '<b class="rt-fact-n">#' + (x.k < 9 ? "0" : "") + (x.k + 1) + "</b>") +
        '<div class="rt-fact-b"><h3 class="rt-h">' + esc(f.title) + "</h3><p>" + esc(f.text) + "</p></div></div>";
    });
    return '<section class="rt-sec" id="rt-facts"><div class="rt-wrap">' + head("Did you know · new every 2 weeks", "Car facts") + '<div class="rt-facts">' + c + "</div>" +
      '<a class="rt-quiz-cta rt-rv" href="' + esc(C.quizUrl || "/quiz") + '" data-umami-event="quiz-open"><div><span class="rt-qc-k">Car quiz · 1 min</span><b>What car matches your personality?</b></div><span class="rt-qc-btn">Take the quiz &rarr;</span></a>' +
      "</div></section>";
  }

  // One car fact for the tile, rotating every couple of days.
  function factOfNow() {
    var all = C.facts; if (!all || !all.length) return null;
    var start = new Date((C.factsStart || "2026-12-14") + "T00:00:00").getTime();
    var i = Math.max(0, Math.floor((Date.now() - start) / (2 * 864e5))) % all.length;
    return all[i];
  }

  // Bento launcher. Replaces the old Videos / Vault / Wallpapers / Facts sections.
  function tiles() {
    var wp = (C.wallpapers && C.wallpapers[0]) || {}, fx = factOfNow(), TI = C.tileImg || {};
    var vault = esc(C.vaultUrl || "#"), walls = esc(C.wallsUrl || "#"), quiz = esc(C.quizUrl || "/quiz");
    var wTarget = C.wallsUrl ? ' target="_blank" rel="noopener"' : "";
    function bg(u) { return u ? '<span class="rt-tile-img"><img loading="lazy" src="' + esc(u) + '" alt=""></span>' : ""; }
    var s = "";
    s += '<a class="rt-tile rt-big rt-ph rt-rv" id="rt-tile-vault" style="--i:0" href="' + vault + '">' + bg(TI.vault) +
      '<div class="rt-tk">The Car Vault</div><div class="rt-ts">Specs, stories &amp; head-to-head battles</div></a>';
    var vids = (C.videos || []).slice(0, 3);
    var moreV = esc(C.videosLink || C.socials.instagram || C.socials.tiktok || "#");
    var vslides = vids.map(function (v) {
      return '<div class="rt-vslide" data-fb="' + esc(v.url) + '"><div class="rt-vph"><span class="rt-play"></span></div>' +
        (v.title ? '<span class="rt-vcap">' + esc(v.title) + "</span>" : "") + "</div>";
    }).join("");
    s += '<div class="rt-tile rt-tall rt-vtile rt-rv" id="rt-tile-videos" style="--i:1"><span class="rt-vlabel">Videos</span>' +
      '<div class="rt-vswipe">' + vslides +
      '<a class="rt-vslide rt-vmore" href="' + moreV + '" target="_blank" rel="noopener"><div class="rt-tk">More videos</div><div class="rt-ts">Watch them all on Instagram &rarr;</div></a></div>' +
      '<button class="rt-varr rt-vprev" type="button" aria-label="Previous video">&#8249;</button>' +
      '<button class="rt-varr rt-vnext" type="button" aria-label="Next video">&#8250;</button>' +
      '<div class="rt-vdots"></div></div>';
    s += '<a class="rt-tile rt-w rt-ph rt-rv" style="--i:2" href="' + walls + '"' + wTarget + '>' +
      bg(TI.wallpapers || wp.img) +
      '<div class="rt-tk">Wallpapers</div><div class="rt-ts">Free 4K phone downloads</div></a>';
    s += '<a class="rt-tile rt-ph rt-rv" style="--i:2" href="' + quiz + '" data-umami-event="quiz-open">' +
      bg(TI.quiz) +
      '<div class="rt-tk">What car are you?</div><div class="rt-ts">1-min quiz</div></a>';
    s += C.labUrl
      ? '<a class="rt-tile rt-ph rt-rv" style="--i:3" href="' + esc(C.labUrl) + '" data-umami-event="lab-open">' + bg(TI.lab) +
        '<div class="rt-tk">Garage Lab</div><div class="rt-ts">How your machine works</div></a>'
      : '<div class="rt-tile rt-rv" style="--i:3"><span class="rt-soon">Soon</span>' +
        '<div class="rt-tk">Garage Lab</div><div class="rt-ts">How your machine works</div></div>';
    s += '<div class="rt-tile rt-w rt-ph rt-fact-t rt-rv" style="--i:4">' +
      (fx && fx.img ? '<span class="rt-tile-img"><img loading="lazy" src="' + esc(fx.img) + '" alt=""></span>' : "") +
      '<div class="rt-fk">Car fact</div>' + (fx ? '<div class="rt-ft">' + esc(fx.text) + "</div>" : "") +
      '<div class="rt-fm">Changes every few days</div></div>';
    s += C.garageUrl
      ? '<a class="rt-tile rt-full rt-ph rt-rv" style="--i:5" href="' + esc(C.garageUrl) + '" data-umami-event="garage-open">' + bg(TI.garage) +
        '<div class="rt-tk">Dream Garage</div><div class="rt-ts">You have $1M. Which cars do you buy?</div></a>'
      : '<div class="rt-tile rt-full rt-rv" style="--i:5"><span class="rt-soon">Soon</span>' +
        '<div class="rt-tk">Dream Garage</div><div class="rt-ts">Build your fantasy garage on a budget</div></div>';
    return '<section class="rt-sec" id="rt-tiles"><div class="rt-wrap">' + head("Explore", "Pick your <span>lane</span>") + battleTile() +
      '<div class="rt-tiles">' + s + "</div></div></section>";
  }

  // Fills the Car Vault tile's photo from the live Vault (newest featured car).
  function tilesLoad(root) {
    var holder = root.querySelector("#rt-tile-vault .rt-tile-img"); if (!holder || !C.vaultUrl) return;
    var u = C.vaultUrl.replace(/\/?$/, "/");
    fetch(u + "cars.json").then(function (r) { return r.json(); }).then(function (D) {
      var all = D.cars || [], by = {}; all.forEach(function (c) { by[c.id] = c; });
      var pick = (C.vaultCars || []).map(function (id) { return by[id]; }).filter(Boolean)[0] || all[0];
      if (pick && pick.img) { var im = new Image(); im.alt = ""; im.loading = "lazy"; im.src = pick.img; holder.appendChild(im); }
    }).catch(function () {});
  }

  // Swipeable TikTok videos inside the Videos tile (3 videos + a "more" panel).
  function vswipe(root) {
    var strip = root.querySelector(".rt-vswipe"); if (!strip) return;
    var slides = strip.querySelectorAll(".rt-vslide"), dots = root.querySelector(".rt-vdots"), tile = root.querySelector("#rt-tile-videos");
    function load(sl) {
      if (!sl || sl.querySelector("iframe") || !sl.getAttribute("data-fb")) return;
      var src = embedSrc(sl.getAttribute("data-fb")); if (!src) return;
      var f = document.createElement("iframe"); f.src = src; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.title = "Rev.Therapy video";
      var ph = sl.querySelector(".rt-vph"); if (ph) ph.parentNode.removeChild(ph);
      sl.appendChild(f); sl.appendChild(retryBtn(f));
    }
    function at() { var c = strip.scrollLeft + strip.clientWidth / 2, idx = 0; Array.prototype.forEach.call(slides, function (s, i) { if (s.offsetLeft <= c) idx = i; }); return idx; }
    function to(i) { i = Math.max(0, Math.min(slides.length - 1, i)); var s = slides[i]; strip.scrollTo({ left: s.offsetLeft - (strip.clientWidth - s.offsetWidth) / 2, behavior: RM ? "auto" : "smooth" }); }
    function sync() { var i = at(); if (dots) Array.prototype.forEach.call(dots.children, function (d, j) { d.classList.toggle("rt-on", j === i); }); load(slides[i]); load(slides[i + 1]); }
    if (dots) Array.prototype.forEach.call(slides, function (s, i) { var d = document.createElement("button"); d.type = "button"; d.className = "rt-vdot" + (i === 0 ? " rt-on" : ""); d.setAttribute("aria-label", "Video " + (i + 1)); d.addEventListener("click", function () { to(i); }); dots.appendChild(d); });
    var pv = root.querySelector(".rt-vprev"), nx = root.querySelector(".rt-vnext");
    if (pv) pv.addEventListener("click", function () { to(at() - 1); });
    if (nx) nx.addEventListener("click", function () { to(at() + 1); });
    strip.addEventListener("scroll", function () { clearTimeout(strip._t); strip._t = setTimeout(sync, 120); }, { passive: true });
    if ("IntersectionObserver" in window && tile) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { load(slides[0]); io.disconnect(); } }); }, { threshold: 0.2 });
      io.observe(tile);
    } else { load(slides[0]); }
  }

  function games() {
    var G = C.games; if (!G || !G.length) return "";
    var cards = G.map(function (g, i) {
      return '<a class="rt-gm rt-rv" style="--i:' + (i % 2) + '" href="' + esc(g.url) + '" target="_blank" rel="noopener" data-umami-event="game-play">' +
        (g.img ? '<span class="rt-gm-img"><img loading="lazy" src="' + esc(g.img) + '" alt="' + esc(g.title) + '"></span>' : "") +
        '<div class="rt-gk">Free &middot; plays in your browser</div><h3 class="rt-h">' + esc(g.title) + "</h3>" +
        (g.tag ? "<p>" + esc(g.tag) + "</p>" : "") + '<span class="rt-gplay">Play now &rarr;</span></a>';
    }).join("");
    return '<section class="rt-sec" id="rt-games"><div class="rt-wrap">' +
      head("Play", "Driving <span>games</span>", C.gamesUrl ? "All games" : "", C.gamesUrl || "#") +
      '<div class="rt-gms">' + cards + "</div></div></section>";
  }

  function acard(a, i, big) {
    return '<a class="rt-art rt-rv' + (big ? " rt-art-big" : "") + '" style="--i:' + (i % 3) + '" href="' + esc(a.url) + '"' + (a.tag ? ' data-g="' + esc(a.tag) + '"' : "") + '><div class="rt-art-img' + (a.img ? "" : " rt-noimg") + '">' +
      (a.img ? '<img loading="lazy" src="' + esc(a.img) + '" alt="">' : "") + (a.tag ? '<span class="rt-art-tag">' + esc(a.tag) + "</span>" : "") +
      '</div><div class="rt-art-b"><h3 class="rt-h">' + esc(a.title) + "</h3>" + ((big || a.ex) && a.ex ? "<p>" + esc(a.ex) + "</p>" : "") + "<em>Read <span>&rarr;</span></em></div></a>";
  }

  function blogPage() {
    var A = C.articles; if (!A.length) return "";
    var tags = []; A.forEach(function (a) { if (a.tag && tags.indexOf(a.tag) < 0) tags.push(a.tag); });
    var chips = '<button class="rt-chip rt-on" data-g="">All <i>' + A.length + "</i></button>" + tags.map(function (g) {
      return '<button class="rt-chip" data-g="' + esc(g) + '">' + esc(g) + " <i>" + A.filter(function (a) { return a.tag === g; }).length + "</i></button>"; }).join("");
    return '<section class="rt-gp-hero"><div class="rt-glow"></div><div class="rt-wrap" style="position:relative"><div class="rt-kicker rt-rv">Guides, reviews, hacks</div>' +
      '<h1 class="rt-h rt-rv" style="--i:1">The <span>blog</span></h1><p class="rt-rv" style="--i:2">Straight answers on the gear, fixes and cars worth your money.</p>' +
      '<div class="rt-chips rt-rv" style="--i:3">' + chips + '</div></div></section>' +
      '<section class="rt-sec" style="border:0;padding-top:30px"><div class="rt-wrap"><div class="rt-arts rt-filter">' +
      A.map(function (a, i) { return acard(a, i, i === 0); }).join("") + "</div></div></section>";
  }

  function articles() {
    var c = "";
    C.articles.slice(0, 3).forEach(function (a, i) { c += acard(a, i, false); });
    return '<section class="rt-sec" id="rt-blog"><div class="rt-wrap">' + head("From the blog", "Articles", "All articles (" + C.articles.length + ")", C.blogUrl) + '<div class="rt-arts">' + c + "</div></div></section>";
  }

  function products() { var P = (typeof RT_PRODUCTS !== "undefined") ? RT_PRODUCTS : window.RT_PRODUCTS; return (P && P.length) ? P : null; }

  function gcard(p, i, full) {
    var stars = p.rating ? '<span class="rt-g-rate">&#9733; ' + esc(p.rating) + (p.reviews ? ' <i>(' + Number(p.reviews).toLocaleString("en-US") + ")</i>" : "") + "</span>" : "";
    return '<div class="rt-g rt-rv" style="--i:' + (i % 4) + '"><a class="rt-g-img" href="' + esc(p.url) + '" target="_blank" rel="sponsored nofollow noopener"><img loading="lazy" src="' + esc(p.img) + '" alt="' + esc(p.name) + '">' +
      (p.badge ? '<span class="rt-art-tag">' + esc(p.badge) + "</span>" : "") + '</a><div class="rt-g-b"><h3>' + esc(p.name) + "</h3>" +
      (full && p.hook ? "<p>" + esc(p.hook) + "</p>" : "") + '<div class="rt-g-meta"><span class="rt-g-price">' + esc(p.price) + "</span>" + stars + "</div>" +
      '<div class="rt-g-btns"><a class="rt-btn" href="' + esc(p.url) + '" target="_blank" rel="sponsored nofollow noopener">View on Amazon</a>' +
      (full && p.article ? '<a class="rt-btn rt-ghost" href="' + esc(p.article) + '">Review</a>' : "") + "</div></div></div>";
  }

  var DISC = '<p class="rt-disc">As an Amazon Associate, Rev.Therapy earns from qualifying purchases.</p>';

  function gear() {
    var P = products(); if (!P || !C.gear.length) return "";
    var c = "", i = 0;
    C.gear.forEach(function (n) { var p = P.filter(function (x) { return x.name === n; })[0]; if (p) c += gcard(p, i++, false); });
    if (!c) return "";
    return '<section class="rt-sec" id="rt-gear"><div class="rt-wrap">' + head("In the glovebox", "Gear we rate", C.gearUrl ? "All gear (" + P.length + ")" : "", C.gearUrl) + '<div class="rt-gear">' + c + "</div>" + DISC + "</div></section>";
  }

  function gearPage() {
    var P = products();
    if (!P) return '<section class="rt-sec"><div class="rt-wrap"><p>Gear is loading&hellip; refresh the page if nothing shows.</p></div></section>';
    var groups = []; P.forEach(function (p) { if (groups.indexOf(p.group) < 0) groups.push(p.group); });
    var chips = '<button class="rt-chip rt-on" data-g="">All <i>' + P.length + "</i></button>" + groups.map(function (g) {
      return '<button class="rt-chip" data-g="' + esc(g) + '">' + esc(g) + " <i>" + P.filter(function (p) { return p.group === g; }).length + "</i></button>"; }).join("");
    var cards = P.map(function (p, i) { return gcard(p, i, true).replace('<div class="rt-g ', '<div data-g="' + esc(p.group) + '" class="rt-g '); }).join("");
    return '<section class="rt-gp-hero"><div class="rt-glow"></div><div class="rt-wrap" style="position:relative"><div class="rt-kicker rt-rv">Tested, rated, worth it</div>' +
      '<h1 class="rt-h rt-rv" style="--i:1">Gear we <span>rate</span></h1><p class="rt-rv" style="--i:2">Everything we\'d actually keep in the car, the glovebox and the bathroom.</p>' +
      '<div class="rt-chips rt-rv" style="--i:3">' + chips + '</div></div></section><section class="rt-sec" style="border:0;padding-top:30px"><div class="rt-wrap"><div class="rt-gear rt-gear-all">' + cards + "</div>" + DISC + "</div></section>";
  }

  function chipsBehaviour(root) {
    root.addEventListener("click", function (e) {
      var c = e.target.closest && e.target.closest(".rt-chip"); if (!c) return;
      var g = c.getAttribute("data-g");
      Array.prototype.forEach.call(root.querySelectorAll(".rt-chip"), function (x) { x.classList.toggle("rt-on", x === c); });
      Array.prototype.forEach.call(root.querySelectorAll(".rt-gear-all .rt-g, .rt-filter .rt-art"), function (x) { x.style.display = (!g || x.getAttribute("data-g") === g) ? "" : "none"; x.classList.add("rt-in"); });
    });
  }

  function follow() {
    var s = C.socials;
    return '<section class="rt-sec rt-follow"><div class="rt-glow"></div><div class="rt-wrap" style="position:relative"><div class="rt-kicker rt-rv" style="justify-content:center">Daily car therapy</div>' +
      '<h2 class="rt-h rt-rv" style="--i:1">Don\'t miss <span>the next one</span></h2><p class="rt-rv" style="--i:2">New videos and sound battles every day. Follow wherever you scroll.</p>' +
      '<div class="rt-socials rt-rv" style="--i:3">' +
      (C.subscribeUrl ? '<button class="rt-btn rt-sub" type="button">Subscribe by email</button>' : "") +
      (s.facebook ? '<a class="rt-btn' + (C.subscribeUrl ? " rt-ghost" : "") + '" href="' + esc(s.facebook) + '" target="_blank" rel="noopener">Facebook</a>' : "") +
      (s.instagram ? '<a class="rt-btn rt-ghost" href="' + esc(s.instagram) + '" target="_blank" rel="noopener">Instagram</a>' : "") +
      (s.tiktok ? '<a class="rt-btn rt-ghost" href="' + esc(s.tiktok) + '" target="_blank" rel="noopener">TikTok</a>' : "") +
      '</div></div></section><footer class="rt-foot"><div class="rt-wrap"><span>&copy; ' + new Date().getFullYear() + ' Rev.Therapy</span><a href="mailto:contact.revtherapy@gmail.com">contact.revtherapy@gmail.com</a></div></footer>';
  }

  /* ---------- article pages ----------
     Paste at the very END of an article's Raw HTML block (or in a block below it):
       <div id="rt-article"></div>
       <script src="https://oanthony21.github.io/revtherapy-assets/products.js"></script>
       <script src="https://oanthony21.github.io/revtherapy-assets/home.js"></script>
     It swaps the old "Back to Home" bar for the full site menu, and adds "Keep reading"
     (3 related articles from the `articles` list), an email signup box and the footer.
     Optional: <div id="rt-article" data-tag="Detailing"> to choose which articles count as related. */
  var ART_CSS = [
    // Written to beat the article's own stylesheet (.rt-blog-page * reset, .rt-nav, .rt-blog-page a).
    ".rt-nav.rt-anav{display:block;padding:0;position:sticky;top:0;z-index:100;overflow:visible;background:rgba(13,13,13,.92);border-bottom:1px solid rgba(255,255,255,.1);font-size:17px;line-height:1.55;justify-content:normal}",
    ".rt-anav.rt-static{position:relative}",
    ".rt-anav .rt-wrap{max-width:1180px;margin:0 auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between;height:64px;gap:16px}",
    ".rt-anav a,.rt-anav a:hover{color:#fff;text-decoration:none}",
    ".rt-anav .rt-logo{font-family:'Bebas Neue',Impact,sans-serif;font-size:30px;letter-spacing:.04em;color:#fff}.rt-anav .rt-logo b{color:#E03E2D;font-weight:400}",
    ".rt-anav .rt-menu a{padding:6px 0}.rt-anav .rt-btn{padding:10px 18px;font-size:12px;color:#fff}",
    ".rt-anav .rt-burger span{margin:0 auto}",
    "@media(max-width:900px){.rt-anav .rt-menu{padding:6px 18px 16px}.rt-anav .rt-menu a,.rt-anav .rt-menu-sub{padding:15px 2px}}",
    "@media(max-width:600px){.rt-anav .rt-wrap{padding:0 18px}}",
    ".rt-blog-page>nav.rt-nav:not(.rt-anav),.rt-post-footer{display:none!important}",
    // Systeme.io blocks set to "center" would center the whole article: keep it left-aligned.
    ".rt-blog-page,#rt-article{text-align:left}",
    ".rt-arel .rt-arts{margin-top:4px}",
    ".rt-asub{display:flex;align-items:center;justify-content:space-between;gap:28px;flex-wrap:wrap;background:#121212;border:1px solid var(--l);border-left:4px solid var(--r);padding:34px 36px}",
    ".rt-asub .rt-h{font-size:clamp(38px,5vw,60px)}.rt-asub .rt-h span{color:var(--r)}.rt-asub p{color:var(--m);margin:10px 0 0;max-width:520px}",
    ".rt-go{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}",
    ".rt-go a{display:grid;grid-template-columns:1fr auto;gap:4px 14px;align-items:center;align-content:center;padding:20px 22px;background:#121212;border:1px solid var(--l);border-left:4px solid var(--r);color:#fff;text-decoration:none;transition:border-color .2s}.rt-go a:hover{border-color:var(--r)}",
    ".rt-go small{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--r)}.rt-go b{grid-column:1;font-size:18px;line-height:1.3}.rt-go i{grid-column:2;grid-row:1/3;font-style:normal;font-size:24px;color:var(--r)}",
    "@media(max-width:900px){.rt-go{grid-template-columns:1fr}}",
    ".rt-asub-btns{display:flex;gap:12px;flex-wrap:wrap}",
    "@media(max-width:600px){.rt-asub{padding:26px 22px}.rt-asub-btns,.rt-asub-btns .rt-btn{width:100%;justify-content:center}}"
  ].join("");

  function slugOf(u) { return String(u || "").replace(/^https?:\/\/[^\/]+/, "").replace(/[?#].*$/, "").replace(/\/+$/, "").toLowerCase(); }

  function related(tag) {
    var here = slugOf(location.pathname), A = C.articles, cur = null;
    A.forEach(function (a) { if (slugOf(a.url) === here) cur = a; });
    tag = tag || (cur && cur.tag);
    var others = A.filter(function (a) { return a !== cur && slugOf(a.url) !== here; });
    var same = others.filter(function (a) { return tag && a.tag === tag; });
    var rest = others.filter(function (a) { return same.indexOf(a) < 0; });
    return same.concat(rest).slice(0, 3);
  }

  // "Explore the garage": links from an article to the Vault, Lab and Wallpapers.
  function goLinks() {
    var here = slugOf(location.pathname), L = C.goDefault || [];
    C.articles.forEach(function (a) { if (slugOf(a.url) === here && a.go) L = a.go; });
    if (!L.length) return "";
    return '<section class="rt-sec"><div class="rt-wrap">' + head("Explore the garage", "Go <span>deeper</span>") + '<div class="rt-go">' + L.map(function (g) {
      return '<a href="' + esc(g.u) + '" data-umami-event="article-explore"><small>' + esc(g.k) + "</small><b>" + esc(g.t) + "</b><i>&rarr;</i></a>"; }).join("") + "</div></div></section>";
  }

  function articleEnd(tag) {
    var R = related(tag), cards = R.map(function (a, i) { return acard(a, i, false); }).join("");
    return (cards ? '<section class="rt-sec rt-arel"><div class="rt-wrap">' + head("Keep reading", "More from the <span>garage</span>", "All articles", C.blogUrl) + '<div class="rt-arts">' + cards + "</div></div></section>" : "") + goLinks() +
      '<section class="rt-sec"><div class="rt-wrap"><div class="rt-asub rt-rv"><div><div class="rt-kicker">Join the garage</div><h2 class="rt-h">Get the <span>next one</span> first</h2>' +
      "<p>New articles, car facts worth knowing and the gear we actually rate. No spam, unsubscribe any time.</p></div>" +
      '<div class="rt-asub-btns">' + (C.subscribeUrl ? '<button class="rt-btn rt-sub" type="button">Subscribe by email</button>' : "") +
      (C.gearUrl ? '<a class="rt-btn rt-ghost" href="' + esc(C.gearUrl) + '">Browse all gear</a>' : "") + "</div></div></div></section>" +
      '<footer class="rt-foot"><div class="rt-wrap"><span>&copy; ' + new Date().getFullYear() + ' Rev.Therapy</span><a href="mailto:contact.revtherapy@gmail.com">contact.revtherapy@gmail.com</a></div></footer>';
  }

  function articlePage(mount) {
    if (!document.getElementById("rt-art-style")) { var s = document.createElement("style"); s.id = "rt-art-style"; s.textContent = ART_CSS; document.body.appendChild(s); }
    // The end section must sit outside the article wrapper, or the article's CSS reset flattens it.
    var wrap = mount.closest(".rt-blog-page, .rt-ek");
    if (wrap) wrap.parentNode.insertBefore(mount, wrap.nextSibling);
    mount.className += " rt-root";
    mount.innerHTML = articleEnd(mount.getAttribute("data-tag"));
    // Site menu: replaces the old bar inside the article (so it stays sticky), else goes above the article.
    var holder = document.createElement("div"); holder.innerHTML = nav(false);
    var n = holder.querySelector(".rt-nav"); n.className += " rt-root rt-anav";
    var art = document.querySelector(".rt-blog-page"), old = art && art.querySelector(":scope > nav.rt-nav");
    if (old) art.insertBefore(n, old);
    else { var top = document.querySelector(".rt-ek") || mount; n.className += " rt-static"; top.parentNode.insertBefore(n, top); }
    observe(mount);
  }

  function nav(home) {
    var h = home ? "" : (C.homeUrl || "/");
    return '<div class="rt-prog"></div><nav class="rt-nav"><div class="rt-wrap"><a class="rt-logo" href="' + (home ? "#rt-top" : h) + '">REV<b>.</b>THERAPY</a>' +
      '<div class="rt-menu">' + (C.vaultUrl ? '<a href="' + esc(C.vaultUrl) + '">Car Vault</a>' : '') + '' + (C.labUrl ? '<a href="' + esc(C.labUrl) + '">Garage Lab</a>' : '') + '<a href="' + (home ? '#rt-games' : esc(C.gamesUrl || (h + '#rt-games'))) + '">Games</a><a href="' + esc(C.wallsUrl || (h + "#rt-tiles")) + '"' + (C.wallsUrl ? ' target="_blank" rel="noopener"' : '') + '>Wallpapers</a><a href="' + esc(C.videosLink || C.socials.tiktok || (h + "#rt-tiles")) + '" target="_blank" rel="noopener">Videos</a><a href="' + esc(C.blogUrl || (h + "#rt-blog")) + '">Blog</a>' +
      (C.gearUrl ? '<a href="' + esc(C.gearUrl) + '">Gear</a>' : "") +
      (C.subscribeUrl ? '<button class="rt-sub rt-menu-sub" type="button">Subscribe by email</button>' : "") + "</div>" +
      (C.subscribeUrl ? '<button class="rt-btn rt-sub" type="button">Subscribe</button>' :
       C.socials.facebook ? '<a class="rt-btn" href="' + esc(C.socials.facebook) + '" target="_blank" rel="noopener">Follow</a>' : "") +
      '<button class="rt-burger" type="button" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>' + "</div></nav>";
  }

  /* ---------- behaviour ---------- */
  function vote(root) {
    var B = C.battle, key = "rt-vote-" + B.number, cars = root.querySelectorAll(".rt-car"), note = root.querySelector(".rt-hero-note"), busy = false;
    var cta = B.video ? ' <a href="' + esc(B.video) + '" target="_blank" rel="noopener">Defend it in the comments &rarr;</a>' : "";
    function api(side) {
      var u = C.voteApi + (C.voteApi.indexOf("?") < 0 ? "?" : "&") + "battle=" + encodeURIComponent(B.number) + (side ? "&side=" + side : "");
      return fetch(u).then(function (r) { return r.json(); }).then(function (d) {
        var a = +d.a || 0, b = +d.b || 0; if (!isFinite(a) || !isFinite(b)) throw new Error("bad data"); return { a: a, b: b };
      });
    }
    // Shows this visitor's pick, plus real percentages when the counter answered.
    function show(side, t) {
      root.querySelector(".rt-battle").classList.add("rt-voted");
      var total = t ? t.a + t.b : 0;
      Array.prototype.forEach.call(cars, function (c) {
        var sd = c.getAttribute("data-side"), mine = sd === side;
        var pct = total ? Math.round(t[sd] * 100 / total) : (mine ? 100 : 0);
        c.classList.toggle("rt-mine", mine);
        c.querySelector(".rt-pct").textContent = total ? pct + "%" + (mine ? " · your pick" : "") : (mine ? "Your pick" : "");
        setTimeout(function () { c.querySelector(".rt-bar").style.width = pct + "%"; }, 30);
      });
      note.innerHTML = "You picked the " + esc(B[side].name) + "." + (total ? " " + total.toLocaleString("en-US") + " vote" + (total > 1 ? "s" : "") + " so far." : "") + cta;
    }
    Array.prototype.forEach.call(cars, function (c) {
      c.addEventListener("click", function () {
        var sd = c.getAttribute("data-side"), prev = store(key);
        if (busy) return;
        if (prev === "a" || prev === "b") { // one vote per visitor: just show the results again
          if (C.voteApi) api().then(function (t) { show(prev, t); }, function () { show(prev); }); else show(prev);
          return;
        }
        store(key, sd); track("vote", { battle: B.number, car: B[sd].name });
        if (!C.voteApi) { show(sd); return; }
        busy = true; note.textContent = "Counting your vote…";
        api(sd).then(function (t) { show(sd, t); }, function () { show(sd); }).then(function () { busy = false; });
      });
    });
    var prev = store(key);
    if (prev === "a" || prev === "b") { show(prev); if (C.voteApi) api().then(function (t) { show(prev, t); }, function () {}); }
  }

  // Turns a TikTok / Instagram / YouTube / Facebook link into an embeddable player URL.
  function embedSrc(u) {
    var m;
    if ((m = u.match(/tiktok\.com\/.*\/video\/(\d+)/))) return "https://www.tiktok.com/player/v1/" + m[1] + "?music_info=0&description=0&rel=0&native_context_menu=0";
    if ((m = u.match(/instagram\.com\/(?:[\w.]+\/)?(reel|reels|p|tv)\/([\w-]+)/))) return "https://www.instagram.com/" + (m[1] === "p" ? "p" : "reel") + "/" + m[2] + "/embed/";
    if ((m = u.match(/(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/))) return "https://www.youtube.com/embed/" + m[1] + "?rel=0";
    if (/facebook\.com|fb\.watch/.test(u)) return "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(u) + "&show_text=false&width=360&t=0";
    return "";
  }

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
    // Videos load when scrolled near, like before. Each gets a small ↻ reload button for TikTok's occasional "Player error".
    function load(v) {
      if (v.querySelector("iframe")) return;
      var u = v.getAttribute("data-fb"), src = embedSrc(u);
      if (!src) { var a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; a.style.cssText = "position:absolute;inset:0"; a.setAttribute("aria-label", "Watch video"); v.appendChild(a); return; }
      var f = document.createElement("iframe"); f.src = src; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.title = "Rev.Therapy video";
      v.appendChild(f); v.appendChild(retryBtn(f));
    }
    if ("IntersectionObserver" in window) {
      var vo = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { load(e.target); vo.unobserve(e.target); } }); }, { rootMargin: "300px" });
      Array.prototype.forEach.call(vids, function (v) { vo.observe(v); });
    } else Array.prototype.forEach.call(vids, load);
    var hf = root.querySelector(".rt-pv iframe"); if (hf) hf.parentNode.appendChild(retryBtn(hf));
  }

  // Small ↻ button that reloads a TikTok player when it shows "Player error".
  function retryBtn(f) {
    var b = document.createElement("button"); b.type = "button"; b.className = "rt-retry"; b.title = "Video not loading? Reload it"; b.setAttribute("aria-label", "Reload video"); b.innerHTML = "&#8635;";
    b.addEventListener("click", function (e) { e.stopPropagation(); var s = f.src; f.src = "about:blank"; setTimeout(function () { f.src = s; }, 60); });
    return b;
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

  /* ---------- stats (Umami) ---------- */
  function track(name, data) { try { if (window.umami && umami.track) umami.track(name, data || {}); } catch (e) {} }

  function stats() {
    if (C.umamiId && !window.umami && !document.querySelector('script[src*="umami"]')) {
      var sc = document.createElement("script"); sc.defer = true; sc.src = "https://cloud.umami.is/script.js";
      sc.setAttribute("data-website-id", C.umamiId); document.head.appendChild(sc);
    }
    var page = document.getElementById("rt-home") ? "home" : document.getElementById("rt-gear-page") ? "gear" : document.getElementById("rt-blog-page") ? "blog" : document.getElementById("rt-article") ? "article" : "other";
    // On articles, the Amazon buttons live in the article's own HTML (outside .rt-root).
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[rel~="sponsored"], a[href*="link.amazon"], a[href*="amzn.to"], a[href*="amazon.com"]');
      if (!a || a.closest(".rt-root")) return;
      var card = a.closest(".rt-product-card, [id]"), nm = card && card.querySelector(".rt-product-name, h2, h3");
      track("amazon-click", { product: nm ? nm.textContent.trim().slice(0, 80) : (a.textContent || "").trim().slice(0, 80), page: page, article: location.pathname });
    }, true);
    function txt(el, sel) { var x = el && el.querySelector(sel); return x ? (x.textContent || x.getAttribute("alt") || "").trim().slice(0, 80) : ""; }
    // One listener classifies every click we care about.
    document.addEventListener("click", function (e) {
      var t = e.target; if (!t.closest) return;
      var a = t.closest("a, button"); if (!a || !a.closest(".rt-root")) return;
      var href = a.getAttribute("href") || "", where = a.closest(".rt-nav") ? "nav" : a.closest(".rt-follow") ? "footer" : page;
      if (/sponsored/.test(a.getAttribute("rel") || "")) { var g = a.closest(".rt-g"); track("amazon-click", { product: txt(g, "h3") || txt(a, "img"), page: page }); }
      else if (a.classList.contains("rt-thumb") || a.hasAttribute("download") || /\/wallpapers\//.test(href) || (C.optinUrl && href === C.optinUrl)) track("wallpaper-click", { name: txt(a, "span") || "wallpaper of the week" });
      else if (a.classList.contains("rt-sub")) track("subscribe-open", { where: where });
      else if (a.classList.contains("rt-art")) track("article-click", { title: txt(a, "h3"), page: page });
      else if (a.closest(".rt-g-btns")) track("review-click", { product: txt(a.closest(".rt-g"), "h3") });
      else if (a.classList.contains("rt-chip")) track("filter", { value: a.getAttribute("data-g") || "all", page: page });
      else if (a.classList.contains("rt-retry")) track("video-reload", {});
      else if (a.classList.contains("rt-link")) track("section-link", { label: a.textContent.replace(/[^\w ()]/g, "").trim() });
      else if (/instagram\.com|tiktok\.com|facebook\.com/.test(href)) track("social-click", { network: (href.match(/(instagram|tiktok|facebook)/) || [])[1], where: where });
    }, true);
  }

  function subscribe() {
    if (!C.subscribeUrl) return;
    var m = null, last = null;
    function close() { if (!m) return; m.classList.remove("rt-open"); document.documentElement.style.overflow = ""; setTimeout(function () { if (m && !m.classList.contains("rt-open")) m.style.display = "none"; }, 300); if (last) last.focus(); }
    function open(btn) {
      last = btn;
      if (!m) {
        m = document.createElement("div"); m.className = "rt-modal rt-root"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-label", "Subscribe");
        m.innerHTML = '<div class="rt-modal-bg"></div><div class="rt-modal-box"><button class="rt-x" type="button" aria-label="Close">&times;</button>' +
          '<div class="rt-kicker">Join the garage</div><h2 class="rt-h">Get the <span>good stuff</span></h2><p>New articles, car facts worth knowing and the gear we actually rate. No spam.</p>' +
          '<iframe title="Subscribe form" src="about:blank"></iframe></div>';
        document.body.appendChild(m);
        m.querySelector(".rt-modal-bg").addEventListener("click", close);
        m.querySelector(".rt-x").addEventListener("click", close);
        document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
      }
      var f = m.querySelector("iframe"); if (f.getAttribute("src") === "about:blank") f.src = C.subscribeUrl + (C.subscribeUrl.indexOf("?") < 0 ? "?" : "&") + "embed=1";
      m.style.display = "flex"; document.documentElement.style.overflow = "hidden";
      requestAnimationFrame(function () { m.classList.add("rt-open"); m.querySelector(".rt-x").focus(); });
    }
    document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".rt-sub"); if (b) { e.preventDefault(); open(b); } });
    // Old links from blog posts (revtherapy.co/#rt-email) and #subscribe open the popup directly.
    function fromHash() { if (/^#(rt-email|subscribe)$/.test(location.hash)) { setTimeout(function () { open(null); track("subscribe-open", { where: "link " + location.hash }); }, 700); } }
    window.addEventListener("hashchange", fromHash); fromHash();
  }

  function menuInit() {
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".rt-burger");
      if (b) { e.preventDefault(); var n = b.closest(".rt-nav"); if (n) { var o = n.classList.toggle("rt-open"); b.setAttribute("aria-expanded", o ? "true" : "false"); } return; }
      var open = document.querySelectorAll(".rt-nav.rt-open");
      if (!open.length) return;
      var inLink = e.target.closest(".rt-menu a, .rt-menu-sub"), inNav = e.target.closest(".rt-nav");
      Array.prototype.forEach.call(open, function (n) {
        if (inLink || !inNav) { n.classList.remove("rt-open"); var bb = n.querySelector(".rt-burger"); if (bb) bb.setAttribute("aria-expanded", "false"); }
      });
    });
  }

  function render() {
    var home = document.getElementById("rt-home"), gp = document.getElementById("rt-gear-page");
    var done = function (id) { var e = document.getElementById(id); return !e || e.getAttribute("data-rt"); };
    if (done("rt-home") && done("rt-gear-page") && done("rt-blog-page") && done("rt-article")) return;
    if (!document.getElementById("rt-style")) { var st = document.createElement("style"); st.id = "rt-style"; st.textContent = CSS; document.head.appendChild(st); }
    if (home && !home.getAttribute("data-rt")) {
      home.setAttribute("data-rt", "1"); home.className += " rt-root";
      home.innerHTML = nav(true) + hero() + ticker() + tiles() + games() + articles() + gear() + follow();
      vswipe(home); heroMotion(home);
      vote(home); observe(home); progress(home); smooth(home);
      // links like revtherapy.co/#rt-battle: the page is drawn by this script, so jump there ourselves
      var goTo = /^#rt-[\w-]+$/.test(location.hash) && location.hash !== "#rt-email" && document.getElementById(location.hash.slice(1));
      if (goTo) setTimeout(function () { scrollTo(0, goTo.getBoundingClientRect().top + scrollY - 80); }, 350);
      var sa = home.querySelector(".rt-showall");
      if (sa) sa.addEventListener("click", function () {
        var g = home.querySelector(".rt-thumbs"); g.classList.add("rt-open");
        Array.prototype.forEach.call(g.querySelectorAll(".rt-more"), function (x) { x.classList.add("rt-in"); });
        sa.parentNode.remove(); track("section-link", { label: "Show all wallpapers" });
      });
    }
    var bp = document.getElementById("rt-blog-page");
    if (bp && !bp.getAttribute("data-rt")) {
      bp.setAttribute("data-rt", "1"); bp.className += " rt-root";
      bp.innerHTML = nav(false) + blogPage() + follow();
      chipsBehaviour(bp); observe(bp); progress(bp); smooth(bp);
    }
    var ap = document.getElementById("rt-article");
    if (ap && !ap.getAttribute("data-rt")) { ap.setAttribute("data-rt", "1"); articlePage(ap); }
    if (!window.__rtSub) { window.__rtSub = 1; subscribe(); stats(); menuInit(); }
    if (gp && !gp.getAttribute("data-rt")) {
      gp.setAttribute("data-rt", "1"); gp.className += " rt-root";
      gp.innerHTML = nav(false) + gearPage() + follow();
      chipsBehaviour(gp); observe(gp); progress(gp); smooth(gp);
    }
  }

  window.rtRenderHome = render;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
