import { useState } from "react"
import EuropeMap from "../components/map/EuropeMap"
import YearSlider from "../components/map/YearSlider"
import { MAP_STATES } from "../data/map"

type Layer = "borders" | "religions" | "languages"

export default function MapPage() {
  const [mapYear, setMapYear] = useState(1815)
  const [layer, setLayer] = useState<Layer>("borders")
  const [compareMode, setCompareMode] = useState(false)
  const [compareYear, setCompareYear] = useState(1914)

  const years = Object.keys(MAP_STATES).map(Number).sort((a,b)=>a-b)
  const nearest = years.reduce((prev,curr)=> Math.abs(curr-mapYear) < Math.abs(prev-mapYear) ? curr : prev)
  const mapData = MAP_STATES[nearest]

  const compareNearest = years.reduce((prev,curr)=> Math.abs(curr-compareYear) < Math.abs(prev-mapYear) ? curr : prev) // closest to compareYear
  // fix: compare against compareYear, not mapYear
  const compareNearestCorrect = years.reduce((prev,curr)=> Math.abs(curr-compareYear) < Math.abs(prev-compareYear) ? curr : prev)
  const compareData = MAP_STATES[compareNearestCorrect]

  // layer-adjusted label/desc
  const layerSuffix = layer === "religions" ? " • Религии: католицизм / православие / ислам" : layer === "languages" ? " • Языки: романские / германские / славянские" : ""
  const displayLabel = mapData.label + (layer !== "borders" ? ` — ${layer === "religions" ? "конфессии" : "языки"}` : "")
  const displayDesc = mapData.desc + layerSuffix

  return (
    <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 md:py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Интерактивная карта • границы по векам • 2.0</div>
          <h1 className="font-display text-[34px] md:text-[48px] font-bold tracking-tight leading-none mt-2">Европа <span className="italic font-normal">меняется</span></h1>
          <p className="text-[14px] text-[#57534E] mt-2 max-w-[60ch]">Двигай ползунок, включай слои и сравнивай два года. Цвета — условные зоны влияния, не точные границы.</p>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono">
          <span className="hidden sm:inline text-[#78716C]">Перейти к:</span>
          {years.map(y => (
            <button key={y} onClick={() => setMapYear(y)} className={`px-2.5 py-1.5 rounded-full border font-bold ${mapYear===y ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-white border-[#E7E5E4]"}`}>{y}</button>
          ))}
        </div>
      </div>

      {/* Layer switcher + compare toggle */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <div className="inline-flex p-1 rounded-full bg-white border border-[#E7E5E4]">
          {(["borders","religions","languages"] as Layer[]).map(l => (
            <button key={l} onClick={()=>setLayer(l)} className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition ${layer===l ? "bg-[#0E0E0E] text-white" : "text-[#57534E] hover:bg-[#F9F8F6]"}`}>
              {l==="borders" ? "Границы" : l==="religions" ? "Религии" : "Языки"}
            </button>
          ))}
        </div>
        <button onClick={()=>setCompareMode(v=>!v)} className={`h-9 px-4 rounded-full border text-[13px] font-semibold transition ${compareMode ? "bg-[#DC2626] text-white border-[#DC2626]" : "bg-white border-[#E7E5E4] hover:border-[#0E0E0E]"}`}>
          {compareMode ? "✕ Выключить сравнение" : "⬌ Сравнить два года"}
        </button>
        {compareMode && (
          <div className="flex items-center gap-2 text-[12px]">
            <span className="text-[#78716C] font-mono">Сравнить с:</span>
            <div className="flex gap-1">
              {years.map(y=>(
                <button key={y} onClick={()=>setCompareYear(y)} className={`px-2 py-1 rounded-full border font-mono font-bold text-xs ${compareYear===y ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-white border-[#E7E5E4]"}`}>{y}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      {compareMode ? (
        <div className="mt-6 grid lg:grid-cols-2 gap-6">
          <div className="rounded-[24px] bg-white border border-[#E7E5E4] overflow-hidden shadow-sm">
            <div className="p-4 md:p-5 flex items-center justify-between border-b border-[#E7E5E4]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#0E0E0E] text-white grid place-items-center font-mono text-[12px] font-bold">{nearest}</div>
                <div>
                  <div className="font-semibold leading-none">{displayLabel}</div>
                  <div className="text-[12px] text-[#78716C] line-clamp-1">{displayDesc}</div>
                </div>
              </div>
              <span className="hidden md:inline-flex text-[11px] tracking-[0.12em] uppercase font-semibold px-3 py-1.5 rounded-full bg-[#F9F8F6] border border-[#E7E5E4]">A</span>
            </div>
            <EuropeMap mapYear={mapYear} mapData={{...mapData, label: displayLabel, desc: displayDesc}} layer={layer} onEmpireClick={(n)=>alert(n)} />
            <YearSlider value={mapYear} onChange={setMapYear} years={years} />
          </div>
          <div className="rounded-[24px] bg-white border border-[#E7E5E4] overflow-hidden shadow-sm">
            <div className="p-4 md:p-5 flex items-center justify-between border-b border-[#E7E5E4]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#DC2626] text-white grid place-items-center font-mono text-[12px] font-bold">{compareNearestCorrect}</div>
                <div>
                  <div className="font-semibold leading-none">{compareData.label}</div>
                  <div className="text-[12px] text-[#78716C] line-clamp-1">{compareData.desc}</div>
                </div>
              </div>
              <span className="hidden md:inline-flex text-[11px] tracking-[0.12em] uppercase font-semibold px-3 py-1.5 rounded-full bg-[#FDF2F8] border border-[#FECDD3]">B</span>
            </div>
            <EuropeMap mapYear={compareYear} mapData={compareData} layer={layer} />
            <YearSlider value={compareYear} onChange={setCompareYear} years={years} />
          </div>
        </div>
      ) : (
        <div className="mt-6 grid lg:grid-cols-[1.35fr_0.85fr] gap-6">
          <div className="rounded-[24px] bg-white border border-[#E7E5E4] overflow-hidden shadow-sm">
            <div className="p-4 md:p-5 flex items-center justify-between border-b border-[#E7E5E4]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#0E0E0E] text-white grid place-items-center font-mono text-[12px] font-bold">{nearest}</div>
                <div>
                  <div className="font-semibold leading-none">{displayLabel}</div>
                  <div className="text-[12px] text-[#78716C]">{displayDesc}</div>
                </div>
              </div>
              <span className="hidden md:inline-flex text-[11px] tracking-[0.12em] uppercase font-semibold px-3 py-1.5 rounded-full bg-[#F9F8F6] border border-[#E7E5E4]">Масштаб 1:20 млн</span>
            </div>

            <EuropeMap mapYear={mapYear} mapData={{...mapData, label: displayLabel, desc: displayDesc}} layer={layer} />
            <YearSlider value={mapYear} onChange={setMapYear} years={years} />
            <div className="px-4 md:px-5 pb-4 flex flex-wrap gap-2">
              {mapData.empires.map(emp => (
                <span key={emp.name} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E7E5E4] text-[12px] font-medium">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: emp.col }} />{emp.name}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[20px] bg-[#0E0E0E] text-white p-5">
              <div className="text-[11px] tracking-[0.14em] uppercase opacity-60">Что происходит в {mapYear}?</div>
              <h3 className="font-display text-[22px] font-bold leading-tight mt-1">{displayLabel}</h3>
              <p className="text-[13px] leading-relaxed opacity-70 mt-2">{displayDesc} Посмотри на соседние даты, чтобы увидеть сдвиг. Слой «{layer}» меняет подсветку.</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button onClick={() => setMapYear(y => Math.max(500, y-50))} className="h-9 rounded-full bg-white/10 border border-white/15 text-sm font-medium hover:bg-white/15">← −50 лет</button>
                <button onClick={() => setMapYear(y => Math.min(2024, y+50))} className="h-9 rounded-full bg-white text-[#0E0E0E] text-sm font-semibold">+50 лет →</button>
              </div>
            </div>

            <div className="rounded-[20px] bg-white border border-[#E7E5E4] p-5">
              <div className="font-semibold">Легенда карты</div>
              <div className="mt-3 space-y-2.5 text-[13px]">
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-[#1E3A5F]" /> Морские державы</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-[#7C2D12]" /> Континентальные империи</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-[#14532D]" /> Восточные государства</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-[#991B1B]" /> Революционные / советские</div>
              </div>
              <div className="mt-4 rounded-xl bg-[#F9F8F6] border border-[#E7E5E4] p-3 text-[12px] leading-relaxed text-[#57534E]">
                Карта — учебная схема. Для точных границ смотри хронологию и атлас. {layer !== "borders" && `Слой «${layer}» — условная визуализация.`}
              </div>
            </div>

            <div className="rounded-[20px] bg-white border border-[#E7E5E4] p-5">
              <div className="font-semibold text-[14px]">Быстрые прыжки</div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  { y: 800, t: "Карл Великий" },
                  { y: 1492, t: "Открытия" },
                  { y: 1815, t: "Венский конгресс" },
                  { y: 1945, t: "Ялта и Потсдам" },
                ].map(j => (
                  <button key={j.y} onClick={() => setMapYear(j.y)} className="text-left p-3 rounded-xl border border-[#E7E5E4] hover:border-[#0E0E0E] bg-[#F9F8F6]">
                    <div className="font-mono text-[11px] font-bold">{j.y}</div>
                    <div className="text-[12px] font-medium leading-tight">{j.t}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
