import { SEC } from '../data/content.js'

export default function SecurityGrid() {
  return (
    <div className="sec-grid persp" id="secGrid">
      {SEC.map(([title, text, icon], i) => (
        <div key={title} className="sp card-lt spot tilt3d" data-reveal="" data-shine="" style={{ '--d': (i % 4) * 90 + (i > 3 ? 120 : 0) }}>
          {/* icon paths are fixed strings from content.js */}
          <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon }} />
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  )
}
