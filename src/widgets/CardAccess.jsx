import { NST } from '../data/content.js'
import useRunner from './useRunner.js'

export default function CardAccess() {
  const { step, running, run, pick } = useRunner(NST.length - 1, 1700, 0)
  const s = NST[step]
  return (
    <>
      <div className="nfcm-vis" style={{ '--sc': s.c, '--cx': s.x }}>
        <div className="rd" aria-hidden="true">
          <svg viewBox="0 0 16 24"><path d="M3 9.5a4 4 0 0 1 0 5M7 6.5a8.5 8.5 0 0 1 0 11M11 3.5a13 13 0 0 1 0 17" /></svg>
        </div>
        <div className="sig" aria-hidden="true">
          {[0, 1, 2, 3].map((k) => <i key={k} className={k < s.lv ? 'on' : ''} />)}
        </div>
        <div className="tg2" id="tg2" aria-hidden="true" style={{ '--co': s.o }} />
        <div className="acc">{s.acc}</div>
      </div>
      <ul className="states" role="tablist" aria-label="Card access states">
        {NST.map((n, i) => (
          <li role="presentation" key={n.n}>
            <button type="button" className="state" role="tab" aria-selected={i === step} onClick={() => pick(i)}>
              <span>{i + 1}. {n.n}</span><i>{n.sub}</i>
            </button>
          </li>
        ))}
      </ul>
      <div className="state-desc" aria-live="polite"><b>{step + 1}. {s.n}</b>{s.d}</div>
      <div className="em-ctl">
        <button className="btn btn-dark" type="button" disabled={running} onClick={run}>Walk through an access session</button>
      </div>
    </>
  )
}
