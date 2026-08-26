import { useState, useMemo, useEffect } from "react"
import FigureCard from "../components/figures/FigureCard"
import { ERAS } from "../data/eras"
import { FIGURES } from "../data/figures"

export default function FiguresPage({ setPage, setEraFilter }: { setPage?: (p: any) => void; setEraFilter?: (e: string) => void }) {
  const [figureSearch, setFigureSearch] = useState("")
  const [figureEra, setFigureEra] = useState("all")
  const [selectedFigure, setSelectedFigure] = useState<(typeof FIGURES)[0] | null>(null)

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

      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
        {filteredFigures.map((f) => (
          <FigureCard key={f.name} figure={f as any} onClick={() => setSelectedFigure(f)} />
        ))}
      </div>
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
