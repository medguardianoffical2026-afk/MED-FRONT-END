import { ESTEPS } from '../data/content.js'
import useRunner from './useRunner.js'

export default function EmergencyLookup() {
  const { step, running, run, pick } = useRunner(ESTEPS.length, 1300, -1)
  return (
    <>
      <ol className="est">
        {ESTEPS.map(([title, text], i) => (
          <li key={title} className={(i === step ? 'on ' : '') + (step >= 0 && i < step ? 'done' : '')}>
            <button type="button" onClick={() => pick(i)}>
              <span className="en" aria-hidden="true">{i + 1}</span>
              <span><b>{title}</b><small>{text}</small></span>
            </button>
          </li>
        ))}
      </ol>
      <div className="em-ctl">
        <button className="btn btn-dark" type="button" disabled={running} onClick={run}>Run the lookup</button>
        <button className="btn btn-line" type="button" onClick={() => pick(-1)}>Reset</button>
      </div>
    </>
  )
}
