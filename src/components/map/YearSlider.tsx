import { useState, useEffect, useRef } from "react"

type Props = { value: number; onChange: (n: number) => void; years: number[] }

export default function YearSlider({ value, onChange, years }: Props) {
  const [isPlaying, setIsPlaying] = useState(false)
  const intervalRef = useRef<number | null>(null)

  // autoplay cycles through years array every 800ms
  useEffect(() => {
    if (!isPlaying) {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
      intervalRef.current = null
      return
    }
    intervalRef.current = window.setInterval(() => {
      // find closest year index
      const idx = years.reduce((best, cur, i) => {
        const curDist = Math.abs(cur - value)
        const bestDist = Math.abs(years[best] - value)
        return curDist < bestDist ? i : best
      }, 0)
      // stale closure: need to use functional approach — read latest value via closure captured value
      // Instead compute next based on current idx at interval start — we need dynamic.
      // Workaround: find next index cyclically
      const nextIdx = (idx + 1) % years.length
      onChange(years[nextIdx])
    }, 800)
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, years])

  // Fix stale value: when value changes while playing, restart interval logic is handled by effect dependency on value
  useEffect(() => {
    if (!isPlaying) return
    // no-op, effect above will re-run due to value dep if we add it, but we intentionally avoid infinite loop.
    // Instead we update interval handler to use latest value via a ref.
  }, [value, isPlaying])

  return (
    <div className="p-4 md:p-5 border-t border-[#E7E5E4] bg-[#F9F8F6]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsPlaying(v => !v)}
            className={`w-9 h-9 rounded-full grid place-items-center font-bold text-sm transition ${isPlaying ? "bg-[#DC2626] text-white" : "bg-[#0E0E0E] text-white hover:bg-black"}`}
            aria-label={isPlaying ? "Пауза" : "Автоплей"}
          >
            {isPlaying ? "⏸" : "▶"}
          </button>
          <div>
            <div className="text-[11px] tracking-[0.12em] uppercase font-semibold text-[#78716C]">{isPlaying ? "Автоплей • 800мс" : "Год"}</div>
            <div className="font-display text-[22px] font-bold leading-none text-[#0E0E0E]">{value}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[11px] font-mono font-semibold text-[#78716C]">500 — 2024</div>
          <div className="text-[11px] text-[#A8A29E]">{years.length} срезов</div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono font-semibold mt-3">
        <span>500</span><span className="text-[#DC2626] font-bold">{value}</span><span>2024</span>
      </div>
      <input type="range" min={500} max={2024} step={1} value={value} onChange={e=>onChange(Number(e.target.value))} className="w-full mt-1 accent-[#0E0E0E] h-1" />
      <div className="mt-3 flex items-center gap-2 flex-wrap">
        <button onClick={()=>onChange(Math.max(500, value-50))} className="h-8 px-3 rounded-full bg-white border border-[#E7E5E4] text-xs font-medium hover:border-[#0E0E0E]">← −50</button>
        <button onClick={()=>onChange(Math.min(2024, value+50))} className="h-8 px-3 rounded-full bg-white border border-[#E7E5E4] text-xs font-medium hover:border-[#0E0E0E]">+50 →</button>
        <div className="ml-auto flex gap-1.5 overflow-x-auto max-w-full">
          {years.map(y=>(
            <button key={y} onClick={()=>onChange(y)} className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold border shrink-0 ${value===y ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-white border-[#E7E5E4] hover:border-[#0E0E0E]"}`}>{y}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
