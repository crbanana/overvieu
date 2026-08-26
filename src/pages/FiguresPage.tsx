import { useState, useMemo, useEffect } from "react"
import FigureCard from "../components/figures/FigureCard"
import FigureGraph from "../components/figures/FigureGraph"
import { ERAS } from "../data/eras"
import { FIGURES } from "../data/figures"

export default function FiguresPage({ setPage, setEraFilter }: { setPage?: (p: any) => void; setEraFilter?: (e: string) => void }) {
  const [figureSearch, setFigureSearch] = useState("")
  const [figureEra, setFigureEra] = useState("all")
  const [selectedFigure, setSelectedFigure] = useState<(typeof FIGURES)[0] | null>(null)
  const [viewMode, setViewMode] = useState<"grid" | "graph">("grid")
  const [duel, setDuel] = useState<[string | null, string | null]>([null, null])

  useEffect(() => {
    if (selectedFigure) document.body.style.overflow = "hidden"
    else document.body.style.overflow = ""
    return () => { document.body.style.overflow = "" }
  }, [selectedFigure])

  const filteredFigures = useMemo(
    () =>
      FIGURES.filter((f) => {
        const okSearch = !figureSearch || f.name.toLowerCase().includes(figureSearch.toLowerCase()) || f.role.toLowerCase().includes(figureSearch.toLowerCase())
        const okEra = figureEra === "all" || f.era === figureEra
        return okSearch && okEra
      }),
    [figureSearch, figureEra]
  )

  const duelFigures = useMemo(() => duel.map(n => n ? FIGURES.find(f=>f.name===n) ?? null : null) as [(typeof FIGURES)[0]|null,(typeof FIGURES)[0]|null], [duel])

  const handleSelect = (name: string) => {
    const fig = FIGURES.find(f=>f.name===name)
    if (fig) setSelectedFigure(fig)
  }
  const toggleDuel = (name: string) => {
    setDuel(prev => {
      if (prev[0]===name || prev[1]===name) return [prev[0]===name ? null : prev[0], prev[1]===name ? null : prev[1]]
      if (!prev[0]) return [name, prev[1]]
      if (!prev[1]) return [prev[0], name]
      return [name, null]
    })
  }
  const clearDuel = () => setDuel([null,null])

  return (
    <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 md:py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Личности • {FIGURES.length} в базе (было 12) • из src/data/figures.ts</div>
          <h1 className="font-display text-[34px] md:text-[48px] font-bold tracking-tight leading-none mt-2">
            Люди, <span className="italic font-normal">сделавшие</span> Европу
          </h1>
        </div>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-[280px]">
            <input value={figureSearch} onChange={(e) => setFigureSearch(e.target.value)} placeholder="Поиск: Сократ, Кюри, Бисмарк…" className="w-full h-10 pl-9 pr-3 rounded-full bg-white border border-[#E7E5E4] text-sm focus:outline-none focus:border-[#0E0E0E]" />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A8A29E]">⌕</span>
          </div>
          <select value={figureEra} onChange={(e) => setFigureEra(e.target.value)} className="h-10 rounded-full bg-white border border-[#E7E5E4] px-4 text-sm font-medium">
            <option value="all">Все эпохи</option>
            {ERAS.map((e) => (
              <option key={e.id} value={e.id}>{e.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-full border border-[#E7E5E4] bg-white p-1">
          <button onClick={()=>setViewMode("grid")} className={`px-4 py-1.5 rounded-full text-[13px] font-medium ${viewMode==="grid" ? "bg-[#0E0E0E] text-white" : "text-[#57534E]"}`}>Сетка</button>
          <button onClick={()=>setViewMode("graph")} className={`px-4 py-1.5 rounded-full text-[13px] font-medium ${viewMode==="graph" ? "bg-[#0E0E0E] text-white" : "text-[#57534E]"}`}>Граф</button>
        </div>
        <span className="text-[11px] font-mono text-[#78716C]">{filteredFigures.length} показано</span>
        {(duel[0]||duel[1]) && (
          <span className="ml-2 inline-flex items-center gap-2 text-[12px]">
            <span className="font-mono bg-white border border-[#E7E5E4] px-2 py-1 rounded-full">Дуэль: {[duel[0],duel[1]].filter(Boolean).join(" vs ") || "—"}</span>
            <button onClick={clearDuel} className="px-3 py-1.5 rounded-full bg-[#F9F8F6] border border-[#E7E5E4] text-[12px] font-medium">Сбросить</button>
          </span>
        )}
      </div>

      {duel[0] && duel[1] && duelFigures[0] && duelFigures[1] && (
        <div className="mt-4 rounded-[20px] bg-[#0E0E0E] text-white p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div className="text-[11px] tracking-[0.14em] uppercase opacity-60">Дуэль — сравнение</div>
            <button onClick={clearDuel} className="text-[12px] px-3 py-1 rounded-full bg-white/10 border border-white/15">✕ закрыть</button>
          </div>
          <div className="mt-3 grid md:grid-cols-2 gap-4">
            {duelFigures.map((f, i)=> f ? (
              <div key={f.name + i} className="rounded-2xl bg-white text-[#0E0E0E] p-4 flex gap-4">
                <img src={f.img} alt={f.name} className="w-20 h-20 rounded-xl object-cover border border-[#E7E5E4] shrink-0" />
                <div>
                  <div className="font-display font-bold text-[16px] leading-tight">{f.name}</div>
                  <div className="text-[12px] text-[#57534E]">{f.role} • {f.years}</div>
                  <div className="text-[11px] font-mono mt-1 px-2 py-1 rounded-full bg-[#F9F8F6] border border-[#E7E5E4] inline-flex" style={{ color: f.color, borderColor: f.color+"40" }}>{ERAS.find(e=>e.id===f.era)?.label}</div>
                  <p className="text-[13px] leading-relaxed text-[#57534E] mt-2 line-clamp-3">{f.bio}</p>
                </div>
              </div>
            ) : null)}
          </div>
          <div className="mt-3 text-[12px] opacity-70">Подсказка: выбери двух из графа или сетки кнопкой «Сравнить», затем сравни биографии.</div>
        </div>
      )}

      {viewMode==="graph" ? (
        <div className="mt-6">
          <FigureGraph figures={filteredFigures as any} selectedId={selectedFigure?.name} duel={duel} onSelect={handleSelect} />
          <div className="mt-3 flex flex-wrap gap-2">
            {filteredFigures.slice(0,6).map(f=> (
              <button key={f.name+"duel"} onClick={()=>toggleDuel(f.name)} className={`px-3 py-1.5 rounded-full border text-[12px] font-medium ${duel.includes(f.name) ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-white border-[#E7E5E4]"}`}>{duel.includes(f.name) ? "✓ " : "+ "}{f.name}</button>
            ))}
            <span className="text-[11px] text-[#78716C] self-center">— нажми чтобы добавить в дуэль (макс 2)</span>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {filteredFigures.map((f) => (
            <div key={f.name} className="relative">
              <FigureCard figure={f as any} onClick={() => setSelectedFigure(f)} />
              <button onClick={()=>toggleDuel(f.name)} className={`absolute top-2 right-2 w-7 h-7 rounded-full grid place-items-center text-[11px] font-bold border shadow ${duel.includes(f.name) ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-white/90 border-[#E7E5E4] text-[#0E0E0E]"}`} title="Добавить в дуэль">⚔</button>
            </div>
          ))}
        </div>
      )}
      {filteredFigures.length === 0 && (
        <div className="mt-10 rounded-[20px] bg-white border border-dashed border-[#E7E5E4] p-10 text-center">
          <div className="font-semibold">Ничего не найдено</div>
          <p className="text-sm text-[#78716C] mt-1">Попробуй другой запрос или сбрось фильтр эпохи.</p>
          <button onClick={() => { setFigureSearch(""); setFigureEra("all") }} className="mt-3 h-9 px-5 rounded-full bg-[#0E0E0E] text-white text-sm font-semibold">Сбросить</button>
        </div>
      )}

      {selectedFigure && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6">
          <button onClick={() => setSelectedFigure(null)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" aria-label="close" />
          <div className="relative w-full max-w-[720px] max-h-[88dvh] md:max-h-[84dvh] overflow-auto rounded-t-[24px] md:rounded-[24px] bg-[#F9F8F6] border border-[#E7E5E4] shadow-2xl">
            <button onClick={() => setSelectedFigure(null)} className="absolute right-4 top-4 w-9 h-9 rounded-full bg-white border border-[#E7E5E4] grid place-items-center shadow z-10">✕</button>
            <div className="grid md:grid-cols-[320px_1fr] gap-0">
              <div className="h-[280px] md:h-auto relative">
                <img src={selectedFigure.img} alt={selectedFigure.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-xs font-mono font-bold border border-[#E7E5E4]">{selectedFigure.years}</div>
              </div>
              <div className="p-6">
                <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">{ERAS.find((e) => e.id === selectedFigure.era)?.label} • {selectedFigure.role}</div>
                <h3 className="font-display text-[28px] font-bold leading-none mt-1">{selectedFigure.name}</h3>
                <p className="text-[14px] leading-relaxed text-[#57534E] mt-3">{selectedFigure.bio}</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white border border-[#E7E5E4] p-3">
                    <div className="text-[11px] font-mono uppercase tracking-wide font-bold">Эпоха</div>
                    <div className="text-sm font-semibold mt-1">{ERAS.find((e) => e.id === selectedFigure.era)?.label}</div>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E7E5E4] p-3">
                    <div className="text-[11px] font-mono uppercase tracking-wide font-bold">Связи</div>
                    <div className="text-sm font-semibold mt-1">{FIGURES.filter(f=>f.era===selectedFigure.era).length} в эпохе</div>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <button onClick={() => setSelectedFigure(null)} className="flex-1 h-10 rounded-full bg-[#0E0E0E] text-white font-semibold text-sm">Закрыть</button>
                  <button onClick={() => toggleDuel(selectedFigure.name)} className={`h-10 px-5 rounded-full border font-medium text-sm ${duel.includes(selectedFigure.name) ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-white border-[#E7E5E4]"}`}>{duel.includes(selectedFigure.name) ? "В дуэли ✓" : "В дуэль ⚔"}</button>
                  <button onClick={() => { setSelectedFigure(null); setEraFilter?.(selectedFigure.era); setPage?.("timeline") }} className="h-10 px-5 rounded-full bg-white border border-[#E7E5E4] font-medium text-sm">К эпохе →</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
