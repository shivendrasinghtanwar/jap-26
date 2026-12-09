import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import './parks.css'
import PARKS from '../data/v2/parks.json'

/* Parks · pocket edition.
   One park on screen at a time, picked by a sticky segmented switcher.
   Hero = the first 60 minutes as a tappable checklist (done-state kept in
   localStorage per park). Everything else collapses behind a tap. */

const SHORT = { disneysea: 'DisneySea', usj: 'USJ' }
const TIME = /\d{1,2}:\d{2}/
const LS_PARK = 'jap26.park'
const lsDoneKey = id => `jap26.park.done.${id}`

function lsGet(k) { try { return window.localStorage.getItem(k) } catch { return null } }
function lsSet(k, v) { try { window.localStorage.setItem(k, v) } catch { /* private mode */ } }
function reducedMotion() {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches } catch { return false }
}

/* ——— inline icons ——— */
const IcoCheck = () => (
  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
    <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const IcoChev = ({ size = 18 }) => (
  <svg viewBox="0 0 20 20" width={size} height={size} aria-hidden="true">
    <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const IcoWarn = () => (
  <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
    <path d="M10 3l8 14H2z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M10 8v4M10 14.6v.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
)

/* ——— derive the four glance stats from the free-text fields ——— */
function stripParens(s) { return s.replace(/\s*\([^)]*\)/g, '').trim() }

function crowdStat(c) {
  const m = c.match(/(\d+)(?:\s*[–-]\s*(\d+))?\s*\/\s*(\d+)/)
  const hi = m ? Number(m[2] || m[1]) : 0
  const den = m ? Number(m[3]) : 10
  const dots = m ? Math.min(5, Math.max(1, Math.round((hi / den) * 5))) : 0
  const score = m ? `${m[2] ? `${m[1]}–${m[2]}` : m[1]}/${m[3]}` : ''
  const tail = stripParens(c.split('·').slice(1).join('·')).split(/\s[—–]\s/)[0].trim()
  return { dots, sub: [score, tail].filter(Boolean).join(' · ') }
}

function gateStat(hours) {
  const parts = hours.split('·').map(s => s.trim())
  const gate = parts.find(s => /open/i.test(s)) || parts[parts.length - 1]
  const t = gate.match(TIME)
  const posted = parts.find(s => /posted/i.test(s)) || ''
  return {
    v: t ? (gate.includes('~') ? `~${t[0]}` : t[0]) : '—',
    sub: stripParens(posted) || stripParens(hours),
  }
}

function arriveStat(a) {
  const m = a.match(TIME)
  if (!m) return { v: '—', sub: a }
  const before = a.slice(0, m.index).trim()
  const after = a.slice(m.index + m[0].length).replace(/^\s*→\s*/, '').split('→')[0].trim()
  return { v: m[0], sub: before || after }
}

function spendStat(b) {
  const two = b.match(/(¥[\d,]+)\s*for two/)
  if (two) return { v: two[1], sub: `for two · ${b.split('¥')[0].trim()}` }
  if (/^nothing/i.test(b)) return { v: '¥0', sub: b.split(/\s[—;]\s|;/)[0].trim() }
  const any = b.match(/¥[\d,]+/)
  return { v: any ? any[0] : '—', sub: b }
}

function passSummary(passes) {
  const buy = passes.filter(x => /¥\s*[1-9]/.test(x.p) && !/^not needed/i.test(x.n) && !/\bskip\b/i.test(x.w))
  const yen = buy.reduce((sum, x) => {
    const m = x.p.match(/¥([\d,]+)/)
    const n = m ? Number(m[1].replace(/,/g, '')) : 0
    return sum + n * (/\bpp\b/.test(x.p) ? 2 : 1)
  }, 0)
  if (!buy.length) return 'nothing extra to buy'
  return `${buy.length} to buy · ¥${yen.toLocaleString('en-US')} for two`
}

/* ——— measure whether a clamped block actually overflows ——— */
function useOverflow(ref, collapsed) {
  const [over, setOver] = useState(false)
  useLayoutEffect(() => {
    if (!collapsed) return undefined
    const el = ref.current
    if (!el) return undefined
    const check = () => setOver(el.scrollHeight > el.clientHeight + 1)
    check()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(check) : null
    if (ro) ro.observe(el)
    return () => { if (ro) ro.disconnect() }
  }, [ref, collapsed])
  return over
}

/* ——— park switcher ——— */
function Switcher({ parks, current, onPick }) {
  return (
    <div className="pk-switch">
      <div className="pk-seg" role="group" aria-label="Choose a park">
        {parks.map(p => (
          <button
            key={p.id}
            type="button"
            aria-pressed={p.id === current}
            onClick={() => onPick(p.id)}
          >
            <span>{SHORT[p.id] || p.name}</span>
            <small>Day {p.day}</small>
          </button>
        ))}
      </div>
    </div>
  )
}

/* ——— at a glance ——— */
function Glance({ p }) {
  const crowd = crowdStat(p.crowd)
  const gate = gateStat(p.hours)
  const arrive = arriveStat(p.arrive)
  const spend = spendStat(p.budget)
  const lvl = crowd.dots >= 4 ? '#b5231f' : crowd.dots === 3 ? '#c7861b' : '#3f7d63'
  return (
    <ul className="pk-glance" aria-label="At a glance">
      <li className="pk-stat">
        <span className="pk-stat-l">Crowd</span>
        <span className="pk-dots" style={{ '--lvl': lvl }} role="img" aria-label={`Crowd ${crowd.dots} of 5`}>
          {[1, 2, 3, 4, 5].map(i => <i key={i} className={'pk-dot' + (i <= crowd.dots ? ' on' : '')} />)}
        </span>
        <span className="pk-stat-s">{crowd.sub}</span>
      </li>
      <li className="pk-stat">
        <span className="pk-stat-l">Gates</span>
        <span className="pk-stat-v">{gate.v}</span>
        <span className="pk-stat-s">{gate.sub}</span>
      </li>
      <li className="pk-stat">
        <span className="pk-stat-l">Arrive</span>
        <span className="pk-stat-v">{arrive.v}</span>
        <span className="pk-stat-s">{arrive.sub}</span>
      </li>
      <li className="pk-stat">
        <span className="pk-stat-l">Spend</span>
        <span className="pk-stat-v">{spend.v}</span>
        <span className="pk-stat-s">{spend.sub}</span>
      </li>
    </ul>
  )
}

/* ——— first 60 minutes: the checklist hero ——— */
function First60({ p }) {
  const key = lsDoneKey(p.id)
  const [done, setDone] = useState(() => {
    try {
      const raw = JSON.parse(lsGet(key) || '[]')
      return new Set(Array.isArray(raw) ? raw.filter(n => Number.isInteger(n)) : [])
    } catch { return new Set() }
  })
  useEffect(() => { lsSet(key, JSON.stringify([...done])) }, [key, done])

  const toggle = i => setDone(prev => {
    const next = new Set(prev)
    if (next.has(i)) next.delete(i); else next.add(i)
    return next
  })
  const total = p.first60.length
  const n = [...done].filter(i => i < total).length
  const pct = total ? Math.round((n / total) * 100) : 0

  return (
    <section className="pk-hero" aria-labelledby={`f60-${p.id}`}>
      <div className="pk-hero-top">
        <h2 className="pk-hero-h" id={`f60-${p.id}`}>First 60 minutes</h2>
        <span className="pk-hero-sub">decides the day</span>
      </div>
      <div className="pk-prog">
        <span className="pk-prog-t" aria-live="polite">{n} of {total} done</span>
        <span className="pk-prog-bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>
        {n > 0 && (
          <button type="button" className="pk-prog-reset" onClick={() => setDone(new Set())}>reset</button>
        )}
      </div>
      <ol className="pk-steps">
        {p.first60.map((r, i) => {
          const isDone = done.has(i)
          return (
            <li key={i}>
              <button
                type="button"
                className="pk-step"
                aria-pressed={isDone}
                onClick={() => toggle(i)}
              >
                <span className="pk-node" aria-hidden="true"><IcoCheck /></span>
                <span className="pk-step-body">
                  <span className="pk-step-t">{r.t}</span>
                  <span className="pk-step-a">{r.a}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

/* ——— hour by hour: timeline rows that clamp to 2 lines ——— */
function parseRow(r) {
  let a = r.a
  const eat = a.match(/^EARLY (LUNCH|DINNER)[,\s]*([^:.]*)[:.]?\s*/)
  if (eat) {
    const title = eat[2].trim().replace(/^\((.*)\)$/, '$1')
    return { kind: 'eat', chip: eat[1], title, text: a.slice(eat[0].length).trim() }
  }
  if (r.opt) a = a.replace(/^🎲\s*OPTIONAL\s*/i, '')
  const lead = a.match(/^([^:.!?]{3,40}):\s/)
  if (lead) return { kind: r.opt ? 'opt' : 'plain', lead: lead[1], text: a.slice(lead[0].length) }
  return { kind: r.opt ? 'opt' : 'plain', text: a }
}

function Row({ r }) {
  const d = parseRow(r)
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const over = useOverflow(ref, !open)
  const can = over || open
  return (
    <li className={'pk-row' + (d.kind === 'eat' ? ' pk-row-eat' : '') + (d.kind === 'opt' ? ' pk-row-opt' : '')}>
      <span className="pk-time">{r.t}</span>
      <span className="pk-tdot" aria-hidden="true" />
      <button
        type="button"
        className={'pk-card' + (can ? ' can' : '')}
        aria-expanded={can ? open : undefined}
        onClick={can ? () => setOpen(o => !o) : undefined}
        tabIndex={can ? 0 : -1}
      >
        {(d.kind === 'eat' || d.kind === 'opt') && (
          <span className="pk-card-top">
            {d.kind === 'eat'
              ? <><span className="pk-chip pk-chip-eat">{d.chip}</span><span className="pk-card-title">{d.title}</span></>
              : <span className="pk-chip pk-chip-opt">🎲 Optional</span>}
          </span>
        )}
        <span ref={ref} className={'pk-card-txt' + (open ? '' : ' clamp')}>
          {d.lead && <b>{d.lead}: </b>}{d.text}
        </span>
        {can && (
          <span className="pk-more">{open ? 'less' : 'more'}<IcoChev size={14} /></span>
        )}
      </button>
    </li>
  )
}

function HourByHour({ p }) {
  const optional = p.plan.filter(r => r.opt).length
  return (
    <section aria-labelledby={`hbh-${p.id}`}>
      <div className="pk-sec">
        <h2 id={`hbh-${p.id}`}>Hour by hour</h2>
        <span>{p.plan.length} stops{optional ? ` · ${optional} optional` : ''}</span>
      </div>
      <ol className="pk-tl">
        {p.plan.map((r, i) => <Row key={i} r={r} />)}
      </ol>
    </section>
  )
}

/* ——— accordions ——— */
function Acc({ title, meta, children }) {
  return (
    <details className="pk-acc">
      <summary>
        <span className="pk-acc-h">{title}</span>
        <span className="pk-acc-n">{meta}</span>
        <span className="pk-acc-chev"><IcoChev /></span>
      </summary>
      <div className="pk-acc-body">{children}</div>
    </details>
  )
}

function Passes({ p }) {
  return (
    <Acc title="Passes" meta={passSummary(p.passes)}>
      <ul className="pk-passes">
        <li className="pk-pass pk-pass-ticket">
          <b>Ticket</b><em>bought</em><span>{p.ticket}</span>
        </li>
        {p.passes.map((x, i) => {
          const skip = /^not needed/i.test(x.n) || /\bskip\b/i.test(x.w)
          return (
            <li key={i} className={'pk-pass' + (skip ? ' skip' : '')}>
              <b>{x.n}</b><em>{x.p}</em><span>{x.w}</span>
            </li>
          )
        })}
      </ul>
    </Acc>
  )
}

function FoodItem({ s }) {
  if (/^AVOID:/i.test(s)) {
    return (
      <li className="pk-avoid"><b>Avoid</b><span>{s.replace(/^AVOID:\s*/i, '')}</span></li>
    )
  }
  const colon = s.indexOf(': ')
  const venue = colon > 0 && colon < 40 ? s.slice(0, colon) : null
  const rest = venue ? s.slice(colon + 2) : s
  const chips = rest.split(/\s·\s/).map(x => x.trim()).filter(Boolean)
  return (
    <li className="pk-fcard">
      {venue && <div className="pk-fvenue">{venue}</div>}
      <div className="pk-fchips">
        {chips.map((c, i) => <span key={i} className="pk-fchip">{c}</span>)}
      </div>
    </li>
  )
}

function Food({ p }) {
  const [who, setWho] = useState('her')
  const herPicks = p.food.her.filter(s => !/^AVOID:/i.test(s)).length
  return (
    <Acc title="Food" meta={`🌱 ${herPicks} for her · ${p.food.him.length} for him`}>
      <div className="pk-ftoggle" role="group" aria-label="Whose menu">
        <button type="button" className="her" aria-pressed={who === 'her'} onClick={() => setWho('her')}>🌱 Her</button>
        <button type="button" aria-pressed={who === 'him'} onClick={() => setWho('him')}>Him</button>
      </div>
      <ul className="pk-food">
        {p.food[who].map((s, i) => <FoodItem key={who + i} s={s} />)}
      </ul>
    </Acc>
  )
}

function Hacks({ p }) {
  return (
    <Acc title="Hacks" meta={`${p.hacks.length} things to know`}>
      <ol className="pk-hacks">
        {p.hacks.map((x, i) => <li key={i} className="pk-hack">{x}</li>)}
      </ol>
    </Acc>
  )
}

function Unverified({ text }) {
  const [open, setOpen] = useState(false)
  return (
    <button type="button" className="pk-unv" aria-expanded={open} onClick={() => setOpen(o => !o)}>
      <IcoWarn />
      <span className={'pk-unv-t' + (open ? '' : ' clamp')}><b>Unverified</b>{text}</span>
    </button>
  )
}

/* ——— one park ——— */
function Park({ p }) {
  return (
    <article className="pk-park" aria-label={p.name}>
      <header className="pk-head">
        <p className="pk-kick">Game plan · Day {p.day}</p>
        <h1 className="pk-h1">{p.name}</h1>
        <p className="pk-date">{p.date}</p>
      </header>
      <Glance p={p} />
      <First60 p={p} />
      <HourByHour p={p} />
      <div className="pk-sec pk-sec-more"><h2>More</h2><span>tap to open</span></div>
      <Passes p={p} />
      <Food p={p} />
      <Hacks p={p} />
      <Unverified text={p.unverified} />
    </article>
  )
}

function initialPark(parks) {
  const ids = parks.map(p => p.id)
  const q = (window.location.hash.split('?')[1] || '').match(/(?:^|&)p=([^&]+)/)
  if (q && ids.includes(q[1])) return q[1]
  const saved = lsGet(LS_PARK)
  return ids.includes(saved) ? saved : ids[0]
}

export default function Parks() {
  const parks = PARKS.parks
  const [id, setId] = useState(() => initialPark(parks))
  const park = parks.find(p => p.id === id) || parks[0]

  const pick = next => {
    if (next === id) return
    setId(next)
    lsSet(LS_PARK, next)
    if (window.scrollY > 40) window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })
  }

  return (
    <main className="pk">
      <Switcher parks={parks} current={park.id} onPick={pick} />
      <Park key={park.id} p={park} />
      <p className="pk-foot">researched 9 Dec 2026 · recheck the park app on the morning</p>
    </main>
  )
}
