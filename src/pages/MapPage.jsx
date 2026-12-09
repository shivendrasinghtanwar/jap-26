import React, { useEffect, useMemo, useRef, useState } from 'react'
import { V2 } from '../data/bundles.js'
import DayStrip from '../components/DayStrip.jsx'
import Timeline from '../components/Timeline.jsx'
import Overview from '../components/Overview.jsx'
import MapView, { groupStops } from '../components/MapView.jsx'

// Deep links: '#/map?d=13' — parsed once on mount.
function parseMapQuery() {
  const hash = window.location.hash || ''
  const qi = hash.indexOf('?')
  if (qi === -1) return {}
  const params = new URLSearchParams(hash.slice(qi + 1))
  return { d: params.get('d') }
}

export default function MapPage() {
  const bundle = V2
  // 0 = route overview, 1..dayCount = a day
  const [day, setDay] = useState(() => {
    const { d } = parseMapQuery()
    const n = parseInt(d, 10)
    return Number.isInteger(n) && n >= 1 && n <= bundle.dayCount ? n : 0
  })

  // deep links keep working after mount ('#/map?d=13' from anywhere)
  useEffect(() => {
    const f = () => {
      const { d } = parseMapQuery()
      const n = parseInt(d, 10)
      if (Number.isInteger(n) && n >= 1 && n <= bundle.dayCount) setDay(n)
    }
    f()
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [bundle.dayCount])

  const stopsByDay = useMemo(() => {
    const m = new Map()
    for (const s of bundle.locations.stops) {
      if (!m.has(s.day)) m.set(s.day, [])
      m.get(s.day).push(s)
    }
    for (const arr of m.values()) arr.sort((a, b) => a.seq - b.seq)
    return m
  }, [bundle])

  const meta = day === 0 ? null : bundle.days[day - 1]
  const color = meta ? bundle.cityColors[meta.city] : '#1b1b1f'

  // marker focus: {kind, idx, t} — t makes re-clicks of the same row re-trigger the map
  const [focus, setFocus] = useState(null)
  const dayStops = day === 0 ? [] : stopsByDay.get(day) || []
  // same grouping as the map markers, so timeline numbers match 1:1
  const seqToMarker = useMemo(() => {
    const m = {}
    groupStops(dayStops).forEach((g, i) => g.items.forEach(s => { m[s.seq] = i }))
    return m
  }, [dayStops])
  // boarding stations ("via") get sub-numbered blue markers: leaving stop 1
  // you board at "1a", then arrive at stop 2
  const dayVias = useMemo(() => {
    const list = []
    const used = {}
    dayStops.forEach((s, i) => {
      if (!s.via) return
      const prev = dayStops[i - 1]
      const base = (prev ? seqToMarker[prev.seq] : seqToMarker[s.seq]) ?? 0
      used[base] = (used[base] || 0) + 1
      const label = (base + 1) + String.fromCharCode(96 + used[base]) // 1a, 1b…
      list.push({ ...s.via, seq: s.seq, label })
    })
    return list
  }, [dayStops, seqToMarker])
  const seqToVia = useMemo(() => {
    const m = {}
    dayVias.forEach((v, i) => { m[v.seq] = { idx: i, label: v.label } })
    return m
  }, [dayVias])
  const focusMarker = (idx) => setFocus({ kind: 'stop', idx, t: Date.now() })
  const focusVia = (idx) => setFocus({ kind: 'via', idx, t: Date.now() })

  // mobile: draggable map height ("Pokedex" grip between map and timeline)
  const mainRef = useRef(null)
  const [mapH, setMapH] = useState(() => {
    try {
      const v = parseInt(localStorage.getItem('jap26.maph') || '', 10)
      return Number.isFinite(v) && v >= 120 && v <= 900 ? v : null
    } catch { return null }
  })
  // mobile: hide the map entirely and give the whole screen to the day's timeline
  const [mapOff, setMapOff] = useState(() => {
    try { return localStorage.getItem('jap26.mapoff') === '1' } catch { return false }
  })
  const toggleMap = () => {
    setMapOff(v => {
      const n = !v
      try { localStorage.setItem('jap26.mapoff', n ? '1' : '0') } catch { /* private mode */ }
      setTimeout(() => window.dispatchEvent(new Event('resize')), 60) // Leaflet re-measures when shown again
      return n
    })
  }
  const onGrip = (e) => {
    e.preventDefault()
    const main = mainRef.current
    if (!main) return
    const top = main.getBoundingClientRect().top
    let last = null
    const move = (ev) => {
      const y = ev.clientY ?? (ev.touches && ev.touches[0].clientY)
      if (y == null) return
      const h = Math.min(Math.max(y - top - 12, 120), window.innerHeight - top - 160)
      last = h
      setMapH(h)
      window.dispatchEvent(new Event('resize')) // Leaflet re-measures its box
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      if (last != null) { try { localStorage.setItem('jap26.maph', String(Math.round(last))) } catch { /* private mode */ } }
      window.dispatchEvent(new Event('resize'))
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }

  return (
    <>
      <div className="strip-row" style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <DayStrip
            days={bundle.days}
            selected={day}
            onSelect={setDay}
            flags={bundle.flags}
            cityColors={bundle.cityColors}
          />
        </div>
      </div>
      <main className={'main' + (mapOff ? ' map-off' : '')} ref={mainRef} style={mapH ? { '--maph': mapH + 'px' } : undefined}>
        <section className="pane-left" key={day}>
          {day === 0 ? (
            <Overview
              days={bundle.days}
              stopsByDay={stopsByDay}
              flags={bundle.flags}
              cities={bundle.locations.cities}
              ratings={bundle.ratings}
              cityColors={bundle.cityColors}
              onSelect={setDay}
            />
          ) : (
            <Timeline
              meta={meta}
              stops={stopsByDay.get(day) || []}
              flags={bundle.flags[day] || []}
              color={color}
              rating={bundle.ratings[day]}
              dayCount={bundle.dayCount}
              seqToMarker={seqToMarker}
              seqToVia={seqToVia}
              focusIdx={focus?.kind === 'stop' ? focus.idx : null}
              onFocusStop={focusMarker}
              onFocusVia={focusVia}
              onPrev={() => setDay(d => Math.max(1, d - 1))}
              onNext={() => setDay(d => Math.min(bundle.dayCount, d + 1))}
            />
          )}
        </section>
        <div className="map-drag" role="separator" aria-label="Drag to resize the map" onPointerDown={mapOff ? undefined : onGrip}>
          <span />
          <button
            type="button"
            className="map-toggle"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); toggleMap() }}
            aria-pressed={mapOff}
          >
            {mapOff ? '▲ Show map' : 'Hide map ▼'}
          </button>
        </div>
        <section className="pane-map">
          <MapView
            day={day}
            vias={dayVias}
            stops={day === 0 ? bundle.locations.stops : stopsByDay.get(day) || []}
            cities={bundle.locations.cities}
            color={color}
            days={bundle.days}
            cityColors={bundle.cityColors}
            focus={focus}
            onMarkerClick={focusMarker}
          />
        </section>
      </main>
    </>
  )
}
