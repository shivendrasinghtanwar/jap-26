import './costs.css'

// Exchange rate used everywhere on this page (approx, Nov 2026 rate)
const JPY_TO_INR = 0.59

const fmtYen = (n) => `¥${n.toLocaleString('en-US')}`
const fmtInr = (n) =>
  `₹${Math.round(n * JPY_TO_INR).toLocaleString('en-IN')}`
const inr = (n) => `₹${n.toLocaleString('en-IN')}`

/* ——— The self-booked budget (Jay retired 26 Nov 2026). All INR, 2 adults. ——— */
const BUDGET = [
  {
    label: 'Flights',
    basis: 'All-Cathay via HKG, Narita both ways · PNR EC•••• · Goibibo 24 Nov',
    low: 134635,
    high: 134635,
    actual: 134635,
    done: true,
  },
  {
    label: 'Hotels · 17 nights · 6 legs',
    basis: 'ERA Tokyo · Mizno Kawaguchiko · Forza Kanazawa · ERA Kyoto · DEL style Osaka · ERA Tokyo NY — all free-canc · ERA Tokyo leg 1 charged ¥89,168 (≈₹51,100) to •4905 on 13 Dec, rest pay-later · city taxes at desks',
    low: 150000,
    high: 185000,
    actual: 207663,
    done: true,
  },
  {
    label: 'Airport cars · D1 + D18',
    basis: 'D1 NRT→ERA BOOKED ₹14,744 (Klook · Miu Tours Alphard, meet & greet) · D18 ERA→NRT BOOKED £81 ≈ ₹10,000 (Booking.com Taxis · Get-e people carrier, 5 bags, 09:00)',
    low: 27000,
    high: 30000,
    actual: 24744,
    done: true,
  },
  {
    label: 'Intercity rail & bus · all 5 legs',
    basis: 'Nozomi · Fuji Excursion · Kawaguchiko bus · Kagayaki · Tsurugi+Thunderbird — every seat reserved 30 Nov',
    low: 55000,
    high: 62000,
    actual: 47584,
    done: true,
  },
  {
    label: 'City transit · Suica & local fares',
    basis: 'Suica top-ups, metro/bus days, Fuji Excursion base fares tap through, Kyoto↔Osaka Special Rapid',
    low: 15000,
    high: 22000,
  },
  {
    label: 'Theme parks & teamLab',
    basis: 'DisneySea ₹13,886 + USJ Studio+Express ₹47,396 + teamLab ₹6,850 — all booked 28 Nov',
    low: 80000,
    high: 95000,
    actual: 68132,
    done: true,
  },
  {
    label: 'Sky decks & IMAX',
    basis: 'Shibuya Sky ₹3,920 BOOKED · Skytree 1 Jan (~28 Dec) · Doomsday Dolby/Infinity Vision Shinjuku (sale 27 Dec 20:30 IST)',
    low: 9500,
    high: 11000,
    paid: 3920,
  },
  {
    label: 'Experiences & entries',
    basis: 'Kimono ₹5,820 + tea ₹4,630 + sumo show ₹10,390 BOOKED · still open: boat, temples & castles, Shigetsu lunch',
    low: 38000,
    high: 50000,
    paid: 20840,
  },
  {
    label: 'Fuji-day guide (optional)',
    basis: 'Only if we still want one for D5–6 — the app replaces the rest',
    low: 0,
    high: 25000,
  },
]

/* ——— On-ground daily spend (¥, totals for 2 adults, 18 days) ——— */
const LINE_ITEMS = [
  {
    label: 'Lunches',
    basis: '16 days × 2 pax × ¥1,000–2,000',
    low: 16 * 2 * 1000,
    high: 16 * 2 * 2000,
    tag: null,
  },
  {
    label: 'Dinners',
    basis: '16 nights × 2 pax × ¥1,500–3,500 (Christmas Eve dinner separate)',
    low: 16 * 2 * 1500,
    high: 16 * 2 * 3500,
    tag: null,
  },
  {
    label: 'Christmas Eve · lights, cake, walk-in dinner',
    basis: 'ROHM Illumination free · Takashimaya cake ~¥3,000 · Teramachi walk-in dinner ¥5–8k for two (UZU course dropped 13 Dec — nothing to book)',
    low: 8000,
    high: 11000,
    tag: null,
  },
  {
    label: 'DisneySea Premier Access · 21 Dec',
    basis: 'Frozen ¥2,500 + Soaring ¥2,500 + Toy Story ¥2,000 pp — bought in the app on the day',
    low: 14000,
    high: 16500,
    tag: 'app',
  },
  {
    label: 'Breakfasts not in hotel rate',
    basis: 'Konbini + bakeries where the 3★ has none',
    low: 10000,
    high: 20000,
    tag: null,
  },
  {
    label: 'Shrine & sundry spends',
    basis: 'Omamori, offerings, lockers, kairo heat packs',
    low: 5000,
    high: 12000,
    tag: null,
  },
  {
    label: 'Doomsday Dolby Cinema · 30 Dec',
    basis: '2 tickets, Shinjuku Wald 9 Dolby / TOHO Infinity Vision — sale 27 Dec 20:30 IST',
    low: 6000,
    high: 7000,
    tag: 'book',
  },
  {
    label: 'Shopping & souvenirs',
    basis: 'Nakamise, Kuromon, Dotonbori, konbini hauls — before watches/sneakers',
    low: 20000,
    high: 50000,
    tag: 'discretionary',
  },
]

const WATCH_OUTS = [
  {
    title: 'Book-now queue',
    body: 'Christmas Eve: nothing to book (ROHM lights + walk-in dinner). Shigetsu temple lunch: by ~12 Dec. Doomsday Shinjuku Dolby/IV (30 Dec show): sale 27 Dec 20:30 IST. Skytree 1 Jan: ~28 Dec on weather. Hotels, all 5 trains, parks, teamLab, kimono, tea, sumo, Shibuya Sky: DONE.',
  },
  {
    title: 'Dynamic park pricing',
    body: 'USJ and DisneySea prices rise by date — Christmas and New Year sit at the top tier. The budget above already assumes peak-tier tickets.',
  },
  {
    title: 'Tax-free is a refund at the airport',
    body: 'Since Nov 2026 you pay full price in store and claim the 10% back at customs before departure. Watches, boxes and receipts in hand at Narita T2 — check-in closes 13:25 on Day 18.',
  },
  {
    title: 'New Year food gets thin',
    body: 'Jan 1–2 many independents close. Konbini meals are cheap but limited — chains, hotel dining and department-store food halls are the fallback.',
  },
  {
    title: 'Cards vs cash',
    body: 'Cards + Suica cover hotels, trains, konbini, Uniqlo, Yodobashi and chain restaurants. Cash only: shrine entries & omamori, market stalls, small ramen-ya, some Kawaguchiko buses. 7-Eleven ATMs take Indian Visa/MC 24/7.',
  },
]

export default function Costs() {
  const budgetLow = BUDGET.reduce((s, b) => s + b.low, 0)
  const budgetHigh = BUDGET.reduce((s, b) => s + b.high, 0)
  const actualSoFar = BUDGET.reduce((s, b) => s + (b.actual ?? b.paid ?? 0), 0)
  // live range: actual where locked, predicted range for the rest
  const effLow = BUDGET.reduce((s, b) => s + (b.actual ?? b.low), 0)
  const effHigh = BUDGET.reduce((s, b) => s + (b.actual ?? b.high), 0)
  const totalLow = LINE_ITEMS.reduce((sum, item) => sum + item.low, 0)
  const totalHigh = LINE_ITEMS.reduce((sum, item) => sum + item.high, 0)
  const grandLow = effLow + Math.round(totalLow * JPY_TO_INR)
  const grandHigh = effHigh + Math.round(totalHigh * JPY_TO_INR)

  return (
    <main className="page costs-page">
      <header className="costs-head">
        <p className="costs-kicker">JAP-26 &middot; 18 days &middot; 2 adults &middot; self-booked</p>
        <h1>Cost Analysis</h1>
        <p className="costs-sub">
          The whole trip, booked by us: fixed bookings in rupees, daily spend in yen.
        </p>
      </header>

      <section className="notice" aria-label="Budget status">
        <span className="notice-mark" aria-hidden="true">&yen;</span>
        <div>
          <p className="notice-title">Flights &middot; hotels &middot; all 5 trains &middot; parks &middot; kimono + tea + sumo &mdash; booked. Tables &amp; small tickets remain</p>
          <p>
            We dropped the agency package (quoted ~&#8377;11L) and self-book at
            market rates. <strong>&#8377;{(actualSoFar / 100000).toFixed(2)}L</strong> of the trip is locked
            &mdash; same itinerary, roughly <strong>half the price</strong>.
          </p>
        </div>
      </section>

      <section className="table-wrap" aria-label="Booking budget">
        <p className="label">Bookings &middot; 2 adults &middot; INR</p>
        <table className="cost-table">
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col" className="num">Low</th>
              <th scope="col" className="num">High</th>
              <th scope="col" className="num">Actual</th>
            </tr>
          </thead>
          <tbody>
            {BUDGET.map((item) => (
              <tr key={item.label}>
                <td>
                  <span className="item-label">
                    {item.label}
                    {item.done && <span className="tag tag-done" aria-label="done">✓</span>}
                  </span>
                  <span className="item-basis">{item.basis}</span>
                </td>
                <td className="num">{inr(item.low)}</td>
                <td className="num">{inr(item.high)}</td>
                <td className="num">
                  {item.actual != null
                    ? <strong className="actual">{inr(item.actual)}</strong>
                    : item.paid
                      ? <><strong className="actual">{inr(item.paid)}</strong><span className="pending"> so far</span></>
                      : <span className="pending">—</span>}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td>
                <span className="item-label">Bookings total</span>
                <span className="item-basis">flights + hotels + transport + tickets</span>
              </td>
              <td className="num">{inr(budgetLow)}</td>
              <td className="num">{inr(budgetHigh)}</td>
              <td className="num">
                <strong className="actual">{inr(actualSoFar)}</strong>
              </td>
            </tr>
          </tfoot>
        </table>
      </section>

      <section className="table-wrap" aria-label="On-ground spend estimates">
        <p className="label">On-ground spend &middot; 2 adults &middot; &yen;</p>
        <table className="cost-table">
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col" className="num">Low</th>
              <th scope="col" className="num">High</th>
            </tr>
          </thead>
          <tbody>
            {LINE_ITEMS.map((item) => (
              <tr key={item.label}>
                <td>
                  <span className="item-label">
                    {item.label}
                    {item.tag && <span className="tag">{item.tag}</span>}
                  </span>
                  <span className="item-basis">{item.basis}</span>
                </td>
                <td className="num">{fmtYen(item.low)}</td>
                <td className="num">{fmtYen(item.high)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td>
                <span className="item-label">Total on-ground spend</span>
                <span className="item-basis">
                  Rupee figures at {JPY_TO_INR} INR/&yen; &mdash; approx, Nov 2026 rate
                </span>
              </td>
              <td className="num">
                {fmtYen(totalLow)}
                <span className="inr">{fmtInr(totalLow)}</span>
              </td>
              <td className="num">
                {fmtYen(totalHigh)}
                <span className="inr">{fmtInr(totalHigh)}</span>
              </td>
            </tr>
          </tfoot>
        </table>
      </section>

      <section className="cash-callout" aria-label="Trip total">
        <p className="label label-cash">All-in, before watches &amp; sneakers</p>
        <p className="cash-amount">{inr(grandLow)}&ndash;{inr(grandHigh)}</p>
        <p className="cash-body">
          Flights (paid) + every booking + all on-ground spend for two, 18 days.
          Watch budget (&#8377;1.3&ndash;2.1L, 10% back at customs) and sneakers sit on top.
        </p>
      </section>

      <section className="cash-callout" aria-label="Cash to carry">
        <p className="label label-cash">Cash to carry</p>
        <p className="cash-amount">&yen;25,000&ndash;30,000</p>
        <p className="cash-body">
          Physical cash for shrines, markets and small restaurants &mdash; many
          are cash-only. Running low isn&rsquo;t a crisis: 7-Eleven ATMs take
          Indian Visa and Mastercard.
        </p>
      </section>

      <section className="watchouts" aria-label="Watch-outs">
        <p className="label">Watch-outs</p>
        <ul className="watch-list">
          {WATCH_OUTS.map((w) => (
            <li key={w.title}>
              <span className="watch-title">{w.title}</span>
              <span className="watch-body">{w.body}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
