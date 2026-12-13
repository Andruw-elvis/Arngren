/* ==========================================================
   data.js – product data and EN/NO text for every page.
   Images: IMG_BASE points to the original site by default.
   Run  python3 download_images.py  to copy every image into
   ./images and switch the project to local files.
   ========================================================== */
const IMG_BASE = "https://www.arngren.net/sitebuilder/images/";
const SITE = "https://www.arngren.net/";

/* ---------- Static UI text ---------- */
const UI = {
  en: {
    skip: "Skip to content",
    nav_home: "Home", nav_cars: "Electric cars", nav_bikes: "Bikes & scooters",
    nav_outdoor: "ATV & outdoor", nav_gadgets: "Gadgets & robots", nav_contact: "Contact",
    nav_pay: "How to pay",
    hero_tag: "Online since 2004",
    hero_title: "Electric vehicles, gadgets and robots, straight from Oslo",
    hero_lead: "Kids’ electric cars, e-bikes, ATVs, scooters, RC toys and smart gadgets, sold directly by engineer Frithjof Arngren.",
    hero_cta1: "Browse electric cars", hero_cta2: "Call or write to us",
    hero_note: "Phone Mon–Fri 09–17. No answer? Send an SMS to +47 92 06 08 73.",
    notice: "Some products may be sold out or have changed price. Please check for updates.",
    hl_title: "Highlights", hl_sub: "Projects and offers Arngren is known for.",
    cars_title: "Electric cars", cars_sub: "Rubber-wheel ride-ons for kids and youth, plus road-ready electric cars for adults.",
    bikes_title: "Bikes & scooters", bikes_sub: "E-bikes, fat bikes, cargo bikes, mopeds and electric scooters.",
    outdoor_title: "ATV & outdoor", outdoor_sub: "Electric ATVs, go-karts and tools for the garden, cabin and car.",
    gadgets_title: "Gadgets & robots", gadgets_sub: "Robots, RC toys, translators, telescopes and handy electronics.",
    f_about: "Electric vehicles, robots and gadgets for kids and adults. Selling online since 2004.",
    f_shop: "Shop", f_address: "Address", f_att: "Att. Frithjof Arngren (M.Sc. Eng.)", f_map: "View on map",
    f_org: "Org. no.", f_contact: "Contact", f_tel: "Phone", f_mob: "Mobile", f_fax: "Fax",
    f_hours: "Phone hours: Mon–Fri 09–17", f_orig: "Visit the original site",
    view: "View details", from: "From", see_page: "See price", new: "New"
  },
  no: {
    skip: "Hopp til innhold",
    nav_home: "Hjem", nav_cars: "El-biler", nav_bikes: "Sykler og scootere",
    nav_outdoor: "ATV og utendørs", nav_gadgets: "Gadgets og roboter", nav_contact: "Kontakt",
    nav_pay: "Slik betaler du",
    hero_tag: "På nett siden 2004",
    hero_title: "Elektriske kjøretøy, gadgets og roboter, rett fra Oslo",
    hero_lead: "El-biler til barn, el-sykler, ATV, scootere, RC-leker og smarte gadgets, solgt direkte av sivilingeniør Frithjof Arngren.",
    hero_cta1: "Se el-biler", hero_cta2: "Ring eller skriv til oss",
    hero_note: "Telefon man–fre 09–17. Ingen svar? Send SMS til +47 92 06 08 73.",
    notice: "Flere av produktene kan ha gått ut eller gått opp i pris. Sjekk for oppdateringer.",
    hl_title: "Høydepunkter", hl_sub: "Prosjekter og tilbud Arngren er kjent for.",
    cars_title: "El-biler", cars_sub: "El-biler med gummihjul til barn og ungdom, og veigående el-biler til voksne.",
    bikes_title: "Sykler og scootere", bikes_sub: "El-sykler, fatbike, lastesykler, mopeder og el-scootere.",
    outdoor_title: "ATV og utendørs", outdoor_sub: "Elektriske ATV-er, gokart og utstyr til hage, hytte og bil.",
    gadgets_title: "Gadgets og roboter", gadgets_sub: "Roboter, RC-leker, oversettere, teleskoper og nyttig elektronikk.",
    f_about: "Elektriske kjøretøy, roboter og gadgets for barn og voksne. På nett siden 2004.",
    f_shop: "Butikk", f_address: "Adresse", f_att: "Att. Frithjof Arngren (siv.ing.)", f_map: "Vis på kart",
    f_org: "Org.nr.", f_contact: "Kontakt", f_tel: "Tlf.", f_mob: "Mobil", f_fax: "Faks",
    f_hours: "Telefontid: man–fre 09–17", f_orig: "Gå til den opprinnelige siden",
    view: "Se detaljer", from: "Fra", see_page: "Se pris", new: "Nyhet"
  }
};

/* ---------- Products ----------
   cat: cars | bikes | outdoor | gadgets | highlights
   price: number in NOK (null = see product page), from: true = "From" price  */
const PRODUCTS = [
  /* Highlights */
  { cat: "highlights", img: "POSTEN-ELBIL.Blogg101123arngrenikon-175x115.jpg", url: "jeep.html", price: 79998, from: true,
    en: { n: "Chosen by Posten", s: "Arngren won the electric car contract with Posten: a practical car built for Norwegian conditions." },
    no: { n: "Valgt av Posten", s: "Arngren vant el-bil-kontrakten med Posten: en praktisk bil for norske forhold." } },
  { cat: "highlights", img: "Scanned_Picture_1.mixskycar3.jpg__-190x155.jpg", url: "moller.html", price: 398000,
    en: { n: "Build your own 2-seat helicopter", s: "Kit helicopter for builders, plus news on the Moller Skycar flying car." },
    no: { n: "Bygg din egen 2-seters helikopter", s: "Byggesett for helikopter, og nyheter om flybilen Moller Skycar." } },
  { cat: "highlights", img: "tjome1-197x135.jpg", url: "tjome.html", price: null,
    en: { n: "Cabin at Tjøme for sale", s: "A cabin on 15 decares (about 3.7 acres) by the sea." },
    no: { n: "Hytte på Tjøme til salgs", s: "Hytte på 15 mål ved sjøen." } },

  /* Electric cars */
  { cat: "cars", img: "elbil-6wd-rod-_XpCjcfp-162x153.jpg", url: "elbil-barn-flest-1.html", price: 4998,
    en: { n: "6WD Mercedes G63", s: "4 seats, rubber wheels." }, no: { n: "6WD Mercedes G63", s: "4 seter, gummihjul." } },
  { cat: "cars", img: "elbil-defender-lG2PWdts-160x160.jpg", url: "elbil-barn-flest-1.html", price: 4398,
    en: { n: "Land Rover Defender 4WD", s: "2 seats, remote control, leather seats, seat belts, 12V battery (about 3 hours of driving)." },
    no: { n: "Land Rover Defender 4WD", s: "2 seter, fjernkontroll, skinnseter, sikkerhetsseler, 12V batteri (ca. 3 timer kjøretid)." } },
  { cat: "cars", img: "elbil-porsche-IMG_4627_1772x1772-600x600-107x107.jpg", url: "elbil-barn-flest-1.html", price: 8998,
    en: { n: "Porsche-style kids’ car", s: "Air-filled rubber wheels, 24V/180W brushless motor, fits 2 children. 18 km/h (lockable to 5 km/h)." },
    no: { n: "Porsche-type el-bil", s: "Luftfylte gummihjul, 24V/180W børsteløs motor, plass til 2 barn. 18 km/t (låsbar til 5 km/t)." } },
  { cat: "cars", img: "elbil-willy-stor-stor-OBjpzNDYB-171x115.jpg", url: "jeep-willys-peak-motor-gummihjul-luft-ungdom.html", price: 39998,
    en: { n: "Willys-type electric jeep", s: "60V/1500W motor. Speed 6 or 40 km/h." }, no: { n: "El-jeep Willys-type", s: "60V/1500W motor. Fart 6 eller 40 km/t." } },
  { cat: "cars", img: "elbil-brannbil-img_2701_2-205x205.jpg", url: "elbil-seters-brannbil-gummihjul-vannkanon.html", price: 4398,
    en: { n: "Fire engine, 2 seats", s: "Rubber wheels, water cannon, remote control, shock absorbers, siren and blue/red lights." },
    no: { n: "Stor 2-seters brannbil", s: "Gummihjul, vannkanon, fjernkontroll, støtdempere, sirene og blå/rødt lys." } },
  { cat: "cars", img: "elbil-63-Ford_F650B_2_-t-245x162.jpg", url: "elbil-seters-ford-ranger-gummihjul-skinnseter.html", price: 3598, from: true,
    en: { n: "4WD Ford Ranger", s: "Rubber wheels, remote control and leather seats." }, no: { n: "4WD Ford Ranger", s: "Gummihjul, fjernkontroll og skinnseter." } },
  { cat: "cars", img: "elmoke-New_Electric_Moke_With_EEC_Approval.jpg_220x220_1_-234x176.jpg", url: "elbil-moke-elektrisk-jeep-golf-bil-skilter.html", price: 89998, from: true,
    en: { n: "Electric Moke, 4 seats", s: "Licence plate approved. Speed 70–80 km/h, range 160 km." },
    no: { n: "El-bil Moke, 4 seter", s: "Med el-skilt. Fart 70–80 km/t, rekkevidde 160 km." } },
  { cat: "cars", img: "elbil-2-14-450x600-157x191.jpg", url: "elbil-liten.html", price: 89998,
    en: { n: "Small electric car", s: "Compact road-going electric car." }, no: { n: "Liten el-bil", s: "Kompakt veigående el-bil." } },
  { cat: "cars", img: "elmopedbil-zero-bl_-144x103.jpg", url: "elmoped-bil.html", price: 39998, badge: "new",
    en: { n: "Licence-free electric car", s: "3-wheel electric car, no driving licence needed." }, no: { n: "El-bil (sertifikat-fri)", s: "3-hjuls el-bil uten førerkort." } },
  { cat: "cars", img: "elbil-moped-yBv7lcsbM-165x168.jpg", url: "elmoped-bil-300.html", price: 59998, age: 16,
    en: { n: "CabEasy 3-wheel moped car", s: "Approved for 3 people. Speed 45 km/h, range 70 km." },
    no: { n: "3-hjuls moped-bil CabEasy", s: "Godkjent for 3 personer. Fart 45 km/t, rekkevidde 70 km." } },
  { cat: "cars", img: "elbil-VAREBIL-bfyZVkJh34-166x102.jpg", url: "elbil-stasjonsvogn-lastebil-kasse-skilt.html", price: 79998, from: true,
    en: { n: "Electric van (2WD/4WD)", s: "Moped-car licence." }, no: { n: "El-varebil (2WD/4WD)", s: "Mopedbil-lappen." } },

  /* Bikes & scooters */
  { cat: "bikes", img: "elsykke-fatbike-stor-84760_Fat_bike_1000w_48v_2018mod_n__med_Hydraulisk_1-236x144.jpg", url: "elsykkel-3hjul-1.html", price: 15998, from: true,
    en: { n: "48V/1500W electric fat bike", s: "Brushless motor, lithium battery. Top speed 70 km/h, range about 130 km." },
    no: { n: "48V/1500w el-fatbike", s: "Børsteløs motor og litium-batteri. Fart maks 70 km/t, rekkevidde ca. 130 km." } },
  { cat: "bikes", img: "elfatbike-rosa-84515_Fat_bike_1000w_48v_2018mod_n__med_Hydraulisk_1-165x92.jpg", url: "elsykkel-3hjul-1.html", price: 22998,
    en: { n: "48V/1000W electric fat bike", s: "Pink. Top speed 50–60 km/h." }, no: { n: "48V/1000w el-fatbike", s: "Farge rosa. Toppfart 50–60 km/t." } },
  { cat: "bikes", img: "elsykkel-lokket-ad14d070-549b-497a-93b7-682f4bf0f681-222x303.jpg", url: "elsykkel-3hjul-1.html", price: 12998, from: true,
    en: { n: "Foldable electric fat bike", s: "48V, 750W, 500W or 250W. Brushless motor, lithium battery." },
    no: { n: "Sammenleggbar el-fatbike", s: "48V/750w, 500w eller 250w. Børsteløs motor, litium-batteri." } },
  { cat: "bikes", img: "elsykkel-3hjul-foran-9-134x114.jpg", url: "elsykkel-3hjul-1.html", price: 15998, from: true,
    en: { n: "3-wheel electric cargo bike", s: "Designed and made in Denmark. Large wheels, very stable." },
    no: { n: "3-hjuls el-cargobike", s: "Designet og produsert i Danmark. Store hjul, meget stabil." } },
  { cat: "bikes", img: "elsykkel-TAK-STOR-CW4kYh5s-150x84.jpg", url: "elsykkel-kraftig-taxi-person-borstelos.html", price: 29998,
    en: { n: "3-wheel e-bike with roof", s: "48V/500W motor." }, no: { n: "3-hjuls el-sykkel med tak", s: "48V/500w motor." } },
  { cat: "bikes", img: "elsykkel-long-john-ZaTI_ykUE-162x93.jpg", url: "elsykkel-3hjul-1.html", price: null,
    en: { n: "Long John e-bike", s: "Cargo bike for kids and goods." }, no: { n: "El-sykkel Long-John", s: "Lastesykkel for barn og varer." } },
  { cat: "bikes", img: "elsykkel-s-85876_Whizzy_El_Sykkel_Es2_Norges_R_este_3-164x95.jpg", url: "sykkel-litium.html", price: 9998, from: true,
    en: { n: "E-scooter bike, lithium battery", s: "48V/20Ah (500W peak) brushless motor." }, no: { n: "El-scooter-sykkel, litium-batteri", s: "48V/20Ah (500w) peak børsteløs motor." } },
  { cat: "bikes", img: "moped-12-img_3425_wbg_1-160x152.jpg", url: "el-scooter-b.html", price: 12998,
    en: { n: "Electric moped", s: "Lithium or lead battery." }, no: { n: "El-moped", s: "Litium- eller blybatteri." } },
  { cat: "bikes", img: "elscooter-med-skilt-86181_Harley_Scooter_1500w_60v_20AH_6-184x108.jpg", url: "elsykkel-3hjul-1.html", price: 12998,
    en: { n: "Harley-style electric scooter", s: "60V/1500W, lithium battery. Range 80 or 140 km, about 45–50 km/h. Licence plate included." },
    no: { n: "El-scooter Harley", s: "60V/1500w, litium-batteri. Rekkevidde 80 eller 140 km, ca. 45–50 km/t. Med el-skilt." } },
  { cat: "bikes", img: "elscooter-bilde-86587_KB4_El_Scooter_48v_500w_1-104x235.jpg", url: "elscooter.html", price: 2998, from: true,
    en: { n: "Electric scooter 48V/500W", s: "Compact commuter scooter." }, no: { n: "El-scooter 48V/500w", s: "Kompakt scooter for byen." } },
  { cat: "bikes", img: "MOPEE.xm5000li-side-right-blue-250px-90x68.jpg", url: "el-scooter-n.html", price: 13998, from: true,
    en: { n: "Electric scooter 5000W", s: "High-power electric scooter." }, no: { n: "Elektrisk scooter 5000 watt", s: "Kraftig elektrisk scooter." } },

  /* ATV & outdoor */
  { cat: "outdoor", img: "ATV-CE.B1017620521-300x234.jpg", url: "elektrisk-atv.html", price: 4998, from: true,
    en: { n: "Electric ATV (60V/2100W)", s: "For children and adults." }, no: { n: "El-ATV (60V/2100w)", s: "Til barn og voksne." } },
  { cat: "outdoor", img: "elbil-GOKART-rod-1-Elektrisk_go_kart_red-6-136x136.jpg", url: "elektrisk-atv.html", price: 8998,
    en: { n: "Electric go-kart 48V/1000W", s: "Fast and fun for youth and adults." }, no: { n: "El-GoKart 48V/1000w", s: "Raskt og gøy for ungdom og voksne." } },
  { cat: "outdoor", img: "pedal-gokart-mercedesgocartred-p-163x104.jpg", url: "gokart-pedaler-pedal-mercedes-ford-ranger.html", price: 1998,
    en: { n: "Mercedes pedal go-kart", s: "Pedal-powered, no battery needed." }, no: { n: "Pedal-GoKart Mercedes", s: "Pedaldrevet, uten batteri." } },
  { cat: "outdoor", img: "gressklipper13-161x126.jpg", url: "gressklipper.html", price: 3998,
    en: { n: "Petrol lawn mower", s: "6.7 hp engine." }, no: { n: "Gressklipper", s: "6,7 hk motor." } },
  { cat: "outdoor", img: "sn_freser-stor-stor-Yj25ytdzK-184x176.jpg", url: "belte-kr-annonse.html", price: 13998,
    en: { n: "Snowblower 13 hp Snowpro", s: "Tracked, throws snow up to 15 m." }, no: { n: "Snøfreser 13hk Snowpro", s: "Med belter. Kastelengde 15 m." } },
  { cat: "outdoor", img: "solcellepakke-1-79933_Solcellepakke__Standard_200W_1-163x125.jpg", url: "solceller.html", price: 6998,
    en: { n: "Solar panel package", s: "Standard 200W set for cabin, boat or caravan." }, no: { n: "Solcelle-pakke", s: "Standard 200W-sett til hytte, båt eller campingvogn." } },
  { cat: "outdoor", img: "Luft-Jekk-stort.828852_AB_00_FB.EPS-176x105.jpg", url: "luft-jekk.html", price: 998, from: true,
    en: { n: "Exhaust air jack (4.2 tonnes)", s: "Lifts cars or boats using engine exhaust." }, no: { n: "Luft-jekk (4,2 tonn)", s: "Til bil eller båt, drevet av motor-eksos." } },
  { cat: "outdoor", img: "biljardbord-rod-J_gpgN9J-113x70.jpg", url: "biljard-bord-spisebord-sitteplasser-stanlord.html", price: 5998,
    en: { n: "Pool table and dining table", s: "Two pieces of furniture in one." }, no: { n: "Biljardbord og spisebord", s: "Spisebord i ett." } },

  /* Gadgets & robots */
  { cat: "gadgets", img: "RC-30.goods-201307251948570-81x100.jpg", url: "drone-qr350.html", price: null,
    en: { n: "RC drone with camera", s: "QR X350 quadcopter." }, no: { n: "RC-drone med kamera", s: "QR X350 firerotor." } },
  { cat: "gadgets", img: "rctank-torro-14097_14097_20170317113109469-163x164.jpg", url: "RC.html", price: 2998, from: true,
    en: { n: "Metal RC tank, 55 cm", s: "Torro tank with air cannon that shoots BB pellets 25 m." }, no: { n: "RC-tank i metall, 55 cm", s: "Torro med luftkanon, skyter BB-kuler 25 m." } },
  { cat: "gadgets", img: "pleo.0070887621276_AV1_500X500-110x110.jpg", url: "pleo.html", price: 2999,
    en: { n: "Pleo, the living dinosaur", s: "Lifelike robot pet, 52 cm long." }, no: { n: "Dinosaur Pleo som lever", s: "52 cm lang." } },
  { cat: "gadgets", img: "Roboraptor.0.1425.sz.102575.00-87x50.jpg", url: "roboraptor.html", price: 499,
    en: { n: "Roboraptor", s: "Walking robot dinosaur, 80 cm long." }, no: { n: "Roboraptor", s: "80 cm lang." } },
  { cat: "gadgets", img: "robosapien-x-14-116x112.jpg", url: "robosapien-x.html", price: 899,
    en: { n: "Robosapien X", s: "Remote-controlled humanoid robot." }, no: { n: "Robosapien-X", s: "Fjernstyrt robot." } },
  { cat: "gadgets", img: "robot-mip-99-97x97.jpg", url: "robot-mip.html", price: 999,
    en: { n: "Self-balancing robot", s: "Autonomous robot that balances on two wheels." }, no: { n: "Selv-balanse robot", s: "Autonom robot på to hjul." } },
  { cat: "gadgets", img: "ROBOT-ARM.thumb_3940_image1_robot_arm-162x154.jpg", url: "robotarm.html", price: 498,
    en: { n: "Robot arm kit", s: "Controlled by RC or PC." }, no: { n: "Robot-arm byggesett", s: "Kan styres fra RC eller PC." } },
  { cat: "gadgets", img: "r2d2-101x101.jpg", url: "robotene.html", price: 1998, from: true,
    en: { n: "Star Wars R2-D2", s: "Robot with web cam, projector and DVD." }, no: { n: "Star Wars R2-D2", s: "Med web-cam, projektor og DVD." } },
  { cat: "gadgets", img: "oversetter29.1-138x104.jpg", url: "oversetter.html", price: 398, from: true,
    en: { n: "Pocket translator", s: "Translates between 29 or 44 languages." }, no: { n: "Oversetter", s: "29 og 44 språk." } },
  { cat: "gadgets", img: "kikkert-222652_ts-187x163.jpg", url: "teleskop.html", price: 2998,
    en: { n: "Zoom binoculars and telescope", s: "20x to 125x, 2×80 mm aperture." }, no: { n: "Kikkert-zoom og teleskop", s: "Fra 20x til 125x, 2x80 mm lysåpning." } },
  { cat: "gadgets", img: "Digital-Kikkert.stor.B1000414482-73x61.jpg", url: "digital-kikkert.html", price: 1598,
    en: { n: "Binoculars with digital camera", s: "Built-in camera and LCD screen." }, no: { n: "Kikkert med digitalkamera", s: "Med LCD-skjerm." } },
  { cat: "gadgets", img: "Alkotester.LAV.Safe-Drive_2-93x75.jpg", url: "alkotester.html", price: 139,
    en: { n: "Keyring breathalyser", s: "Pocket alcohol tester." }, no: { n: "Nøkkelring-alkotester", s: "Alkotester i lommeformat." } },
  { cat: "gadgets", img: "verhane.54_-1434591901_hoved-172x165.jpg", url: "verhane.html", price: 998, badge: "new",
    en: { n: "Weathervane plane", s: "60 cm, with light and solar cells." }, no: { n: "Værhane-fly", s: "60 cm, med lys og solceller." } }
];

/* ---------- Extra text for the product and payment pages ---------- */
Object.assign(UI.en, {
  /* product page */
  crumb_home: "Home", p_specs: "Key facts", p_variants: "Models and prices", p_order: "Order this product",
  p_price_note: "Prices in NOK. Some items may be sold out or changed in price, so please confirm when you order.",
  p_ship: "Shipping and packing kr 199 (large items: ask for a price).",
  p_btn_mail: "Order by email", p_btn_call: "Call to order", p_how: "How to pay", p_orig: "See the original listing",
  p_related: "You may also like", p_back: "Back to all products",
  p_info1: "At least 1 year warranty", p_info2: "14-day right of return", p_info3: "Delivery in 2–5 days after payment", p_info4: "Shipped with Posten and Bring",
  p_nf_t: "Product not found", p_nf_d: "This product may have been removed. Browse the full range instead.",
  mail_subject: "Order", mail_hi: "Hello Arngren,", mail_want: "I would like to order:", mail_qty: "Quantity:",
  mail_name: "Name:", mail_addr: "Address:", mail_tel: "Phone:", mail_paid: "Amount paid:",
  /* pay page */
  pay_title: "How to pay", pay_lead: "Pay by bank transfer or Vipps, then email us your order. We ship with Posten and Bring.",
  pay_bank: "Bank transfer", pay_holder: "Account holder", pay_account: "Account number", pay_vipps: "Vipps", pay_vipps_to: "Mobile number",
  pay_copy: "Copy", pay_copied: "Copied",
  pay_steps: "Three steps to order",
  pay_s1_t: "Add up the total", pay_s1_d: "Add the prices of all items, plus shipping and packing of kr 199 (or the amount stated at the product). For large items, ask for a shipping price.",
  pay_s2_t: "Pay the amount", pay_s2_d: "Transfer the total to account 1645 12 13745, or pay with Vipps to 92 06 08 73. Please read the withdrawal form before you pay.",
  pay_s3_t: "Email your order", pay_s3_d: "Send an email to frithjof@arngren.net with your address, phone number, product numbers, quantity and the amount you paid.",
  pay_delivery: "Delivery takes about 2–5 days from when the money is in our account.",
  calc_title: "Payment calculator", calc_hint: "Enter the price of your items to see how much to transfer.",
  calc_items: "Total price of items (kr)", calc_ship: "Shipping and packing (kr)", calc_total: "Amount to pay",
  pay_other_t: "Other ways to order", pay_other_d: "You can also send your order confirmation by fax to +47 22 14 82 37, or by post to Arngren, Sondreveien 3K, 0378 Oslo. Phone hours are 09–17. If nobody answers, send an SMS to +47 92 06 08 73.",
  pay_pickup: "Pick-up orders",
  pay_rights: "Warranty and returns",
  pay_w1: "We give at least 1 year warranty on all goods and follow the Norwegian Sale of Goods Act.",
  pay_w2: "You have a 14-day right of return and get your money back (not shipping or specially ordered goods), counted from the day you receive the item. The item must look new and be returned in original condition.",
  pay_w3: "You pay the return postage.",
  pay_w4: "Ask for a return number first. Parcels without a return number are not accepted.",
  pay_w5: "Send returns to Frithjof Arngren, Arngren Sky Commuter AS, Sondreveien 3K, 0378 Oslo.",
  pay_form: "Open the withdrawal form",
  pay_know: "Good to know",
  pay_k1: "The warranty ends if you repair the product yourself. Products left for repair and not collected are discarded after 1 year.",
  pay_k2: "Our RC and hobby products are not toys. They are not meant for children under 12 unless an adult is present.",
  pay_k3: "Always unplug 230V adapters when you are away or asleep.",
  pay_k4: "We take your old electrical goods for free. We are members of RENAS, Norway’s leading e-waste recycler.",
  pay_k5: "All products we sell are CE approved and CE marked where relevant.",
  pay_k6: "We are not responsible for possible errors on the website.",
  pay_help: "Questions? Call +47 22 14 91 66 (Mon–Fri 09–17)."
});
Object.assign(UI.no, {
  crumb_home: "Hjem", p_specs: "Nøkkelfakta", p_variants: "Modeller og priser", p_order: "Bestill dette produktet",
  p_price_note: "Priser i NOK. Enkelte varer kan være utsolgt eller endret i pris, så bekreft ved bestilling.",
  p_ship: "Frakt og pakking kr 199 (store varer: be om fraktpris).",
  p_btn_mail: "Bestill på e-post", p_btn_call: "Ring for å bestille", p_how: "Slik betaler du", p_orig: "Se den opprinnelige annonsen",
  p_related: "Du kan også like", p_back: "Tilbake til alle produkter",
  p_info1: "Minst 1 års garanti", p_info2: "14 dagers returrett", p_info3: "Levering 2–5 dager etter betaling", p_info4: "Sendes med Posten og Bring",
  p_nf_t: "Fant ikke produktet", p_nf_d: "Produktet kan være fjernet. Se hele utvalget i stedet.",
  mail_subject: "Bestilling", mail_hi: "Hei Arngren,", mail_want: "Jeg ønsker å bestille:", mail_qty: "Antall:",
  mail_name: "Navn:", mail_addr: "Adresse:", mail_tel: "Tlf.:", mail_paid: "Innbetalt beløp:",
  pay_title: "Slik betaler du", pay_lead: "Betal med bankoverføring eller Vipps, og send oss bestillingen på e-post. Vi sender med Posten og Bring.",
  pay_bank: "Bankoverføring", pay_holder: "Kontoeier", pay_account: "Kontonummer", pay_vipps: "Vipps", pay_vipps_to: "Mobilnummer",
  pay_copy: "Kopier", pay_copied: "Kopiert",
  pay_steps: "Tre steg for å bestille",
  pay_s1_t: "Summer beløpet", pay_s1_d: "Legg sammen prisen på alle varene, pluss frakt og pakking på kr 199 (eller beløpet som står ved produktet). Ved store varer, be om fraktpris.",
  pay_s2_t: "Betal beløpet", pay_s2_d: "Overfør totalbeløpet til konto 1645 12 13745, eller betal med Vipps til 92 06 08 73. Les angreskjemaet før du betaler.",
  pay_s3_t: "Send bestillingen på e-post", pay_s3_d: "Send en e-post til frithjof@arngren.net med adresse, telefonnummer, bestillingsnummer på produktene, antall og innbetalt beløp.",
  pay_delivery: "Leveringstiden er ca. 2–5 dager fra pengene er på konto.",
  calc_title: "Betalingskalkulator", calc_hint: "Skriv inn prisen på varene dine for å se hva du skal overføre.",
  calc_items: "Sum varer (kr)", calc_ship: "Frakt og pakking (kr)", calc_total: "Beløp å betale",
  pay_other_t: "Andre måter å bestille på", pay_other_d: "Du kan også sende ordrebekreftelsen på faks til +47 22 14 82 37, eller per brev til Arngren, Sondreveien 3K, 0378 Oslo. Telefontid er 09–17. Om ingen svarer, send SMS til +47 92 06 08 73.",
  pay_pickup: "Hente-ordre",
  pay_rights: "Garanti og retur",
  pay_w1: "Vi gir minst 1 års garanti på alle varer og følger kjøpsloven.",
  pay_w2: "Du har 14 dagers returrett og får pengene tilbake (ikke frakt eller spesialbestilte varer), regnet fra dagen du mottar varen. Varen må se ny ut og returneres i original stand.",
  pay_w3: "Du betaler returporto.",
  pay_w4: "Be om et returnummer først. Pakker uten returnummer blir ikke akseptert.",
  pay_w5: "Alle returer sendes til Frithjof Arngren, Arngren Sky Commuter AS, Sondreveien 3K, 0378 Oslo.",
  pay_form: "Åpne angreskjemaet",
  pay_know: "Greit å vite",
  pay_k1: "Garantien forsvinner ved egenreparasjon. Varer til reparasjon som ikke hentes, kastes etter 1 år.",
  pay_k2: "Våre RC- og hobbyprodukter er ikke leker. De er ikke beregnet for barn under 12 år med mindre en voksen er til stede.",
  pay_k3: "Ta alltid ut 230V-adapteren når du ikke er til stede, eller sover.",
  pay_k4: "Vi tar gratis imot dine gamle el-varer. Vi er medlem av RENAS, Norges ledende EE-returselskap.",
  pay_k5: "Alle varene vi selger er CE-godkjente og har CE-merking der det er relevant.",
  pay_k6: "Vi fraskriver oss ansvaret for eventuelle feil på nettsiden.",
  pay_help: "Spørsmål? Ring +47 22 14 91 66 (man–fre 09–17)."
});

/* ---------- Key facts per product (label EN, label NO, value [, value NO]) ---------- */
const SPECS = {
  "6WD Mercedes G63": [["Seats","Seter","4"],["Drive","Drift","6WD"],["Wheels","Hjul","Rubber","Gummi"]],
  "Land Rover Defender 4WD": [["Seats","Seter","2"],["Drive","Drift","4WD"],["Battery","Batteri","Large 12V","Stort 12V"],["Run time","Kjøretid","About 3 hours","Ca. 3 timer"],["Includes","Utstyr","Remote control, leather seats, seat belts","Fjernkontroll, skinnseter, sikkerhetsseler"]],
  "Porsche-style kids’ car": [["Motor","Motor","24V/180W brushless","24V/180W børsteløs"],["Fits","Plass til","2 children or 2 small adults","2 barn eller 2 små voksne"],["Top speed","Toppfart","18 km/h (lockable to 5 km/h)","18 km/t (låsbar til 5 km/t)"],["Wheels","Hjul","Air-filled rubber","Luftfylt gummi"]],
  "Willys-type electric jeep": [["Motor","Motor","60V/1500W"],["Speed","Fart","6 or 40 km/h","6 eller 40 km/t"]],
  "Fire engine, 2 seats": [["Seats","Seter","2"],["Motors","Motorer","2×12V / 2×45W"],["Wheels","Hjul","Rubber","Gummi"],["Includes","Utstyr","Water cannon, remote control, shock absorbers, siren, blue/red lights","Vannkanon, fjernkontroll, støtdempere, sirene, blå/rødt lys"]],
  "4WD Ford Ranger": [["Drive","Drift","4WD"],["Wheels","Hjul","Rubber","Gummi"],["Includes","Utstyr","Remote control, leather seats","Fjernkontroll, skinnseter"]],
  "Electric Moke, 4 seats": [["Seats","Seter","4"],["Speed","Fart","70–80 km/h","70–80 km/t"],["Range","Rekkevidde","160 km"],["Plates","Skilt","Licence plate approved","Godkjent for el-skilt"]],
  "Licence-free electric car": [["Wheels","Hjul","3"],["Licence","Førerkort","None needed","Ikke nødvendig"]],
  "CabEasy 3-wheel moped car": [["Capacity","Kapasitet","3 people","3 personer"],["Speed","Fart","45 km/h","45 km/t"],["Range","Rekkevidde","70 km"],["Minimum age","Minstealder","16"]],
  "Electric van (2WD/4WD)": [["Drive","Drift","2WD / 4WD"],["Licence","Førerkort","Moped-car licence","Mopedbil-lappen"]],
  "48V/1500W electric fat bike": [["Motor","Motor","48V/1500W brushless","48V/1500W børsteløs"],["Battery","Batteri","Lithium","Litium"],["Top speed","Toppfart","70 km/h","70 km/t"],["Range","Rekkevidde","About 130 km","Ca. 130 km"]],
  "48V/1000W electric fat bike": [["Motor","Motor","48V/1000W"],["Colour","Farge","Pink","Rosa"],["Top speed","Toppfart","50–60 km/h","50–60 km/t"]],
  "Foldable electric fat bike": [["Voltage","Spenning","48V"],["Power","Effekt","750W, 500W or 250W","750w, 500w eller 250w"],["Motor","Motor","Brushless","Børsteløs"],["Battery","Batteri","Lithium","Litium"]],
  "3-wheel electric cargo bike": [["Wheels","Hjul","3"],["Made in","Produsert i","Denmark","Danmark"],["Feel","Egenskap","Large wheels, very stable","Store hjul, meget stabil"]],
  "3-wheel e-bike with roof": [["Motor","Motor","48V/500W"],["Wheels","Hjul","3"],["Roof","Tak","Yes","Ja"]],
  "E-scooter bike, lithium battery": [["Battery","Batteri","48V/20Ah lithium","48V/20Ah litium"],["Motor","Motor","500W peak, brushless","500w peak, børsteløs"]],
  "Electric moped": [["Battery","Batteri","Lithium or lead","Litium eller bly"]],
  "Harley-style electric scooter": [["Motor","Motor","60V/1500W brushless","60V/1500w børsteløs"],["Battery","Batteri","Lithium","Litium"],["Range","Rekkevidde","80 km or 140 km","80 km eller 140 km"],["Speed","Fart","About 45–50 km/h","Ca. 45–50 km/t"],["Colours","Farger","Blue, yellow, black, red","Blå, gul, sort, rød"],["Plates","Skilt","Included","Følger med"]],
  "Electric scooter 48V/500W": [["Motor","Motor","48V/500W"]],
  "Electric ATV (60V/2100W)": [["Motor","Motor","60V/2100W"],["For","For","Children and adults","Barn og voksne"]],
  "Electric go-kart 48V/1000W": [["Motor","Motor","48V/1000W"]],
  "Petrol lawn mower": [["Engine","Motor","6.7 hp","6,7 hk"]],
  "Snowblower 13 hp Snowpro": [["Engine","Motor","13 hp","13 hk"],["Drive","Drift","Tracks","Belter"],["Throw distance","Kastelengde","15 m"]],
  "Solar panel package": [["Power","Effekt","200W (standard)","200W (standard)"]],
  "Exhaust air jack (4.2 tonnes)": [["Capacity","Kapasitet","4.2 tonnes","4,2 tonn"],["For","For","Cars and boats","Bil og båt"]],
  "Metal RC tank, 55 cm": [["Length","Lengde","55 cm"],["Material","Materiale","Metal","Metall"],["Weapon","Våpen","Air cannon, BB pellets up to 25 m","Luftkanon, BB-kuler opptil 25 m"]],
  "Pleo, the living dinosaur": [["Length","Lengde","52 cm"]],
  "Roboraptor": [["Length","Lengde","80 cm"]],
  "Robot arm kit": [["Control","Styring","RC or PC","RC eller PC"]],
  "Star Wars R2-D2": [["Features","Funksjoner","Web cam, projector, DVD","Web-cam, projektor, DVD"]],
  "Pocket translator": [["Languages","Språk","29 or 44","29 eller 44"]],
  "Zoom binoculars and telescope": [["Zoom","Zoom","20x to 125x","20x til 125x"],["Aperture","Lysåpning","2×80 mm"]],
  "Binoculars with digital camera": [["Includes","Inkluderer","Digital camera, LCD screen","Digitalkamera, LCD-skjerm"]],
  "Weathervane plane": [["Size","Størrelse","60 cm"],["Features","Funksjoner","Light and solar cells","Lys og solceller"]]
};

/* Extra model list for the ATV page (from the original site) */
const VARIANTS = {
  "Electric ATV (60V/2100W)": [
    { en: "Electric ATV 48V/1000W", no: "Elektrisk ATV 48V/1000w", price: 4998, from: true },
    { en: "Electric ATV 48V/1000W, medium", no: "El-ATV 48V/1000w, medium", price: 9998 },
    { en: "Electric ATV 48V/1000W, large", no: "El-ATV 48V/1000w, stor type", price: 10998 },
    { en: "Electric go-kart 48V/1000W", no: "El-GoKart 48V/1000w", price: 8998 },
    { en: "Self-balancing scooter 24V/1600W", no: "El-scooter (selvbalanse) 24V/1600w", price: 19998 },
    { en: "Self-balancing scooter 36V/2000W", no: "El-scooter (selvbalanse) 36V/2000w", price: 24998 },
    { en: "Electric scooter 36V/500W, with plates (age 16)", no: "El-scooter 36V/500w, med skilt (16 år)", price: 5998 },
    { en: "Electric scooter 36V/800W, with plates (age 16)", no: "Elektrisk scooter 36V/800w, med skilt (16 år)", price: 7998 },
    { en: "Electric ATV 72V/4000W, with plates (age 16)", no: "Elektrisk ATV 72V/4000w, med skilt (16 år)", price: 89990 }
  ]
};

/* ---------- Derived fields: id, specs, variants ---------- */
(function () {
  const used = {};
  PRODUCTS.forEach((p) => {
    let id = p.en.n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    used[id] = (used[id] || 0) + 1;
    p.id = used[id] > 1 ? id + "-" + used[id] : id;
    p.specs = SPECS[p.en.n] || [];
    p.variants = VARIANTS[p.en.n] || [];
  });
})();
