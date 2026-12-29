import { useState } from 'react'
import { MODS, ST } from '../data/content.js'

const point = (i) => {
  const a = ((-90 + (i * 360) / MODS.length) * Math.PI) / 180
  return [(50 + 39 * Math.cos(a)).toFixed(2), (50 + 40 * Math.sin(a)).toFixed(2)]
}

export default function Hub() {
  const [sel, setSel] = useState(0)
  const m = MODS[sel]

  const tilt = (e) => {
    if (e.pointerType === 'touch' || window.innerWidth <= 900) return
    const r = e.currentTarget.getBoundingClientRect()
    const el = e.currentTarget.firstElementChild
    el.style.setProperty('--hx', ((0.5 - (e.clientY - r.top) / r.height) * 7).toFixed(2) + 'deg')
    el.style.setProperty('--hy', (((e.clientX - r.left) / r.width - 0.5) * 9).toFixed(2) + 'deg')
  }
  const flat = (e) => {
    const el = e.currentTarget.firstElementChild
    el.style.setProperty('--hx', '0deg')
    el.style.setProperty('--hy', '0deg')
  }

  return (
    <>
      <div className="hub" id="hub" onPointerMove={tilt} onPointerLeave={flat}>
        <div className="hub-in" id="hubIn">
          <svg className="hub-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {MODS.map((mod, i) => {
              const [x, y] = point(i)
              return <line key={mod.n} x1="50" y1="50" x2={x} y2={y} className={i === sel ? 'on' : ''} />
            })}
          </svg>
          <div className="hub-core">
            <div>
              <span className="logo" role="img" aria-label="Med Guardian" />
              <b>Health ID</b>
              <small>One identity. Consent first.</small>
            </div>
          </div>
          <ul className="hub-nodes" aria-label="Ecosystem modules">
            {MODS.map((mod, i) => {
              const [x, y] = point(i)
              return (
                <li key={mod.n} style={{ '--x': x + '%', '--y': y + '%', '--d': i * 60 }} data-reveal="">
                  <button type="button" className="node spot" aria-pressed={i === sel} onClick={() => setSel(i)}>
                    <span className="nn">{mod.n}</span>
                    <span className={'status ' + ST[mod.s][0]}>{ST[mod.s][1]}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className="hub-detail card-lt" aria-live="polite">
        <div>
          <span className={'status ' + ST[m.s][0]}>{ST[m.s][1]}</span>
          <h3>{m.n}</h3>
          <p>{m.d}</p>
        </div>
        <div className="ix" aria-hidden="true">{String(sel + 1).padStart(2, '0')}</div>
      </div>
    </>
  )
}
