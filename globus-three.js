/* =========================================================
   GLOBUS THREE.js — prava planeta za Iz Tribine
   Zamjena za globus2.js
   ---------------------------------------------------------
   U index.html stavi (prije ovog filea):
   <script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"></script>
   Zatim:
   <script src="globus-three.js"></script>
   ========================================================= */
(function () {
  "use strict";

  // ---------- 1. PODACI (isti sustav kao prije) ----------
  var raw = (typeof FOTOGRAFIJE !== "undefined") ? FOTOGRAFIJE : [];
  var g = document.getElementById("galerija");
  if (!g) { console.warn("Globus: nema #galerija"); return; }
  if (!raw.length) { console.warn("Globus: FOTOGRAFIJE prazne"); return; }
  if (typeof THREE === "undefined") {
    console.error("Globus: Three.js nije učitan. Dodaj <script src=\"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js\"></script> prije ovog filea.");
    return;
  }

  var HR = {
    "Zagreb":[15.98,45.81],"Osijek":[18.69,45.55],"Split":[16.44,43.51],"Rijeka":[14.44,45.33],"Varaždin":[16.34,46.31],
    "Koprivnica":[16.84,46.16],"Pula":[13.85,44.87],"Šibenik":[15.89,43.73],"Velika Gorica":[16.08,45.71],"Zaprešić":[15.8,45.86],
    "Vukovar":[18.99,45.35],"Zadar":[15.23,44.12],"Dubrovnik":[18.09,42.65],"Vinkovci":[18.8,45.29],"Slavonski Brod":[18.02,45.16]
  };
  var EU = {
    "München":[11.58,48.14],"London":[-0.12,51.5],"Madrid":[-3.7,40.42],"Barcelona":[2.17,41.39],"Torino":[7.69,45.07],"Milano":[9.19,45.46],
    "Napoli":[14.27,40.85],"Rim":[12.5,41.9],"Bergamo":[9.67,45.7],"Firenza":[11.25,43.77],"Salzburg":[13.04,47.8],"Beč":[16.37,48.2],
    "Graz":[15.44,47.07],"Linz":[14.29,48.31],"Budimpešta":[19.04,47.5],"Prag":[14.42,50.08],"Plzeň":[13.37,49.75],"Razgrad":[26.5,43.53],
    "Sofija":[23.32,42.7],"Beograd":[20.46,44.8],"Ljubljana":[14.5,46.05],"Maribor":[15.65,46.55],"Sarajevo":[18.41,43.86],"Mostar":[17.81,43.34],
    "Lisabon":[-9.14,38.72],"Porto":[-8.61,41.15],"Braga":[-8.42,41.55],"Amsterdam":[4.9,52.37],"Eindhoven":[5.48,51.44],"Rotterdam":[4.48,51.92],
    "Bruges":[3.22,51.2],"Bruxelles":[4.35,50.85],"Genk":[5.5,50.97],"Lille":[3.06,50.63],"Pariz":[2.35,48.85],"Marseille":[5.37,43.3],
    "Lyon":[4.84,45.76],"Monaco":[7.42,43.73],"Dortmund":[7.47,51.51],"Leipzig":[12.37,51.34],"Leverkusen":[6.98,51.03],"Frankfurt":[8.68,50.11],
    "Stuttgart":[9.18,48.78],"Basel":[7.59,47.56],"Bern":[7.45,46.95],"Zürich":[8.54,47.38],"Istanbul":[28.98,41.01],"Kijev":[30.52,50.45],
    "Varšava":[21.01,52.23],"Poznań":[16.93,52.41],"Bratislava":[17.1,48.15],"Atena":[23.73,37.98],"Pirej":[23.65,37.94],"Solun":[22.94,40.64],
    "Birmingham":[-1.9,52.48],"Liverpool":[-2.99,53.4],"Manchester":[-2.24,53.48],"Glasgow":[-4.25,55.86],"Kopenhagen":[12.57,55.68],
    "Malmö":[13.0,55.6],"Dublin":[-6.26,53.35],"Villarreal":[-0.1,39.94],"Sevilla":[-5.98,37.39],"Bilbao":[-2.93,43.26],"San Sebastián":[-1.98,43.32],
    "Göteborg":[11.97,57.7],"Rennes":[-1.68,48.11],"Sunderland":[-1.38,54.91],"Alkmaar":[4.75,52.63],"Herning":[8.97,56.14],"Cluj":[23.6,46.77],"Bukurešt":[26.1,44.43],"Tirana":[19.82,41.33],"Skopje":[21.43,42.0]
  };

  var KLUB = {
    "hajduk":"Split","rijeka":"Rijeka","osijek":"Osijek","varazdin":"Varaždin","slaven":"Koprivnica","istra":"Pula","sibenik":"Šibenik",
    "gorica":"Velika Gorica","lokomotiva":"Zagreb","rudes":"Velika Gorica","dragovoljac":"Zagreb","inter zapresic":"Zaprešić","vukovar":"Vukovar",
    "zadar":"Zadar","dubrovnik":"Dubrovnik","cibalia":"Vinkovci","marsonia":"Slavonski Brod",
    "bayern":"München","arsenal":"London","chelsea":"London","tottenham":"London","west ham":"London","crystal palace":"London","fulham":"London",
    "real madrid":"Madrid","atletico":"Madrid","barcelona":"Barcelona","juventus":"Torino","torino":"Torino","milan":"Milano","inter":"Milano",
    "napoli":"Napoli","roma":"Rim","lazio":"Rim","atalanta":"Bergamo","fiorentina":"Firenza","salzburg":"Salzburg","rapid":"Beč","austria wien":"Beč",
    "sturm":"Graz","lask":"Linz","ferencvaros":"Budimpešta","slavia":"Prag","sparta":"Prag","plzen":"Plzeň","ludogorets":"Razgrad","cska":"Sofija",
    "levski":"Sofija","partizan":"Beograd","crvena zvezda":"Beograd","red star":"Beograd","olimpija":"Ljubljana","maribor":"Maribor","zeljeznicar":"Sarajevo",
    "sarajevo":"Sarajevo","zrinjski":"Mostar","benfica":"Lisabon","sporting":"Lisabon","porto":"Porto","braga":"Braga","ajax":"Amsterdam","psv":"Eindhoven",
    "feyenoord":"Rotterdam","brugge":"Bruges","bruges":"Bruges","anderlecht":"Bruxelles","genk":"Genk","lille":"Lille","paris":"Pariz","psg":"Pariz",
    "marseille":"Marseille","lyon":"Lyon","monaco":"Monaco","dortmund":"Dortmund","leipzig":"Leipzig","leverkusen":"Leverkusen","frankfurt":"Frankfurt",
    "stuttgart":"Stuttgart","basel":"Basel","young boys":"Bern","zurich":"Zürich","fenerbahce":"Istanbul","galatasaray":"Istanbul","besiktas":"Istanbul",
    "dynamo kyiv":"Kijev","dinamo kiev":"Kijev","shakhtar":"Kijev","legia":"Varšava","lech":"Poznań","slovan":"Bratislava","panathinaikos":"Atena",
    "aek":"Atena","olympiacos":"Pirej","paok":"Solun","aston villa":"Birmingham","liverpool":"Liverpool","manchester city":"Manchester",
    "manchester united":"Manchester","celtic":"Glasgow","rangers":"Glasgow","copenhagen":"Kopenhagen","brondby":"Kopenhagen","malmo":"Malmö",
    "shamrock":"Dublin","villarreal":"Villarreal","sevilla":"Sevilla","athletic":"Bilbao","real sociedad":"San Sebastián","goteborg":"Göteborg",
    "midtjylland":"Herning","rennes":"Rennes","sunderland":"Sunderland","az":"Alkmaar","cfr":"Cluj","fcsb":"Bukurešt","steaua":"Bukurešt","vllaznia":"Tirana"
  };

  var GRAD = {};
  var k0;
  for (k0 in HR) GRAD[k0] = HR[k0];
  for (k0 in EU) GRAD[k0] = EU[k0];
  var KLJUCEVI = Object.keys(KLUB).sort(function (a, b) { return b.length - a.length; });

  function norm(s) {
    return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").toLowerCase();
  }
  function gradIz(naziv) {
    var d = String(naziv).split(/\s+[-–—]\s+/);
    if (d.length < 2) return null;
    var prvi = norm(d[0]), drugi = norm(d[1]);
    if (/^\s*dinamo/.test(prvi)) return "Zagreb";
    var strana = /dinamo/.test(drugi) ? prvi : drugi;
    for (var i = 0; i < KLJUCEVI.length; i++) {
      if (new RegExp("(^|\\s)" + KLJUCEVI[i]).test(strana)) return KLUB[KLJUCEVI[i]];
    }
    return null;
  }

  // grupiranje albuma po gradu
  var albumi = {};
  raw.forEach(function (p) {
    if (p.izvanSezone) return;
    var a = p.album || p.utakmica || "Ostalo";
    if (!albumi[a]) albumi[a] = { name: a, datum: p.datum, first: p, n: 0 };
    if (p.opis && !albumi[a].opis) albumi[a].opis = p.opis;
    if (p.datum && (!albumi[a].datum || p.datum < albumi[a].datum)) {
      albumi[a].datum = p.datum;
      albumi[a].first = p;
    }
    albumi[a].n++;
  });

  var poGradu = {}, bezGrada = [];
  Object.keys(albumi).forEach(function (k) {
    var c = gradIz(k);
    if (c && GRAD[c]) (poGradu[c] = poGradu[c] || []).push(albumi[k]);
    else bezGrada.push(k);
  });
  if (bezGrada.length) console.log("Karta: albumi bez poznatog grada:", bezGrada);

  // sljedeća utakmica
  var sljNaziv = (typeof SLJEDECA_UTAKMICA_NAZIV !== "undefined") ? SLJEDECA_UTAKMICA_NAZIV : null;
  var sljDatum = (typeof DATUM_UTAKMICE !== "undefined") ? DATUM_UTAKMICE : null;
  var sljGrad = null;
  var sljStadion = (typeof SLJEDECA_STADION !== "undefined") ? SLJEDECA_STADION : "";
  var sljLogo = (typeof SLJEDECA_LOGO !== "undefined") ? SLJEDECA_LOGO : "";
  var LOGO_HNL = "hnl-logo.png", LOGO_EU = "europska-ligav.png";

  if (!sljLogo && sljNaziv) {
    var dl = String(sljNaziv).split(/\s+[-–—]\s+/);
    if (dl.length > 1) {
      var protivnik = norm(/dinamo/.test(norm(dl[0])) ? dl[1] : dl[0]);
      for (var li = 0; li < KLJUCEVI.length; li++) {
        if (new RegExp("(^|\\s)" + KLJUCEVI[li]).test(protivnik)) {
          sljLogo = HR[KLUB[KLJUCEVI[li]]] ? LOGO_HNL : LOGO_EU;
          break;
        }
      }
    }
  }
  if (sljDatum && new Date(sljDatum).getTime() > Date.now()) {
    sljGrad = (typeof SLJEDECA_GRAD !== "undefined" && GRAD[SLJEDECA_GRAD]) ? SLJEDECA_GRAD : (sljNaziv ? gradIz(sljNaziv) : null);
  }
  if (sljGrad && GRAD[sljGrad] && !poGradu[sljGrad]) poGradu[sljGrad] = [];

  if (!Object.keys(poGradu).length) {
    console.log("Globus: nijedan album nema poznat grad");
    return;
  }

  function broj(n) {
    var a = n % 10, b = n % 100;
    return n + " " + ((a === 1 && b !== 11) ? "fotografija" : (a >= 2 && a <= 4 && (b < 12 || b > 14)) ? "fotografije" : "fotografija");
  }
  function fmt(d) {
    var p = String(d || "").slice(0, 10).split("-");
    return p.length === 3 ? parseInt(p[2], 10) + ". " + parseInt(p[1], 10) + ". " + p[0] + "." : "";
  }

  // ---------- 2. CSS ----------
  var st = document.createElement("style");
  st.textContent = `
#kartaSec .kbar{display:flex;gap:8px;align-items:center;max-width:760px;margin:0 auto 10px;flex-wrap:wrap}
#kartaSec .kbar .leg{color:var(--muted);font-size:.85rem;margin-left:auto}
#kartaSec .kbtn{background:rgba(47,111,237,.2);border:1px solid rgba(79,142,247,.6);border-radius:8px;padding:8px 14px;cursor:pointer;font-family:var(--font-ultras);letter-spacing:.04em}
#kartaSec .kbtn[aria-pressed=true]{background:var(--blue-solid)}
#kartaSec .kpanel{max-width:760px;margin:18px auto 0}
#kartaSec .stage{position:relative;max-width:760px;margin:0 auto;border:1px solid rgba(79,142,247,.35);border-radius:14px;overflow:hidden;background:#050a18;box-shadow:0 4px 20px rgba(0,0,0,.5),0 0 15px rgba(47,110,237,.2)}
#kartaSec canvas{display:block;width:100%;aspect-ratio:1/1;touch-action:none;cursor:grab}
#kartaSec canvas.drag{cursor:grabbing}
#kartaSec .zb{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:6px;z-index:4}
#kartaSec .zb button{width:40px;height:40px;border-radius:50%;border:1px solid rgba(79,142,247,.6);background:rgba(13,20,36,.85);color:var(--text);font-size:1.4rem;line-height:1;cursor:pointer}
#kartaSec .zb button:active{background:var(--blue-solid)}
#kartaSec .gchips{display:flex;gap:8px;overflow-x:auto;padding:12px 0 4px;max-width:760px;margin:0 auto;-webkit-overflow-scrolling:touch}
#kartaSec .gchip{flex:none;padding:7px 13px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.07);color:var(--text);cursor:pointer;font-size:.85rem}
#kartaSec .gchip.on{background:var(--blue-solid);border-color:var(--blue)}
#kartaSec .gchip.next{border-color:#fff}
#kartaSec .gpin{position:absolute;left:0;top:0;width:0;height:0;z-index:5;pointer-events:none}
#kartaSec .gpin .in{position:absolute;left:0;bottom:16px;transform:translateX(-50%) translateY(8px) scale(.85);transform-origin:50% 100%;opacity:0;transition:opacity .22s,transform .25s cubic-bezier(.2,.9,.3,1.2)}
#kartaSec .gpin.show .in{opacity:1;transform:translateX(-50%) translateY(0) scale(1);pointer-events:auto}
#kartaSec .gbx{position:relative;width:176px;background:rgba(13,20,36,.97);border:1px solid rgba(79,142,247,.75);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.6),0 0 14px rgba(47,110,237,.35)}
#kartaSec .gph{display:block;position:relative;height:100px;border-radius:11px 11px 0 0;overflow:hidden;background:#0a0f1d;color:#fff;text-decoration:none}
#kartaSec .gph img{width:100%;height:100%;object-fit:cover;display:block}
#kartaSec .gph em{position:absolute;right:6px;bottom:6px;font-style:normal;font-size:.72rem;background:rgba(7,11,20,.82);border:1px solid rgba(79,142,247,.6);padding:3px 8px;border-radius:999px}
#kartaSec .gx{position:absolute;top:6px;right:6px;width:28px;height:28px;border-radius:50%;border:0;background:rgba(0,0,0,.62);color:#fff;font-size:19px;line-height:1;cursor:pointer;z-index:2}
#kartaSec .gtx{padding:7px 10px 9px}
#kartaSec .ghd{display:flex;align-items:center;justify-content:space-between;gap:6px}
#kartaSec .ghd b{font-family:var(--font-ultras),Oswald,sans-serif;text-transform:uppercase;letter-spacing:.05em;font-size:1.02rem;line-height:1.15}
#kartaSec .gnav{display:flex;align-items:center;gap:2px;font-size:.78rem;color:var(--muted);white-space:nowrap}
#kartaSec .gnav button{width:30px;height:30px;border-radius:50%;border:1px solid rgba(79,142,247,.55);background:rgba(47,111,237,.18);color:#fff;font-size:1.05rem;line-height:1;cursor:pointer}
#kartaSec .gnav button:disabled{opacity:.3}
#kartaSec .gal1{margin-top:3px;font-size:.84rem;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#kartaSec .gal2{color:var(--muted);font-size:.76rem;margin-top:2px}
#kartaSec .gtail{position:absolute;left:calc(50% + var(--dx,0px) - 7px);bottom:-8px;width:14px;height:14px;background:rgba(13,20,36,.97);border-right:1px solid rgba(79,142,247,.75);border-bottom:1px solid rgba(79,142,247,.75);transform:rotate(45deg)}
#kartaSec .gtx .go{font-family:var(--font-ultras),Oswald,sans-serif;font-size:.62rem;letter-spacing:.12em;color:var(--blue);text-transform:uppercase}
#kartaSec .ktk{margin-top:10px;padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,rgba(47,111,237,.28),rgba(47,111,237,.06));border:1px dashed rgba(79,142,247,.6);position:relative}
#kartaSec .ktk.sl{padding-right:92px}
#kartaSec .klogo{position:absolute;top:12px;right:14px;width:68px;height:68px;object-fit:contain}
#kartaSec .ko{font-family:var(--font-ultras);font-size:.72rem;letter-spacing:.12em;color:var(--blue);text-transform:uppercase}
#kartaSec .kteams{font-family:var(--font-ultras);font-weight:700;font-size:1.3rem;letter-spacing:.03em;text-transform:uppercase;line-height:1.15;margin-top:2px}
#kartaSec .kchips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
#kartaSec .kchip{padding:6px 11px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);font-size:.82rem}
#kartaSec .kcd{margin-top:8px;font-family:var(--font-ultras);font-size:.8rem;letter-spacing:.04em}
#kartaSec .knext{display:inline-block;margin:4px 0 10px;padding:4px 12px;border-radius:999px;border:1px solid rgba(79,142,247,.6);background:rgba(47,111,237,.2);font-size:.9rem}
#kartaSec .glbs{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;pointer-events:none;z-index:3}
#kartaSec .glb{position:absolute;left:0;top:0;opacity:0;transition:opacity .2s;white-space:nowrap;text-align:center;color:#fff;font-family:var(--font-ultras),Oswald,sans-serif;font-size:.55rem;line-height:13px;letter-spacing:.06em;text-transform:uppercase;text-shadow:0 0 3px #000,0 0 6px #000,0 1px 2px #000}
#kartaSec .glb.on{opacity:.95}
#kartaSec .glb .nx{font-weight:700}
#kartaSec .glb .sel{color:#5ad1ff;font-weight:700}
#kartaSec .glb .more{opacity:.7}
`;
  document.head.appendChild(st);

  // ---------- 3. HTML SEKCIJA ----------
  var sec = document.createElement("section");
  sec.id = "kartaSec";
  sec.className = "block";
  sec.innerHTML =
    '<div class="wrap">' +
    '<h2>Karta Sezone</h2>' +
    '<p class="sub">Gdje je Dinamo igrao — klikni grad na globusu.</p>' +
    '<div class="kbar">' +
    '<button type="button" class="kbtn" id="kAuto" aria-pressed="true">Auto-rotacija</button>' +
    '<button type="button" class="kbtn" id="kAll">Cijeli globus</button>' +
    '</div>' +
    '<div class="stage">' +
    '<canvas id="kCv" aria-label="Globus s gradovima"></canvas>' +
    '<div class="glbs" id="kLbl"></div>' +
    '<div class="zb">' +
    '<button type="button" id="kZin" aria-label="Približi">+</button>' +
    '<button type="button" id="kZout" aria-label="Odmakni">−</button>' +
    '</div>' +
    '<div class="gpin" id="kPin"></div>' +
    '</div>' +
    '<div class="gchips" id="kChips"></div>' +
    '<div class="kpanel" id="kPanel"></div>' +
    '</div>';
  g.parentNode.insertBefore(sec, g);

  var cv = document.getElementById("kCv");
  var pinEl = document.getElementById("kPin");
  var panel = document.getElementById("kPanel");
  var chipsEl = document.getElementById("kChips");

  // ---------- 4. GRADOVI ----------
  var GRADOVI = Object.keys(poGradu).map(function (ime) {
    return {
      n: ime,
      lon: GRAD[ime][0],
      lat: GRAD[ime][1],
      next: ime === sljGrad ? 1 : 0,
      home: ime === "Zagreb" ? 1 : 0,
      br: poGradu[ime].length
    };
  });

  // ---------- 5. THREE.JS SCENA ----------
  var renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x050a18);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(45, 1, 0.004, 50); // near je malen da se može doći vrlo blizu površine
  camera.position.set(0, 0, 2.8);

  // svjetla
  var ambient = new THREE.AmbientLight(0x445566, 0.55);
  scene.add(ambient);
  var sun = new THREE.DirectionalLight(0xffffff, 1.15);
  sun.position.set(5, 3, 5);
  scene.add(sun);

  // Zemlja
  var EARTH_RADIUS = 1;
  var earthGeo = new THREE.SphereGeometry(EARTH_RADIUS, 128, 128);
  var textureLoader = new THREE.TextureLoader();

  // javne teksture (three-globe) — više izvora, s rezervom ako nijedan ne radi
  var TEX = [
    "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg",
    "https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg"
  ];
  var earthBump = textureLoader.load("https://unpkg.com/three-globe/example/img/earth-topology.png");

  var earthMat = new THREE.MeshPhongMaterial({
    color: 0x1a3a7a,
    bumpMap: earthBump,
    bumpScale: 0.045,
    specular: new THREE.Color(0x222222),
    shininess: 12
  });
  function ucitajTeksturu(i) {
    if (i >= TEX.length) {
      console.warn("Globus: tekstura Zemlje se nije učitala, prikazujem jednostavnu kuglu");
      // čista mreža meridijana i paralela (bez dijagonala)
      var seg = [], a, b, la, lo, p1, p2;
      for (la = -60; la <= 60; la += 30) {
        for (lo = -180; lo < 180; lo += 4) {
          p1 = latLonToVec3(la, lo, EARTH_RADIUS * 1.003);
          p2 = latLonToVec3(la, lo + 4, EARTH_RADIUS * 1.003);
          seg.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
        }
      }
      for (lo = -180; lo < 180; lo += 30) {
        for (la = -88; la < 88; la += 4) {
          p1 = latLonToVec3(la, lo, EARTH_RADIUS * 1.003);
          p2 = latLonToVec3(la + 4, lo, EARTH_RADIUS * 1.003);
          seg.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
        }
      }
      var gg = new THREE.BufferGeometry();
      gg.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
      var mreza = new THREE.LineSegments(gg, new THREE.LineBasicMaterial({ color: 0x4f8ef7, transparent: true, opacity: 0.35 }));
      earthGroup.add(mreza);
      return;
    }
    textureLoader.load(TEX[i], function (t) {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      earthMat.map = t;
      earthMat.color.set(0xffffff);
      earthMat.needsUpdate = true;
    }, undefined, function () { ucitajTeksturu(i + 1); });
  }
  var earth = new THREE.Mesh(earthGeo, earthMat);
  scene.add(earth);

  // atmosfera (blagi glow)
  var atmoGeo = new THREE.SphereGeometry(EARTH_RADIUS * 1.018, 48, 48);
  var atmoMat = new THREE.MeshBasicMaterial({
    color: 0x4f8ef7,
    transparent: true,
    opacity: 0.13,
    side: THREE.BackSide
  });
  var atmo = new THREE.Mesh(atmoGeo, atmoMat);
  scene.add(atmo);

  // ---------- 6. MARKERI GRADOVA ----------
  var markers = [];
  var markerGroup = new THREE.Group();
  scene.add(markerGroup);

  function latLonToVec3(lat, lon, r) {
    var phi = (90 - lat) * (Math.PI / 180);
    var theta = (lon + 180) * (Math.PI / 180);
    var x = -r * Math.sin(phi) * Math.cos(theta);
    var z = r * Math.sin(phi) * Math.sin(theta);
    var y = r * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
  }

  GRADOVI.forEach(function (g) {
    var pos = latLonToVec3(g.lat, g.lon, EARTH_RADIUS * 1.012);
    g._pos = pos;
    var size = g.next ? 0.028 : 0.018;
    var geo = new THREE.SphereGeometry(size, 12, 12);
    var col = g.next ? 0xffffff : 0x2f6fed;
    var mat = new THREE.MeshBasicMaterial({ color: col });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos);
    mesh.userData = { grad: g };
    g._mesh = mesh;
    markerGroup.add(mesh);
    var hit = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 8, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.copy(pos);
    hit.userData = { grad: g };
    g._hit = hit;
    markerGroup.add(hit);
    markers.push(hit);

    // mali glow ring za next
    if (g.next) {
      var ring = new THREE.Mesh(
        new THREE.RingGeometry(size * 1.6, size * 2.2, 24),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
      );
      ring.position.copy(pos);
      ring.lookAt(0, 0, 0);
      markerGroup.add(ring);
      g._ring = ring;
    }
  });

  // oznaka odabranog grada: svijetloplavi prsten + točka, iznad svih ostalih markera
  var selRing = new THREE.Mesh(
    new THREE.RingGeometry(0.04, 0.052, 32),
    new THREE.MeshBasicMaterial({ color: 0x5ad1ff, transparent: true, opacity: 0.95, side: THREE.DoubleSide })
  );
  var selDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.016, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0x5ad1ff })
  );
  selRing.visible = selDot.visible = false;
  markerGroup.add(selRing);
  markerGroup.add(selDot);
  function oznaci(grad) {
    var p = latLonToVec3(grad.lat, grad.lon, EARTH_RADIUS * (1 + 0.04 * Math.max(skala(), 0.04)));
    selDot.position.copy(p);
    selRing.position.copy(p);
    selRing.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), p.clone().normalize());
    selDot.visible = selRing.visible = true;
  }

  // ---------- 7. KONTROLE (drag + zoom + inercija) ----------
  var autoRot = true;
  var dragging = false;
  var lastX = 0, lastY = 0, moved = 0;
  var velX = 0, velY = 0;
  var targetRotY = 0, targetRotX = 0.15; // početni nagib
  var currentZoom = 2.8;
  // ZOOM: currentZoom = udaljenost kamere od SREDIŠTA globusa (radijus Zemlje = 1).
  // ZMIN 1.05 znači da je kamera samo 5% radijusa iznad površine (Hrvatska preko cijelog ekrana).
  var ZMIN = 1.05, ZMAX = 4.8;
  var raycaster = new THREE.Raycaster();
  var pointer = new THREE.Vector2();
  var selected = null;
  var flyTween = null;
  var lastAction = 0;

  function setZoom(z) {
    currentZoom = Math.max(ZMIN, Math.min(ZMAX, z));
    camera.position.setLength(currentZoom);
  }

  // zoom množi udaljenost od POVRŠINE (ne od središta) -> što si bliže, to su koraci sitniji i finiji
  function zoomBy(f) { setZoom(1 + (currentZoom - 1) * f); }

  // faktor skale: 1 = početni pogled (2.8), manje što si bliže. Koristi se za veličinu markera i brzinu povlačenja.
  function skala() { return Math.max(0.03, Math.min(1.4, (currentZoom - 1) / 1.8)); }

  function dirnuto() { lastAction = performance.now(); }

  // rotacija Zemlje + markera zajedno
  var earthGroup = new THREE.Group();
  earthGroup.add(earth);
  earthGroup.add(atmo);
  earthGroup.add(markerGroup);
  scene.add(earthGroup);
  ucitajTeksturu(0);

  // granice država i obale kao tanke linije (iz world-atlas topojson-a).
  // Tekstura Zemlje je izbliza mutna; ove linije drže Hrvatsku jasno vidljivom na svakom zoomu.
  function ucitajGranice() {
    if (!window.fetch) return;
    fetch("https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json")
      .then(function (r) { return r.json(); })
      .then(function (topo) {
        var sc = topo.transform.scale, tr = topo.transform.translate, seg = [];
        topo.arcs.forEach(function (arc) {
          var x = 0, y = 0, prev = null;
          arc.forEach(function (pt) {
            x += pt[0];
            y += pt[1];
            var v = latLonToVec3(y * sc[1] + tr[1], x * sc[0] + tr[0], EARTH_RADIUS * 1.0012);
            if (prev) seg.push(prev.x, prev.y, prev.z, v.x, v.y, v.z);
            prev = v;
          });
        });
        var gb = new THREE.BufferGeometry();
        gb.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
        earthGroup.add(new THREE.LineSegments(gb, new THREE.LineBasicMaterial({ color: 0xd8ecff, transparent: true, opacity: 0.55 })));
      })
      .catch(function (e) { console.warn("Globus: granice nisu učitane", e); });
  }
  ucitajGranice();

  // pointer events (jedan prst = rotacija / klik, dva prsta = zoom)
  var ptrs = {};
  var pinchD = 0;
  function brojPrstiju() { return Object.keys(ptrs).length; }
  function razmakPrstiju() {
    var k = Object.keys(ptrs);
    if (k.length < 2) return 0;
    var a = ptrs[k[0]], b = ptrs[k[1]];
    return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
  }

  cv.addEventListener("pointerdown", function (e) {
    cv.setPointerCapture(e.pointerId);
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    if (brojPrstiju() >= 2) {
      // počinje zoom: prekini povlačenje i klik
      pinchD = razmakPrstiju();
      dragging = false;
      moved = 999;
      velX = velY = 0;
      cv.classList.remove("drag");
      flyTween = null;
      dirnuto();
      return;
    }
    dragging = true;
    cv.classList.add("drag");
    lastX = e.clientX;
    lastY = e.clientY;
    velX = velY = 0;
    moved = 0;
    flyTween = null;
    dirnuto();
  });
  cv.addEventListener("pointermove", function (e) {
    if (ptrs[e.pointerId]) {
      ptrs[e.pointerId].x = e.clientX;
      ptrs[e.pointerId].y = e.clientY;
    }
    if (brojPrstiju() >= 2) {
      var d = razmakPrstiju();
      if (pinchD > 0 && d > 0) zoomBy(pinchD / d);
      pinchD = d;
      flyTween = null;
      dirnuto();
      return;
    }
    if (!dragging) return;
    var dx = e.clientX - lastX;
    var dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    moved += Math.abs(dx) + Math.abs(dy);
    var k = 0.005 * skala(); // izbliza se globus okreće sporije, pa prst prati površinu
    targetRotY += dx * k;
    targetRotX += dy * k;
    targetRotX = Math.max(-1.2, Math.min(1.2, targetRotX));
    velX = dx * k;
    velY = dy * k;
    dirnuto();
  });
  function endDrag(e) {
    var bilaDva = brojPrstiju() >= 2;
    delete ptrs[e.pointerId];
    if (bilaDva) {
      // jedan prst je ostao: nastavi rotaciju bez skoka i bez klika
      pinchD = 0;
      var ost = Object.keys(ptrs);
      if (ost.length === 1) {
        lastX = ptrs[ost[0]].x;
        lastY = ptrs[ost[0]].y;
        dragging = true;
        moved = 999;
        cv.classList.add("drag");
      } else {
        dragging = false;
        cv.classList.remove("drag");
      }
      velX = velY = 0;
      dirnuto();
      return;
    }
    if (!dragging) return;
    dragging = false;
    cv.classList.remove("drag");
    // klik?
    if (moved < 6) {
      velX = velY = 0;
      onClick(e.clientX, e.clientY);
    }
    dirnuto();
  }
  cv.addEventListener("pointerup", endDrag);
  cv.addEventListener("pointercancel", endDrag);

  cv.addEventListener("wheel", function (e) {
    e.preventDefault();
    zoomBy(Math.exp(e.deltaY * 0.0015));
    dirnuto();
  }, { passive: false });

  document.getElementById("kZin").addEventListener("click", function () {
    zoomBy(0.6);
    dirnuto();
  });
  document.getElementById("kZout").addEventListener("click", function () {
    zoomBy(1 / 0.6);
    dirnuto();
  });

  // ---------- 8. KLIK NA GRAD + FLY-TO ----------
  function onClick(cx, cy) {
    var rect = cv.getBoundingClientRect();
    pointer.x = ((cx - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((cy - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    var hits = raycaster.intersectObjects(markers);
    var eh = raycaster.intersectObject(earth);
    if (hits.length && eh.length && eh[0].distance < hits[0].distance - 0.03 * skala()) hits = [];
    if (hits.length) {
      var lista = [];
      hits.forEach(function (h) {
        var gg = h.object.userData.grad;
        if (lista.indexOf(gg) < 0) lista.push(gg);
      });
      var mw = earthGroup.matrixWorld;
      function udalj(gg) {
        var v = gg._pos.clone().applyMatrix4(mw).project(camera);
        var px = (v.x * 0.5 + 0.5) * rect.width + rect.left - cx;
        var py = (-v.y * 0.5 + 0.5) * rect.height + rect.top - cy;
        return px * px + py * py;
      }
      lista.sort(function (a, b) { return udalj(a) - udalj(b); });
      var ix = lista.indexOf(selected);
      odaberi(lista.length > 1 && ix >= 0 ? lista[(ix + 1) % lista.length] : lista[0]);
    } else {
      zatvori();
    }
  }

  function easeInOut(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function flyTo(grad) {
    var targetPos = latLonToVec3(grad.lat, grad.lon, 1);
    // željena rotacija da grad dođe u centar
    var targetY = -Math.atan2(targetPos.x, targetPos.z);
    var targetX = Math.min(1.25, Math.asin(Math.max(-1, Math.min(1, targetPos.y))) + 0.3);

    var startY = targetRotY;
    var startX = targetRotX;
    var startZ = currentZoom;
    // zoom ovisno o tome koliko je gradova blizu
    // ako si već bliže od ovoga, zoom ostaje kakav jest (ne odmiče se)
    var wantZoom = Math.min(currentZoom, grad.next ? 1.4 : 1.5);

    flyTween = {
      t0: performance.now(),
      dur: 1100,
      y0: startY, dy: targetY - startY,
      x0: startX, dx: targetX - startX,
      z0: startZ, dz: wantZoom - startZ
    };
    // normaliziraj kut
    if (flyTween.dy > Math.PI) flyTween.dy -= Math.PI * 2;
    if (flyTween.dy < -Math.PI) flyTween.dy += Math.PI * 2;
  }

  function odaberi(grad) {
    selected = grad;
    oznaci(grad);
    flyTo(grad);
    document.querySelectorAll("#kartaSec .gchip").forEach(function (c) {
      c.classList.toggle("on", c.dataset.n === grad.n);
    });
    postaviPanel(grad);
    prikazi(grad.n);
    dirnuto();
  }

  function zatvori() {
    selected = null;
    selDot.visible = selRing.visible = false;
    pinEl.classList.remove("show");
    pinEl.innerHTML = "";
    postaviPanel(null);
    document.querySelectorAll("#kartaSec .gchip").forEach(function (c) {
      c.classList.remove("on");
    });
  }

  // ---------- 9. PIN UI (isti kao prije) ----------
  var pinGrad = null, pinAi = 0, PIN_W = 176;

  function prikazi(gradIme, ai) {
    pinGrad = gradIme;
    pinAi = ai || 0;
    var lista = (poGradu[gradIme] || []).slice().sort(function (a, b) {
      return String(b.datum || "").localeCompare(String(a.datum || ""));
    });
    var bx = document.createElement("div");
    bx.className = "gbx";
    var tx = document.createElement("div");
    tx.className = "gtx";

    if (!lista.length) {
      tx.innerHTML = '<div class="go">Sljedeća utakmica</div><div class="ghd"><b></b></div><div class="gal2"></div>';
      tx.querySelector("b").textContent = gradIme;
      tx.querySelector(".gal2").textContent = (sljDatum ? fmt(sljDatum) + " · " : "") + "fotografije stižu uskoro";
      bx.appendChild(tx);
    } else {
      var a = lista[Math.min(pinAi, lista.length - 1)];
      var l = document.createElement("a");
      l.className = "gph";
      l.href = "#album=" + encodeURIComponent(a.name);
      if (a.first && a.first.file) {
        var img = document.createElement("img");
        img.src = a.first.file;
        img.alt = "";
        l.appendChild(img);
      }
      var em = document.createElement("em");
      em.textContent = "Otvori galeriju ›";
      l.appendChild(em);
      bx.appendChild(l);

      var x = document.createElement("button");
      x.type = "button";
      x.className = "gx";
      x.setAttribute("aria-label", "Zatvori");
      x.innerHTML = "&times;";
      x.addEventListener("click", function (e) {
        e.stopPropagation();
        zatvori();
      });
      bx.appendChild(x);

      var hd = document.createElement("div");
      hd.className = "ghd";
      var b = document.createElement("b");
      b.textContent = gradIme;
      hd.appendChild(b);

      if (lista.length > 1) {
        var nv = document.createElement("div");
        nv.className = "gnav";
        var pr = document.createElement("button");
        var sl = document.createElement("button");
        var br = document.createElement("span");
        pr.type = sl.type = "button";
        pr.innerHTML = "&lsaquo;";
        sl.innerHTML = "&rsaquo;";
        pr.disabled = pinAi === 0;
        sl.disabled = pinAi >= lista.length - 1;
        br.textContent = (pinAi + 1) + "/" + lista.length;
        pr.addEventListener("click", function () { prikazi(gradIme, pinAi - 1); });
        sl.addEventListener("click", function () { prikazi(gradIme, pinAi + 1); });
        nv.appendChild(pr);
        nv.appendChild(br);
        nv.appendChild(sl);
        hd.appendChild(nv);
      }
      tx.appendChild(hd);

      var n1 = document.createElement("div");
      n1.className = "gal1";
      n1.textContent = a.name;
      tx.appendChild(n1);
      var n2 = document.createElement("div");
      n2.className = "gal2";
      n2.textContent = fmt(a.datum) + " · " + broj(a.n);
      tx.appendChild(n2);
      if (a.opis) {
        var n3 = document.createElement("div");
        n3.className = "gal2";
        n3.textContent = a.opis;
        tx.appendChild(n3);
      }
      bx.appendChild(tx);
    }

    var tl = document.createElement("i");
    tl.className = "gtail";
    bx.appendChild(tl);
    var inn = document.createElement("div");
    inn.className = "in";
    inn.appendChild(bx);
    pinEl.innerHTML = "";
    pinEl.appendChild(inn);
  }

  function polozajPina() {
    if (!selected || !pinEl.querySelector(".in")) {
      pinEl.classList.remove("show");
      return;
    }
    // projektiraj 3D poziciju grada u 2D
    var pos = latLonToVec3(selected.lat, selected.lon, EARTH_RADIUS * (1 + 0.02 * Math.max(skala(), 0.04)));
    // primijeni trenutnu rotaciju grupe
    var m = earthGroup.matrixWorld;
    var v = pos.clone().applyMatrix4(m);
    v.project(camera);

    var rect = cv.getBoundingClientRect();
    var x = (v.x * 0.5 + 0.5) * rect.width;
    var y = (-v.y * 0.5 + 0.5) * rect.height;

    // stražnja strana: normala grada naspram smjera prema kameri
    var nrm = pos.clone().normalize().transformDirection(m);
    var toCam = camera.position.clone().normalize();
    var straga = nrm.dot(toCam) < 0.12;
    if (straga || v.z > 1 || x < 20 || x > rect.width - 20 || y < 20 || y > rect.height - 20) {
      pinEl.classList.remove("show");
      return;
    }

    var x0 = Math.max(PIN_W / 2 + 6, Math.min(rect.width - PIN_W / 2 - 6, x));
    pinEl.style.left = x0 + "px";
    pinEl.style.top = y + "px";
    pinEl.style.setProperty("--dx", (x - x0) + "px");
    pinEl.classList.add("show");
  }

  function postaviPanel(g) {
    panel.innerHTML = "";
    if (g && sljGrad && g.n === sljGrad) {
      panel.appendChild(ulaznica());
      return;
    }
    if (sljGrad) {
      var nx = document.createElement("div");
      nx.className = "knext";
      nx.textContent = "Sljedeća utakmica: " + (sljNaziv || "") + " · " + fmt(sljDatum);
      panel.appendChild(nx);
    }
  }

  function ulaznica() {
    var d = new Date(sljDatum);
    var dani = ["ned", "pon", "uto", "sri", "čet", "pet", "sub"];
    var sat = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
    var ms = d - new Date();
    var dd = Math.floor(ms / 864e5);
    var hh = Math.floor(ms % 864e5 / 36e5);
    var mm = Math.floor(ms % 36e5 / 6e4);
    var t = document.createElement("div");
    t.className = "ktk" + (sljLogo ? " sl" : "");
    if (sljLogo) {
      var lg = document.createElement("img");
      lg.className = "klogo";
      lg.src = sljLogo;
      lg.alt = "";
      t.appendChild(lg);
    }
    var o = document.createElement("div");
    o.className = "ko";
    o.textContent = "Sljedeća utakmica";
    t.appendChild(o);
    var tm = document.createElement("div");
    tm.className = "kteams";
    tm.textContent = String(sljNaziv || "").split(/\s+[-–—]\s+/).join("  vs  ");
    t.appendChild(tm);
    var ch = document.createElement("div");
    ch.className = "kchips";
    t.appendChild(ch);
    [dani[d.getDay()] + ", " + d.getDate() + ". " + (d.getMonth() + 1) + ".", sat, sljStadion].forEach(function (x, i) {
      if (!x) return;
      var c = document.createElement("span");
      c.className = "kchip";
      c.textContent = ["📅 ", "🕒 ", "🏟️ "][i] + x;
      ch.appendChild(c);
    });
    if (ms > 0) {
      var cd = document.createElement("div");
      cd.className = "kcd";
      cd.textContent = "Za " + dd + "d " + hh + "h " + mm + "min";
      t.appendChild(cd);
    }
    return t;
  }

  // ---------- 10. CHIPS + GUMBI ----------
  GRADOVI.slice().sort(function (a, b) {
    return (b.next - a.next) || (b.br - a.br) || a.n.localeCompare(b.n, "hr");
  }).forEach(function (g) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "gchip" + (g.next ? " next" : "");
    b.dataset.n = g.n;
    b.textContent = (g.next ? "▶ " : "") + g.n;
    b.addEventListener("click", function () { odaberi(g); });
    chipsEl.appendChild(b);
  });
  postaviPanel(null);

  var bAuto = document.getElementById("kAuto");
  bAuto.addEventListener("click", function () {
    autoRot = !autoRot;
    bAuto.setAttribute("aria-pressed", autoRot);
    dirnuto();
  });
  document.getElementById("kAll").addEventListener("click", function () {
    zatvori();
    flyTween = {
      t0: performance.now(),
      dur: 900,
      y0: targetRotY, dy: 0,
      x0: targetRotX, dx: 0.15 - targetRotX,
      z0: currentZoom, dz: 2.8 - currentZoom
    };
  });


  // ---------- 12. IMENA GRADOVA NA GLOBUSU (grupirana) ----------
  // Gradovi koji su na ekranu bliži od CL_R px čine jednu grupu: ispod nje se ispiše
  // popis imena (najvažniji prvi), a odabrani grad je istaknut svijetloplavom.
  var lblBox = document.getElementById("kLbl");
  var lblPool = [];
  var CL_R = 20;
  var LBL_MAX = 3;

  function lblEl(k) {
    while (lblPool.length <= k) {
      var d = document.createElement("div");
      d.className = "glb";
      lblBox.appendChild(d);
      lblPool.push(d);
    }
    return lblPool[k];
  }

  function labele() {
    var W = cv.clientWidth, H = cv.clientHeight;
    if (!W) return;
    var m = earthGroup.matrixWorld;
    var camDir = camera.position.clone().normalize();
    // točka je vidljiva ako je dot > 1/udaljenost; kad je kamera blizu, rub je jako blizu 1
    var horizont = 1 / camera.position.length() + 0.02 + 0.06 * Math.min(1, skala());
    var occ = [];
    var bx = (selected && pinEl.classList.contains("show")) ? pinEl.querySelector(".gbx") : null;
    if (bx) {
      var br = bx.getBoundingClientRect(), sr = cv.getBoundingClientRect();
      occ.push({ l: br.left - sr.left - 4, r: br.right - sr.left + 4, t: br.top - sr.top - 4, b: br.bottom - sr.top + 4 });
    }

    var vis = [];
    GRADOVI.forEach(function (gr) {
      var nrm = gr._pos.clone().normalize().transformDirection(m);
      var face = nrm.dot(camDir);
      if (face < horizont) return;
      var v = gr._pos.clone().applyMatrix4(m).project(camera);
      vis.push({
        gr: gr,
        x: (v.x * 0.5 + 0.5) * W,
        y: (-v.y * 0.5 + 0.5) * H,
        s: (gr === selected ? 5000 : 0) + (gr.next ? 1000 : 0) + (gr.home ? 100 : 0) + gr.br * 3 + face * 4
      });
    });
    vis.sort(function (a, b) { return b.s - a.s; });

    var cl = [];
    vis.forEach(function (c) {
      for (var k = 0; k < cl.length; k++) {
        var dx = c.x - cl[k].x, dy = c.y - cl[k].y;
        if (dx * dx + dy * dy < CL_R * CL_R) { cl[k].m.push(c); return; }
      }
      cl.push({ x: c.x, y: c.y, m: [c] });
    });

    var used = 0;
    cl.forEach(function (g) {
      if (g.m.length === 1 && g.m[0].gr === selected) return; // ime je već na kartici
      var imena = g.m.slice(0, LBL_MAX);
      var vise = g.m.length - imena.length;
      var redaka = imena.length + (vise > 0 ? 1 : 0);
      var maxLen = vise > 0 ? 3 : 0;
      imena.forEach(function (c) { maxLen = Math.max(maxLen, c.gr.n.length); });
      var w = maxLen * 6 + 8, h = redaka * 13 + 2;
      var r = { l: g.x - w / 2, r: g.x + w / 2, t: g.y + 7, b: g.y + 7 + h };
      if (r.l < 2 || r.r > W - 2 || r.t < 2 || r.b > H - 2) return;
      for (var k = 0; k < occ.length; k++) {
        var o = occ[k];
        if (r.l < o.r && r.r > o.l && r.t < o.b && r.b > o.t) return;
      }
      occ.push(r);

      var el = lblEl(used++);
      var key = imena.map(function (c) { return c.gr.n + (c.gr === selected ? "*" : ""); }).join("|") + "+" + vise;
      if (el._key !== key) {
        el._key = key;
        el.innerHTML = "";
        imena.forEach(function (c) {
          var li = document.createElement("div");
          li.textContent = c.gr.n;
          if (c.gr === selected) li.className = "sel";
          else if (c.gr.next) li.className = "nx";
          el.appendChild(li);
        });
        if (vise > 0) {
          var mo = document.createElement("div");
          mo.className = "more";
          mo.textContent = "+" + vise;
          el.appendChild(mo);
        }
      }
      el.style.transform = "translate(" + g.x.toFixed(1) + "px," + (g.y + 7).toFixed(1) + "px) translateX(-50%)";
      if (!el._on) { el.classList.add("on"); el._on = true; }
    });
    for (var u = used; u < lblPool.length; u++) {
      if (lblPool[u]._on) { lblPool[u].classList.remove("on"); lblPool[u]._on = false; }
    }
  }

  // ---------- 11. RESIZE + LOOP ----------
  function resize() {
    var w = cv.clientWidth;
    if (!w) return;
    var h = w; // kvadrat
    renderer.setSize(w, h, false);
    camera.aspect = 1;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);
  if (window.ResizeObserver) {
    new ResizeObserver(function () {
      if (cv.clientWidth) resize();
    }).observe(cv);
  }

  // početni pogled prema Europi / sljedećoj utakmici
  var start = GRADOVI.filter(function (x) { return x.n === (sljGrad || "Zagreb"); })[0] || GRADOVI[0];
  if (start) {
    var p = latLonToVec3(start.lat, start.lon, 1);
    targetRotY = -Math.atan2(p.x, p.z);
    targetRotX = Math.asin(Math.max(-1, Math.min(1, p.y))) * 0.7;
  }

  var vis = true;
  var last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (!vis) { last = now; return; }
    var dt = Math.min(50, now - last);
    last = now;

    if (flyTween) {
      var u = Math.min(1, (now - flyTween.t0) / flyTween.dur);
      var e = easeInOut(u);
      targetRotY = flyTween.y0 + flyTween.dy * e;
      targetRotX = flyTween.x0 + flyTween.dx * e;
      setZoom(flyTween.z0 + flyTween.dz * e);
      if (u >= 1) flyTween = null;
    } else if (!dragging) {
      // inercija
      if (Math.abs(velX) > 0.0001 || Math.abs(velY) > 0.0001) {
        targetRotY += velX;
        targetRotX = Math.max(-1.2, Math.min(1.2, targetRotX + velY));
        velX *= 0.92;
        velY *= 0.92;
      } else if (autoRot && !selected && now - lastAction > 2200) {
        targetRotY += dt * 0.00008 * skala();
      }
    }

    earthGroup.rotation.y = targetRotY;
    earthGroup.rotation.x = targetRotX;

    // markeri se skaliraju sa zoomom: na ekranu ostaju slične veličine, a gradovi se razdvajaju
    var sc = skala(), hh = Math.max(sc, 0.04);
    GRADOVI.forEach(function (g) {
      var p = latLonToVec3(g.lat, g.lon, EARTH_RADIUS + 0.012 * hh);
      g._pos.copy(p);
      g._mesh.position.copy(p);
      g._mesh.scale.setScalar(sc);
      g._hit.position.copy(p);
      g._hit.scale.setScalar(sc);
      if (g._ring) {
        var s = (1 + 0.15 * Math.sin(now * 0.004)) * sc; // blago pulsiranje next ringa
        g._ring.position.copy(p);
        g._ring.scale.set(s, s, s);
      }
    });

    if (selRing.visible && selected) {
      oznaci(selected); // visina iznad površine ovisi o zoomu
      var ps = (1 + 0.12 * Math.sin(now * 0.006)) * sc;
      selRing.scale.set(ps, ps, ps);
      selDot.scale.setScalar(sc);
    }

    camera.position.setLength(currentZoom);
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
    polozajPina();
    labele();
  }
  requestAnimationFrame(frame);

  // pause kad nije vidljiv
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      vis = es[0].isIntersecting;
    }).observe(cv);
  }
})();
