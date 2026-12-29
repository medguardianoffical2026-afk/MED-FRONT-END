import { useEffect, useRef, useState } from 'react'
import { STEPS } from '../data/content.js'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Pipeline() {
  const [cur, setCur] = useState(0)
  const [playing, setPlaying] = useState(false)
  const panel = useRef(null)
  const go = (i) => { setPlaying(false); setCur((i + STEPS.length) % STEPS.length) }

  useEffect(() => {
    if (reduced()) return
    let visible = false
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) setPlaying(true)
      if (!e.isIntersecting) setPlaying(false)
      visible = e.isIntersecting
    }, { threshold: 0.35 })
    io.observe(panel.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setCur((c) => (c + 1) % STEPS.length), 3600)
    return () => clearInterval(t)
  }, [playing])

  const onKey = (e) => {
    const next = { ArrowRight: cur + 1, ArrowDown: cur + 1, ArrowLeft: cur - 1, ArrowUp: cur - 1, Home: 0, End: STEPS.length - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    go(next)
  }

  return (
    <>
      <ol className="pipe-track" role="tablist" aria-label="How Med Guardian works" style={{ '--p': cur / (STEPS.length - 1) }} onKeyDown={onKey}>
        {STEPS.map(([title], i) => (
          <li role="presentation" key={title}>
            <button type="button" role="tab" className={'pstep' + (i < cur ? ' done' : '')} aria-selected={i === cur} onClick={() => go(i)}>
              <span className="dn">{String(i + 1).padStart(2, '0')}</span>
              <span>{title}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="pipe-panel glass" role="tabpanel" aria-live="polite" ref={panel}>
        <div className="big swap" key={'n' + cur} aria-hidden="true">{String(cur + 1).padStart(2, '0')}</div>
        <div className="swap" key={'t' + cur}>
          <h3>{STEPS[cur][0]}</h3>
          <p>{STEPS[cur][1]}</p>
        </div>
        <div className="pipe-ctl">
          <button className="btn btn-glass" type="button" onClick={() => go(cur - 1)}>← Back</button>
          <button className="btn btn-glass" type="button" aria-pressed={!playing} onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
          <button className="btn btn-primary" type="button" onClick={() => go(cur + 1)}>Next →</button>
        </div>
      </div>
    </>
  )
}
