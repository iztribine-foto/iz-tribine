/* =========================================================
   GRADOVI I KLUBOVI za kartu (globus-three.js)
   ---------------------------------------------------------
   Ovdje dodaješ nove gradove i klubove. Kod globusa se NE dira.
   U index.html ovo mora biti PRIJE globus-three.js:
     <script src="gradovi.js"></script>
     <script src="globus-three.js"></script>

   KAKO DODATI NOVI KLUB (primjer: Utrecht)
   1) Dodaj grad u EU_GRADOVI (strani) ili HR_GRADOVI (hrvatski):
        "Utrecht":[5.12,52.09],
      !! Redoslijed je [DUŽINA, ŠIRINA]. Google Maps ti daje obrnuto
         (prvo širina), pa brojeve zamijeni.
   2) Dodaj klub u KLUBOVI:
        "utrecht":"Utrecht",
      Lijevo: dio naziva albuma, MALIM slovima i BEZ kvačica.
      Desno: točno ime grada iz koraka 1 (s kvačicama).
   3) Pazi na zareze na kraju svakog reda (osim zadnjeg u popisu).
   ========================================================= */

var HR_GRADOVI = {
  "Zagreb":[15.98,45.81],"Osijek":[18.69,45.55],"Split":[16.44,43.51],"Rijeka":[14.44,45.33],"Varaždin":[16.34,46.31],
  "Koprivnica":[16.84,46.16],"Pula":[13.85,44.87],"Šibenik":[15.89,43.73],"Velika Gorica":[16.08,45.71],"Zaprešić":[15.8,45.86],
  "Vukovar":[18.99,45.35],"Zadar":[15.23,44.12],"Dubrovnik":[18.09,42.65],"Vinkovci":[18.8,45.29],"Slavonski Brod":[18.02,45.16]
};
var EU_GRADOVI = {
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

var KLUBOVI = {
  "hajduk":"Split","rijeka":"Rijeka","osijek":"Osijek","varazdin":"Varaždin","slaven":"Koprivnica","istra":"Pula","sibenik":"Šibenik",
  "gorica":"Velika Gorica","lokomotiva":"Zagreb","rudes":"Zagreb","dragovoljac":"Zagreb","inter zapresic":"Zaprešić","vukovar":"Vukovar",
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
