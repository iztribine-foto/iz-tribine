/* GLOBUS (sekcija "Sezona") — učitava se iz indexa jednom linijom: <script src="globus.js"></script> */
(function () {
  var st = document.createElement("style");
  st.textContent = `
#kartaSec .kbar{display:flex;gap:8px;align-items:center;max-width:760px;margin:0 auto 10px;flex-wrap:wrap}
#kartaSec .kbar .leg{color:var(--muted);font-size:.85rem;margin-left:auto}
#kartaSec .kbtn{background:rgba(47,111,237,.2);border:1px solid rgba(79,142,247,.6);border-radius:8px;padding:8px 14px;cursor:pointer;font-family:var(--font-ultras);letter-spacing:.04em}
#kartaSec .kbtn[aria-pressed=true]{background:var(--blue-solid)}
#kartaSec .kpanel{max-width:760px;margin:18px auto 0}
#kartaSec .kpanel h3{font-size:1.6rem;margin:0;text-transform:uppercase}
#kartaSec .khint{color:var(--muted);text-align:center;padding:20px 0}
#kartaSec .knext{display:inline-block;margin:4px 0 10px;padding:4px 12px;border-radius:999px;border:1px solid rgba(79,142,247,.6);background:rgba(47,111,237,.2);font-size:.9rem}
#kartaSec .kpop{position:absolute;left:10px;right:10px;bottom:10px;max-height:90%;overflow:auto;background:rgba(13,20,36,.96);border:1px solid rgba(79,142,247,.6);border-radius:14px;padding:12px 14px;box-shadow:0 8px 30px rgba(0,0,0,.6);z-index:5}
#kartaSec .kpop[hidden]{display:none}
#kartaSec .kpop h3{font-size:1.3rem;margin:0;padding-right:36px}
#kartaSec .kpop .ksub{color:var(--muted);font-size:.85rem;margin:2px 0 0}
#kartaSec .kx{position:absolute;top:6px;right:8px;width:34px;height:34px;border:0;border-radius:50%;background:rgba(47,111,237,.25);color:var(--text);font-size:1.4rem;line-height:1;cursor:pointer}
#kartaSec .krow{display:flex;gap:10px;overflow-x:auto;padding:10px 0 4px;-webkit-overflow-scrolling:touch}
#kartaSec .kit{flex:0 0 150px;position:relative;display:block;aspect-ratio:3/2;border-radius:10px;overflow:hidden;border:1px solid rgba(79,142,247,.5);background:linear-gradient(145deg,#1b3a7a,#0a1330)}
#kartaSec .kit img{width:100%;height:100%;object-fit:cover;display:block}
#kartaSec .kit .kc{position:absolute;left:0;right:0;bottom:0;padding:18px 8px 6px;background:linear-gradient(transparent,rgba(0,0,0,.88));font-size:.72rem;line-height:1.25}
#kartaSec .kit .kc b{display:block;font-family:var(--font-ultras);letter-spacing:.03em;font-weight:600;font-size:.8rem}
#kartaSec .ktk{margin-top:10px;padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,rgba(47,111,237,.28),rgba(47,111,237,.06));border:1px dashed rgba(79,142,247,.6)}
#kartaSec .ko{font-family:var(--font-ultras);font-size:.72rem;letter-spacing:.12em;color:var(--blue);text-transform:uppercase}
#kartaSec .kteams{font-family:var(--font-ultras);font-weight:700;font-size:1.3rem;letter-spacing:.03em;text-transform:uppercase;line-height:1.15;margin-top:2px}
#kartaSec .kchips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
#kartaSec .kchip{padding:6px 11px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);font-size:.82rem}
#kartaSec .kcd{margin-top:8px;font-family:var(--font-ultras);font-size:.8rem;letter-spacing:.04em}
#kartaSec .ktk{position:relative}
#kartaSec .ktk.sl{padding-right:92px}
#kartaSec .klogo{position:absolute;top:12px;right:14px;width:68px;height:68px;object-fit:contain}
/* ---- GLOBUS: okvir ---- */
#kartaSec .stage{position:relative;max-width:760px;margin:0 auto;border:1px solid rgba(79,142,247,.35);border-radius:14px;overflow:hidden;background:radial-gradient(70% 60% at 40% 30%,#12306a 0%,transparent 75%),var(--surface);box-shadow:0 4px 20px rgba(0,0,0,.5),0 0 15px rgba(47,110,237,.2)}
#kartaSec canvas{display:block;width:100%;aspect-ratio:1/1;touch-action:none;cursor:grab}
#kartaSec canvas.drag{cursor:grabbing}
#kartaSec .zb{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:6px}
#kartaSec .zb button{width:40px;height:40px;border-radius:50%;border:1px solid rgba(79,142,247,.6);background:rgba(13,20,36,.8);color:var(--text);font-size:1.4rem;line-height:1;cursor:pointer}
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
`;
  document.head.appendChild(st);
})();
(function () {
  var raw = (typeof FOTOGRAFIJE !== "undefined") ? FOTOGRAFIJE : [];
  var g = document.getElementById("galerija");
  if (!g) { console.log("Globus: nema sekcije #galerija"); return; }
  if (!raw.length) { console.log("Globus: FOTOGRAFIJE su prazne (podaci.js nije učitan?)"); return; }

  // ================= GRADOVI [lon, lat] — dodaj novi grad ovdje =================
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
  // ============ KLUBOVI -> GRAD (dio naziva bez dijakritika, malim slovima) — dodaj novi klub ovdje ============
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
  var GRAD = {}, k0;
  for (k0 in HR) GRAD[k0] = HR[k0];
  for (k0 in EU) GRAD[k0] = EU[k0];
  var KLJUCEVI = Object.keys(KLUB).sort(function (a, b) { return b.length - a.length; });

  function norm(s) { return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").toLowerCase(); }
  function gradIz(naziv) {
    var d = String(naziv).split(/\s+[-–—]\s+/);
    if (d.length < 2) return null;
    var prvi = norm(d[0]), drugi = norm(d[1]);
    if (/^\s*dinamo/.test(prvi)) return "Zagreb";                 // domaća utakmica
    var strana = /dinamo/.test(drugi) ? prvi : drugi;            // gostovanje: grad domaćina
    for (var i = 0; i < KLJUCEVI.length; i++) if (new RegExp("(^|\\s)" + KLJUCEVI[i]).test(strana)) return KLUB[KLJUCEVI[i]];
    return null;
  }

  // ---- grupiranje albuma po gradu ----
  var albumi = {};
  raw.forEach(function (p) {
    if (p.izvanSezone) return;
    var a = p.album || p.utakmica || "Ostalo";
    if (!albumi[a]) albumi[a] = { name: a, datum: p.datum, first: p, n: 0 };
    if (p.opis && !albumi[a].opis) albumi[a].opis = p.opis;
    if (p.datum && (!albumi[a].datum || p.datum < albumi[a].datum)) { albumi[a].datum = p.datum; albumi[a].first = p; }
    albumi[a].n++;
  });
  var poGradu = {}, bezGrada = [];
  Object.keys(albumi).forEach(function (k) {
    var c = gradIz(k);
    if (c && GRAD[c]) (poGradu[c] = poGradu[c] || []).push(albumi[k]); else bezGrada.push(k);
  });
  if (bezGrada.length && window.console) console.log("Karta: albumi bez poznatog kluba/grada (dodaj u KLUB):", bezGrada);

  // ---- sljedeća utakmica: iz naziva (ili ručno SLJEDECA_GRAD = "London") ----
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
      for (var li = 0; li < KLJUCEVI.length; li++) if (new RegExp("(^|\\s)" + KLJUCEVI[li]).test(protivnik)) { sljLogo = HR[KLUB[KLJUCEVI[li]]] ? LOGO_HNL : LOGO_EU; break; }
    }
  }
  if (sljDatum && new Date(sljDatum).getTime() > Date.now()) {
    sljGrad = (typeof SLJEDECA_GRAD !== "undefined" && GRAD[SLJEDECA_GRAD]) ? SLJEDECA_GRAD : (sljNaziv ? gradIz(sljNaziv) : null);
    if (!sljGrad && sljNaziv && window.console) console.log("Karta: nepoznat klub u '" + sljNaziv + "' — dodaj ga u KLUB ili postavi SLJEDECA_GRAD.");
  }
  if (sljGrad && GRAD[sljGrad] && !poGradu[sljGrad]) poGradu[sljGrad] = [];
  if (!Object.keys(poGradu).length) { console.log("Globus: nijedan album nema poznat grad/klub"); return; }

  function broj(n) { var a = n % 10, b = n % 100; return n + " " + ((a === 1 && b !== 11) ? "fotografija" : (a >= 2 && a <= 4 && (b < 12 || b > 14)) ? "fotografije" : "fotografija"); }
  function fmt(d) { var p = String(d || "").slice(0, 10).split("-"); return p.length === 3 ? parseInt(p[2], 10) + ". " + parseInt(p[1], 10) + ". " + p[0] + "." : ""; }


/* ============ KORAK 1: PODACI O KOPNU (obrisi kontinenata i Hrvatske) — zalijepljeno iz demoa ============ */
// OBRISI KOPNA [lon,lat] — puno gušće točke nego prije (obala po gradovima/rtovima)
var KOPNO = [
 // Europa (kontinentalni dio)
 [[-5.6,36.0],[-4.4,36.7],[-2.5,36.8],[-2.2,36.7],[-1.0,37.6],[-0.5,38.3],[0.2,38.7],[-0.3,39.5],[0.8,40.7],[1.2,41.1],[2.2,41.4],[3.3,42.3],[3.0,43.0],[3.9,43.5],[4.8,43.4],[5.4,43.3],[6.0,43.1],[7.0,43.5],[7.3,43.7],[8.9,44.4],[9.8,44.1],[10.3,43.5],[10.5,42.9],[11.8,42.1],[12.3,41.7],[13.6,41.2],[14.2,40.8],[14.8,40.6],[15.6,40.0],[16.0,39.3],[16.1,38.7],[15.65,38.0],[16.1,37.95],[16.5,38.4],[16.6,38.8],[17.1,39.0],[16.6,39.7],[17.2,40.5],[18.0,40.1],[18.4,39.8],[18.0,40.65],[16.9,41.1],[16.2,41.95],[15.0,42.0],[14.2,42.5],[13.5,43.6],[12.6,44.1],[12.3,45.3],[13.7,45.65],[13.85,44.85],[14.4,45.3],[14.9,44.95],[15.2,44.1],[15.9,43.7],[16.4,43.5],[17.4,43.05],[18.1,42.65],[18.5,42.4],[19.1,42.1],[19.4,41.3],[19.4,40.45],[20.2,39.5],[20.7,38.95],[21.7,38.25],[21.2,37.9],[21.6,37.2],[21.7,36.8],[22.5,36.4],[23.05,36.7],[22.8,37.5],[23.0,37.9],[23.65,37.95],[24.0,37.65],[24.0,38.15],[23.3,38.9],[22.95,39.35],[22.9,40.6],[23.3,40.2],[24.0,40.0],[23.9,40.5],[24.4,40.9],[25.9,40.8],[26.3,40.4],[26.7,40.4],[29.0,41.2],[28.0,41.9],[27.5,42.5],[27.9,43.2],[28.7,44.2],[29.7,45.2],[30.7,46.5],[31.5,46.6],[37,46.9],[40,47.2],[40,60],[30,60],[28,59.5],[23.5,59.2],[24.5,58.3],[24.3,57.2],[21.1,56.7],[21,56.5],[21.1,55.7],[20,54.9],[19.9,54.4],[18.7,54.4],[18.8,54.7],[17.5,54.75],[16.2,54.2],[14.3,53.9],[13.5,54.5],[12.1,54.2],[10.9,54.0],[10.2,54.5],[10.1,55.5],[10.4,56.3],[10.6,57.7],[8.2,57.0],[8.1,56.0],[8.4,55.5],[8.7,54.9],[8.7,53.9],[8.1,53.6],[7.2,53.4],[6.2,53.4],[4.75,52.95],[4.1,52.0],[3.6,51.5],[1.85,50.95],[1.6,50.7],[1.5,50.1],[0.1,49.5],[-1.6,49.65],[-1.5,48.6],[-2.0,48.65],[-3.5,48.85],[-4.7,48.4],[-4.7,48.0],[-3.4,47.7],[-2.2,47.25],[-1.2,46.1],[-1.1,45.5],[-1.25,44.7],[-1.6,43.5],[-2.0,43.35],[-2.9,43.4],[-3.8,43.45],[-5.7,43.55],[-7.0,43.55],[-7.9,43.75],[-8.4,43.35],[-9.3,42.9],[-8.8,42.2],[-8.7,41.15],[-8.7,40.6],[-9.4,39.35],[-9.5,38.75],[-8.9,38.5],[-8.8,37.95],[-9.0,37.0],[-7.9,37.0],[-6.9,37.2],[-6.3,36.5]],
 // Skandinavija + Finska
 [[7.0,58.0],[5.6,58.9],[5.2,60.4],[5.0,61.5],[6.0,62.5],[8.0,63.5],[10.5,64.4],[13.0,67.3],[15.0,68.3],[18.5,69.8],[25.5,71.1],[31.0,70.3],[33,69.4],[30.2,67.5],[29.5,63],[30.5,61.0],[28,60.5],[25,60.2],[22.2,60.4],[21.5,63.1],[25.4,65.0],[24.1,65.8],[22.2,65.5],[20.3,63.8],[17.3,62.4],[17.2,60.7],[18.9,59.3],[16.7,58.6],[16.4,56.7],[15.6,56.2],[13.8,55.4],[12.9,55.6],[12.7,56.0],[11.9,57.7],[11.1,58.9],[10.7,59.9],[8.0,58.1]],
 [[11.0,55.4],[12.6,55.5],[12.5,56.0],[11.2,55.9]],
 [[9.8,55.2],[10.8,55.3],[10.7,55.6],[9.9,55.6]],
 // Britanija, Irska, Island
 [[-5.7,50.1],[-5.2,49.95],[-4.1,50.35],[-2.4,50.55],[-1.3,50.75],[-0.1,50.8],[1.35,51.1],[0.9,51.5],[1.3,51.95],[1.75,52.7],[0.3,52.9],[0.3,53.3],[0.1,53.6],[-0.1,54.1],[-0.6,54.5],[-1.4,55.0],[-2.0,55.8],[-3.0,56.0],[-2.6,56.3],[-3.0,56.5],[-2.1,57.15],[-1.8,57.5],[-3.5,57.7],[-4.2,57.5],[-3.0,58.4],[-3.1,58.65],[-5.0,58.6],[-5.5,57.8],[-5.8,57.0],[-5.7,55.3],[-4.6,55.5],[-3.5,54.9],[-3.1,54.1],[-3.0,53.4],[-4.3,53.3],[-4.7,52.8],[-4.1,52.2],[-5.3,51.9],[-4.0,51.55],[-2.7,51.5],[-4.5,51.0]],
 [[-6.0,52.2],[-6.1,53.3],[-6.0,54.0],[-5.5,54.5],[-6.0,55.2],[-7.3,55.4],[-8.5,54.9],[-8.8,54.2],[-10.0,54.2],[-9.9,53.4],[-9.0,53.2],[-9.5,52.7],[-10.4,52.1],[-9.8,51.5],[-8.5,51.7],[-7.2,52.0]],
 [[-24,65.5],[-22,66.4],[-18,66.2],[-14.5,66.3],[-13.6,65],[-16,64.3],[-19,63.4],[-22.5,63.8],[-22.2,64.6]],
 // otoci Mediterana
 [[12.4,37.9],[13.4,38.2],[15.6,38.25],[15.1,37.3],[15.1,36.7],[14.3,36.8],[13.0,37.5]],
 [[8.2,40.9],[9.2,41.2],[9.7,40.6],[9.6,39.4],[9.0,39.0],[8.4,39.1],[8.4,40.0]],
 [[8.6,42.4],[9.4,43.0],[9.5,42.2],[9.3,41.4],[8.7,41.7]],
 [[23.5,35.5],[24.5,35.4],[26.2,35.2],[26.3,35.0],[24.5,35.0],[23.6,35.2]],
 [[32.3,35.0],[33.9,35.3],[34.6,35.7],[33.9,34.9],[32.6,34.6]],
 [[2.4,39.6],[3.4,39.8],[3.2,39.3]],
 [[32.5,45.4],[33.5,44.4],[35,44.8],[36.5,45.3],[35.5,45.4],[34,46],[33,46]],
 // Azija
 [[29.1,41.2],[35.1,42.0],[36.3,41.3],[39.7,41.0],[41.6,41.6],[39.7,43.6],[37.8,44.7],[38.5,46.5],[39.3,47.2],[40,47.2],[40,67.5],[44,68.5],[53,68.5],[60,69.5],[68,69],[73,72.5],[80,73.5],[87,75.2],[100,76.5],[105,77.7],[113,73.7],[127,73.5],[140,72.5],[150,71.5],[160,69.7],[170,70],[180,68.5],[180,65],[172,62.5],[164,60],[163,57],[156.8,51],[155.5,56],[158,58],[155,59.3],[150,59.5],[143,59.3],[138,56],[140,53.5],[141,52],[140.5,48.5],[135,43.5],[131.5,42.7],[130,42.5],[129.5,41],[128,39],[129.4,37],[129.2,35.3],[126.5,34.5],[126.3,36.5],[125.2,37.7],[124.7,39.7],[121.5,39.0],[121.2,40.8],[119,39.2],[118,38.7],[119.3,37.2],[122.5,37.4],[120.6,36.2],[119.2,35],[121.9,31.8],[121.5,30.5],[122,29.8],[121.2,28],[119.6,25.6],[117.2,23.5],[114.2,22.3],[110.5,21.0],[109.8,21.5],[108.0,21.5],[106.7,20.5],[105.8,19],[107.5,16.5],[109.2,13.5],[109.3,11.5],[107,10.4],[105,8.7],[104.8,10.2],[103.1,10.8],[100.9,12.7],[100.0,13.4],[100.4,10.3],[99.3,8.5],[100.4,6.2],[102.2,6.2],[103.5,4.2],[103.4,1.5],[101.3,2.8],[100.3,5.5],[98.5,8],[98.3,10],[98.7,13.5],[97.6,16.6],[94.3,16.0],[94.4,19.0],[92.3,20.6],[91.8,22.3],[90.5,22.1],[88.9,21.7],[87,21.0],[86.5,19.8],[84.5,18.3],[82.3,16.7],[80.2,15.8],[80.2,13.3],[79.8,10.3],[79.2,9.2],[77.5,8.1],[76.4,9.8],[74.8,12.6],[73.4,16.2],[72.8,19.0],[72.9,21.1],[70.5,20.8],[69.0,22.3],[70.0,22.9],[68.2,23.6],[66.5,25.2],[64,25.2],[61.6,25.2],[58,25.6],[57.2,25.8],[56.4,27.2],[54,26.7],[51.5,27.9],[50.2,30.1],[48.8,30.2],[48.0,29.9],[48.5,28.3],[50.0,26.5],[50.2,25.4],[51.2,24.8],[51.6,25.9],[51.0,24.6],[52.5,24.2],[54.2,24.1],[56.0,26.0],[56.4,24.9],[58.0,23.7],[59.8,22.4],[58.6,20.5],[57.0,18.9],[55.0,17.0],[52.2,15.7],[49.0,14.1],[45.0,12.8],[43.3,12.7],[42.8,15.0],[42.7,17.5],[41.0,19.5],[39.2,21.5],[37.5,24.3],[35.5,27.8],[34.8,29.5],[34.3,31.2],[35.0,32.8],[35.9,34.4],[36.2,35.8],[35.8,36.8],[34.5,36.6],[32.5,36.1],[30.6,36.6],[29.1,36.5],[27.4,37.0],[26.4,38.3],[26.8,39.4],[26.2,40.0],[27.0,40.4],[29.0,40.9]],
 [[32.5,29.9],[34.9,29.5],[34.3,31.2],[32.3,31.3]],
 [[51.5,71.5],[56,74],[68,76.5],[60,75],[55,73],[52,71.8]],
 // Japan, Sri Lanka, JI Azija, Filipini
 [[130.9,34.0],[132.5,35.4],[135.5,35.7],[136.8,37.3],[138.5,37.6],[140,39.9],[140.3,41.2],[141.5,41.4],[141.9,39.5],[141.0,37.3],[140.9,35.7],[139.8,35.0],[138.8,34.6],[137.0,34.6],[136.8,34.3],[135.1,33.5],[135.5,34.6],[133,34.4],[131.0,33.9]],
 [[140,42.0],[141.5,43.3],[142.5,45.4],[145.5,43.4],[143.2,42.0],[141.0,41.8]],
 [[129.8,33.0],[131.5,33.7],[131.9,32.5],[131.0,31.2],[130.2,31.3],[129.9,32.7]],
 [[79.8,9.5],[81.5,7.5],[81.2,6.2],[80.0,6.0],[79.8,7.5]],
 [[95.3,5.5],[98.5,4.2],[100.5,2.0],[103.5,-0.5],[106,-3.0],[105.8,-5.8],[102,-4.0],[99.5,-1.5],[97,2.5]],
 [[109,1.5],[111,2.0],[113.5,3.5],[117.5,7.0],[119,5.2],[117.5,1.0],[116,-3.7],[114,-4],[111,-3],[110,-1]],
 [[105.3,-6.8],[108.5,-6.5],[111,-6.6],[114.5,-7.7],[114.3,-8.7],[110,-8.2],[106.5,-7.4]],
 [[131,-1],[135,-3.3],[138,-1.6],[144.5,-3.8],[147.5,-6.2],[150.5,-10.5],[147,-10],[143,-9],[141,-9.1],[138,-8.3],[137,-5.5],[134,-3.8]],
 [[120.5,18.5],[122.2,18.5],[122.0,16.0],[124,13.0],[123.5,12.7],[121.5,13.8],[120,14.8]],
 [[122,7.0],[125.5,9.6],[126.5,7.3],[125.5,5.9],[123.5,7.5]],
 [[120.1,23.0],[121.0,25.1],[122,25.0],[121.5,22.0]],
 // Afrika + Madagaskar
 [[-5.8,35.8],[-6.8,34.0],[-7.6,33.6],[-9.7,30.4],[-12.9,27.9],[-14.5,26.1],[-16.0,23.7],[-17.0,20.8],[-16.3,18.0],[-16.5,16.0],[-17.5,14.7],[-16.8,13.4],[-15.6,11.9],[-13.7,9.5],[-13.2,8.5],[-10.8,6.3],[-7.7,4.4],[-4.0,5.3],[-0.2,5.5],[1.2,6.1],[3.4,6.4],[6.0,4.3],[8.3,4.6],[9.7,4.0],[9.3,0.4],[8.7,-0.7],[11.8,-4.7],[12.3,-6.0],[13.2,-8.8],[13.5,-12.4],[12.1,-16.0],[11.8,-17.4],[14.5,-22.9],[15.1,-26.6],[16.5,-28.6],[17.7,-32.0],[18.4,-34.0],[20.0,-34.8],[25.6,-34.0],[27.9,-33.0],[31.0,-29.9],[32.9,-26.0],[34.9,-19.8],[36.5,-18.8],[40.5,-15.0],[40.7,-10.5],[39.3,-6.8],[39.7,-4.0],[41.5,-1.8],[42.5,-0.4],[45.3,2.0],[48.0,5.0],[50.8,10.4],[51.3,11.8],[45.0,10.4],[43.1,11.6],[42.7,13.0],[39.5,15.6],[37.2,19.6],[33.8,27.2],[32.5,29.9],[32.3,31.3],[29.9,31.2],[27.2,31.4],[24.0,32.1],[20.1,32.1],[17.0,31.3],[15.0,32.3],[13.2,32.9],[10.1,33.9],[10.7,34.7],[10.6,35.8],[11.1,37.0],[10.3,37.2],[9.8,37.3],[7.8,36.9],[3.0,36.8],[-0.6,35.7],[-2.9,35.3],[-5.3,35.7]],
 [[43.3,-24.8],[44,-20],[44.3,-16.3],[46.0,-15.7],[49.3,-12.0],[50.5,-15.3],[49.5,-18.0],[47.8,-24.8],[45.2,-25.5]],
 // Sjeverna Amerika
 [[-156.5,71.3],[-141,69.7],[-135,69.5],[-128,70.2],[-115,68],[-108,68.2],[-98,68],[-95,69],[-86,68.3],[-81,67],[-86,64],[-94.5,60],[-93,58.5],[-88,56.5],[-82.5,55.2],[-80.5,51.5],[-79,53],[-78,56],[-77,60],[-78,62.4],[-73,62],[-69.5,59],[-65,60.2],[-61.5,56.5],[-56,52.2],[-60,50.2],[-66,50.2],[-69.5,48.3],[-65,48.8],[-64.2,46.8],[-61.0,45.7],[-60,46.2],[-65.5,43.5],[-66.1,44.5],[-67.2,44.8],[-70,43.7],[-70.6,42.6],[-70,41.8],[-71.5,41.4],[-74,40.6],[-74,39.5],[-75.5,38.4],[-76,37],[-75.5,35.2],[-77,34.2],[-79,33.2],[-81,31.8],[-81.3,30],[-80.0,26.8],[-80.4,25.2],[-81.2,25.2],[-82.0,26.8],[-82.7,28.5],[-83.7,29.9],[-85.3,29.7],[-87.5,30.3],[-89.4,30.2],[-89.2,29.0],[-91,29.2],[-93.8,29.7],[-95,29],[-97.2,27.5],[-97.2,25.8],[-97.8,22.2],[-97.2,20.5],[-96,19],[-94.5,18.2],[-92,18.7],[-90.6,19.8],[-90.4,21.0],[-87,21.5],[-87.5,19.5],[-88.2,16.5],[-88.7,15.8],[-86,15.9],[-83.5,15.2],[-83.3,13],[-83.7,11.0],[-82.5,9.5],[-80,9.2],[-77.4,8.6],[-78.5,8.0],[-80.5,7.3],[-81.8,8.2],[-83.5,8.6],[-85.7,10.0],[-87.2,12.8],[-91,13.9],[-94.5,16.2],[-97,15.8],[-101,17.3],[-105.5,19.7],[-105.5,22.5],[-109.5,25.8],[-112.5,29.5],[-114.8,31.8],[-117.1,32.6],[-118.5,34.0],[-120.6,34.6],[-122,36.8],[-123,38],[-124.3,40.4],[-124.1,43],[-124,46.2],[-124.7,48.4],[-123,48.3],[-122.5,49],[-125,50],[-127.5,51],[-130,54],[-130,55.5],[-134,58.5],[-137.5,58.9],[-141,60],[-146,60.8],[-150,59.5],[-152,58.8],[-154,57.5],[-158,56],[-163,54.8],[-160,58.5],[-162,60],[-165,61.5],[-166,64],[-162,64.5],[-168,65.5],[-163,67],[-166.5,68.3],[-163,69.5]],
 [[-80,73.5],[-72,71.5],[-67,69.5],[-62,66.5],[-65,63.5],[-72,62.5],[-78,64.5],[-73,67.8],[-85,70],[-90,73.5]],
 [[-118,72],[-105,73.5],[-100,70.5],[-112,69],[-118,70]],
 [[-90,76],[-80,76.5],[-68,80],[-62,82.5],[-80,83],[-95,81]],
 [[-59.3,47.6],[-56,49.5],[-55.5,51.5],[-53,47],[-53.5,46.7],[-57,47.5]],
 [[-85,21.9],[-82,23.1],[-79,22.4],[-75.5,20.7],[-74.2,20.2],[-77.5,19.9],[-80,21.6],[-84,21.8]],
 [[-74.4,18.5],[-72,19.9],[-68.5,18.6],[-70,18.2],[-72.5,18.2]],
 [[-73,78],[-68,76],[-58,75.5],[-53,70],[-51,67],[-53.5,64],[-50,61.5],[-48,60.8],[-43.5,59.9],[-43,60.8],[-40,65],[-35,66],[-26,68.5],[-22,70.5],[-20,75],[-18,77],[-20,81.5],[-35,83.5],[-55,82.5],[-65,81],[-72,80]],
 // Južna Amerika
 [[-71.7,12.4],[-71.5,11],[-70,11.5],[-67,10.6],[-62,10.6],[-60.8,8.6],[-58.2,6.8],[-55.2,5.9],[-52.3,4.9],[-51,3.5],[-50.0,0.5],[-48.5,-1.0],[-44.5,-2.5],[-41,-2.9],[-38.5,-3.7],[-35.2,-5.5],[-34.8,-8.1],[-38.5,-13.0],[-39,-17.7],[-40.3,-20.3],[-42,-23.0],[-43.2,-23.0],[-46.3,-24.0],[-48.5,-27.6],[-50.2,-30.3],[-52.2,-32.5],[-56.2,-34.9],[-57.5,-34.4],[-58.3,-34.5],[-57.2,-36.5],[-57.5,-38.0],[-62.2,-39.0],[-62.4,-40.5],[-63.7,-42.5],[-65.3,-45.9],[-67.5,-46.5],[-69.2,-51.6],[-68.4,-52.4],[-68,-55],[-71.5,-54],[-74.5,-51.0],[-75.5,-47],[-74,-43.5],[-73.5,-40],[-73.5,-37],[-71.7,-33],[-71.6,-30],[-70.5,-26],[-70.2,-21],[-70.3,-18.4],[-72,-17],[-76,-14.2],[-77.1,-12],[-79.5,-8],[-81.2,-5.8],[-80.5,-3.5],[-80.2,-2.2],[-79.9,0.7],[-78.9,1.5],[-77.3,4],[-77.4,7],[-77.4,8.6],[-75.8,10.5],[-75.5,10.4],[-74.8,11.0],[-74.2,11.3],[-72.2,11.8]],
 // Australija, Tasmanija, Novi Zeland
 [[130.8,-12.4],[136.8,-12.1],[135.5,-14.9],[137.5,-16.5],[139.5,-17.5],[141.5,-15.0],[142.5,-10.7],[143.5,-14],[145.3,-15],[145.8,-16.9],[147.5,-19.3],[149.2,-21.1],[150.9,-23.8],[153.1,-25.5],[153.1,-27.4],[153.6,-28.6],[152,-32.9],[151.3,-33.9],[150.1,-36.5],[150.0,-37.5],[147,-38.2],[144.9,-38.3],[142,-38.4],[140.0,-37.8],[139.0,-36.0],[138.5,-35.0],[136,-34.9],[135.2,-33.6],[134,-32.7],[131.2,-31.5],[129,-31.7],[124,-33.9],[119,-34.9],[115.1,-34.4],[115.7,-32.0],[114.8,-28.5],[113.4,-25.8],[114.1,-21.8],[118.5,-20.3],[122.2,-18.0],[125,-14.5],[127.5,-14.0],[129.5,-15.0],[130.0,-13.0]],
 [[144.7,-40.7],[148.3,-40.9],[148.3,-42.5],[146.8,-43.6],[145.5,-42.5]],
 [[172.7,-34.5],[175.5,-37.0],[178.5,-37.7],[176.2,-39.5],[175.2,-41.6],[174.7,-41.2],[174.9,-39.2],[173.8,-39.0]],
 [[172.7,-40.5],[174.3,-41.7],[173,-43.8],[171,-44.4],[168.5,-46.6],[166.5,-45.8],[168,-44],[171.2,-42.2]]
];
// jezera/mora koja se izbacuju iz kopna
var VODA = [ [[47,45],[50,46.5],[53,45.5],[53,42],[53.5,40],[53,37],[50,37],[49,40],[47.5,43]] ];
// Hrvatska — posebno istaknut obris (detaljniji)
var HRV = [[13.49,45.49],[13.52,45.43],[13.56,45.32],[13.59,45.23],[13.6,45.15],[13.63,45.08],[13.72,44.99],[13.8,44.88],[13.92,44.77],[14.0,44.8],[14.08,44.93],[14.06,45.02],[14.17,45.1],[14.22,45.2],[14.3,45.34],[14.43,45.33],[14.53,45.3],[14.58,45.25],[14.69,45.18],[14.79,45.13],[14.9,44.99],[14.93,44.75],[15.08,44.53],[15.25,44.4],[15.43,44.29],[15.52,44.24],[15.3,44.14],[15.23,44.1],[15.44,43.94],[15.66,43.82],[15.89,43.73],[15.93,43.58],[16.25,43.51],[16.44,43.51],[16.69,43.44],[17.02,43.29],[17.2,43.18],[17.43,43.05],[17.55,42.97],[17.7,42.87],[17.95,42.74],[18.09,42.65],[18.22,42.58],[18.45,42.41],[18.53,42.46],[18.45,42.58],[18.3,42.68],[17.95,42.85],[17.8,43.05],[17.55,43.2],[17.35,43.45],[17.1,43.55],[16.9,43.75],[16.5,43.95],[16.35,44.06],[16.1,44.35],[16.08,44.65],[15.75,44.8],[15.95,45.05],[16.2,45.1],[16.55,45.22],[16.9,45.27],[17.25,45.14],[17.6,45.1],[18.0,45.16],[18.4,45.1],[18.7,45.07],[19.0,45.2],[19.37,45.22],[19.0,45.35],[19.0,45.5],[18.85,45.85],[18.9,45.93],[18.5,45.82],[18.1,45.8],[17.7,45.85],[17.45,45.85],[17.15,46.0],[16.95,46.25],[16.88,46.37],[16.6,46.47],[16.4,46.55],[16.1,46.4],[15.99,46.35],[15.72,46.2],[15.66,46.0],[15.63,45.84],[15.35,45.6],[15.28,45.5],[15.1,45.45],[14.8,45.48],[14.62,45.58],[14.4,45.52],[14.25,45.5],[14.0,45.5],[13.7,45.5]];

/* ============ KORAK 2: HTML SEKCIJE (umjesto stare SVG karte) ============ */
var sec = document.createElement("section");
sec.id = "kartaSec"; sec.className = "block";
sec.innerHTML = '<div class="wrap"><h2>Karta Sezone</h2><p class="sub">Gdje je Dinamo igrao — klikni grad na globusu.</p>' +
  '<div class="kbar"><button type="button" class="kbtn" id="kAuto" aria-pressed="true">Auto-rotacija</button><button type="button" class="kbtn" id="kAll">Cijeli globus</button></div>' +
  '<div class="stage"><canvas id="kCv" aria-label="Globus s gradovima"></canvas>' +
  '<div class="zb"><button type="button" id="kZin" aria-label="Približi">+</button><button type="button" id="kZout" aria-label="Odmakni">−</button></div>' +
  '<div class="gpin" id="kPin"></div></div>' +
  '<div class="gchips" id="kChips"></div><div class="kpanel" id="kPanel"></div></div>';
g.parentNode.insertBefore(sec, g);
var pinEl = document.getElementById("kPin"), panel = document.getElementById("kPanel");

// ulaznica sljedeće utakmice (tvoj postojeći kod)
    // ulaznica sljedeće utakmice: klubovi, datum, sat, stadion i odbrojavanje
  function ulaznica() {
    var d = new Date(sljDatum), dani = ["ned", "pon", "uto", "sri", "čet", "pet", "sub"];
    var sat = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
    var ms = d - new Date(), dd = Math.floor(ms / 864e5), hh = Math.floor(ms % 864e5 / 36e5), mm = Math.floor(ms % 36e5 / 6e4);
    var t = document.createElement("div"); t.className = "ktk" + (sljLogo ? " sl" : "");
    if (sljLogo) { var lg = document.createElement("img"); lg.className = "klogo"; lg.src = sljLogo; lg.alt = ""; t.appendChild(lg); }
    var o = document.createElement("div"); o.className = "ko"; o.textContent = "Sljedeća utakmica"; t.appendChild(o);
    var tm = document.createElement("div"); tm.className = "kteams"; tm.textContent = String(sljNaziv || "").split(/\s+[-–—]\s+/).join("  vs  "); t.appendChild(tm);
    var ch = document.createElement("div"); ch.className = "kchips"; t.appendChild(ch);
    [dani[d.getDay()] + ", " + d.getDate() + ". " + (d.getMonth() + 1) + ".", sat, sljStadion].forEach(function (x, i) {
      if (!x) return;
      var c = document.createElement("span"); c.className = "kchip"; c.textContent = ["📅 ", "🕒 ", "🏟️ "][i] + x; ch.appendChild(c);
    });
    if (ms > 0) { var cd = document.createElement("div"); cd.className = "kcd"; cd.textContent = "Za " + dd + "d " + hh + "h " + mm + "min"; t.appendChild(cd); }
    return t;
  }

  // ===== PIN IZNAD GRADA: fotka najnovije utakmice; strelice ‹ › za ostale utakmice; dodir na fotku otvara album =====
  var pinGrad = null, pinAi = 0, PIN_W = 176;
  function prikazi(grad, ai) {
    pinGrad = grad; pinAi = ai || 0;
    var lista = poGradu[grad].slice().sort(function (a, b) { return String(b.datum || "").localeCompare(String(a.datum || "")); });
    var bx = document.createElement("div"); bx.className = "gbx";
    var tx = document.createElement("div"); tx.className = "gtx";
    if (!lista.length) {                                   // grad bez albuma (sljedeća utakmica)
      tx.innerHTML = '<div class="go">Sljedeća utakmica</div><div class="ghd"><b></b></div><div class="gal2"></div>';
      tx.querySelector("b").textContent = grad;
      tx.querySelector(".gal2").textContent = (sljDatum ? fmt(sljDatum) + " · " : "") + "fotografije stižu uskoro";
      bx.appendChild(tx);
    } else {
      var a = lista[Math.min(pinAi, lista.length - 1)];
      var l = document.createElement("a"); l.className = "gph"; l.href = "#album=" + encodeURIComponent(a.name);
      if (a.first && a.first.file) { var img = document.createElement("img"); img.src = a.first.file; img.alt = ""; l.appendChild(img); }
      var em = document.createElement("em"); em.textContent = "Otvori galeriju ›"; l.appendChild(em); bx.appendChild(l);
      var x = document.createElement("button"); x.type = "button"; x.className = "gx"; x.setAttribute("aria-label", "Zatvori"); x.innerHTML = "&times;";
      x.addEventListener("click", function (e) { e.stopPropagation(); zatvori(); }); bx.appendChild(x);
      var hd = document.createElement("div"); hd.className = "ghd"; var b = document.createElement("b"); b.textContent = grad; hd.appendChild(b);
      if (lista.length > 1) {
        var nv = document.createElement("div"); nv.className = "gnav";
        var pr = document.createElement("button"), sl = document.createElement("button"), br = document.createElement("span");
        pr.type = sl.type = "button"; pr.innerHTML = "&lsaquo;"; sl.innerHTML = "&rsaquo;"; pr.setAttribute("aria-label", "Novija utakmica"); sl.setAttribute("aria-label", "Starija utakmica");
        br.textContent = (pinAi + 1) + "/" + lista.length; pr.disabled = pinAi === 0; sl.disabled = pinAi >= lista.length - 1;
        pr.addEventListener("click", function () { prikazi(grad, pinAi - 1); }); sl.addEventListener("click", function () { prikazi(grad, pinAi + 1); });
        nv.appendChild(pr); nv.appendChild(br); nv.appendChild(sl); hd.appendChild(nv);
      }
      tx.appendChild(hd);
      var n1 = document.createElement("div"); n1.className = "gal1"; n1.textContent = a.name; tx.appendChild(n1);
      var n2 = document.createElement("div"); n2.className = "gal2"; n2.textContent = fmt(a.datum) + " · " + broj(a.n); tx.appendChild(n2);
      if (a.opis) { var n3 = document.createElement("div"); n3.className = "gal2"; n3.textContent = a.opis; tx.appendChild(n3); }
      bx.appendChild(tx);
    }
    var tl = document.createElement("i"); tl.className = "gtail"; bx.appendChild(tl);
    var inn = document.createElement("div"); inn.className = "in"; inn.appendChild(bx);
    pinEl.innerHTML = ""; pinEl.appendChild(inn);
    trebaCrtati = true;
  }
  function postaviPanel(g) {             // ispod globusa: ulaznica kad je odabran grad sljedeće utakmice, inače kratka linija
    panel.innerHTML = "";
    if (g && sljGrad && g.n === sljGrad) { panel.appendChild(ulaznica()); return; }
    if (sljGrad) { var nx = document.createElement("div"); nx.className = "knext"; nx.textContent = "Sljedeća utakmica: " + (sljNaziv || "") + " · " + fmt(sljDatum); panel.appendChild(nx); }
  }
  function polozajPina() {                // pin prati grad dok se globus miče; skriven je za vrijeme leta i povlačenja
    var g = odabran, ok = g && g._p && g._p.z >= .12 && !tween && !drag && !pinch;
    if (!ok) { pinEl.classList.remove("show"); return; }
    var sw = cv.clientWidth, x0 = Math.max(PIN_W / 2 + 6, Math.min(sw - PIN_W / 2 - 6, g._p.x));
    pinEl.style.left = x0 + "px"; pinEl.style.top = g._p.y + "px"; pinEl.style.setProperty("--dx", (g._p.x - x0) + "px");
    pinEl.classList.add("show");
  }

/* ============ KORAK 3: GRADOVI IZ TVOJIH ALBUMA ============ */
// umjesto ručnog popisa iz demoa: svaki grad iz poGradu postaje točka na globusu
var GRADOVI = Object.keys(poGradu).map(function (ime) {
  return { n: ime, lon: GRAD[ime][0], lat: GRAD[ime][1], next: ime === sljGrad ? 1 : 0, home: ime === "Zagreb" ? 1 : 0, br: poGradu[ime].length };
});

/* ============ KORAK 4: PRIPREMA (računa se JEDNOM pri učitavanju) ============ */
var DEG = Math.PI / 180;
function bbox(poly) { var a = 1e9, b = 1e9, c = -1e9, d = -1e9; poly.forEach(function (p) { a = Math.min(a, p[0]); c = Math.max(c, p[0]); b = Math.min(b, p[1]); d = Math.max(d, p[1]); }); return [a, b, c, d]; }
var BB = KOPNO.map(bbox), BBV = VODA.map(bbox);
function uPoligonu(x, y, poly) {
  var r = false;
  for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) r = !r;
  }
  return r;
}
function jeKopno(lon, lat) {
  var k, b, ok = false;
  for (k = 0; k < KOPNO.length; k++) { b = BB[k]; if (lon < b[0] || lon > b[2] || lat < b[1] || lat > b[3]) continue; if (uPoligonu(lon, lat, KOPNO[k])) { ok = true; break; } }
  if (!ok) return false;
  for (k = 0; k < VODA.length; k++) { b = BBV[k]; if (lon < b[0] || lon > b[2] || lat < b[1] || lat > b[3]) continue; if (uPoligonu(lon, lat, VODA[k])) return false; }
  return true;
}
// mreža točaka (gušća nego prije: 1.4°)
var KORAK = 1.4, L = [], P = [];
for (var lat = -78; lat <= 84; lat += KORAK) {
  var step = KORAK / Math.max(.2, Math.cos(lat * DEG));
  for (var lon = -180; lon < 180; lon += step) if (jeKopno(lon, lat)) { L.push(lon * DEG); P.push(lat * DEG); }
}
var N = L.length;
var sinL = new Float32Array(N), cosL = new Float32Array(N), sinP = new Float32Array(N), cosP = new Float32Array(N);
for (var i = 0; i < N; i++) { sinL[i] = Math.sin(L[i]); cosL[i] = Math.cos(L[i]); sinP[i] = Math.sin(P[i]); cosP[i] = Math.cos(P[i]); }
var bufX = [new Float32Array(N), new Float32Array(N), new Float32Array(N)], bufY = [new Float32Array(N), new Float32Array(N), new Float32Array(N)];
// obrisi: isto unaprijed izračunati sin/cos
function pripremiObris(poly) {
  var n = poly.length, o = { n: n, sl: new Float32Array(n), cl: new Float32Array(n), sp: new Float32Array(n), cp: new Float32Array(n) };
  for (var k = 0; k < n; k++) { var lo = poly[k][0] * DEG, la = poly[k][1] * DEG; o.sl[k] = Math.sin(lo); o.cl[k] = Math.cos(lo); o.sp[k] = Math.sin(la); o.cp[k] = Math.cos(la); }
  return o;
}
var OBRISI = KOPNO.map(pripremiObris), HROBRIS = pripremiObris(HRV);

// kutna udaljenost gradova (za automatski zoom)
function kut(a, b) {
  var p1 = a.lat * DEG, p2 = b.lat * DEG, dl = (b.lon - a.lon) * DEG;
  return Math.acos(Math.min(1, Math.sin(p1) * Math.sin(p2) + Math.cos(p1) * Math.cos(p2) * Math.cos(dl)));
}
GRADOVI.forEach(function (g) {
  var m = 9; GRADOVI.forEach(function (h) { if (h !== g) m = Math.min(m, kut(g, h)); });
  // zoom tako da najbliži susjed bude udaljen ~5% širine platna
  g.zoom = Math.max(1.15, Math.min(5.5, .125 / m));
});


/* ============ KORAK 5: STANJE I PLATNO ============ */
var cv = document.getElementById("kCv"), ctx = cv.getContext("2d");
var lon0 = 15 * DEG, lat0 = 28 * DEG, zoom = 1;
var dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, R = 0, base = null;
var ZMIN = .8, ZMAX = 6;

function resize() {
  var w = cv.clientWidth; if (!w) return;
  W = w; cv.width = cv.height = Math.round(w * dpr);
  napraviBazu(); trebaCrtati = true;
}
function napraviBazu() {
  // kugla + sjaj se crtaju JEDNOM (pri zoomu 1) i skaliraju drawImage-om
  base = document.createElement("canvas"); base.width = base.height = cv.width;
  var b = base.getContext("2d"); b.scale(dpr, dpr);
  var c = W / 2, r = W * .40;
  var glow = b.createRadialGradient(c, c, r * .95, c, c, r * 1.25);
  glow.addColorStop(0, "rgba(47,111,237,.45)"); glow.addColorStop(1, "rgba(47,111,237,0)");
  b.fillStyle = glow; b.fillRect(0, 0, W, W);
  var g = b.createRadialGradient(c - r * .35, c - r * .4, r * .1, c, c, r);
  g.addColorStop(0, "#1b3a7a"); g.addColorStop(1, "#050a18");
  b.fillStyle = g; b.beginPath(); b.arc(c, c, r, 0, 7); b.fill();
  b.strokeStyle = "rgba(79,142,247,.55)"; b.lineWidth = 1.5; b.stroke();
}

/* ============ KORAK 6: PROJEKCIJA 3D -> 2D ============ */
var s0 = 0, c0 = 0, sp0 = 0, cp0 = 0;
function pripremi() { s0 = Math.sin(lon0); c0 = Math.cos(lon0); sp0 = Math.sin(lat0); cp0 = Math.cos(lat0); R = W * .40 * zoom; }
function proj(lonR, latR) {
  var dl = lonR - lon0, cl = Math.cos(dl), cphi = Math.cos(latR), sphi = Math.sin(latR);
  return { x: W / 2 + R * cphi * Math.sin(dl), y: W / 2 - R * (cp0 * sphi - sp0 * cphi * cl), z: sp0 * sphi + cp0 * cphi * cl };
}
function trasiraj(o) {         // dodaje obris u trenutni path; stražnja strana prekida liniju
  var pen = false, cx = W / 2;
  for (var k = 0; k <= o.n; k++) {
    var i = k % o.n, cl = o.cl[i] * c0 + o.sl[i] * s0, z = sp0 * o.sp[i] + cp0 * o.cp[i] * cl;
    if (z <= 0) { pen = false; continue; }
    var sl = o.sl[i] * c0 - o.cl[i] * s0, x = cx + R * o.cp[i] * sl, y = cx - R * (cp0 * o.sp[i] - sp0 * o.cp[i] * cl);
    if (!pen) { ctx.moveTo(x, y); pen = true; } else ctx.lineTo(x, y);
  }
}

/* ============ KORAK 7: CRTANJE ============ */
var BOJE = ["rgba(79,142,247,.28)", "rgba(110,165,255,.6)", "rgba(190,215,255,.9)"];
var odabran = null, t = 0;
function crtaj() {
  pripremi();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, cv.width, cv.height);
  var o = cv.width / 2 * (1 - zoom);
  ctx.setTransform(zoom, 0, 0, zoom, o, o); ctx.drawImage(base, 0, 0);   // kugla skalirana zoomom
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  var cx = W / 2, cn = [0, 0, 0], sz = Math.max(1.3, Math.min(3.2, R / 250)), lim = W + 8;
  for (var i = 0; i < N; i++) {
    var cl = cosL[i] * c0 + sinL[i] * s0, z = sp0 * sinP[i] + cp0 * cosP[i] * cl;
    if (z <= 0) continue;                               // stražnja strana
    var sl = sinL[i] * c0 - cosL[i] * s0, px = cx + R * cosP[i] * sl, py = cx - R * (cp0 * sinP[i] - sp0 * cosP[i] * cl);
    if (px < -8 || px > lim || py < -8 || py > lim) continue;   // izvan ekrana (pri zoomu štedi puno)
    var bin = z > .6 ? 2 : z > .25 ? 1 : 0, k = cn[bin]++;
    bufX[bin][k] = px; bufY[bin][k] = py;
  }
  for (var b = 0; b < 3; b++) {
    ctx.fillStyle = BOJE[b];
    var bx = bufX[b], by = bufY[b], n = cn[b], s = sz * (b === 0 ? .8 : 1);
    for (var j = 0; j < n; j++) ctx.fillRect(bx[j] - s / 2, by[j] - s / 2, s, s);
  }
  // linije obale (daju detalj kad se zumira)
  ctx.beginPath(); for (var q = 0; q < OBRISI.length; q++) trasiraj(OBRISI[q]);
  ctx.strokeStyle = "rgba(120,170,255,.5)"; ctx.lineWidth = 1; ctx.lineJoin = "round"; ctx.stroke();
  ctx.beginPath(); trasiraj(HROBRIS);
  ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 1.4; ctx.stroke();
  crtajGradove(); polozajPina();
}
function crtajGradove() {
  var fs = Math.max(11, W / 46); ctx.font = "600 " + fs + "px Oswald, sans-serif"; ctx.textBaseline = "middle";
  var vis = [], r0 = zoom > 2 ? 3.6 : 4.6;
  GRADOVI.forEach(function (g) { g._p = proj(g.lon * DEG, g.lat * DEG); if (g._p.z >= .08) vis.push(g); });
  var RAZMAK = 20;
  vis.forEach(function (g) { g._t = g._p; g._p = { x: g._t.x, y: g._t.y, z: g._t.z }; });
  for (var it = 0; it < 14; it++) {
    for (var i = 0; i < vis.length; i++) for (var j = i + 1; j < vis.length; j++) {
      var pa = vis[i]._p, pb = vis[j]._p, dx = pb.x - pa.x, dy = pb.y - pa.y, d = Math.hypot(dx, dy);
      if (d >= RAZMAK) continue;
      if (d < .01) { dx = Math.cos(i * 2.4); dy = Math.sin(i * 2.4); d = 1; }
      var k = (RAZMAK - d) / 2 / d;
      pa.x -= dx * k; pa.y -= dy * k; pb.x += dx * k; pb.y += dy * k;
    }
    vis.forEach(function (g) { g._p.x += (g._t.x - g._p.x) * .06; g._p.y += (g._t.y - g._p.y) * .06; });
  }
  // prioritet: odabrani, sljedeća utakmica, Zagreb, ostali po blizini središta
  vis.sort(function (a, b) {
    function pr(g) { return g === odabran ? 3 : g.next ? 2 : g.home ? 1 : 0; }
    return pr(b) - pr(a) || b._p.z - a._p.z;
  });
  var rects = [];
  vis.forEach(function (g) { var p = g._p; rects.push({ x: p.x - r0 - 2, y: p.y - r0 - 2, w: 2 * r0 + 4, h: 2 * r0 + 4, own: g }); });
  function sudar(x, y, w, h, g) {
    for (var i = 0; i < rects.length; i++) { var r = rects[i]; if (r.own === g && !r.lab) continue; if (x < r.x + r.w && x + w > r.x && y < r.y + r.h && y + h > r.y) return true; }
    return false;
  }
  var labele = [];
  vis.forEach(function (g) {
    var p = g._p, w = ctx.measureText(g.n).width, h = fs * 1.1, y = p.y - h / 2, x = p.x + r0 + 5, ok = false;
    if (!sudar(x, y, w, h, g)) ok = true;
    else { x = p.x - r0 - 5 - w; if (!sudar(x, y, w, h, g)) ok = true; }
    if (!ok && g === odabran) { x = p.x + r0 + 5; ok = true; }       // odabrani grad uvijek ima naziv
    if (ok) { rects.push({ x: x, y: y, w: w, h: h, own: g, lab: 1 }); labele.push([g, x, p.y]); }
  });
    vis.forEach(function (g) {
    var q = g._t, p = g._p; if (Math.hypot(p.x - q.x, p.y - q.y) < 4) return;
    ctx.globalAlpha = Math.min(1, (p.z - .08) / .25); ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(p.x, p.y); ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(q.x, q.y, 1.7, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  });
  vis.slice().reverse().forEach(function (g) {                       // markeri (odabrani zadnji = na vrhu)
    var p = g._p, a = Math.min(1, (p.z - .08) / .25), r = r0 + (g === odabran ? 1.5 : 0);
    ctx.globalAlpha = a;
    if (g.next) {
      var ph = (t % 1600) / 1600;
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.globalAlpha = a * (1 - ph);
      ctx.beginPath(); ctx.arc(p.x, p.y, r + ph * 16, 0, 7); ctx.stroke(); ctx.globalAlpha = a;
    }
    ctx.fillStyle = g.next ? "#0d1424" : (g === odabran ? "#fff" : "#2f6fed");
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill(); ctx.stroke();
    ctx.globalAlpha = 1;
  });
  labele.forEach(function (l) {
    var g = l[0], a = Math.min(1, (g._p.z - .08) / .25); ctx.globalAlpha = a;
    ctx.lineWidth = 4; ctx.strokeStyle = "#070b14"; ctx.fillStyle = "#e8ecf7";
    ctx.strokeText(g.n, l[1], l[2]); ctx.fillText(g.n, l[1], l[2]); ctx.globalAlpha = 1;
  });
}

/* ============ KORAK 8: INTERAKCIJA (povuci, inercija, štipanje, zoom, klik) ============ */
var drag = null, ptrs = {}, pinch = null, vLon = 0, vLat = 0, pomaknut = 0, zadnjaAkcija = 0, tween = null;
var autoRot = true, trebaCrtati = true;
function dirnuto() { zadnjaAkcija = performance.now(); trebaCrtati = true; }
function setZoom(z) { zoom = Math.max(ZMIN, Math.min(ZMAX, z)); dirnuto(); }
function brojPtr() { return Object.keys(ptrs).length; }

cv.addEventListener("pointerdown", function (e) {
  cv.setPointerCapture(e.pointerId); tween = null;
  ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
  if (brojPtr() === 2) {
    var k = Object.keys(ptrs), a = ptrs[k[0]], b = ptrs[k[1]];
    pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: zoom }; drag = null;
  } else {
    cv.classList.add("drag");
    drag = { x: e.clientX, y: e.clientY, t: performance.now() }; pomaknut = 0; vLon = vLat = 0;
  }
  dirnuto();
});
cv.addEventListener("pointermove", function (e) {
  if (!ptrs[e.pointerId]) return;
  ptrs[e.pointerId].x = e.clientX; ptrs[e.pointerId].y = e.clientY;
  if (pinch && brojPtr() === 2) {
    var k = Object.keys(ptrs), a = ptrs[k[0]], b = ptrs[k[1]];
    setZoom(pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d); return;
  }
  if (!drag) return;
  var dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
  pomaknut += Math.abs(dx) + Math.abs(dy);
  var px = W / cv.clientWidth;                                  // povlačenje prati prst bez obzira na zoom
  lon0 -= dx * px / R; lat0 = Math.max(-1.4, Math.min(1.4, lat0 + dy * px / R));
  vLon = -dx * px / R; vLat = dy * px / R; dirnuto();
});
function kraj(e) {
  if (!ptrs[e.pointerId]) return;
  delete ptrs[e.pointerId]; cv.classList.remove("drag");
  if (pinch) { pinch = null; drag = null; vLon = vLat = 0; return; }
  if (drag && pomaknut < 6 && performance.now() - drag.t < 350) klik(e.clientX, e.clientY);
  drag = null; dirnuto();
}
cv.addEventListener("pointerup", kraj); cv.addEventListener("pointercancel", kraj);
cv.addEventListener("wheel", function (e) { e.preventDefault(); setZoom(zoom * Math.exp(-e.deltaY * .0015)); }, { passive: false });
document.getElementById("kZin").addEventListener("click", function () { animZoom(zoom * 1.6); });
document.getElementById("kZout").addEventListener("click", function () { animZoom(zoom / 1.6); });

function klik(cx, cy) {
  var r = cv.getBoundingClientRect(), x = (cx - r.left) * (W / r.width), y = (cy - r.top) * (W / r.height), best = null, bd = 30;
  GRADOVI.forEach(function (g) {                                // gradovi na stražnjoj strani se ne mogu kliknuti
    if (!g._p || g._p.z < .08) return;
    var d = Math.hypot(g._p.x - x, g._p.y - y); if (d < bd) { bd = d; best = g; }   // najbliži kliku pobjeđuje
  });
  if (best) odaberi(best); else zatvori();
}

/* ============ KORAK 9: LET DO GRADA (okretanje + zoom) ============ */
function ease(u) { return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
function leti(lonT, latT, zT) {
  var d = ((lonT - lon0 + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
  tween = { t0: performance.now(), dur: 1100, l0: lon0, dl: d, p0: lat0, dp: latT - lat0, z0: zoom, dz: Math.max(ZMIN, Math.min(ZMAX, zT)) - zoom }; dirnuto();
}
function animZoom(zT) { leti(lon0 + 0, lat0, zT); tween.dl = 0; tween.dp = 0; tween.dur = 350; }
function zatvori() {
  odabran = null; pinEl.classList.remove("show"); pinEl.innerHTML = ""; postaviPanel(null);
  document.querySelectorAll("#kartaSec .gchip").forEach(function (c) { c.classList.remove("on"); });
  trebaCrtati = true;
}
function odaberi(g) {
  odabran = g;
  // grad malo spustimo ispod sredine ekrana da pin stane iznad njega
  leti(g.lon * DEG, Math.max(-1.3, Math.min(1.3, g.lat * DEG + .30 / g.zoom)), g.zoom);
  document.querySelectorAll("#kartaSec .gchip").forEach(function (c) { c.classList.toggle("on", c.dataset.n === g.n); });
  postaviPanel(g); prikazi(g.n);
}

/* ============ KORAK 10: PETLJA + OPTIMIZACIJA ============ */
var vidljivo = true, zadnji = 0, tezak = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (!vidljivo || document.hidden || !W) return;
  var dt = Math.min(50, now - zadnji);
  var inercija = Math.abs(vLon) > 1e-5 || Math.abs(vLat) > 1e-5;
  var vrti = autoRot && !odabran && !drag && !tween && !pinch && now - zadnjaAkcija > 2500;
  var aktivno = drag || tween || pinch || inercija || vrti;
  if (!aktivno && !trebaCrtati && now - zadnji < 33) return;     // u mirovanju samo ~30 fps (pulsiranje)
  zadnji = now; t = now;
  if (tween) {
    var u = Math.min(1, (now - tween.t0) / tween.dur), e = ease(u);
    lon0 = tween.l0 + tween.dl * e; lat0 = tween.p0 + tween.dp * e; zoom = tween.z0 + tween.dz * e; if (u >= 1) tween = null;
  } else if (!drag && !pinch) {
    if (inercija) { lon0 += vLon; lat0 = Math.max(-1.4, Math.min(1.4, lat0 + vLat)); vLon *= .94; vLat *= .94; }
    else if (vrti) lon0 += dt * 0.00007 / Math.max(1, zoom);
  }
  var t0 = performance.now(); crtaj(); var ms = performance.now() - t0;
  tezak = tezak * .9 + (ms > 9 ? 1 : 0) * .1;                    // prespor? smanji rezoluciju
  if (tezak > .6 && dpr > 1) { dpr = 1; resize(); tezak = 0; }
  trebaCrtati = false;
}
if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { vidljivo = es[0].isIntersecting; if (vidljivo) dirnuto(); }).observe(cv);
window.addEventListener("resize", resize);
if (window.ResizeObserver) new ResizeObserver(function () { if (cv.clientWidth && cv.clientWidth !== W) resize(); }).observe(cv);

/* ============ KORAK 11: ČIPOVI, GUMBI, POČETNI POGLED ============ */
var chips = document.getElementById("kChips");
GRADOVI.slice().sort(function (a, b) { return (b.next - a.next) || (b.br - a.br) || a.n.localeCompare(b.n, "hr"); }).forEach(function (g) {
  var b = document.createElement("button"); b.type = "button"; b.className = "gchip" + (g.next ? " next" : "");
  b.dataset.n = g.n; b.textContent = (g.next ? "▶ " : "") + g.n; b.addEventListener("click", function () { odaberi(g); }); chips.appendChild(b);
});
postaviPanel(null);
var bAuto = document.getElementById("kAuto");
bAuto.addEventListener("click", function () { autoRot = !autoRot; bAuto.setAttribute("aria-pressed", autoRot); dirnuto(); });
document.getElementById("kAll").addEventListener("click", function () { zatvori(); leti(lon0, 25 * DEG, 1); });

// početni pogled: sljedeća utakmica (ili Zagreb), bez otvaranja prozorčića
var start = GRADOVI.filter(function (x) { return x.n === (sljGrad || "Zagreb"); })[0] || GRADOVI[0];
lon0 = start.lon * DEG; lat0 = Math.max(-1.3, Math.min(1.3, start.lat * DEG)); zoom = Math.min(start.zoom, 2.2);
resize();
requestAnimationFrame(frame);
})();
