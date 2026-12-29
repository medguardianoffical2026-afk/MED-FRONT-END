import { useEffect, useRef, useState } from 'react'

export default function BookingVideo() {
  const ref = useRef(null)
  const [needTap, setNeedTap] = useState(false)

  useEffect(() => {
    const v = ref.current
    let tried = false
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || e.intersectionRatio < 0.5) return v.pause()
      if (v.ended) return
      if (!tried) { tried = true; v.muted = false }
      v.play().catch(() => {
        v.muted = true
        setNeedTap(true)
        v.play().catch(() => {})
      })
    }, { threshold: [0, 0.5] })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <div className="mgv">
      <video ref={ref} controls playsInline preload="metadata" aria-label="Book your card video" poster="videos/card.jpg" src="videos/card.mp4" onVolumeChange={(e) => !e.target.muted && setNeedTap(false)} />
      {needTap && <button type="button" onClick={() => { ref.current.muted = false; ref.current.play(); setNeedTap(false) }}>🔊 Tap for sound</button>}
    </div>
  )
}
