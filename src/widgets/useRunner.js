import { useEffect, useState } from 'react'

// steps a number from 0 up to `end`, one tick every `ms`
export default function useRunner(end, ms, start) {
  const [step, setStep] = useState(start)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    if (step >= end) { setRunning(false); return }
    const t = setTimeout(() => setStep(step + 1), ms)
    return () => clearTimeout(t)
  }, [running, step, end, ms])

  const run = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setStep(end)
    setStep(0)
    setRunning(true)
  }
  const pick = (i) => { setRunning(false); setStep(i) }
  return { step, running, run, pick }
}
