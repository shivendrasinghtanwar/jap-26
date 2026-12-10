import React from 'react'
import { TypeIcon, AlertIcon, InfoIcon, PinIcon } from './icons.jsx'
import EATS from '../data/v2/eats.json'

// Long notes become bullet points. Split order: numbered steps "1) … 2) …",
// then any sentence that starts with a SHOUTED phrase ("RUNNING LATE", "NOT BOOKED"),
// then plain sentences when the note is still long. Short notes stay one line.
const NUM_RE = /(?:^|[.:;!?—]\s+|\s\()([1-9])\)\s+/g
const SHOUT_RE = /(?<=[.!?)])\s+(?=[A-Z][A-Z'-]+(?:\s[A-Z][A-Z'-]+)+)/
const SENT_RE = /(?<=[.!?])\s+(?=[A-Z0-9🌱📱🎲'"(])/
const clean = (x) => x.replace(/^[\s,;:—-]+|[\s,;:—-]+$/g, '')
export function noteItems(text) {
  if (!text) return []
  const t = text.trim()
  const marks = [...t.matchAll(NUM_RE)]
  if (marks.length >= 2) {
    const out = []
    const lead = clean(t.slice(0, marks[0].index))
    if (lead) out.push(lead)
    marks.forEach((m, i) => {
      const start = m.index + m[0].length
      const end = i + 1 < marks.length ? marks[i + 1].index : t.length
      const parts = t.slice(start, end).split(SHOUT_RE).map(clean).filter(Boolean)
      out.push({ n: m[1], text: parts[0] || '' })
      parts.slice(1).forEach((x) => out.push(x))
    })
    return out
  }
  if (t.length < 220) return [t]
  const items = t.split(SHOUT_RE).flatMap((p) => (p.length > 220 ? p.split(SENT_RE) : [p])).map(clean).filter(Boolean)
  return items.length > 1 ? items : [t]
}

function Note({ text }) {
  const items = noteItems(text)
  if (items.length === 1 && typeof items[0] === 'string') return <p className="tl-note">{items[0]}</p>
  return (
    <ul className="tl-note tl-note-list">
      {items.map((it, i) =>
        typeof it === 'string'
          ? <li key={i}>{it}</li>
          : <li key={i} className="tl-note-step"><b>{it.n}</b>{it.text}</li>
      )}
    </ul>
  )
}

// "HH:MM" → sortable minutes; hours < 4 are past-midnight (D14 NYE) → +24 h
function tmin(t) {
  const [h, m] = (t || '0:0').split(':').map(Number)
  return (h < 4 ? h + 24 : h) * 60 + m
}

// Red eat/coffee cards for this day, grouped by which stop they render AFTER:
// an eat lands after the last stop whose time <= its own.
function eatsAfterStop(day, stops) {
  const eats = (EATS[String(day)] || []).slice().sort((a, b) => tmin(a.time) - tmin(b.time))
  const byIdx = {}
  for (const e of eats) {
    let idx = -1
    for (let i = 0; i < stops.length; i++) if (tmin(stops[i].time) <= tmin(e.time)) idx = i
    ;(byIdx[idx] = byIdx[idx] || []).push(e)
  }
  return byIdx
}

function EatCard({ e }) {
  const coffee = e.kind === 'coffee'
  return (
    <li className={'tl-row tl-row-eat' + (coffee ? ' tl-row-coffee' : '')}>
      <span className="tl-time">{e.time}</span>
      <span className="tl-dot tl-dot-eat" aria-hidden="true" />
      <div className="tl-card tl-card-eat">
        <div className="tl-card-top">
          <span className="tl-eat-chip">{coffee ? '☕ ' : '🍽 '}{e.label}</span>
          <span className="tl-title">{e.title}</span>
          <a
            className="tl-pin"
            href={gmapsUrl(e.place)}
            target="_blank"
            rel="noopener"
            aria-label="Open in Google Maps"
            onClick={(ev) => ev.stopPropagation()}
          >
            <PinIcon />
          </a>
        </div>
        <p className="tl-eat-text">{e.text}</p>
      </div>
    </li>
  )
}

// Prefer a place-name search when the stop has a distinctive place; fall back to coords.
export function gmapsUrl(place, lat, lng) {
  const usable = place && !/tbd|placeholder/i.test(place)
  const query = usable ? encodeURIComponent(place + ' Japan') : `${lat},${lng}`
  return `https://www.google.com/maps/search/?api=1&query=${query}`
}
import './daymeters.css'

export function scoreColor(score) {
  if (score >= 8) return '#3f7d63'
  if (score >= 6) return '#c97a1f'
  return 'var(--shu)'
}

function RatingDial({ score }) {
  const size = 44
  const r = 18
  const c = 2 * Math.PI * r
  const frac = Math.max(0, Math.min(score / 10, 1))
  const color = scoreColor(score)
  return (
    <svg
      className="dm-dial"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`Day rating ${score} out of 10`}
    >
      <circle className="dm-dial-track" cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="4" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={`${c * frac} ${c}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x="50%"
        y="50%"
        dominantBaseline="central"
        textAnchor="middle"
        fill={color}
        fontSize="13"
        fontWeight="700"
        fontFamily="var(--sans)"
      >
        {score}
      </text>
    </svg>
  )
}

function DayMeters({ rating }) {
  const r = rating
  if (!r) return null
  const color = scoreColor(r.score)
  return (
    <div className="dm-grid">
      <div className="dm-card">
        <span className="dm-label">Day rating</span>
        <div className="dm-rate-top">
          <RatingDial score={r.score} />
          <div className="dm-rate-body">
            <div className="dm-score">{r.score}<small>/10</small></div>
            <strong className="dm-word" style={{ color }}>{r.word}</strong>
          </div>
        </div>
        <p className="dm-note">{r.note}</p>
      </div>
      <div className="dm-card">
        <span className="dm-label">Est. self-paid · 2 adults</span>
        <div className="dm-cost">
          ¥{r.cost[0].toLocaleString('en-US')}–{r.cost[1].toLocaleString('en-US')}
        </div>
        <p className="dm-costnote">{r.costNote}</p>
      </div>
    </div>
  )
}

export default function Timeline({ meta, stops, flags, color, rating, dayCount, seqToMarker = {}, seqToVia = {}, focusIdx = null, onFocusStop, onFocusVia, onPrev, onNext }) {
  const listRef = React.useRef(null)
  const eatsByIdx = React.useMemo(() => eatsAfterStop(meta.day, stops), [meta.day, stops])

  // when a map marker is clicked, bring its first timeline row into view
  React.useEffect(() => {
    if (focusIdx == null || !listRef.current) return
    const row = listRef.current.querySelector(`[data-mkr="${focusIdx}"]`)
    row?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [focusIdx])

  return (
    <div className="tl">
      <div className="tl-head" style={{ '--c': color }}>
        <div className="tl-head-top">
          <span className="tl-daynum">Day {meta.day}</span>
          {meta.date && <span className="tl-date">{meta.date} ·</span>}
          <span className="tl-city">{meta.route || cityName(meta.city)}</span>
          <span className="tl-nav">
            <button onClick={onPrev} disabled={meta.day === 1} aria-label="Previous day">←</button>
            <button onClick={onNext} disabled={meta.day === dayCount} aria-label="Next day">→</button>
          </span>
        </div>
        <h2>{meta.title}</h2>
      </div>

      <DayMeters rating={rating} />

      {flags.length > 0 && (() => {
        const nAlert = flags.filter(f => f.level === 'alert').length
        return (
          <details className={'flagbox' + (nAlert ? ' flagbox-alert' : '')}>
            <summary className="flagbox-h">
              <span className="flag-icn"><AlertIcon /></span>
              HEADS-UP
              <span className="flagbox-n">
                {nAlert ? `${nAlert} alert${nAlert > 1 ? 's' : ''} · ` : ''}{flags.length} point{flags.length > 1 ? 's' : ''} — tap
              </span>
            </summary>
            <ul>
              {flags.map((f, i) => (
                <li key={i} className={f.level === 'alert' ? 'fb-alert' : undefined}>{f.text}</li>
              ))}
            </ul>
          </details>
        )
      })()}

      <ol className="tl-list" style={{ '--c': color }} ref={listRef}>
        {(eatsByIdx[-1] || []).map((e, i) => <EatCard key={'e-pre-' + i} e={e} />)}
        {stops.map((s, si) => {
          const mkr = seqToMarker[s.seq]
          const prev = stops[si - 1]
          const leg = s.transit ? legMode(s.transit) : null
          return (
          <React.Fragment key={s.seq}>
          {s.transit && (
            <li
              className="tl-row tl-row-transit"
              aria-label="Getting there"
              onClick={() => seqToVia[s.seq] && onFocusVia && onFocusVia(seqToVia[s.seq].idx)}
              title={seqToVia[s.seq] ? 'Show the boarding point on the map' : undefined}
            >
              <span className="tl-time" aria-hidden="true" />
              {seqToVia[s.seq]
                ? <span className="tl-num tl-num-via" aria-label={`boarding point ${seqToVia[s.seq].label}`}>{seqToVia[s.seq].label}</span>
                : <span className="tl-dot tl-dot-transit" aria-hidden="true" />}
              <div className="tl-card tl-card-transit">
                {(() => {
                  const steps = transitSteps(s.transit)
                  return steps ? (
                    <>
                      <p className="tl-transit-body">
                        <span className="tl-transit-icn" aria-hidden="true">🚇</span>
                        <span><b>Getting there</b></span>
                      </p>
                      <ul className="tl-transit-steps">
                        {steps.map((st, i) => <li key={i}>{st}</li>)}
                      </ul>
                    </>
                  ) : (
                    <p className="tl-transit-body">
                      <span className="tl-transit-icn" aria-hidden="true">🚇</span>
                      <span><b>Getting there</b> — {s.transit}</span>
                    </p>
                  )
                })()}
                {prev && (
                  <a
                    className="tl-transit-route"
                    href={`https://www.google.com/maps/dir/?api=1&origin=${prev.lat},${prev.lng}&destination=${s.lat},${s.lng}&travelmode=${leg.gmode}`}
                    target="_blank"
                    rel="noopener"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {leg.icon} {leg.label} · open route in Google Maps ↗
                  </a>
                )}
              </div>
            </li>
          )}
          <li
            className={'tl-row' + (mkr != null && mkr === focusIdx ? ' on' : '')}
            data-mkr={mkr}
            onClick={() => mkr != null && onFocusStop && onFocusStop(mkr)}
            title={mkr != null ? `Show marker ${mkr + 1} on the map` : undefined}
          >
            <span className="tl-time">{s.time}</span>
            {mkr != null
              ? <span className="tl-num" aria-label={`map marker ${mkr + 1}`}>{mkr + 1}</span>
              : <span className={'tl-dot tl-dot-' + s.type} aria-hidden="true" />}
            <div className="tl-card">
              <div className="tl-card-top">
                <span className="tl-icn"><TypeIcon type={s.type} /></span>
                <span className="tl-title">{s.title}</span>
                <a
                  className="tl-pin"
                  href={gmapsUrl(s.place, s.lat, s.lng)}
                  target="_blank"
                  rel="noopener"
                  aria-label="Open in Google Maps"
                  onClick={(e) => e.stopPropagation()}
                >
                  <PinIcon />
                </a>
              </div>
              {s.blurb && <p className="tl-blurb">{s.blurb}</p>}
              {s.place && s.place !== s.title && <p className="tl-place">{s.place}</p>}
              {s.notes && <Note text={s.notes} />}
            </div>
          </li>
          {(eatsByIdx[si] || []).map((e, i) => <EatCard key={'e-' + si + '-' + i} e={e} />)}
          </React.Fragment>
          )
        })}
      </ol>
    </div>
  )
}

// One transit card = one leg; detect its mode for the Google Maps deep link.
// Order matters: taxi/bus words win, then a card that STARTS as a walk is a walk
// (station names like "JR Asakusabashi" inside walk text must not read as train).
function legMode(text) {
  if (/taxi|cab|private car|pickup|hail|shuttle/i.test(text)) return { icon: '🚕', label: 'Taxi/car', gmode: 'driving' }
  if (/\bbus\b/i.test(text)) return { icon: '🚌', label: 'Bus', gmode: 'transit' }
  if (/^\s*(walk|\d{1,2}[-–]?\s?min|back |escalators|out of|loop back|the \w+ stop|ginza stn is|no transit|zero transit|in-station|elevator)/i.test(text)) {
    return { icon: '🚶', label: 'Walk', gmode: 'walking' }
  }
  if (/line|rapid|shinkansen|monorail|tram|excursion|yamanote|keihan|kintetsu|fujikyu|metro|subway|JR /i.test(text)) {
    return { icon: '🚃', label: 'Train', gmode: 'transit' }
  }
  return { icon: '🚶', label: 'Walk', gmode: 'walking' }
}

// Long transit prose → short readable steps: split on '; ' and, for still-long
// chunks, on sentence breaks. Short directions stay a single line.
function transitSteps(text) {
  if (!text || text.length < 90) return null
  let parts = text.split(/;\s+/)
  parts = parts.flatMap(p => p.length > 150 ? p.split(/\.\s+(?=[A-Z¥(])/) : [p])
  parts = parts.map(p => {
    p = p.trim().replace(/\.$/, '')
    return p.charAt(0).toUpperCase() + p.slice(1)
  }).filter(Boolean)
  return parts.length > 1 ? parts : null
}

function cityName(id) {
  return { tokyo: 'Tokyo', kawaguchiko: 'Kawaguchiko', toyama: 'Toyama', kanazawa: 'Kanazawa', kyoto: 'Kyoto', osaka: 'Osaka' }[id] || id
}
