import { FIELD } from '../data/content.js'

export default function FieldGrid() {
  return (
    <div className="field persp" id="fieldGrid">
      {FIELD.map(([title, text], i) => (
        <div key={title} className="ftile glass spot tilt3d" data-reveal="" data-shine="" style={{ '--d': i * 110 }}>
          <div className="fn" aria-hidden="true">{String(i + 1).padStart(2, '0')}</div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  )
}
