import React, { useMemo, useState } from 'react'
import './bookings.css'

/* The parent pre-boarding checklist as a real data table.
   Every row is fully structured: date/time, from→to (or place), kind,
   booking platform (the chip IS the link), Jay-quote flag, price, deadline.
   Everything is SELF-BOOKED by us — the flag only records the FACT of whether the line was priced inside Jay's ₹11L package.
   jay:true only marks lines to ask Jay for a comparison QUOTE on
   (tickets/transport/experiences). */

const CATS = ['Hotels', 'Rail & transfers', 'Parks & attractions', 'Experiences & dining', 'Money & SIM']

const KINDS = {
  train:  ['🚃', 'Train'],
  car:    ['🚕', 'Car'],
  hotel:  ['🏨', 'Hotel'],
  ticket: ['🎟', 'Ticket'],
  dining: ['🍽', 'Dining'],
  exp:    ['⛩', 'Experience'],
  card:   ['💳', 'Card'],
}

/* d = sortable day index: Dec = day, Jan = day + 31, "before flying" = 1; fraction = time of day */
const ITEMS = [
  // ——— Hotels (all free-cancellation) ———
  { cat: 'Hotels', jay: 'no', kind: 'hotel', d: 18.6, date: '18 Dec', time: 'check-in',
    place: 'Higashi-Kanda, Tokyo', name: 'Comfort ERA Tokyo Higashi Kanda', sub: 'Superior Queen 18 m² · 4n',
    detail: 'UPGRADED 13 Dec to the 18 m² Superior Queen (+₹4,344 over the 15 m² Queen, no sofa = floor for the open cases) · ₹53,722 after Genius · Booking #••••3131 · ¥89,168 CHARGED to •4905 on 13 Dec by Booking.com (≈₹51,100; the page quotes ¥93,744, so a ¥4,576 top-up may follow) · desk: city tax ¥1,600 only · arrival 23–24 approved · free canc to 15 Dec',
    platform: 'Booking.com', price: '₹56,562', inr: 56562, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://secure.booking.com/mytrips' },
  { cat: 'Hotels', jay: 'no', kind: 'hotel', d: 22.6, date: '22 Dec', time: 'check-in',
    place: 'Kawaguchiko', name: 'Mizno Hotel', sub: 'room-only · 1n',
    detail: 'CONFIRMED 28 Nov · free canc · NOW: book SEIKOUKI dinner + email for cake',
    platform: 'Booking.com', price: '₹28,380', inr: 28380, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://secure.booking.com/mytrips' },
  { cat: 'Hotels', jay: 'no', kind: 'hotel', d: 23.6, date: '23 Dec', time: 'check-in',
    place: 'Kanazawa', name: 'Hotel Forza Kanazawa', sub: 'Comfort Double · 1n · 2 adults',
    detail: 'CONFIRMED 28 Nov · Agoda #••••2374 · free canc to 11 Dec · card auto-charged 9 Dec · +₹233 city tax at desk',
    platform: 'Agoda', price: '₹4,027', inr: 4027, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://www.agoda.com/en-in/account/bookings.html' },
  { cat: 'Hotels', jay: 'no', kind: 'hotel', d: 24.6, date: '24 Dec', time: 'check-in',
    place: 'Toji, Kyoto', name: 'Comfort ERA Kyoto Toji', sub: 'Queen + breakfast ×2 · 3n',
    detail: 'CONFIRMED 28 Nov · Booking #••••8105 · ¥37,231 · free canc to 22 Dec · requested: high floor WEST + takkyubin hold',
    platform: 'Booking.com', price: '₹21,697', inr: 21697, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://secure.booking.com/mytrips' },
  { cat: 'Hotels', jay: 'no', kind: 'hotel', d: 27.6, date: '27 Dec', time: 'check-in',
    place: 'Fukushima-ku, Osaka', name: 'DEL style Shin-Umeda', sub: 'Standard Double Non-Smoking (160 cm) · 3n · 2 adults',
    detail: 'CONFIRMED 28 Nov · Agoda #••••6610 · USD 283.86 (coupon −₹4.8k) · free canc to 24 Dec · card charged 22 Dec · no housekeeping ≤3n · city tax at desk',
    platform: 'Agoda', price: '₹25,350', inr: 25350, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://www.agoda.com/en-in/account/bookings.html', _old: 'https://www.trivago.in/en-IN/lm/del-style-osaka-shin-umeda-by-daiwa-roynet-hotel?search=100-19759854%3Bdr-20261227-20261230%3Brc-1-2' },
  { cat: 'Hotels', jay: 'no', kind: 'hotel', d: 30.6, date: '30 Dec', time: 'check-in',
    place: 'Higashi-Kanda, Tokyo', name: 'Comfort ERA Tokyo Higashi Kanda — NY', sub: 'Queen 160cm · 5n · 2 adults',
    detail: 'CONFIRMED 28 Nov · Booking #••••5430 · ¥122,945 (~₹71,647) · free canc to 28 Dec · FIELD TEST during leg 1: room feels small → cancel by 28 Dec, rebook cheaper · phone re breakfast 1–3 Jan',
    platform: 'Booking.com', price: '₹71,647', inr: 71647, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://secure.booking.com/mytrips' },

  // ——— Rail & transfers ———
  { cat: 'Rail & transfers', jay: 'yes', kind: 'train', d: 22.4, date: '22 Dec', time: '10:30',
    from: 'Shinjuku', to: 'Shimoyoshida', name: 'Fuji Excursion 15',
    detail: 'BOOKED 30 Nov · Car 1 seats 12A+12B · arr 12:11 · TICKETLESS express-fee e-ticket — NO IC link needed (checked 21 Dec: no IC option on this booking) · just tap Suica at the gate (base fare ~¥2,480 pp from balance) · 09:30 was already sold out · free cancel to 21 Dec 21:00 JST',
    platform: 'Eki-net', price: '¥3,240 + Suica', inr: 9800, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://www.eki-net.com/en/jreast-train-reservation/Top/Index' },
  { cat: 'Rail & transfers', jay: 'yes', kind: 'car', d: 23.4, date: '23 Dec', time: '08:40',
    from: 'Kawaguchiko Stn', to: 'Busta Shinjuku', name: 'Highway bus 1312 (Fujikyu)',
    detail: 'BOOKED 30 Nov · Klook #••6839 · arr 10:25 · QR in Klook app · NO morning Fuji Excursion exists from Kawaguchiko (first is 14:08) — bus is the only direct option · Mizno morning shuttle UNCONFIRMED → book a taxi at the desk for ~08:15 unless Mizno confirms',
    platform: 'Klook', price: '₹2,442', inr: 2442, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://www.klook.com' },
  { cat: 'Rail & transfers', jay: 'yes', kind: 'train', d: 23.5, date: '23 Dec', time: '11:48',
    from: 'Tokyo', to: 'Kanazawa', name: 'Kagayaki 531 Shinkansen',
    detail: 'BOOKED 30 Nov · Car 3 seats 9D+9E · arr 14:22 · ¥28,400 e-ticket (base fare incl.) · ✅ RIDDEN 23 Dec on PAPER tickets (Tokyo Stn ticket office) — Suicas were moved into Apple Wallet, which gives them NEW card numbers and kills the old Eki-net link',
    platform: 'Eki-net', price: '¥28,400 · ₹16,760', inr: 16760, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://www.eki-net.com/en/jreast-train-reservation/Top/Index' },
  { cat: 'Rail & transfers', jay: 'yes', kind: 'train', d: 24.4, date: '24 Dec', time: '~09:50',
    from: 'Kanazawa', to: 'Kyoto', name: 'Tsurugi + Thunderbird',
    detail: 'BOOKED 30 Nov · e5489 Res #••428 · Kagayaki 503 09:46 Car 9 10D+10E → Tsuruga (18-min transfer) → Thunderbird 16 Car 6 8A+8B (A = Lake Biwa window) → Kyoto 11:39 · ⚠ PAPER, NOT yet collected (no time at Tokyo) → print at the Kanazawa Stn red ticket machine on arrival 23 Dec 14:22, before leaving the station; fails → みどりの窓口 · needs physical Visa •4905 + reservation no. + PIN (in the private PDF)',
    platform: 'e5489', price: '¥15,040 · ₹8,870', inr: 8870, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://e5489.jr-odekake.net/e5489/cspc/CBTopMenuE' },
  { cat: 'Rail & transfers', jay: 'yes', kind: 'car', d: 18.9, date: '18 Dec', time: '21:15',
    from: 'Narita T2', to: 'Higashi-Kanda', name: 'Airport transfer (arrival)',
    detail: 'BOOKED 9 Dec via Klook #••1029 · Miu Tours · Toyota Alphard · meet & greet name board at T2 arrivals · waits 90 min from actual landing (then ¥5,000/h) · operator WhatsApp in the Klook app · free cancel to 17 Dec 20:20 JST',
    platform: 'Klook', price: '₹14,744', inr: 14744, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://www.klook.com/en-IN/activity/18076-private-narita-airport-transfers-tokyo' },
  { cat: 'Rail & transfers', jay: 'yes', kind: 'car', d: 35.4, date: '4 Jan', time: '09:30',
    from: 'Kanda', to: 'Narita T2', name: 'Airport transfer (departure)',
    detail: 'BOOKED ✓ 13 Dec · Booking.com Taxis #••7507 · Get-e · People carrier 5 seats / 5 × 24-inch (our 4 wheeled cases = 5 units) · £81.13 (≈₹10,000) on •4905 · pickup 09:00 at ERA → T2 ~10:15 · CX527 14:25 · free cancel to 3 Jan 09:00 · driver details the day before',
    platform: 'Booking.com Taxis', price: '£81 ≈ ₹10,000', inr: 10000, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://taxi.booking.com/en-gb/mybooking/lookup' },
  { cat: 'Rail & transfers', jay: 'yes', kind: 'train', d: 30.4, date: '30 Dec', time: '09:30',
    from: 'Shin-Osaka', to: 'Tokyo', name: 'Nozomi 342 Shinkansen',
    detail: 'BOOKED 30 Nov · SmartEX Res #2000 · Car 1, seats 11-D + 11-E (E = Mt Fuji window) · arr 11:57 · QR-Tickets SAVED (both seats, in the private PDF) — each scans OWN QR at the Shin-Osaka gate, NO Suica tap, IC card NOT designated · big bags go takkyubin from Osaka 29 Dec (~¥5,800) · free changes till departure',
    platform: 'SmartEX', price: '¥29,840 · ₹17,600', inr: 17600, by: 'BOOKED ✓', rank: 1, done: true,
    link: 'https://smart-ex.jp/en/' },

  // ——— Parks & attractions ———
  { cat: 'Parks & attractions', jay: 'yes', kind: 'ticket', d: 21, date: '21 Dec', time: 'all day',
    place: 'Maihama, Tokyo', name: 'Tokyo DisneySea', sub: '1-Day Passport ×2',
    detail: 'BOOKED 28 Nov · Klook #MJN•••• · link QRs into TDR app BEFORE FLYING · gate queue by 08:05 · follow the Parks tab: DPA Frozen Journey → Soaring → Toy Story · Fantasy Springs walk-in',
    platform: 'Klook', price: '₹13,886', inr: 13886, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://www.klook.com/en-IN/bookings' },
  { cat: 'Parks & attractions', jay: 'yes', kind: 'ticket', d: 28, date: '28 Dec', time: 'all day',
    place: 'Osaka', name: 'USJ Studio Pass + Express 4 "Minecart & JAWS"', sub: 'Studio ×2 + Express ×2 · Nintendo 17:40–18:40',
    detail: 'BOOKED 28 Nov via Klook · all 7s/8s were sold out for 28 Dec — this 4 keeps Mario Kart 17:40 + Mine Cart 18:10 + Forbidden Journey + JAWS/Jurassic · morning plan: Flying Dinosaur single-rider at rope drop · JAWS closes 16:30',
    platform: 'Klook', price: '₹47,396', inr: 47396, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://www.klook.com/en-IN/bookings' },
  { cat: 'Parks & attractions', jay: 'no', kind: 'ticket', d: 31.4, date: '31 Dec', time: '09:00',
    place: 'Toyosu, Tokyo', name: 'teamLab Planets', sub: '09:00–09:30 entry · 2 adults',
    detail: 'BOOKED 28 Nov · ¥11,600 · QR appears after 00:00 on 31 Dec — My Ticket link is in email (kept private) · 3 date changes allowed, no refunds',
    platform: 'official site', price: '¥11,600', inr: 6850, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://teamlabplanets.dmm.com/en' },
  { cat: 'Parks & attractions', jay: 'no', kind: 'ticket', d: 20.7, date: '20 Dec', time: '16:40',
    place: 'Shibuya, Tokyo', name: 'Shibuya Sky',
    detail: 'BOOKED 5 Dec · Booking ARS_SHIBUYASKY-••••••-99WE · entry 16:40–16:59 (sunset 16:32 → blue hour on the roof) · PASSPORTS at the gate, no QR · be on 14F by 16:35, late = reassigned · date/time fixed; free cancel until the day before',
    platform: 'official site', price: '¥3,400 pp', inr: 3920, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://shibuyasky-ticket.triplabo.jp/en/home' },
  { cat: 'Parks & attractions', jay: 'no', kind: 'ticket', d: 30.5, date: '30 Dec', time: '~13:30',
    place: 'Shinjuku, Tokyo', name: 'Avengers: Doomsday', sub: 'Dolby Cinema or Infinity Vision · 字幕 · movie-first day',
    detail: 'NO IMAX in Japan (Dune 3 holds all IMAX screens). Plan A: Shinjuku Wald 9 Dolby Cinema Th.6 via KINEZO (register on Tokyo hotel Wi-Fi — geo-blocked abroad). Plan B: TOHO Cinemas Shinjuku screen 9 TCX+Atmos = Infinity Vision via vit (works from India, guest checkout). Sale: Mon 28 Dec 00:00 JST = Sun 27 Dec 20:30 IST; TOHO-ONE members 27 Dec 21:00 JST. 150 min. 3-D Secure OTP → Indian SIM on.',
    platform: 'KINEZO / TOHO vit', price: '¥1,600–2,000 pp (Wed)', inr: 2300, by: '27 Dec 20:30 IST', rank: 2,
    link: 'https://www.tohotheater.jp/theater/076/' },
  { cat: 'Parks & attractions', jay: 'yes', kind: 'ticket', d: 32.8, date: '1 Jan', time: 'evening',
    place: 'Oshiage, Tokyo', name: 'Skytree deck', sub: 'optional',
    detail: 'Advance ticket skips the Jan-1 queue + ¥500 counter fee · open to 22:00 · no scarcity window — buy dated ticket ~28 Dec once the 1-Jan weather forecast is real (clear night = Fuji silhouette + first-sunset crowds)',
    platform: 'official site', price: '¥3,100 pp', inr: 3660, by: '~28 Dec · weather call', rank: 5,
    link: 'https://www.tokyo-skytree.jp/en/ticket/' },

  // ——— Experiences & dining ———
  { cat: 'Experiences & dining', jay: 'yes', kind: 'exp', d: 19.3, date: '19 Dec', time: '10:00',
    place: 'Ryogoku, Tokyo', name: 'Sumo show + wrestler photos', sub: 'SUMOLAND TOKYO EXPRESS',
    detail: 'BOOKED 4 Dec · Japanticket #••3691 · e-ticket ••1380 · 60-min show + photo session, ex-pros, supervised by the 63rd Yokozuna · Eiko Bldg 2-3F, 1 min JR Ryogoku EAST exit · doors 09:45, show QR email · no refund on the day',
    platform: 'Japanticket', price: '¥18,000/2 PAID', inr: 10390, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://e.japanticket.com/shops/SUMOLANDTOKYOEXPRESS/products/14889/' },
  { cat: 'Experiences & dining', jay: 'yes', kind: 'exp', d: 24.45, date: '24 Dec', time: '13:00',
    place: 'Gojozaka, Kyoto', name: 'Kimono rental', sub: 'Okamoto Main Shop',
    detail: 'BOOKED 30 Nov · Customer Code DPZ•••• · Couples Plan (Select × Men’s) + her hair styling · ¥9,856 PAY AT SHOP · dress 13:00 → Kiyomizu in kimono → return by 17:05 (same-day) → ROHM lights + walk-in dinner',
    platform: 'official site', price: '¥9,856 at shop', inr: 5820, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://www.okamoto-kimono.com/en/' },
  { cat: 'Experiences & dining', jay: 'yes', kind: 'exp', d: 24.7, date: '24 Dec', time: '15:30',
    place: 'Gion, Kyoto', name: 'Tea ceremony', sub: 'Japan Wonder Travel · Yamatocho 1, 5F',
    detail: 'BOOKED 30 Nov · Klook #••9659 · 15:30–16:30, group, chair-seated, in kimono · matcha + wagashi incl. · ⚠ DOORS 15:25 SHARP, latecomers forfeit — leave the slopes by 15:05 · free cancel to 23 Dec 15:30',
    platform: 'Klook', price: '₹4,630', inr: 4630, by: 'BOOKED ✓', rank: 0, done: true,
    link: 'https://teaceremony-kyoto.com/' },
  { cat: 'Experiences & dining', jay: 'no', kind: 'dining', d: 24.8, date: '24 Dec', time: '18:00',
    place: 'Nishikyogoku → Teramachi, Kyoto', name: 'Christmas Eve — ROHM Illumination + walk-in dinner', sub: 'no reservation · 18:00 lights → 19:25 dinner',
    detail: 'NOTHING TO BOOK (decided 13 Dec; UZU course dropped) · ROHM Illumination free 16:45–22:00, 2026 dates re-check 20 Dec · Takashimaya B1 Christmas cake before 20:00 · walk-in dinner Teramachi (🌱 AIN SOPH. Journey) · Pontocho lanterns · mass 21:00 optional',
    platform: 'walk-in', price: '~¥8,000/2', inr: 5000, by: 'NO BOOKING', rank: 0, done: true,
    link: 'https://japancheapo.com/events/rohm-illumination' },
  { cat: 'Experiences & dining', jay: 'no', kind: 'exp', d: 22.7, date: '22 Dec', time: 'dusk',
    place: 'Kawaguchiko', name: 'Mizno rooftop private bath', sub: '30-min slot',
    detail: 'Reserved at the desk — ask FIRST thing at check-in',
    platform: 'at the desk', price: '~¥1,100 pp/30 min', inr: 1300, by: 'at check-in', rank: 6,
    link: 'https://mzn.jp/' },
  { cat: 'Experiences & dining', jay: 'no', kind: 'dining', d: 22.8, date: '22 Dec', time: 'dinner',
    place: 'Kawaguchiko', name: 'SEIKOUKI dinner', sub: 'only if NOT taking the Jalan plan',
    detail: 'Reservation-only · nothing else walkable at Mizno',
    platform: 'official site', price: '~¥10,000 pp', inr: 11800, by: 'NOW', rank: 0,
    link: 'https://mzn.jp/' },

  // ——— Money & SIM ———
  { cat: 'Money & SIM', jay: 'no', kind: 'card', d: 18.95, date: '18 Dec', time: 'on landing',
    place: 'NRT T2 station level (B1)', name: 'Welcome Suica ×2', sub: 'one each · plastic · no deposit',
    detail: 'Red machine at B1 · load ¥6,000 each (the 22-Dec Fuji base fare comes off it) · tap the same card in and out everywhere · recharge with cash at any station machine or konbini · balance not refundable — spend it down on the last day',
    platform: 'at the machine', price: '¥12,000 loaded', inr: 7080, by: 'at NRT T2', rank: 6,
    link: 'https://www.jreast.co.jp/multi/en/welcomesuica/welcomesuica.html' },
  { cat: 'Money & SIM', jay: 'no', kind: 'card', d: 1, date: 'before flying',
    place: 'from India', name: 'Cash plan', sub: 'Niyo DCB (hers) at 7-Eleven ATMs',
    detail: 'LOADED 16 Dec ✓ ₹60k in Niyo (≈ ¥1,00,000 = whole-trip cash) · check international & ATM are ON · ¥50,000 in ONE withdrawal at the NRT Seven Bank ATM (fewer withdrawals = fewer fees) · USD 100 as backup · everything else on •4905',
    platform: 'official site', price: '~¥1,00,000 cash', inr: 60000, by: 'LOADED ✓', rank: 0, done: true,
    link: 'https://www.goniyo.com/' },
  { cat: 'Money & SIM', jay: 'no', kind: 'card', d: 1, date: 'before flying',
    place: 'both phones', name: 'Japan eSIM ×2', sub: 'her 30 GB · him 25 GB',
    detail: 'BOUGHT 16 Dec ✓ · HER: Klook Sakura Mobile (Docomo) 30 GB / 20 days from 18 Dec — open the QR link at HKG airport Wi-Fi on 18 Dec, NEVER delete it (installs once) · HIM: Ubigi 25 GB / 30 days on the S23 — line OFF until Narita; after the iPhone buy: delete on S23 (on Wi-Fi) → Ubigi app on iPhone → Settings → Re-install my Ubigi eSIM · HKG transit = airport Wi-Fi',
    platform: 'Klook / Ubigi', price: '₹3,269 + US$32', inr: 6070, by: 'ORDERED ✓', rank: 0, done: true,
    link: 'https://www.klook.com/en-IN/bookings' },
]

const NO_BOOKING = [
  'Zojoji NYE bell + midnight service (arrive 22:00–22:30)',
  'Meiji Jingu hatsumode · 1 Jan',
  'Imperial Palace Ippan Sanga · 2 Jan (IDs, in line by 08:15)',
  'Senso-ji, Fushimi Inari, Chureito, Arashiyama grove',
  'Kenroku-en (¥640) · Osaka Castle (¥600) · Kiyomizu (¥400) · Toji — pay at the gate',
]


const SORTS = {
  d:    (a, b) => a.d - b.d || a.rank - b.rank,
  name: (a, b) => a.name.localeCompare(b.name),
  kind: (a, b) => KINDS[a.kind][1].localeCompare(KINDS[b.kind][1]) || a.d - b.d,
  inr:  (a, b) => b.inr - a.inr,
  by:   (a, b) => a.rank - b.rank || a.inr - b.inr,
}

export default function Bookings() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [status, setStatus] = useState('all') // all | booked | open
  const [sort, setSort] = useState('by')
  const [asc, setAsc] = useState(true)

  const rows = useMemo(() => {
    let r = ITEMS
    if (cat !== 'all') r = r.filter(i => i.cat === cat)
    if (status === 'booked') r = r.filter(i => i.done)
    if (status === 'open') r = r.filter(i => !i.done)
    if (q.trim()) {
      const t = q.trim().toLowerCase()
      r = r.filter(i =>
        [i.name, i.sub, i.detail, i.cat, i.by, i.date, i.time, i.from, i.to, i.place, i.platform, KINDS[i.kind][1]]
          .filter(Boolean).join(' ').toLowerCase().includes(t))
    }
    r = [...r].sort(SORTS[sort])
    if (!asc) r.reverse()
    return r
  }, [q, cat, status, sort, asc])

  const totalINR = rows.reduce((s, i) => s + i.inr, 0)
  const onSort = (key) => {
    if (sort === key) setAsc(a => !a)
    else { setSort(key); setAsc(true) }
  }
  const arrow = (key) => sort === key ? (asc ? ' ↑' : ' ↓') : ''

  return (
    <div className="bkg">
      <div className="bkg-wrap">
        <header className="bkg-head">
          <p className="bkg-kicker">JAP-26 · the parent list · before boarding 18 Dec</p>
          <h1>Bookings</h1>
        </header>

        <div className="bkg-toolbar">
          <input
            className="bk-search"
            type="search"
            id="bk-search"
            name="bk-search"
            placeholder="Search bookings…"
            value={q}
            onChange={e => setQ(e.target.value)}
          />
          <select className="bk-select" id="bk-cat" name="bk-cat" value={cat} onChange={e => setCat(e.target.value)}>
            <option value="all">All categories</option>
            {CATS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select className="bk-select" id="bk-status" name="bk-status" value={status} onChange={e => setStatus(e.target.value)}>
            <option value="all">Booked + open</option>
            <option value="booked">Booked ✓</option>
            <option value="open">Still to book</option>
          </select>
          {(q || cat !== 'all' || status !== 'all') && (
            <button className="bk-clear" onClick={() => { setQ(''); setCat('all'); setStatus('all') }}>clear</button>
          )}
        </div>

        <div className="bkg-table" role="table" aria-label="Bookings">
          <div className="bkt-head" role="row">
            <button onClick={() => onSort('d')}>Date & time{arrow('d')}</button>
            <span>From → To</span>
            <button onClick={() => onSort('name')}>Item{arrow('name')}</button>
            <button onClick={() => onSort('kind')}>Type{arrow('kind')}</button>
            <span>Book via</span>
            <button onClick={() => onSort('inr')} className="num">Price{arrow('inr')}</button>
            <button onClick={() => onSort('by')}>Book by{arrow('by')}</button>
          </div>
          {rows.map(i => (
            <div key={i.name} className={'bkt-row' + (i.done ? ' is-done' : '')} role="row">
              <span className="bk-when">
                {i.date}
                {i.time && <small>{i.time}</small>}
              </span>
              <span className="bk-route">
                {i.from
                  ? <>{i.from} <i>→</i> {i.to}</>
                  : <em>{i.place}</em>}
              </span>
              <div className="bk-main">
                <b>{i.name}</b>
                {i.sub && <span className="bk-sub">{i.sub}</span>}
                {i.detail && <span className="bk-note">{i.detail}</span>}
              </div>
              <span className={'bk-kind bk-k-' + i.kind}>{KINDS[i.kind][0]} {KINDS[i.kind][1]}</span>
              <a className="bk-plat" href={i.link} target="_blank" rel="noopener">{i.platform} ↗</a>
              <span className="bk-price num">{i.price}<small>≈ ₹{i.inr.toLocaleString('en-IN')}</small></span>
              <span className={'bk-by' + (i.done ? ' done' : i.rank === 0 ? ' hot' : '')}>{i.by}</span>
            </div>
          ))}
          {rows.length > 0 && (
            <div className="bkt-row bkt-total" role="row">
              <span className="bk-when" />
              <span className="bk-route" />
              <div className="bk-main"><b>Total · {rows.length} item{rows.length === 1 ? '' : 's'}</b></div>
              <span className="bk-kind-cell" />
              <span className="bk-plat-cell" />
              <span className="bk-price num">≈ ₹{totalINR.toLocaleString('en-IN')}</span>
              <span className="bk-by" />
            </div>
          )}
          {rows.length === 0 && <p className="bk-empty">Nothing matches — clear the filters.</p>}
        </div>

        <section className="bkg-group">
          <h2>Zero booking needed — just show up</h2>
          <ul className="bkg-free">
            {NO_BOOKING.map(n => <li key={n}>{n}</li>)}
          </ul>
        </section>

        <p className="bkg-foot">
          Flights are TICKETED (PNR EC••••) — not on this list. Hotel takkyubin (bags Tokyo → Kyoto,
          ~¥2,500/bag) is paid at the ERA desk on 22 Dec, no pre-booking. ₹ figures are for TWO people
          (approx, ¥1 ≈ ₹0.59) and are for sorting/budget feel — the booking page price wins.
        </p>
      </div>
    </div>
  )
}
