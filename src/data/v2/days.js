// v2 day metadata + research flags (from JAP-26/itinerary-v2-proposal.md).
// Dates: Fri 18 Dec 2026 → Mon 4 Jan 2027 · 18 days · Tokyo → Fuji → Kanazawa → Kyoto → Osaka → Tokyo.
// Flights TICKETED 24 Nov 2026 (Cathay, PNR EC••••): into NARITA T2 20:20 on 18 Dec, out of NARITA 14:25 on 4 Jan.

export const CITY_COLORS = {
  tokyo: '#c93a2b',        // vermillion
  kawaguchiko: '#2b6a8e',  // fuji blue
  kanazawa: '#3f7d63',     // snow pine
  kyoto: '#7a5494',        // murasaki
  osaka: '#c97a1f',        // amber
}

export const DAYS = [
  { day: 1,  city: 'tokyo',       date: 'Fri 18 Dec', title: 'Arrival',                 route: 'Narita → Tokyo', wake: '—', wakeNote: 'Overnight flight: leave home ~22:30 Thu 17 Dec · sleep on the plane' },
  { day: 2,  city: 'tokyo',       date: 'Sat 19 Dec', title: 'Sumo · Asakusa · Skytree', wake: '07:00', wakeNote: 'out 09:10 (08:50 if buying Suica at Asakusabashi) · sumo doors 09:45' },
  { day: 3,  city: 'tokyo',       date: 'Sun 20 Dec', title: 'Ginza Watches · Shibuya Sky', wake: '07:45', wakeNote: 'breakfast 08:30 · out 09:20' },
  { day: 4,  city: 'tokyo',       date: 'Mon 21 Dec', title: 'Tokyo DisneySea', wake: '05:15', wakeNote: 'breakfast 06:00 · out 07:05 · DisneySea gate queue 08:05' },
  { day: 5,  city: 'kawaguchiko', date: 'Tue 22 Dec', title: 'Chureito Pagoda · Lake Kawaguchi', route: 'Tokyo → Fuji', wake: '06:15', wakeNote: 'breakfast 07:00 · bags + check-out 07:45' },
  { day: 6,  city: 'kanazawa',    date: 'Wed 23 Dec', title: 'Oishi Park · Kenrokuen', route: 'Kawaguchiko → Kanazawa', wake: '05:45', wakeNote: 'out 06:20 for the 06:51 red-Fuji sunrise · taxi to the 08:40 bus' },
  { day: 7,  city: 'kyoto',       date: 'Thu 24 Dec', title: 'Crab Breakfast · Kimono · Christmas Eve', route: 'Kanazawa → Kyoto', wake: '06:30', wakeNote: 'check-out 07:15 · Omicho crab breakfast 07:45 · train 09:46' },
  { day: 8,  city: 'kyoto',       date: 'Fri 25 Dec', title: 'Fushimi Inari · Gion · Station Lights', wake: '07:15', wakeNote: 'breakfast 08:00 · out 08:35' },
  { day: 9,  city: 'kyoto',       date: 'Sat 26 Dec', title: 'Kinkaku-ji · Ryoan-ji · Arashiyama', wake: '06:45', wakeNote: 'breakfast 07:30 · out ~09:00' },
  { day: 10, city: 'osaka',       date: 'Sun 27 Dec', title: 'Osaka Castle · Umeda Sky · Watch Stop', route: 'Kyoto → Osaka', wake: '07:15', wakeNote: 'breakfast 08:00 · check-out 09:00' },
  { day: 11, city: 'osaka',       date: 'Mon 28 Dec', title: 'Universal Studios Japan', wake: '05:15', wakeNote: 'breakfast 06:00 · out 06:25 · USJ rope-drop' },
  { day: 12, city: 'osaka',       date: 'Tue 29 Dec', title: 'Kuromon · Dotonbori · Shinsekai', wake: '07:45', wakeNote: 'breakfast 08:30 · bags to Tokyo 09:15' },
  { day: 13, city: 'tokyo',       date: 'Wed 30 Dec', title: 'Doomsday (Shinjuku) · Harajuku', route: 'Osaka → Tokyo', wake: '07:15', wakeNote: 'breakfast 08:00 · out 08:35 · Nozomi 09:30' },
  { day: 14, city: 'tokyo',       date: 'Thu 31 Dec', title: 'teamLab · Ameyoko · Zojoji', wake: '07:00', wakeNote: 'konbini breakfast 07:45 · out 07:50 · teamLab 09:00 · late night (bed ~01:30)' },
  { day: 15, city: 'tokyo',       date: 'Fri 1 Jan',  title: 'Hatsumode · Skytree', wake: '08:30', wakeNote: 'lie-in after New Year midnight · out ~10:20' },
  { day: 16, city: 'tokyo',       date: 'Sat 2 Jan',  title: 'Imperial Greeting · Lights', wake: '07:45', wakeNote: 'breakfast 08:30 · out by 09:40 · Ippan Sanga' },
  { day: 17, city: 'tokyo',       date: 'Sun 3 Jan',  title: 'Hinoya · Ginza Sales', wake: '07:45', wakeNote: 'breakfast 08:30 · out 09:15' },
  { day: 18, city: 'tokyo',       date: 'Mon 4 Jan',  title: 'Flight Home', route: 'Tokyo → Narita', wake: '07:15', wakeNote: 'breakfast + check-out 08:00 · car 09:00 · flight 14:25' },
]

// Per-day rating (/10) + self-paid cost estimate for 2 adults in ¥.
export const RATINGS = {
  1:  { score: 8, word: 'Smooth landing',  note: 'CX500 lands Narita T2 at 20:20 (ticketed); private car ~90 min to the hotel. Grab Welcome Suica at T2 arrivals; an early night beats jet lag.', cost: [6000, 12000],  costNote: 'dinner + Suica load' },
  2:  { score: 8, word: 'Strong day',      note: 'Saturday — sumo show BOOKED (10:00 Ryogoku, SUMOLAND Express). The staged show over a silent stable visit was the right call: English intro, real ex-pros, photos with the wrestlers.', cost: [5000, 18000],  costNote: 'meals + optional Skytree decks; sumo ¥18,000 prepaid' },
  3:  { score: 9, word: 'Watches & blue hour', note: 'Both anniversary watches bought on a normal retail day — Seiko Museum, Dream Square, then Bic for hers — then the Scramble at street level and Shibuya Sky (BOOKED 16:40) as the city lights come on.', cost: [11000, 20000], costNote: 'meals; Shibuya Sky ¥6,800 prepaid; watch budget separate' },
  4:  { score: 8, word: 'Park on a school day', note: 'Monday inside the Christmas event — busy, but nothing like the weekend. Gate queue by 08:05 (posted open 09:00 but gates move early); Premier Access Frozen Journey → Soaring → Toy Story ≈ ¥14k for two — full plan in the Parks tab.', cost: [31000, 41000], costNote: 'tickets ¥24,800 + transfer + park food' },
  5:  { score: 9, word: 'Postcard day',    note: 'Late-December Fuji visibility is the best of the year; 398 steps to Chureito — dress for −5 °C.', cost: [5000, 11000],  costNote: 'meals' },
  6:  { score: 8, word: 'Sunrise to snow garden', note: 'Oishi Park at first light for Fuji, then the ride to Kanazawa — Kenrokuen’s yukitsuri at golden hour, Higashi Chaya after dark.', cost: [6000, 13000],  costNote: 'meals + Kenrokuen ¥640' },
  7:  { score: 9, word: 'Christmas Eve, done right', note: 'Crab breakfast at Omicho, Kiyomizu in kimono before the 16:50 sunset, tea at dusk, then Kyoto’s biggest lights, a depachika Christmas cake and a walk-in dinner on Teramachi — the Japanese Christmas Eve, no reservation. Zero slack till 17:30, then none needed.', cost: [36000, 55000], costNote: 'crab for two (¥5–12k) + cake ¥3k + dinner ¥6–8k' },
  8:  { score: 8, word: 'Christmas in Kyoto', note: 'Temples by day; Kyoto Station’s staircase light show + ramen floor to finish. Home by 20:00 — tomorrow starts at 07:30.', cost: [6000, 12000],  costNote: 'meals' },
  9:  { score: 7, word: 'Go early',        note: 'Saturday Arashiyama — the 14:30 bamboo-grove slot will be thick; flipping morning/afternoon would be calmer.', cost: [6000, 13000],  costNote: 'meals + Ryoan-ji + Sagano line' },
  10: { score: 8, word: 'Just in time',    note: 'The castle keep’s last open day before the 28 Dec–1 Jan closure — and Yodobashi Umeda’s watch floor is 5 minutes from the hotel.', cost: [6000, 13000],  costNote: 'meals; watch budget separate' },
  11: { score: 7, word: 'Full park',       note: 'New-Year-week crowds but no countdown trap on the 28th. The 7:55 rope-drop is right; Express Pass is the lever if budget allows.', cost: [6000, 16000],  costNote: 'park food; Express Pass extra' },
  12: { score: 9, word: 'Peak Osaka',      note: '29 Dec is Kuromon’s spectacular year-end buying frenzy — the best version of this day.', cost: [8000, 20000],  costNote: 'market grazing + shopping' },
  13: { score: 9, word: 'Soft landing', note: 'Nozomi in by noon, bags to the desk, then Doomsday at ~13:30 in Shinjuku (Dolby Cinema or Infinity Vision — Japan has no IMAX for it) then both Converse stores in one Harajuku evening (White atelier custom print → flagship Made-in-Japan) and a Harajuku dinner. One line home.', cost: [8000, 16000], costNote: 'meals + Dolby/Infinity Vision ~¥2,000 pp' },
  14: { score: 10, word: 'The 10/10', note: 'teamLab Planets at 09:00, Ameyoko’s New-Year’s-Eve roar for lunch, then a 7-hour recharge before Zojoji’s midnight bells under Tokyo Tower.', cost: [12000, 20000], costNote: 'teamLab + meals' },
  15: { score: 8, word: 'First day of 2027', note: 'Hatsumode at Meiji Jingu at 11:00 through the forest approach, then lunch under Skytree and the deck at sunset (15:30 slot).', cost: [11000, 18000], costNote: 'meals + Skytree ¥6,200' },
  16: { score: 8, word: 'Once-a-year doors', note: 'The palace’s inner grounds open and the Imperial family appears on the balcony; then Ginza’s lucky-bag afternoon, the Marunouchi lights at dusk and the farewell dinner — all on foot.', cost: [5000, 11000],  costNote: 'meals' },
  17: { score: 8, word: 'Bought back',      note: 'The bonus day the 4-Jan flight bought — Hinoya denim in the Ameyoko arcade, Ueno lunch, then the Ginza line straight to five hours of hatsu-uri sales and Ginza Lion. No day trip, nothing to haul — you fly tomorrow at 14:25.', cost: [10000, 40000], costNote: 'meals + jeans (¥20–35k a pair); fukubukuro separate' },
  18: { score: 7, word: 'Fly home',        note: 'Early exit: breakfast 08:00, car at 09:00, Narita T2 ~10:15 — customs tax refund with the watches in hand before the 14:25 CX departure; Hyderabad 00:50.', cost: [2000, 4000],   costNote: 'breakfast + airport lunch' },
}

// level: 'alert' = act-by-date / can break the day · 'info' = good to know
// One SHORT point per entry — Timeline renders each day's flags as a single heads-up box.
export const FLAGS = {
  1:  [
    { level: 'info',  text: "📓 WHAT HAPPENED: landed fine, but NO Welcome Suica at Narita — got ¥50,000 cash from the ATM instead. Driver met us; hotel online check-in (aipass QR) worked at the self-check-in machine." },
    { level: 'info',  text: 'TICKETED: CX672 HYD 02:05 → HKG → CX500 lands NRT T2 20:20 (PNR EC••••). Bags: 1×23 kg + 7 kg cabin each.' },
    { level: 'alert', text: '✈ HYD TONIGHT (17→18 Dec, IST): at the airport by 23:15 · check-in counter closes 01:05 (give her Cathay membership no. at the counter — private PDF) · boarding ~01:20 · gate closes 01:45 · dep 02:05. HKG: CX500 boarding ~14:35, gate closes 15:05.' },
    { level: 'info',  text: '🔋 POWER BANKS: Spigen 20K ≈ 74 Wh + Zebronics 10K ≈ 37 Wh — both fine (<100 Wh). CABIN bag only, one in each bag · no using/charging them on board (Cathay/HK rule) · keep in seat pocket or under seat, not the overhead bin. Seat USB charges phones.' },
    { level: 'alert', text: '🛬 ARRIVALS CHECKLIST (15 min, in order): immigration QR + landing STICKER in both passports → customs QR → phone on, WhatsApp the car operator "10 min" → down to B1: ¥50,000 (one withdrawal) from the Seven Bank ATM with Divyani\'s Niyo card + two Welcome Suicas from the red machine (¥6,000 each — covers the Fuji fare) → PHOTO the back of both Suicas (JE… numbers, needed for Eki-net linking) → back up to the 1F arrivals gate, find the Tanwar name board.' },
    { level: 'info',  text: '🚕 CAR BOOKED (Klook / Miu Tours, Alphard): driver at the T2 arrivals gate with a name board, waits 90 min from ACTUAL landing — on time = free until 21:50, then ¥5,000/hr. Hotel ~23:00.' },
    { level: 'alert', text: '⏱ RUNNING LATE? Out of customs after 21:30 → buy only the 2 Suicas on B1 (try Visa •4905 first — the machine takes cards; cash if it rejects) and get cash tomorrow. After 21:45 → skip B1, go straight to the driver; Suica + cash tomorrow (Day 2).' },
    { level: 'info',  text: '🍙 DINNER = the hot meal on CX500 (~16:30 HK time) — eat all of it. Late snack: konbini by the hotel (🌱 her: ume/kombu onigiri, plain rice, fruit, chips — skip cup noodles & most sandwiches).' },
    { level: 'alert', text: '😴 LIGHTS OUT 23:45 · alarm 07:00. Too tired? Do the Suica-number linking on Day 2 evening — still 3 days of buffer.' },
    { level: 'alert', text: '🏨 AT THE HOTEL, 10 min before sleep: (a) photo the landing stickers → Visit Japan Web → Tax-free shopping → register both. (b) Attach both Suica numbers (printed on the back of each card, JE…) to the 23-Dec Kagayaki ticket (the 22-Dec Fuji ticket needs no link) on the JR East site (Eki-net → Your Reservations).' },
    { level: 'info',  text: '📲 Tonight on hotel Wi-Fi: GO taxi app verification · USJ app + MyDisney accounts ready (passes get scanned in the night before each park).' },
  ],
  2:  [
    { level: 'info',  text: "📓 WHAT HAPPENED: bought 2 regular Suicas at JR Asakusabashi on the way to sumo. After Senso-ji we skipped Skytree and went straight to Akihabara → iPhone 18 Pro 512 BLACK bought at Bic Camera AKIBA, Apple list ¥254,800 (tax ¥23,163 back at Narita). Two days later Yodobashi Akiba had black, burgundy AND glacier 512 sold out — buying on the spot was right." },
    { level: 'alert', text: '🧘 EASY DAY: only SUMO is fixed. Senso-ji + Nakamise at a slow pace (rest at the hotel first if tired). Everything after that — Skytree base, Bic AKIBA iPhone try, Yodobashi, soba dinner — is 🎲 optional: do what you feel like.' },
    { level: 'alert', text: '🎫 NO SUICA FROM NARITA? Leave 08:50: 7-Eleven ATM ¥50,000 first → JR Asakusabashi machine → English → regular Suica ×2 (~¥2,000 cash each incl. ¥500 deposit). Queue/slow? Buy 2 paper tickets to Ryogoku (~¥150) and get the Suicas at Ryogoku after the show. Link both numbers tonight.' },
    { level: 'info',  text: 'SUMO BOOKED ✓ 10:00 — Japanticket #••3691 · show the QR email at the door.' },
    { level: 'info',  text: '🖌 BUY THE GOSHUINCHO at Senso-ji today (stamp office left of the main hall, ~¥2,000 cash incl. the first stamp). 10 stamp stops are mapped over the trip (11 stamps with the Okusha extra), ¥300–500 each, cash — the 🖌 line on each temple stop says where the office is.' },
    { level: 'info',  text: 'Eiko Bldg 2-3F, 1 min from JR Ryogoku EAST exit · doors 09:45.' },
    { level: 'info',  text: 'No refund on the day itself; cancel link lives in the email until then.' },
    { level: 'info',  text: '✅ iPhone DONE 19 Dec at Bic AKIBA — no more stock checks.' },
    { level: 'info',  text: 'Then Yodobashi-Akiba 17:00: Orient Star price check · UNIQLO 7F Heattech for Fuji · kairo. Dinner 17:45 — Matsuya last order 19:00 on Saturdays.' },
    { level: 'info',  text: '🌱 CoCo Ichibanya veg curry no longer exists — her fallback in Tokyo is T\'s Tantan inside Tokyo Station.' },
  ],
  3:  [
    { level: 'info',  text: "📓 WHAT HAPPENED: Shibuya Sky ROOFTOP CLOSED (rain + snow) — indoor deck only. Seiko boutique (Dream Square) was OUT of SARJ011 → bought his SARJ011 + her Citizen at Bic Camera Shibuya Hachiko-guchi instead. HER anniversary watch = Seiko LUKIA automatic from Seiko Dream Square (replaces the Orient Star plan). UNIQLO + GU Ginza too. All tax-free." },
    { level: 'info',  text: 'Shibuya Sky BOOKED ✓ — 16:40–16:59 entry (#••99WE). PASSPORTS at the gate, no QR. Be on 14F by 16:35; late = reassigned.' },
    { level: 'info',  text: 'Order flipped: Hachiko + Scramble at 16:00 FIRST, then up for blue hour — sunset 16:32, city lights switch on while you are on the roof.' },
    { level: 'alert', text: 'The one hard time today: leave UNIQLO by 15:30 for the 15:40 Ginza line. Itoya and Nissan are the things to drop if the morning runs long.' },
    { level: 'info',  text: 'Seiko Museum opens 10:30 — reserve the free first slot online.' },
    { level: 'info',  text: 'Call Bic ahead for the 100-piece Yukiakari.' },
    { level: 'alert', text: '💳 Every tax-free till: “credit card refund” → Visa •4905. Never cash, never mix.' },
    { level: 'info',  text: 'At Bic: confirm refund operator + register Cathay-miles link BEFORE paying.' },
  ],
  4:  [
    { level: 'info',  text: "📓 WHAT HAPPENED: at the gate 07:40 but stood in RAIN for over an hour; sun only came out in the evening. Lesson: check the morning forecast + carry konbini umbrellas (¥500–800)." },
    { level: 'info',  text: '🧺 Laundry #1 tonight (ERA 2F, ¥100 coins, ~90 min) — days 1–4 go clean into the Kyoto bags.' },
    { level: 'alert', text: '🎢 FULL GAME PLAN in the Parks tab. Gate queue by 08:05; at the scan STOP and buy DPA #1 Frozen Journey (¥2,500 pp) in the app before walking anywhere.' },
    { level: 'info',  text: 'DPA order: Frozen 08:15 → Soaring ~09:20 → Toy Story ~10:20 = ¥14,000/2. Needs 3-D Secure on •4905 → Indian SIM on.' },
    { level: 'info',  text: 'Rope-drop Journey to the Center of the Earth → Nemo → Tower of Terror. Lunch 11:00 at Casbah (🌱 vegetable curry on the plant-based list).' },
    { level: 'info',  text: 'Fantasy Springs: no entry pass needed — walk in ~13:30, ride Frozen in the DPA window.' },
    { level: 'info',  text: '🎲 OPTIONAL: stay for Believe! Sea of Dreams 19:30 (free harbour spot from 18:30) → exit 20:05, hotel ~21:15. Default plan exits 17:30.' },
    { level: 'info',  text: 'Already done before flying: MyDisney account made, Klook tickets scanned into the app (camera, not screenshots).' },
  ],
  5:  [
    { level: 'info',  text: "📓 STATUS (21 Dec night): both big bags BOOKED with Yamato via the hotel's QR — drop at the ERA front desk 07:45, delivered to ERA Kyoto Toji on 23 Dec (hotel holds them). Carry only 2 wheeled cabins + laptop bag." },
    { level: 'alert', text: "🚃 TRAINS: hotel 09:15 → JR Asakusabashi: TOP UP both Suicas to ¥3,500+ (cash) → Chuo-Sobu (yellow) direct to Shinjuku ~25 min → 特急 platforms → FUJI EXCURSION 15, 10:30, Car 1 12A+12B. NOTHING to pick up: the Eki-net ticket is express-fee-only (¥1,620 pp paid); the base fare ~¥2,480 pp comes off the Suica at the Shimoyoshida exit. No IC link needed for this train." },
    { level: 'alert', text: "🧳 SHIMOYOSHIDA 12:11: grab coin lockers for the 2 cabins + laptop bag the moment you get off (they fill fast). Lockers full → take the gentler slope path beside the 398 steps, never drag up the main stairs. Steps may be icy after the snow." },
    { level: 'info',  text: "🚃 After the pagoda → back to Shimoyoshida → Kawaguchiko (3 stops, ~15 min): 13:00 local (Suica only) · 13:18 Fuji Excursion 93 (Suica + small express fee at the window) · 13:52 local. Nothing pre-booked, nothing needed." },
    { level: 'alert', text: "🏨 NEW ORDER: Kawaguchiko Stn → lunch by the station + konbini dinner shopping → TAXI to Mizno (~10 min, ~¥1,500) → drop bags, book rooftop bath + SEIKOUKI dinner at the desk → THEN lakeside path / Kachi-kachi ropeway (¥1,200 return, may close early in ice; boat closed Tuesdays) → lakeshore by 16:15 for sunset 16:36." },
    { level: 'info',  text: "🌤 FORECAST (isfujivisible, 21 Dec 16:00): pagoda AND hotel are both on the NORTH (Kawaguchiko) side — Fuji VISIBLE 10/10 morning and afternoon, 0 mm rain, ~2 °C midday, below zero early. Recheck at 07:00. Carry umbrellas anyway." },
    { level: 'info',  text: "Lows −5 to −8 °C — thermals + kairo heat packs." },
    { level: 'alert', text: "🍙 CHEAP + SEATED FOOD PLAN (budget ~¥1,000–1,500 pp): BREAKFAST 07:00 Doutor, Toei Bakuro-yokoyama B1 (opens 07:00, sets ¥480–570; her: toast/plain pastry) or konbini in the room — skip the ¥1,800 hotel buffet. SHINJUKU: NewDays inside the South Gate (her: 塩むすび / egg sando ~¥500) + his ekiben (Ekiben-ya Matsuri, ¥1,200+) — eating IS fine on the Fuji Excursion (not on local trains)." },
    { level: 'info',  text: "🍙 SHIMOYOSHIDA: Shimoyoshida Club inside the station (30 seats, ~¥1,000, CASH, Tue 10–16) — his hot soba; her: Lawson (100 m, 24 h) 塩むすび / sweet potato / hot tea, eaten at the Club seats. Fuji Sengenya at the shrine base (¥500 kake udon for him, kinako soft-serve for her) — irregular closures." },
    { level: 'alert', text: "🍜 LUNCH ~13:40 NEXT TO KAWAGUCHIKO STN, before the taxi: HER = Plant Nation (100% vegan, 4 min walk, 11–20, a bit pricey) · HIM = Hoto Fudo station-front (1 min, ¥1,320). Then BUY TONIGHT'S DINNER at the station konbini and eat in the room — Mizno is 10 min by taxi from town (~¥3,000 return just to eat out). SEIKOUKI (hotel French course) = pricey, reservation-only, no vegetarian promise → skip." },
    { level: 'alert', text: "🚡 KACHI-KACHI ROPEWAY: no 22-Dec notice yet; on 21 Dec it closed EARLY at 16:30 (summit icy, swing + tower shut all day). Check mtfujiropeway.jp at lunch (or call 0555-72-0363). OPEN → bags at Mizno, desk calls a taxi, ride up ~15:00, DOWN BY 16:00, lakeshore 16:15 for sunset 16:36. CLOSED/delayed → lakeside path instead. Fare ¥1,200 return (revised 1 Nov 2026). ☕ CISCO Coffee on the south-shore path (Tue ~09:30–17:00)." },
    { level: 'info',  text: "🧳 Lockers: (1) Shimoyoshida Benriten (unmanned, diagonally opposite the station exit) large ¥600 × 2 — COINS ONLY, no change machine → carry twelve ¥100 coins · (2) coin lockers inside the station before the gate ¥400–700. BOTH FULL → ask the Shimoyoshida Club counter to keep 2 bags for an hour; if no → wheel them up the gentler slope path beside the steps (never the 398 stairs). Last resort: train to Kawaguchiko, drop bags, come back (~1 h lost → skip ropeway). Never split up." },
    { level: 'info',  text: "🌱 Show staff: 肉・魚・だし（かつお・煮干し）は食べられません = no meat, fish or dashi stock. Hoto, udon, soba, oden, miso soup = dashi traps." },
  ],
  6:  [
    { level: 'alert', text: 'TOKYO STATION 11:00: collect the 24-Dec PAPER tickets at the JR EAST machine/counter (physical •4905 + reservation no. + PIN/phone digits — codes in the private PDF). If it fails or the bus is late, skip it → Kanazawa Stn machine on arrival 14:22, before the taxi.' },
    { level: 'alert', text: 'DAYLIGHT: sunset 16:42. Taxi from the station → 5-min bag drop at Forza → Oyama Shrine 14:40 (stamp office shuts 16:30, so it goes first) → castle-park walk → Kenrokuen 15:05–16:05 → Higashi Chaya 16:15. No December light-up exists.' },
    { level: 'info',  text: 'Sunrise 06:51 (not 07:45). Mizno shuttle only confirmed for afternoons — taxi to the 08:40 bus. Bus cancelled? Fujikyu local → Otsuki → JR express; change the Kagayaki seat free in Eki-net.' },
    { level: 'info',  text: 'Loop bus: Right Loop = Station → Hashiba → Kenrokuen → Korinbo → Katamachi. It stops ~18:00. ¥210 coins (Suica on Hokutetsu unconfirmed).' },
    { level: 'info',  text: '🌱 Her dinner: Aashirwad (076-262-2170). Oden pots are bonito dashi — his only. Ippudo has no plant-based here.' },
  ],
  7:  [
    { level: 'info',  text: '🎄 EVENING = NO BOOKINGS: ROHM Illumination 18:00 (free, 2026 dates re-check 20 Dec) → Hankyu back → Christmas cake at Takashimaya B1 before 20:00 → walk-in dinner on Teramachi (🌱 AIN SOPH. Journey) → Pontocho lanterns → mass only if you feel like it.' },
    { level: 'alert', text: 'Arrival is 11:39 (Thunderbird 16). Lunch is on the train (buy at Kanazawa). Strong wind reroutes it via Maibara (+30–60 min): taxi straight to Okamoto, call them. No hotel drop today — bags go with you to the kimono shop (lockers) or Hachijo coin lockers.' },
    { level: 'info',  text: 'Tsuruga: down two levels through the transfer gate (8 min, you have 18). Missed it? Same ticket, next Thunderbird.' },
    { level: 'info',  text: 'Leave Kiyomizu by 14:40 — tea DOORS 15:25 SHARP, latecomers forfeit. Arabica is AFTER the tea now.' },
    { level: 'info',  text: 'Heattech under the kimono + ask for haori + shawl: 24 Dec 2025 was 7 °C and 13 mm of rain. Wear the dinner outfit to the shop.' },
    { level: 'info',  text: 'Midnight mass 21:00, Kawaramachi Cathedral (6 min from Pontocho) — optional, confirm +81 75-231-4785. Check in at ERA Toji after.' },
  ],
  8:  [
    { level: 'info',  text: 'Order fixed: Sanjusangendo → Keihan to Gion → Kennin-ji → Hanamikoji. Board the SOUTHBOUND 206 at Gion (via Kiyomizu-michi), not the Kitaoji loop.' },
    { level: 'info',  text: 'Osaka evening hop was cut on purpose — early night after the 14-hour Christmas Eve.' },
    { level: 'info',  text: 'Optional: Kyoto Symphony Beethoven 9th, 19:00 Concert Hall, ¥3.5–6k (the 26th is sold out).' },
  ],
  9:  [
    { level: 'info',  text: '🧺 Laundry #2 at 17:00 (ERA Kyoto 1F, Suica ok) — before the evening queue; this load must last to 1 Jan.' },
    { level: 'alert', todo: true, text: 'BOOK BY 23 DEC: Shigetsu shojin lunch 12:45 inside Tenryu-ji — tenryuji.com / +81 75-882-9725 (09–17 JST, 3 days ahead for two).' },
    { level: 'info',  text: 'Order: Shigetsu 12:45 → bridge + Arabica 14:15 → bamboo grove 15:15 (crowds thin after 15:00). Monkey park dropped (closes 16:00).' },
  ],
  10: [
    { level: 'alert', text: 'Castle keep: TODAY is the last open day before the 28 Dec–1 Jan closure.' },
    { level: 'info',  text: '🧳 OPTIONAL with four cases: Kintetsu Toji is 1 min from the ERA door — 1 stop to Kyoto, ¥160, skips the 13-min walk.' },
    { level: 'info',  text: 'Bags to DEL style first (7-min walk from Osaka Stn, 10 min at the desk) → Loop line 10:25 → keep by 10:55. Nothing this morning is timed; the Special Rapid runs every 15 min.' },
    { level: 'info',  text: '⌚ All watches already bought (SARJ011, Lukia, Citizen) — Yodobashi Umeda is browse-only now.' },
    { level: 'info',  text: '💳 Refund = card → Visa •4905 (standing rule).' },
  ],
  11: [
    { level: 'alert', text: '🎢 FULL GAME PLAN in the Parks tab. Security queue by 07:05, gates ~07:45. At the scan: open the app → try for a FREE Nintendo World midday ticket, then walk to Flying Dinosaur (NOT Nintendo).' },
    { level: 'alert', text: 'EXIT IS 19:45, NOT 18:15 — Mario Kart 17:40 and Mine Cart 18:10 are inside the 17:40 Nintendo entry. Hotel ~20:30.' },
    { level: 'info',  text: 'Express covers Mario Kart · Mine Cart · Forbidden Journey · JAWS. Rope-drop order for the rest: Flying Dinosaur → Jurassic Park → Hollywood Dream (single rider).' },
    { level: 'info',  text: 'Lunch 11:00 Three Broomsticks (🌱 Vegetable Irish Stew ¥2,700, plant-based butterbeer). Early dinner 16:00 — Kinopio\'s Café at 18:30 is a 2-h callback, skip.' },
    { level: 'info',  text: 'Express vouchers: screenshot FULL-SCREEN (crew read the printed time). Never uninstall the USJ app mid-day.' },
    { level: 'info',  text: 'Night before: register both Studio Passes in the USJ app. Power-Up Band ¥4,900 only if the midday slot comes through.' },
  ],
  12: [
    { level: 'info',  text: '🧺 Laundry #3 after dinner (DEL style 4F/9F, Suica ok) — cabin-bag clothes only, the big bags are already in transit.' },
    { level: 'alert', text: 'FRONT DESK 09:15: Yamato the big bags → ERA Tokyo Higashi Kanda, delivery date 30 Dec, 14–16:00 (year-end needs the dated sticker). Keep 2 nights + NYE/teamLab outfits in the cabin bags.' },
    { level: 'info',  text: 'Hotel is in Fukushima-ku: Hanshin Fukushima → Osaka-Namba direct (6 min). Home via JR Shin-Imamiya → Loop line → Fukushima.' },
    { level: 'info',  text: '29 Dec = Kuromon osechi crush + tourist prices — two bites, lunch on Dotonbori (🌱 Pivot Base). Tsutenkaku needs a pre-booked timed slot (16:00).' },
  ],
  13: [
    { level: 'alert', todo: true, text: '🎬 Doomsday tickets for 30 Dec open Mon 28 Dec 00:00 JST = Sun 27 Dec 20:30 IST — book a 13:30–14:15 字幕 show: Wald 9 Dolby Cinema (KINEZO) or TOHO Shinjuku Infinity Vision (vit).' },
    { level: 'alert', text: 'NO IMAX for Doomsday in Japan — Dune 3 holds every IMAX screen. Ikebukuro dropped; Shinjuku is the venue.' },
    { level: 'info',  text: 'Register KINEZO (tjoy.jp) on hotel Wi-Fi during Tokyo leg 1 — geo-blocked from India. TOHO vit works from anywhere (guest checkout, English).' },
    { level: 'info',  text: '3-D Secure is mandatory at every chain: keep the Indian SIM reachable for the •4905 OTP.' },
    { level: 'info',  text: 'Movie first = bags to the ERA desk (10 min), then the TOEI SHINJUKU line from Bakuroyokoyama (5-min walk) direct to Shinjuku-sanchome — 14 min, Wald 9 is above exit C1. Door to door ~25 min, you are at the cinema ~13:00 for 13:30. Not JR.' },
    { level: 'info',  text: '👟 Converse ×2 tonight, one evening: White atelier (ON Cat Street, custom print — ask first if a print can finish today) 17:00 → Converse Store (Takeshita side, ready Made-in-Japan / ADDICT) by 18:45, closes 20:00. No print possible = buy ready. Nothing Converse on 3 Jan.' },
    { level: 'info',  text: '30 Dec year-end hours for both Converse stores + Mameya + Gyozaro: not published yet — re-check 20 Dec.' },
  ],
  14: [
    { level: 'info',  text: 'teamLab BOOKED ✓ — QR appears after 00:00 on 31 Dec; screenshot it on hotel Wi-Fi.' },
    { level: 'info',  text: 'Afternoon deliberately EMPTY — rest before midnight.' },
    { level: 'alert', text: 'NYE trains: Tokyo Metro and Toei run NO all-night service. Only JR runs through (Yamanote, Chuo-Sobu local). Route home = walk Hamamatsucho → Yamanote → Akihabara → Sobu to Bakurocho / taxi via GO app.' },
    { level: 'info',  text: 'Zojoji bell (Joya no Kane) rings 21:45–23:00 — watch, don\'t queue to ring. Meiji Jingu at midnight = 3-hour queue, skip.' },
    { level: 'info',  text: '👖 Hinoya denim is in this arcade — it’s planned for 3 Jan (D17); today just locate it.' },
  ],
  15: [
    { level: 'info',  text: '🧺 Laundry #4 at 20:30 (ERA 2F) — last wash; fly home with one dirty day, not a week.' },
    { level: 'alert', text: '1 Jan: Uniqlo GINZA is CLOSED (its one day off). Takashimaya closed too. Bic Camera open 10:00 (🎲 "fukubako" lucky boxes, non-refundable, only if you want one). Konbini, chains, Skytree all open.' },
    { level: 'info',  text: 'Meiji Jingu at 11:00 = 1.5–2 h in the forest queue, done ~13:30 in daylight. Then lunch under Skytree and a 15:30 slot so you are on the deck for sunset 16:38. Early night.' },
    { level: 'alert', todo: true, text: 'BOOK Skytree 15:30 timed slot (~28 Dec, ¥3,100 pp advance) — sunset is 16:38, that slot gives day, blue hour and night lights on one ticket.' },
    { level: 'info',  text: '🎲 Sumida Aquarium, inside Skytree Town, open 1 Jan, ¥2,500 pp — zero transit, skip freely.' },
  ],
  16: [
    { level: 'info',  text: 'Nijubashi security line by 10:15 for the ~11:50 appearance (recent pattern 10:10 · 11:00 · 11:50 · 13:30 · 14:20; entry 09:30–14:10). The 2027 notice lands late Dec on kunaicho.go.jp — recheck on 30 Dec. An 08:15 start only adds 2 h of standing.' },
    { level: 'info',  text: 'Meiji Jingu hatsumode: before 09:00 or after 16:00 today — otherwise 1–3 h in the forest.' },
    { level: 'info',  text: 'Dept stores reopen today with lucky bags (Isetan, Mitsukoshi) — crowds from 10:00.' },
    { level: 'info',  text: 'Afternoon = Ginza, not Akihabara: lunch at Tokyo Stn → Ginza 14:15 (lucky bags, Uniqlo, Ginza Six) → walk back to the Marunouchi lights at 16:40 → Ginza dinner. No trains until home.' },
    { level: 'info',  text: '🎲 If Ginza is too much after 4 h of crowds: rest at the hotel 14:00–16:00 and come back just for the lights + dinner.' },
  ],
  17: [
    { level: 'info',  text: 'NO DAY TRIP — Tokyo day: Hinoya (Ameyoko) 10:35 → Ueno lunch → Ginza line → Ginza hatsu-uri 14:00–19:00 → Ginza Lion.' },
    { level: 'info',  text: '👖 Hinoya 10:30–20:10 normally; 3 Jan hatsu-uri hours UNVERIFIED — re-check 20 Dec. Raw denim: try on, buy snug, free hemming ~20 min.' },
    { level: 'info',  text: '👟 No Converse today — both stores were 30 Dec.' },
    { level: 'alert', text: 'PACK TONIGHT — flight tomorrow 14:25. Weigh both checked bags: 23 kg each is the hard line (no extra bag can be prepaid on this fare). Valuables + tax-free receipts in cabin.' },
    { level: 'info',  text: 'Spend down the Welcome Suica at a konbini — the balance is not refundable.' },
  ],
  18: [
    { level: 'alert', text: 'T2 3F customs kiosk BEFORE bag drop — ALL tax-free goods + receipts physically on you.' },
    { level: 'info',  text: '🧾 J-TaxRefund (on HIS passport): 5 purchases, ¥48,427 back → Visa •4905 (refund method set 21 Dec). Bic AKIBA iPhone · Seiko Dream Square Lukia · GU + UNIQLO Ginza · Bic Shibuya SARJ011 + Citizen. He must carry/show ALL of it, incl. her watches. Allow 30–45 min extra.' },
    { level: 'info',  text: 'GREEN = done in seconds · RED = show the goods · only then check the bags.' },
    { level: 'info',  text: '💳 All refunds → •4905, so NO cash-machine stops — the kiosk scan is the only step.' },
    { level: 'info',  text: '🚕 CAR BOOKED (Booking.com Taxis #••7507, Get-e people carrier, 5 bags): pickup 09:00 at the hotel door → Narita T2 ~10:15. Counter opens 11:40, closes 13:25. Driver details arrive 3 Jan.' },
  ],
}
