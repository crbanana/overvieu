import { useState, useMemo } from "react"

// Try to import real data, fallback to 6 hardcoded if STATES file not yet created
let STATES: any[] = []
try {
  // @ts-ignore - optional import, may not exist yet
  const mod = await import("../data/states").catch(() => null) as any
  // fallback handled synchronously below
} catch {}

const FALLBACK_STATES = [
  { id: "france", name: "Франция", capital: "Париж", flag: "🇫🇷", region: "Запад", era: "middle", founded: "843 — Верден", summary: "От Франкского королевства к Пятой республике.", keyDates: ["843 Верден", "1789 Бастилия", "1958 V Республика"] },
  { id: "germany", name: "Германия", capital: "Берлин", flag: "🇩🇪", region: "Центр", era: "revolutions", founded: "962 — СРИ / 1871 — империя", summary: "От СРИ через раздробленность к объединению Бисмарка.", keyDates: ["962 Оттон I", "1871 Версаль", "1990 объединение"] },
  { id: "poland", name: "Польша", capital: "Варшава", flag: "🇵🇱", region: "Восток", era: "middle", founded: "966 — крещение", summary: "Между империями, три раздела и возрождение.", keyDates: ["966 крещение", "1795 разделы", "1989 Солидарность"] },
  { id: "italy", name: "Италия", capital: "Рим", flag: "🇮🇹", region: "Юг", era: "renaissance", founded: "1861 — Рисорджименто", summary: "Наследница Рима, собрана Гарибальди и Кавуром.", keyDates: ["476 падение Рима", "1861 объединение", "1946 республика"] },
  { id: "spain", name: "Испания", capital: "Мадрид", flag: "🇪🇸", region: "Юг", era: "middle", founded: "1492 — Реконкиста", summary: "Союз Кастилии и Арагона, империя и упадок.", keyDates: ["1492 Гранада", "1588 Армада", "1978 конституция"] },
  { id: "britain", name: "Великобритания", capital: "Лондон", flag: "🇬🇧", region: "Запад", era: "middle", founded: "1066 — Нормандия", summary: "От Вильгельма к парламентской монархии и Брекзиту.", keyDates: ["1215 Магна Карта", "1688 Славная", "2016 Брекзит"] },
]

function useStates() {
  // synchronous fallback — try dynamic import via require
  if (STATES.length > 0) return STATES
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const m: any = require("../data/states")
    if (m?.STATES?.length) return m.STATES
  } catch {}
  return FALLBACK_STATES
}

export default function CountriesPage() {
  const states = useStates()
  const [q, setQ] = useState("")
  const [region, setRegion] = useState("all")

  const filtered = useMemo(() => {
    return states.filter((s: any) => {
      const okQ = !q || s.name.toLowerCase().includes(q.toLowerCase()) || s.capital.toLowerCase().includes(q.toLowerCase())
      const okRegion = region === "all" || s.region === region || s.era === region
      return okQ && okRegion
    })
  }, [states, q, region])

  const regions = ["Запад", "Центр", "Восток", "Юг"]

  return (
    <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 md:py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Страны • {states.length} в базе • src/data/states.ts</div>
          <h1 className="font-display text-[34px] md:text-[48px] font-bold tracking-tight leading-none mt-2">Европа <span className="italic font-normal">по странам</span></h1>
          <p className="text-[14px] text-[#57534E] mt-2 max-w-[60ch]">Краткий таймлайн каждой страны — от основания к Евросоюзу. Клик — к событиям на ленте.</p>
        </div>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-[280px]">
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Поиск: Франция, Варшава…" className="w-full h-10 pl-9 pr-3 rounded-full bg-white border border-[#E7E5E4] text-sm focus:outline-none focus:border-[#0E0E0E]" />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A8A29E]">⌕</span>
          </div>
          <select value={region} onChange={e=>setRegion(e.target.value)} className="h-10 rounded-full bg-white border border-[#E7E5E4] px-4 text-sm font-medium">
            <option value="all">Все регионы</option>
            {regions.map(r=> <option key={r} value={r}>{r}</option>)}
            <option value="antiquity">Античность</option>
            <option value="middle">Средневековье</option>
            <option value="modern">Новейшее</option>
          </select>
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {filtered.map((s:any)=>(
          <div key={s.id} className="rounded-[20px] bg-white border border-[#E7E5E4] p-5 hover:border-[#0E0E0E] transition">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-[28px] leading-none">{s.flag}</span>
                <div>
                  <div className="font-display font-bold text-[18px] leading-none">{s.name}</div>
                  <div className="text-[11px] tracking-[0.12em] uppercase font-semibold text-[#78716C]">{s.capital} • {s.founded}</div>
                </div>
              </div>
              <span className="text-[11px] font-mono px-2 py-1 rounded-full bg-[#F9F8F6] border border-[#E7E5E4]">{s.region}</span>
            </div>
            <p className="text-[13.5px] leading-relaxed text-[#57534E] mt-3">{s.summary}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {s.keyDates.map((d:string)=>(
                <span key={d} className="text-[11px] font-mono px-2 py-1 rounded-full bg-[#0E0E0E] text-white">{d}</span>
              ))}
            </div>
            <button className="mt-4 w-full h-9 rounded-full border border-[#E7E5E4] bg-[#F9F8F6] text-[13px] font-medium hover:border-[#0E0E0E]">К таймлайну страны →</button>
          </div>
        ))}
      </div>

      {filtered.length===0 && (
        <div className="mt-10 rounded-[20px] bg-white border border-dashed border-[#E7E5E4] p-10 text-center">
          <div className="font-semibold">Ничего не найдено</div>
          <p className="text-sm text-[#78716C] mt-1">Попробуй другой запрос.</p>
          <button onClick={()=>{setQ(""); setRegion("all")}} className="mt-3 h-9 px-5 rounded-full bg-[#0E0E0E] text-white text-sm font-semibold">Сбросить</button>
        </div>
      )}
    </main>
  )
}
