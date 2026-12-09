import React from 'react'
import './parks.css'
import PARKS from '../data/v2/parks.json'

function Row({ r }) {
  return (
    <tr className={r.opt ? 'pk-opt' : undefined}>
      <td className="pk-t">{r.t}</td>
      <td>{r.a}</td>
    </tr>
  )
}

function Park({ p }) {
  return (
    <section className="pk-park" id={p.id} aria-label={p.name}>
      <header className="pk-head">
        <p className="pk-kick">Day {p.day} · {p.date}</p>
        <h2>{p.name}</h2>
        <dl className="pk-facts">
          <div><dt>Ticket</dt><dd>{p.ticket}</dd></div>
          <div><dt>Crowd</dt><dd>{p.crowd}</dd></div>
          <div><dt>Hours</dt><dd>{p.hours}</dd></div>
          <div><dt>Arrive</dt><dd>{p.arrive}</dd></div>
          <div><dt>Spend</dt><dd>{p.budget}</dd></div>
        </dl>
      </header>

      <div className="pk-first">
        <p className="pk-first-h">FIRST 60 MINUTES — the part that decides the day</p>
        <ol>
          {p.first60.map((r, i) => (
            <li key={i}><b>{r.t}</b><span>{r.a}</span></li>
          ))}
        </ol>
      </div>

      <h3>Hour by hour</h3>
      <table className="pk-table">
        <tbody>
          {p.plan.map((r, i) => <Row key={i} r={r} />)}
        </tbody>
      </table>
      <p className="pk-legend">🎲 = optional, skip freely</p>

      <h3>Passes</h3>
      <ul className="pk-passes">
        {p.passes.map((x, i) => (
          <li key={i}><b>{x.n}</b><em>{x.p}</em><span>{x.w}</span></li>
        ))}
      </ul>

      <h3>Food</h3>
      <div className="pk-food">
        <div>
          <p className="pk-food-h">🌱 Her</p>
          <ul>{p.food.her.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </div>
        <div>
          <p className="pk-food-h">Him</p>
          <ul>{p.food.him.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </div>
      </div>

      <h3>Hacks</h3>
      <ul className="pk-hacks">
        {p.hacks.map((x, i) => <li key={i}>{x}</li>)}
      </ul>

      <p className="pk-unv"><b>Unverified:</b> {p.unverified}</p>
    </section>
  )
}

export default function Parks() {
  return (
    <main className="pk">
      <p className="pk-kick">GAME PLANS</p>
      <h1 className="pk-h1">Parks.</h1>
      <p className="pk-sub">
        Two of the busiest parks on earth, on holiday-week days. The first hour is scripted; the rest is a route, not a rule.
      </p>
      <nav className="pk-jump" aria-label="Jump to park">
        {PARKS.parks.map(p => <a key={p.id} href={'#/parks?p=' + p.id} onClick={(e) => { e.preventDefault(); document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>{p.name} · Day {p.day}</a>)}
      </nav>
      {PARKS.parks.map(p => <Park key={p.id} p={p} />)}
      <p className="pk-foot">researched 9 Dec 2026 · TDR Explorer · Castel · Disney Tourist Blog · Happyell · official pages · recheck the apps on the morning</p>
    </main>
  )
}
