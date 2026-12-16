import React from 'react'
import { AlertIcon } from './icons.jsx'
import { scoreColor } from './Timeline.jsx'

function compactYen(n) {
  return Math.round(n / 1000)
}

export default function Overview({ days, stopsByDay, flags, cities, ratings, cityColors, onSelect }) {
  const totalStops = [...stopsByDay.values()].reduce((n, a) => n + a.length, 0)
  const todoCount = Object.values(flags).flat().filter(f => f.todo).length

  return (
    <div className="ov">
      <div className="ov-intro">
        <h2>The Route</h2>
        <p>
          {days.length} days · {cities.length} cities · {totalStops} planned stops ·{' '}
          18 Dec 2026 → 4 Jan 2027, New Year in Tokyo. Flights, hotels, parks and trains are booked —{' '}
          <strong>{todoCount} things still to book</strong>; the ⚠ days below say which.
        </p>
        <p className="ov-hint">
          Flights are ticketed (Cathay via Hong Kong, Narita both ways) — every date below is fixed.
          Every stop carries its own “getting there” line: station, line, direction, fare.
        </p>
      </div>
      <ol className="ov-list">
        {days.map(d => {
          const c = cityColors[d.city]
          const dayFlags = flags[d.day] || []
          const hasTodo = dayFlags.some(f => f.todo)
          const stops = stopsByDay.get(d.day) || []
          const first = stops[0]?.time
          const last = stops[stops.length - 1]?.time
          const r = ratings[d.day]
          return (
            <li key={d.day}>
              <button className="ov-card" style={{ '--c': c }} onClick={() => onSelect(d.day)}>
                <span className="ov-daynum">{String(d.day).padStart(2, '0')}</span>
                <span className="ov-body">
                  <span className="ov-title">
                    {d.title}
                    {hasTodo && <i className="ov-alert" title="Something on this day is still to book"><AlertIcon /></i>}
                  </span>
                  <span className="ov-meta">
                    {d.date ? d.date + ' · ' : ''}
                    {d.route ? d.route + ' · ' : ''}
                    {d.wake && d.wake !== '—' ? '⏰ ' + d.wake + ' · ' : ''}
                    {first}–{last} · {stops.length} stops
                  </span>
                </span>
                {r && (
                  <span className="ov-meters">
                    <span className="ov-score" style={{ background: scoreColor(r.score) }}>
                      {r.score}/10
                    </span>
                    <span className="ov-cost">
                      ¥{compactYen(r.cost[0])}–{compactYen(r.cost[1])}k
                    </span>
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
