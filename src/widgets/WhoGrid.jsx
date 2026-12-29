import { WHO } from '../data/content.js'

export default function WhoGrid() {
  return (
    <div className="who-grid persp" id="whoGrid">
      {WHO.map(([title, color, points, icon], i) => (
        <div key={title} className="wc card-lt spot tilt3d" data-reveal="" data-shine="" style={{ '--wcol': color, '--d': i * 100 }}>
          <div className="wi"><svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon }} /></div>
          <h3>{title}</h3>
          <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      ))}
    </div>
  )
}
