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
  { day: 1,  city: 'tokyo',       date: 'Fri 18 Dec', title: 'Arrival',                 route: 'Narita → Tokyo' },
  { day: 2,  city: 'tokyo',       date: 'Sat 19 Dec', title: 'Sumo · Asakusa · Skytree' },
  { day: 3,  city: 'tokyo',       date: 'Sun 20 Dec', title: 'Ginza Watches · Shibuya Sky' },
  { day: 4,  city: 'tokyo',       date: 'Mon 21 Dec', title: 'Tokyo DisneySea' },
  { day: 5,  city: 'kawaguchiko', date: 'Tue 22 Dec', title: 'Chureito Pagoda · Lake Kawaguchi', route: 'Tokyo → Fuji' },
  { day: 6,  city: 'kanazawa',    date: 'Wed 23 Dec', title: 'Oishi Park · Kenrokuen', route: 'Kawaguchiko → Kanazawa' },
  { day: 7,  city: 'kyoto',       date: 'Thu 24 Dec', title: 'Crab Breakfast · Kimono · Christmas Eve', route: 'Kanazawa → Kyoto' },
  { day: 8,  city: 'kyoto',       date: 'Fri 25 Dec', title: 'Fushimi Inari · Gion · Station Lights' },
  { day: 9,  city: 'kyoto',       date: 'Sat 26 Dec', title: 'Kinkaku-ji · Ryoan-ji · Arashiyama' },
  { day: 10, city: 'osaka',       date: 'Sun 27 Dec', title: 'Osaka Castle · Umeda Sky · Watch Stop', route: 'Kyoto → Osaka' },
  { day: 11, city: 'osaka',       date: 'Mon 28 Dec', title: 'Universal Studios Japan' },
  { day: 12, city: 'osaka',       date: 'Tue 29 Dec', title: 'Kuromon · Dotonbori · Shinsekai' },
  { day: 13, city: 'tokyo',       date: 'Wed 30 Dec', title: 'Harajuku · Doomsday IMAX', route: 'Osaka → Tokyo' },
  { day: 14, city: 'tokyo',       date: 'Thu 31 Dec', title: 'teamLab · Ameyoko · Zojoji' },
  { day: 15, city: 'tokyo',       date: 'Fri 1 Jan',  title: 'Hatsumode · Skytree' },
  { day: 16, city: 'tokyo',       date: 'Sat 2 Jan',  title: 'Imperial Greeting · Lights' },
  { day: 17, city: 'tokyo',       date: 'Sun 3 Jan',  title: 'Day Trip (TBD) · Ginza Sales' },
  { day: 18, city: 'tokyo',       date: 'Mon 4 Jan',  title: 'Flight Home', route: 'Tokyo → Narita' },
]

// Per-day rating (/10) + self-paid cost estimate for 2 adults in ¥.
export const RATINGS = {
  1:  { score: 8, word: 'Smooth landing',  note: 'CX500 lands Narita T2 at 20:20 (ticketed); private car ~90 min to the hotel. Grab Welcome Suica at T2 arrivals; an early night beats jet lag.', cost: [6000, 12000],  costNote: 'dinner + Suica load' },
  2:  { score: 8, word: 'Strong day',      note: 'Saturday — sumo show BOOKED (10:00 Ryogoku, SUMOLAND Express). The staged show over a silent stable visit was the right call: English intro, real ex-pros, photos with the wrestlers.', cost: [5000, 18000],  costNote: 'meals + optional Skytree decks; sumo ¥18,000 prepaid' },
  3:  { score: 9, word: 'Watches & sunset', note: 'Both anniversary watches bought on a normal retail day — Seiko Museum, Dream Square, then Bic for hers — and Shibuya Sky at golden hour to end it.', cost: [11000, 20000], costNote: 'meals + Shibuya Sky ¥5,200; watch budget separate' },
  4:  { score: 8, word: 'Park on a school day', note: 'Monday inside the Christmas event — busy, but nothing like the weekend. Rope-drop at 07:50 (posted open 09:00 but gates move early); Premier Access now ¥2–2.5k/ride — budget ~¥15k for Soaring + Anna&Elsa + Believe! seats.', cost: [31000, 41000], costNote: 'tickets ¥24,800 + transfer + park food' },
  5:  { score: 9, word: 'Postcard day',    note: 'Late-December Fuji visibility is the best of the year; 398 steps to Chureito — dress for −5 °C.', cost: [5000, 11000],  costNote: 'meals' },
  6:  { score: 8, word: 'Sunrise to snow garden', note: 'Oishi Park at first light for Fuji, then the ride to Kanazawa — Kenrokuen’s yukitsuri at golden hour, Higashi Chaya after dark.', cost: [6000, 13000],  costNote: 'meals + Kenrokuen ¥640' },
  7:  { score: 9, word: 'Christmas Eve, done right', note: 'Crab breakfast at Omicho, Kiyomizu in kimono before the 16:48 sunset, tea at dusk, dinner above the city, midnight mass. Zero slack, all of it earned.', cost: [46000, 75000], costNote: 'crab for two (¥5–12k) + Pittoresque menu ¥20–30k pp' },
  8:  { score: 8, word: 'Christmas in Kyoto', note: 'Temples by day; Kyoto Station’s staircase light show + ramen floor to finish. Home by 20:00 — tomorrow starts at 07:30.', cost: [6000, 12000],  costNote: 'meals' },
  9:  { score: 7, word: 'Go early',        note: 'Saturday Arashiyama — the 14:30 bamboo-grove slot will be thick; flipping morning/afternoon would be calmer.', cost: [6000, 13000],  costNote: 'meals + Ryoan-ji + Sagano line' },
  10: { score: 8, word: 'Just in time',    note: 'The castle keep’s last open day before the 28 Dec–1 Jan closure — and Yodobashi Umeda’s watch floor is 5 minutes from the hotel.', cost: [6000, 13000],  costNote: 'meals; watch budget separate' },
  11: { score: 7, word: 'Full park',       note: 'New-Year-week crowds but no countdown trap on the 28th. The 7:55 rope-drop is right; Express Pass is the lever if budget allows.', cost: [6000, 16000],  costNote: 'park food; Express Pass extra' },
  12: { score: 9, word: 'Peak Osaka',      note: '29 Dec is Kuromon’s spectacular year-end buying frenzy — the best version of this day.', cost: [8000, 20000],  costNote: 'market grazing + shopping' },
  13: { score: 9, word: 'Soft landing', note: 'Nozomi in by noon, then two easy anchors: Cat Street stroll and the Doomsday IMAX recliner. One-way triangle on the Yamanote, dinner 2 min from bed.', cost: [8000, 16000], costNote: 'meals + IMAX GT ~¥3,000 pp' },
  14: { score: 10, word: 'The 10/10', note: 'teamLab Planets at 09:00, Ameyoko’s New-Year’s-Eve roar for lunch, then a 7-hour recharge before Zojoji’s midnight bells under Tokyo Tower.', cost: [12000, 20000], costNote: 'teamLab + meals' },
  15: { score: 8, word: 'First day of 2027', note: 'Hatsumode at Meiji Jingu ~15:00 through the forest approach; Skytree for the first night view.', cost: [11000, 18000], costNote: 'meals + Skytree ¥6,200' },
  16: { score: 8, word: 'Once-a-year doors', note: 'The palace’s inner grounds open and the Imperial family appears on the balcony; free afternoon to recover before the farewell dinner.', cost: [5000, 11000],  costNote: 'meals' },
  17: { score: 8, word: 'Bought back',      note: 'The bonus day the 4-Jan flight bought — Harajuku morning for the Converse flagship (Made-in-Japan · Addict lines), Cat Street lunch, then the Ginza Line straight to the NY sales. Nothing to haul — you fly tomorrow at 14:25.', cost: [10000, 30000], costNote: 'meals + sneakers (¥7–18k a pair); fukubukuro separate' },
  18: { score: 7, word: 'Fly home',        note: 'Relaxed exit: breakfast, 10:00 checkout, car at 10:15, Narita T2 by noon — customs tax refund with the watches in hand before the 14:25 CX departure; Hyderabad 00:50.', cost: [2000, 4000],   costNote: 'breakfast + airport lunch' },
}

// level: 'alert' = can break the day as planned · 'info' = good to know
export const FLAGS = {
  1:  [{ level: 'info',  text: 'TICKETED (Cathay, PNR EC••••, ₹1,34,635 for two): CX672 HYD 02:05 → HKG, then CX500 into NARITA T2 at 20:20 on 18 Dec. Economy Light — 1×23 kg checked + 7 kg cabin each. Car pickup ~21:15 after immigration; hotel by ~23:00.' },
       { level: 'info',  text: '📱 From tomorrow morning: check iPhone 18 Pro 512 Burgundy stock daily ~08:30 — yodobashi.com + biccamera.com (SIMフリー column) and the Apple Store app’s in-store pickup (refreshes ~08:00–09:00 JST; Apple = no tax refund, absolute last resort). Buy day is D3 at Bic Yurakucho, but if stock pops earlier/elsewhere on the route, take it.' }],
  2:  [{ level: 'info',  text: 'SUMO BOOKED ✓ (4 Dec): SUMOLAND TOKYO EXPRESS — Sat 19 Dec 10:00, 2 pax, ¥18,000 PAID (Japanticket #••3691, e-ticket ••1380). Eiko Bldg 2-3F, 1 min from JR Ryogoku EAST exit; doors ~09:45; show the QR email at the door. No refund on the day itself; cancel link lives in the confirmation email until then.' }],
  3:  [{ level: 'alert', text: 'Shibuya Sky sunset tickets for 20 Dec drop ~6 Dec 00:00 JST (14-day window) and sell out in minutes — set the alarm. Seiko Museum Ginza opens 10:30 (not 10:00) — reserve the first slot online, free. Dream Square and Bic keep normal Sunday hours; call Bic ahead for the 100-piece Yukiakari.' },
       { level: 'alert', text: '💳 TAX-REFUND RULE (locked): at EVERY tax-free till — iPhone, watches, everything — say “credit card refund” to the Visa •4905. Same card the whole trip, never mix. At Bic: confirm their refund operator + register the Cathay-miles link BEFORE paying. The choice locks in at purchase.' },
       { level: 'alert', text: '📱 iPHONE STOCK HUNT: Burgundy 512 SIMフリー — board: ◯ = in stock, ✗ = gone. RULES: (1) NEVER prepay an online pickup order — tax-free must be rung up AT THE COUNTER with passport; apps are for checking stock only. (2) If ✗, ask お取り寄せ (torioki-yose — chain-wide transfer to this store, takes days; fits the trip). (3) Skip mini/Air Bic branches — carrier models only; full-size stores have the SIM-free Apple corner. SIX windows, zero detours: Bic Yurakucho + Yodobashi Akiba (today) → Kyoto Stn Bic/Yodobashi (D7–9) → Yodobashi Umeda (D10) → Bic Namba (D12, by Dotonbori) → Bic Ikebukuro (D13, IMAX evening). Fallback ladder: any ◯ anywhere > Apple pickup order from hotel (no refund, −₹13k) > Black/Silver 512.' }],
  4:  [{ level: 'alert', text: 'Dated DisneySea tickets for Mon 21 Dec are on sale NOW and Christmas week sells out — buy today. Monday is far lighter than the weekend, still a Premier Access day (¥1,500–2,500/ride).' }],
  5:  [{ level: 'info',  text: 'Best Mt. Fuji visibility of the year. Kawaguchiko overnight lows run −5 to −8 °C — pack thermals and kairo heat packs.' }],
  6:  [{ level: 'info',  text: 'Kenrokuen ¥320/person; the famous night light-up is February — daytime yukitsuri is the show. Music Forest and Iyashi-no-Sato were dropped in v2.1 (Music Forest was a Tuesday-closure risk anyway).' }],
  7:  [{ level: 'alert', text: 'Book the 19:00 Christmas-Eve dinner NOW — Hotel Okura Kyoto’s Pittoresque menu is confirmed for 19–25 Dec (Granvia/Gion as alternates). Kyoto’s couples-night tables go weeks ahead.' },
       { level: 'info',  text: 'Two logistics locks: book the tea ceremony for ~16:15 (Kiyomizu goes first — Dec sunset is 16:48, Sanneizaka shops shut ~17:00), and wear the dinner outfit to the kimono shop — they locker your clothes, so you taxi straight to the Okura afterwards.' },
       { level: 'info',  text: 'Kawaramachi Cathedral (400 m from the Okura): 18:30 public Christmas gathering, “midnight” mass at 21:00 (ends ~22:15) — stacks perfectly after dinner. Non-Christians welcome; confirm 2026 times +81 75-231-4785.' }],
  8:  [{ level: 'info',  text: '📱 If the iPhone is still unbought: Yodobashi Kyoto + Bic JR Kyoto sit at Kyoto Station, which you pass daily (days 7–9) — far less tourist pressure on SIM-free Pro stock than Ginza. 5-min detour on any evening return.' },
       { level: 'info',  text: 'The Osaka evening hop was cut on purpose: it made Christmas Day a 14.5-hour marathon right after the 14-hour Christmas Eve. Midosuji Illumination you’ll walk anyway while staying in Osaka (days 10–12); only Nakanoshima (ends 25 Dec) is traded for an early night.' },
       { level: 'info',  text: 'Optional upgrade for the freed evening: Kyoto Symphony’s Beethoven Ninth (daiku — Japan’s year-end ritual), 19:00 Kyoto Concert Hall, ¥3,500–6,000, ON SALE NOW (box office +81 75-711-3231); the 26th is already sold out.' }],
  9:  [{ level: 'alert', text: 'BOOK BY ~12 DEC: Shigetsu — shojin ryori lunch INSIDE Tenryu-ji (Arashiyama), Sat 26 Dec ~12:30. ¥3,800 set + ¥500 garden; closed Thu, your Saturday is fine; sells out ~2 weeks out. Reserve: tenryuji.com form or +81 75-882-9725. Best vegetarian meal of the trip, zero detour.' }],
  10: [{ level: 'alert', text: 'Osaka Castle keep shuts 28 Dec–1 Jan — Sunday 27 Dec is its last open window; one day of slip breaks it.' }, { level: 'info', text: 'Yodobashi Umeda (09:30–22:00): Seiko Presage/King Seiko + Orient Star at ~10–25% off + ~10% points + 10% tax refund at airport customs. 5-min covered walk from Osaka Station. 💳 Refund = credit card to the Visa •4905 (standing rule).' }],
  11: [{ level: 'info',  text: 'BUY BY ~3 DEC: Studio Pass ¥11,900 pp + EXPRESS 7 “Mine Cart & Selection” (~¥28–33k pp peak) — Express 4 has NO Mario Kart. Demand pricing rises while you wait; NY-week Express sells out. Gates: be there 07:00 — USJ opens 15–45 min before the posted time.' }],
  12: [{ level: 'info',  text: '29 Dec is Kuromon Ichiba’s year-end peak — arrive hungry. (Jan 1–2 it’s shut; your date is the good one.)' },
       { level: 'info',  text: '📱 If the iPhone is STILL unbought: Bic Camera Namba (Sennichimae, minutes from the Dotonbori walk) — full-size store, window #5 of 6. Counter payment + passport; ◯ = buy on the spot.' }],
  13: [{ level: 'alert', text: 'Two bookings: 09:15 Nozomi opens 30 Nov (SmartEX). Doomsday IMAX GT for THIS evening (~16:30, 字幕) — window opens ~27–28 Dec 00:00 JST at Grand Cinema Sunshine.' },
       { level: 'info',  text: '📱 LAST tax-free iPhone window: Bic Camera Ikebukuro main store — you’re in Ikebukuro for the IMAX anyway, and it sees far fewer tax-free hunters than Yurakucho. After tonight the only route left is Apple pickup at full price (−₹13k vs Bic).' }],
  14: [{ level: 'alert', text: 'teamLab Planets 31 Dec 09:00 BOOKED — QR appears after 00:00 on 31 Dec; screenshot it on hotel Wi-Fi before leaving. IMAX moved to 30 Dec; the afternoon is deliberately EMPTY.' },
       { level: 'info',  text: '🎲 OPTIONAL (zero detour): Hinoya denim shop is INSIDE the Ameyoko arcade you’re lunching in — Momotaro, Fullcount, Iron Heart, Samurai under one roof, tax-free counter, free chain-stitch hemming in ~15 min. Browse only if the mood strikes; the afternoon rest wins.' }],
  15: [{ level: 'info',  text: 'Meiji Jingu stays open all night for hatsumode; mid-afternoon ≈ 1.5–2 h queue through the forest. Skytree open to 22:00 on Jan 1–2 (¥3,100 advance).' },
       { level: 'info',  text: '🎲 OPTIONAL (zero transit): Sumida Aquarium, inside Skytree Town, open 09:00–21:00 even on 1 Jan — ¥2,500 pp, ~1 h, jellyfish + penguins. Slots straight before the Skytree deck if energy allows; skip freely.' }],
  16: [{ level: 'info',  text: 'Ippan Sanga: arrive Nijubashi Main Gate ~08:15; 2026 pattern was entry 09:30–14:10 with balcony appearances ~10:10/11:00/11:50 — the 2027 notice lands late Dec. The palace is the headline; afternoon is deliberately free (the Ginza NY-sale stroll moved to Day 17) — you’ll have stood in crowds for ~4 hours.' },
       { level: 'info',  text: '🎲 OPTIONAL menu for the free afternoon (pick ONE or none): Tokyo National Museum “Hatsumode” NY show, reopens 2 Jan, Ueno, ¥1,000 — national-treasure swords + zodiac art. OR Ogawamachi sports street hatsu-uri sales, 15-min walk from ERA — last-gen ASICS (Novablast 4, GT-2000) ¥9–11k ≈ half India price, tax-free. OR Nissan Crossing Ginza (free, 20 min) during tomorrow’s Ginza stroll instead.' }],
  17: [
    { level: 'alert', text: 'Book the Tokyo hotel through the night of 3 Jan (checkout 4 Jan) — the flight home is 14:25 from NARITA on Mon 4 Jan.' },
    { level: 'info',  text: 'Day-trip placeholder: decide Kamakura vs Nikko (or skip) by ~20 Dec and book a Klook from/to-Tokyo tour. 3 Jan = U-turn rush; pack-tonight rule stands.' },
    { level: 'info',  text: '🎲 OPTIONAL if the day trip is skipped (rest is a valid choice): Railway Museum Omiya, ~40 min door-to-door, ¥1,600 — verify its NY reopen date late Dec. OR a slow shopping morning: Hinoya denim at Ameyoko + ABC-Mart Grand Stage during the planned Ginza sales. Nothing here is a commitment — fly tomorrow, pack tonight.' },
  ],
  18: [{ level: 'alert', text: 'TAX REFUND (new system, verified): T2 Main Bldg 3F customs kiosk BEFORE bag drop, ALL tax-free goods + receipts physically on you — scan passport, GREEN = seconds, RED = show goods. Only AFTER that may anything go into checked bags; bags checked first = refund lost forever. 💳 All refunds → card •4905 (chosen at each till), so NO cash-machine stops — the kiosk scan is the only step. Refunds land as JPY→INR over days–weeks; keep receipts until all arrive.' },
       { level: 'info',  text: 'Car pickup 10:15 → T2 ~12:00 gives ~1.5 h for refund + check-in (closes 13:25). 4 Jan is the NY-return Monday — if the shopping total runs big (iPhone + 2 watches ≈ ¥500k), book the car for 09:30 instead when reserving it; the extra 45 min covers a red-light inspection queue.' }],
}
