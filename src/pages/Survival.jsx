import './survival.css'
import React, { useState } from 'react'

/* ——— Survival · the pocket deck ———
   One fact per card. kinds: glyph (kanji), kana, romaji, app, fact.
   A tile with `back` renders as a flip card (button + aria-expanded).  */

const BANDS = [
  {
    en: 'BEFORE FLYING', jp: '出発前', wide: true,
    tiles: [
      {
        kind: 'app', main: 'eSIM ×2', chips: [{ t: 'KLOOK · UBIGI' }], lab: 'DATA FOR JAPAN', mean: 'her: Klook (Docomo) 30 GB / 20 days · him: Ubigi 25 GB / 30 days on the S23, moves to the new iPhone', key: true,
        back: ['Klook: open the QR link at HKG Wi-Fi on 18 Dec · never delete it', 'Ubigi: move to iPhone = delete on S23 (Wi-Fi) → app → Re-install my Ubigi eSIM', 'eSIM line: data roaming ON · Airtel line: OFF'],
      },
      {
        kind: 'app', main: 'Dual SIM', chips: [{ t: 'OTP SAFE' }], lab: 'THE SETTING', mean: 'data = eSIM · calls/SMS = Indian SIM', key: true,
        back: ['Airtel ₹128 intl-roaming pack on BOTH phones · data roaming OFF', 'OTPs: •4905 → his Airtel · Niyo → her Airtel', 'eSIM = data only'],
      },
      {
        kind: 'fact', main: '2 × 23 kg', lab: 'HARD LINE', mean: 'no extra bag can be prepaid on this fare', danger: true,
      },
      {
        kind: 'app', main: 'Codeine', chips: [{ t: 'LEAVE HOME' }], lab: 'ILLEGAL IN JAPAN', mean: 'Corex · Phensedyl · Ascoril-C', danger: true,
        back: ['codeine >1% = narcotic at customs', 'Sinarest / D-Cold Total are fine', 'Japan: Tylenol A · Pabron Gold A · Gaster 10'],
      },
      {
        kind: 'app', main: 'USJ + Disney apps', chips: [{ t: 'INDIAN STORE OK' }], lab: 'ACCOUNTS NOW', mean: 'install + register before flying',
        back: ['MyDisney account on the website', 'scan Klook tickets in the night before each park', 'never uninstall the USJ app mid-day'],
      },
      {
        kind: 'app', main: 'GO taxi', chips: [{ t: 'DAY 1 WI-FI' }], lab: 'VERIFY AT THE HOTEL', mean: 'Indian SMS check may fail → passport + selfie',
        back: ['works in all 5 cities', 'card in-app, no cash', 'Uber also works (taxi dispatch)'],
      },
      {
        kind: 'fact', main: '¥500', lab: 'KAIRO ×10', mean: 'stick-on heat packs, any konbini — buy before Fuji',
      },
      {
        kind: 'app', main: 'Luggage scale', chips: [{ t: '¥1,500' }], lab: 'DON QUIJOTE', mean: 'weigh the bags the night before flying',
        back: ['23 kg each checked', '7 kg each cabin — HKG weighs', 'iPhone + watches + receipts stay in cabin'],
      },
    ],
  },
  {
    en: 'MONEY', jp: '金',
    tiles: [
      {
        kind: 'fact', main: '¥25–30k', lab: 'CASH TO CARRY', mean: 'small Japan is cash-only',
        back: ['shrines & omamori', 'market stalls', 'small ramen-ya', 'all cash-only'],
      },
      { kind: 'app', main: '7-Eleven ATM', lab: 'CASH REFILL', mean: 'Indian Visa/MC · 24/7' },
      {
        kind: 'fact', main: '10%', lab: 'TAX REFUND', mean: 'NEW system — see the 免税 band below',
        back: ['pay FULL price in store, passport shown', 'refund claimed at Narita, not the till', '¥5,000 pre-tax min per store per day'],
      },
      { kind: 'app', main: 'Suica tap', lab: 'PAYS AT SHOPS', mean: 'konbini, vending machines, lockers' },
      { kind: 'kana', main: 'トレー', lab: 'MONEY TRAY', mean: 'on the tray, never hands' },
      { kind: 'app', main: 'Card + Apple Pay', lab: 'EVERYTHING ELSE', mean: 'hotels, trains, Uniqlo, chains' },
    ],
  },
  {
    en: 'TAX REFUND — NEW SYSTEM', jp: '免税', wide: true,
    tiles: [
      {
        kind: 'fact', main: '1 Nov 2026', lab: 'THE RULES CHANGED', mean: 'instant tax-free is GONE — whole trip = refund system', key: true,
        back: ['pay the full 10%-tax price at every store', 'show passport (or Visit Japan Web QR) at the till', 'store registers the sale digitally', 'you choose refund method AT purchase: airport cash vs card'],
      },
      {
        kind: 'fact', main: '3F', lab: 'NARITA T2 · THE CLAIM', mean: 'customs kiosk, landside, BEFORE check-in',
        back: ['ALL tax-free goods physically on you', 'scan passport → GREEN = done in seconds', 'RED = show goods at the counter beside it', 'after green, goods may go into checked bags', 'or Visit Japan Web on SSID Customs_WiFi_For_TaxRefund'],
      },
      { kind: 'fact', main: 'BAGS LAST', lab: 'CHECK IN AFTER', mean: 'bag checked before the kiosk = refund gone forever', danger: true },
      {
        kind: 'fact', main: '1 receipt', lab: 'ALL-OR-NOTHING', mean: 'one missing item voids the whole receipt',
        back: ['customs confirms per RECEIPT', 'a snack eaten in Japan poisons its receipt', 'never tax-free the stuff you’ll use up here', 'sealed-bag + ¥500k consumable rules: abolished'],
      },
      { kind: 'fact', main: 'USE = OK', lab: 'iPHONE · WATCHES · KICKS', mean: 'open, wear, use in Japan — still refundable (non-consumables)' },
      {
        kind: 'app', main: 'Bic Camera', lab: 'ELECTRONICS PLAY', mean: 'Bic refund fee ¥0 · coupon excludes Apple',
        back: ['10% back later + member coupon at register', 'coupon ~7% watches/cameras — NOT Apple', 'register Cathay miles link BEFORE buying', 'pick CARD refund to dodge the cash-machine operator fee'],
      },
      {
        kind: 'fact', main: '•4905', lab: 'REFUND → THIS CARD. ALWAYS.', mean: 'locked rule: every store, card refund to the Visa •4905', key: true,
        back: ['say “credit card refund” at EVERY tax-free till', 'same card all trip — •4905 — never mix', 'arrives as JPY→INR in days–weeks (~2–3% FX, ~₹500–900 total)', 'zero cash machines at Narita — the kiosk scan is the only step'],
      },
      { kind: 'fact', main: '+60 min', lab: '4 JAN BUFFER', mean: 'NY-rush Monday — kiosk is fast, red-light queue isn’t' },
    ],
  },
  {
    en: 'TRANSIT', jp: '駅',
    tiles: [
      {
        kind: 'app', main: 'Welcome Suica ×2', chips: [{ t: 'NARITA T2 · B1' }], lab: 'ONE CARD EACH', mean: 'plastic, no deposit, valid 28 days', key: true,
        back: ['red machine at the station level', 'load ¥6,000 each — Fuji fare comes off it', 'top up at any station machine / konbini', 'no refund — spend it down on day 18'],
      },
      {
        kind: 'app', main: 'Tap in · tap out', chips: [{ t: 'EVERY GATE' }], lab: 'HOW IT WORKS', mean: 'fare is taken at the exit gate',
        back: ['works on JR, metro, buses, konbini, lockers', 'the 22/23-Dec e-tickets are attached to the card number', 'balance shows on the gate display'],
      },
      { kind: 'fact', main: '4↓', lab: 'JUST TAP', mean: 'Suica it — works on JR' },
      { kind: 'fact', main: '5↑', lab: 'DAY PASS', mean: '¥1,000/24h · Metro+Toei, NOT JR' },
      { kind: 'app', main: 'GO / Uber', lab: 'TAXI', mean: '¥500–730 base · no tip · auto doors' },
      {
        kind: 'app', main: 'LUUP', chips: [{ t: 'E-BIKE + SCOOTER' }], lab: 'STREET WHEELS', mean: '¥50 + ¥15–20/min · EN app, intl cards',
        back: ['e-scooter: 16+, pass in-app traffic quiz, NO license needed', 'ride on the ROAD, left side — never sidewalks', 'no tandem, no earphones, no bags dangling · helmet optional', 'best in flat Kyoto · skip in Tokyo rush traffic'],
      },
      {
        kind: 'app', main: 'Docomo Bike', lab: 'RED E-BIKES', mean: 'ports everywhere · ¥165/30min',
        back: ['no quiz, no scooter rules — it’s just a bicycle', 'day pass ~¥1,800', 'bikes follow the same road rules: left side, no sidewalk speeding'],
      },
      { kind: 'glyph', main: '静', lab: 'SILENT TRAINS', mean: 'manner mode, whispers, no calls' },
      { kind: 'glyph', main: '並', lab: 'PAINTED LINES', mean: 'the door stops exactly there' },
      { kind: 'kana', main: '左 / 右', lab: 'ESCALATOR — IT FLIPS', mean: 'stand LEFT Tokyo · RIGHT Osaka', key: true },
      { kind: 'fact', main: 'same card', lab: 'IN = OUT', mean: 'tap the SAME Suica in and out · gate beeps → staffed window, never a second card', key: true },
    ],
  },
  {
    en: 'APPS · TICKET DAYS', jp: '指定日', wide: true,
    tiles: [
      {
        kind: 'app', main: 'Disney Resort', chips: [{ t: 'IN-PARK ONLY', park: true }], lab: 'DPA', mean: 'Premier Access sold in-app only',
        back: ['MyDisney account before the flight', 'load BOTH cards', 'foreign cards flaky — backup ready'],
      },
      {
        kind: 'app', main: 'USJ', chips: [{ t: 'APP-ONLY', park: true }], lab: 'NINTENDO WORLD', mean: 'timed entry lives in-app',
        back: ['register the pass 28 Dec morning', 'paper machines gone since Jan 2026', 'uninstall mid-day = ticket voids'],
      },
      {
        kind: 'app', main: 'teamLab', chips: [{ t: 'IN-MUSEUM' }], lab: 'QUEUE TICKETS', mean: 'skips lines for big rooms',
        back: ['entry itself = QR e-ticket', 'app issues numbered queue tickets', 'download before NYE crowds'],
      },
      {
        kind: 'app', main: 'smartEX', chips: [{ t: 'TEST AT HOME' }], lab: 'SHINKANSEN', mean: 'Tokaido seats, booked from India',
        back: ['Amex best — foreign Visa/MC flaky', 'Klook is the fallback', 'tap gates with the Suica attached to the ticket'],
      },
      {
        kind: 'app', main: 'Eki-net', chips: [{ t: 'WEBSITE' }], lab: 'KANAZAWA LEG', mean: 'English website, not the app',
        back: ['books the Kanazawa trains', 'the app is JP-store-only', 'use the English website'],
      },
      {
        kind: 'app', main: 'Visit Japan Web', chips: [{ t: 'WEB' }], lab: 'ARRIVAL', mean: 'immigration + customs QR',
        back: ['both of us', 'fill in before landing', 'QR at Narita counters'],
      },
    ],
  },
  {
    en: 'APPS · EVERY DAY', jp: 'アプリ', wide: true,
    tiles: [
      { kind: 'app', main: 'Google Maps', lab: 'NAVIGATION', mean: 'platforms, car positions, exact fares' },
      {
        kind: 'app', main: 'Google Translate', chips: [{ t: 'OFFLINE PACK' }], lab: 'TRANSLATE', mean: 'camera mode = live English',
        back: ['download the Japanese offline pack', 'camera mode: menus, signs, machines', 'conversation mode: hand over the phone', 'or type English, show the screen'],
      },
      {
        kind: 'app', main: 'NAVITIME', lab: 'JAPAN TRAVEL', mean: 'where Google Maps runs thin',
        back: ['tells you which car to board', 'Fuji / Kawaguchiko bus times', 'free tier is enough'],
      },
      { kind: 'app', main: 'GO', lab: 'TAXI', mean: 'English UI, foreign cards OK' },
      { kind: 'app', main: 'Flush', lab: 'TOILETS', mean: 'nearest toilet, works offline' },
      { kind: 'app', main: 'Kuli Kuli', lab: 'MENU DECODER', mean: 'handwritten signs, labels, fortune slips' },
      { kind: 'app', main: 'Tabelog', lab: 'FOOD RATINGS', mean: '3.5+ = queue-worthy' },
      { kind: 'app', main: 'Payke', lab: 'BARCODES', mean: 'scan → English at drugstores' },
    ],
  },
  {
    en: 'EAT', jp: '食',
    tiles: [
      { kind: 'romaji', main: 'Dashi nuki de dekimasu ka?', lab: 'NO FISH STOCK?', mean: 'her magic words — dashi hides in everything', key: true },
      {
        kind: 'app', main: 'HappyCow', lab: 'VEG FINDER', mean: 'every vegan spot + live closures',
        back: ['the red 🌱 cards came from here', 'check a shop’s page day-of — indie vegan places close unannounced', 'filter: vegan · veg-options'],
      },
      { kind: 'app', main: 'CoCo Ichibanya', lab: 'VEG-CURRY CHAIN', mean: 'vegan-spec roux · open even 1 Jan' },
      { kind: 'glyph', main: '食券', lab: 'TICKET MACHINE FIRST', mean: 'buy at the door, then sit' },
      { kind: 'kana', main: 'サンプル', lab: 'WINDOW FOOD', mean: 'take the staff out, point' },
      { kind: 'romaji', main: 'Osusume', lab: 'CHEF’S PICK', mean: 'ask it — get the best' },
      { kind: 'fact', main: '¥0', lab: 'NO TIPPING. EVER.', mean: 'they will chase you down', key: true },
      { kind: 'app', main: 'Pay up front', lab: 'COUNTER + TRAY', mean: 'money on the tray, never hands' },
      { kind: 'app', main: 'Tabelog', lab: 'CROSS-REF', mean: '3.5+ before you queue' },
      {
        kind: 'app', main: 'TableCheck', lab: 'RESERVATIONS', mean: 'English bookings that complete',
        back: ['TableCheck: EN reservations that complete', 'AutoReserve: its AI phone-calls', 'phone-only restaurants, in Japanese'],
      },
    ],
  },
  {
    en: 'PHRASES', jp: '言葉',
    tiles: [
      { kind: 'romaji', main: 'Sumimasen', lab: 'EXCUSE ME · SORRY', mean: 'the word that does everything', key: true },
      { kind: 'romaji', main: 'Arigatou gozaimasu', lab: 'THANK YOU', mean: '(polite)' },
      { kind: 'romaji', main: 'Kore kudasai', lab: 'THIS ONE, PLEASE', mean: '+ point. orders anything' },
      { kind: 'romaji', main: 'Daijoubu desu', lab: 'NO THANKS', mean: 'refuses the bag, the upsell' },
      { kind: 'romaji', main: 'Toire wa doko?', lab: 'WHERE’S THE TOILET' },
      { kind: 'romaji', main: 'Oishii!', lab: 'DELICIOUS', mean: 'say it — chefs light up' },
      { kind: 'romaji', main: 'Moshi moshi', lab: 'HELLO', mean: 'PHONE only, never in person' },
    ],
  },
  {
    en: 'KIT', jp: '荷', wide: true,
    tiles: [
      {
        kind: 'app', main: 'eSIM', chips: [{ t: 'PRE-FLIGHT' }], lab: 'DATA', mean: 'Klook (her) · Ubigi (him)',
        back: ['Klook 30 GB / 20 days ₹3,269 (bought)', 'Ubigi 25 GB / 30 days US$32 (bought)', 'Airtel ₹128 roaming on both'],
      },
      {
        kind: 'app', main: 'Takkyubin', lab: 'BAG FORWARDING', mean: 'hotel ships your suitcase ahead',
        back: ['hotel desk → next hotel, overnight', '~¥2,500 per bag', 'ours: Tokyo → Kyoto, Day 5'],
      },
      {
        kind: 'kana', main: '洗濯', lab: 'LAUNDRY ×4', mean: 'hotel coin machines · D4 · D9 · D12 · D15', key: true,
        back: ['ERA Tokyo 2F (¥100 coins, few washers — go early) · ERA Kyoto 1F (Suica ok, 3+3, queue after 20:00) · DEL style 4F/9F (Suica ok)', 'wash + dry ≈ 80–90 min · ¥700–900 a load · detergent auto-dosed', 'pack for a 5–6 day cycle, not 18 · mesh bag + ten ¥100 coins in the kit'],
      },
      { kind: 'fact', main: '¥400–700', lab: 'COIN LOCKERS', mean: 'at every station' },
      {
        kind: 'app', main: 'ecbo cloak', lab: 'LUGGAGE STORAGE', mean: 'book a café’s back room',
        back: ['cafés + ~380 7-Elevens', '¥500–800 per bag per day', 'for hotel-change days'],
      },
      { kind: 'app', main: 'Safety Tips', lab: 'OFFICIAL ALERTS', mean: 'EN quake push · both phones' },
      { kind: 'app', main: 'NERV', lab: 'QUAKE WARNING', mean: 'fastest early-warning in English' },
      { kind: 'app', main: 'Uber Eats', lab: 'SAFETY NET', mean: 'home account works · NYE dinner' },
      { kind: 'app', main: 'WeatherJapan', lab: 'SEE FUJI?', mean: 'pair with Windy’s cloud layer' },
    ],
  },
  {
    en: 'STREET', jp: '道',
    tiles: [
      { kind: 'fact', main: '0', lab: 'TRASH BINS', mean: 'carry a konbini bag' },
      { kind: 'kana', main: '食べ歩き', lab: 'NO EAT-AND-WALK', mean: 'stand aside, finish, then move' },
      { kind: 'glyph', main: '旅券', lab: 'PASSPORT ON YOU', mean: 'the law — and the discount' },
      {
        kind: 'kana', main: '御朱印', lab: 'GOSHUIN BOOK', mean: 'BK1 goshuincho 13 stamps · BK2 notebook 14 stations · codes on every Map card', key: true,
        back: ['hand the book OPEN at the next blank page, say “goshuin onegaishimasu”', 'pay when handed back — coins ready, no change fuss', 'offices keep daytime hours (~09:00–16:30) — none at night', 'New Year = paper slips (kakioki), paste in later', 'one book for both of you is fine; a second costs ~¥1,500', 'BK1 = GOSHUINCHO (temples + shrines, 13 stamps, ¥300–500 each): buy at Senso-ji D2, ¥1,500–2,500, 46 faces — one is enough for both; a second only if she wants her own', 'BK2 = A6 NOTEBOOK (station stamps, 14, free): any konbini ~¥200 on D1/D2 — JR ticket office, ask “eki stanpu” — Asakusabashi, Ryogoku (sumo), Shibuya, Shinjuku, Kawaguchiko, Tokyo, Kanazawa, Kyoto, Osaka, Shin-Osaka, Harajuku, Akihabara, Ueno, Narita T2 + Osaka Castle 御城印 slip', 'the Map tab labels every card BK1 · GOSHUIN or BK2 · STATION with its number — never mix the two books'],
      },
      { kind: 'kana', main: 'コンビニ', lab: '24/7 LIFELINE', mean: 'breakfast · ATM · toilet · coffee' },
    ],
  },
  {
    en: 'TOILET', jp: '便所',
    tiles: [
      { kind: 'glyph', main: '流す', lab: 'FLUSH', mean: 'often a wall button / sensor', key: true },
      { kind: 'glyph', main: '大', lab: 'BIG FLUSH' },
      { kind: 'glyph', main: '小', lab: 'SMALL FLUSH' },
      { kind: 'glyph', main: '止', lab: 'STOP', mean: 'your undo button' },
      { kind: 'kana', main: 'おしり', lab: 'REAR WASH' },
      { kind: 'kana', main: 'ビデ', lab: 'FRONT WASH' },
      { kind: 'kana', main: '乾燥', lab: 'DRYER' },
      { kind: 'kana', main: '音姫', lab: 'FAKE SOUND', mean: 'privacy sound — does NOT flush' },
      { kind: 'glyph', main: '呼出', lab: 'STAFF CALL', mean: 'never the flush. it’s red.', danger: true },
      { kind: 'glyph', main: '👋', ja: false, lab: 'NO BUTTON?', mean: 'wave at the wall sensor' },
      { kind: 'app', main: 'Flush', chips: [{ t: 'iOS' }, { t: 'AND' }], lab: 'TOILET FINDER', mean: '200k+ mapped, works offline' },
    ],
  },
]

function Main({ t }) {
  const ja = t.ja !== false
  if (t.kind === 'glyph') return <span className="sv-glyph" lang={ja ? 'ja' : undefined}>{t.main}</span>
  if (t.kind === 'kana') return <span className="sv-kana" lang={ja ? 'ja' : undefined}>{t.main}</span>
  if (t.kind === 'romaji') return <span className="sv-romaji">{t.main}</span>
  if (t.kind === 'fact') return <span className="sv-fact">{t.main}</span>
  return <span className="sv-app">{t.main}</span>
}

function Front({ t }) {
  return (
    <>
      <Main t={t} />
      {t.chips && (
        <span className="sv-chips">
          {t.chips.map(c => (
            <span key={c.t} className={'sv-mc' + (c.park ? ' sv-mc-park' : '')}>{c.t}</span>
          ))}
        </span>
      )}
      {t.lab && <span className="sv-lab">{t.lab}</span>}
      {t.mean && <span className="sv-mean">{t.mean}</span>}
    </>
  )
}

function FlipTile({ t }) {
  const [open, setOpen] = useState(false)
  return (
    <li className="sv-cell">
      <button
        type="button"
        className={'sv-flip' + (t.key ? ' sv-key' : '')}
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
      >
        <span className="sv-face sv-front"><Front t={t} /></span>
        <span className="sv-face sv-back" aria-hidden={!open}>
          {t.back.map((line, i) => <span key={i}>· {line}</span>)}
        </span>
      </button>
    </li>
  )
}

function Tile({ t }) {
  return (
    <li className={'sv-tile' + (t.key ? ' sv-key' : '') + (t.danger ? ' sv-danger' : '')}>
      <Front t={t} />
    </li>
  )
}

export default function Survival() {
  return (
    <main className="sv">
      <p className="sv-kick">FIELD GUIDE</p>
      <h1 className="sv-h1">Survival.</h1>
      <p className="sv-sub">one fact per card · ◢ = tap for more</p>

      {BANDS.map(b => {
        const allFlip = b.tiles.every(t => t.back)
        return (
          <section className="sv-band" key={b.en} aria-label={b.en}>
            <div className="sv-bh">
              <b>{b.en}</b>
              <span className="sv-bh-jp" lang="ja">{b.jp}</span>
              <span className="sv-bh-n">{allFlip ? 'tap ◢ to flip' : `${b.tiles.length} cards`}</span>
            </div>
            <ul className={'sv-grid' + (b.wide ? ' sv-wide' : '')}>
              {b.tiles.map((t, i) => (t.back ? <FlipTile key={i} t={t} /> : <Tile key={i} t={t} />))}
            </ul>
          </section>
        )
      })}

      <p className="sv-foot">research verified Nov 2026 · screenshot nothing — it lives here</p>
    </main>
  )
}
