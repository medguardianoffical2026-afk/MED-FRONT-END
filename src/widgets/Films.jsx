import { useEffect, useRef, useState } from 'react'

const FILMS = [
  { name: 'film', side: 'from-l', label: 'Med Guardian film' },
  { name: 'second', side: 'from-r', label: 'Med Guardian connected care film' },
]

// both films slide in first, then play with sound, one at a time
export default function Films() {
  const box = useRef(null)
  const videos = useRef([])
  const [arrived, setArrived] = useState(false)
  const [needTap, setNeedTap] = useState(null)

  useEffect(() => {
    const state = videos.current.map(() => ({ seen: 0, ready: false, done: false }))
    let cur = null
    let blocked = false
    let timer

    const play = (i) => {
      cur = i
      const v = videos.current[i]
      v.muted = false
      setNeedTap(null)
      v.play().catch(() => {
        blocked = true
        v.muted = true
        setNeedTap(i)
        v.play().catch(() => {})
      })
    }
    const pick = () => {
      if (cur !== null && state[cur].seen >= 0.6 && !state[cur].done) return
      if (cur !== null) { videos.current[cur].pause(); cur = null }
      const n = state.findIndex((s) => s.ready && s.seen >= 0.6 && !s.done)
      if (n >= 0) play(n)
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const i = videos.current.indexOf(e.target)
        state[i].seen = e.intersectionRatio
        if (e.intersectionRatio === 0) state[i].done = false
      })
      pick()
    }, { threshold: [0, 0.6] })
    const enter = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      enter.disconnect()
      setArrived(true)
      timer = setTimeout(() => videos.current.forEach((v, i) => { state[i].ready = true; io.observe(v) }), 1300)
    }, { threshold: 0.15 })
    enter.observe(box.current)

    const offs = videos.current.map((v, i) => {
      const ended = () => { state[i].done = true; cur = null; pick() }
      const playing = () => { cur = i; videos.current.forEach((x) => x !== v && x.pause()) }
      v.addEventListener('ended', ended)
      v.addEventListener('play', playing)
      return () => { v.removeEventListener('ended', ended); v.removeEventListener('play', playing) }
    })
    // phones allow sound only after the first tap
    const firstTap = (e) => {
      if (!blocked || cur === null || e.target.closest('.duo-v')) return
      blocked = false
      videos.current[cur].muted = false
      setNeedTap(null)
    }
    document.addEventListener('click', firstTap)

    return () => {
      clearTimeout(timer)
      io.disconnect()
      enter.disconnect()
      offs.forEach((off) => off())
      document.removeEventListener('click', firstTap)
    }
  }, [])

  const sound = (i) => {
    const v = videos.current[i]
    v.muted = false
    setNeedTap(null)
    v.play()
  }

  return (
    <div id="filmVFrame" className="mg-duo" ref={box}>
      {FILMS.map((f, i) => (
        <div key={f.name} className={`mgv duo-v ${f.side}${arrived ? ' arrived' : ''}`}>
          <video ref={(el) => { videos.current[i] = el }} controls playsInline preload="auto" aria-label={f.label} poster={`videos/${f.name}.jpg`} src={`videos/${f.name}.mp4`} />
          {needTap === i && <button type="button" onClick={() => sound(i)}>🔊 Tap for sound</button>}
        </div>
      ))}
    </div>
  )
}
