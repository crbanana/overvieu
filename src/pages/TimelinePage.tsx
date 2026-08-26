import { useState, useMemo } from "react"
import EventCard from "../components/timeline/EventCard"
import EraFilter from "../components/timeline/EraFilter"
import { ERAS } from "../data/eras"
import { TIMELINE } from "../data/timeline"

export default function TimelinePage() {
  const [eraFilter, setEraFilter] = useState<string>("all")
  const [zoom, setZoom] = useState<"century" | "decade">("century")
  const filteredTimeline = useMemo(() => (eraFilter === "all" ? TIMELINE : TIMELINE.filter((t) => t.era === eraFilter)), [eraFilter])

  return (
    <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 md:py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Хронология • 776 до н.э. — 2024 • {TIMELINE.length} событий</div>
          <h1 className="font-display text-[34px] md:text-[48px] font-bold tracking-tight leading-none mt-2">
            Лента <span className="italic font-normal">времени</span>
          </h1>
          <p className="text-[14px] text-[#57534E] mt-2 max-w-[60ch]">47 событий из 80+ в базе. Фильтруй по эпохам — данные из модульного <code className="bg-white border border-[#E7E5E4] px-1 rounded">src/data/timeline.ts</code></p>
        </div>
        <EraFilter eraFilter={eraFilter} setEraFilter={setEraFilter} eras={ERAS as any} />
      </div>

      <div className="mt-6 rounded-2xl bg-white border border-[#E7E5E4] p-2 flex gap-2 overflow-x-auto">
        {ERAS.map((e) => (
          <div key={e.id} className="shrink-0 flex-1 min-w-[140px] rounded-xl p-3 text-white relative overflow-hidden" style={{ background: e.color }}>
            <div className="text-[11px] font-mono opacity-80">{e.dates}</div>
            <div className="font-semibold text-[13px] leading-tight mt-1">{e.label}</div>
            <div className="text-[11px] opacity-70">{TIMELINE.filter(t=>t.era===e.id).length} событий</div>
          </div>
        ))}
      </div>

      {/* Horizontal draggable ribbon */}
      <div className="mt-6 rounded-[20px] bg-white border border-[#E7E5E4] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#E7E5E4]">
          <div className="flex items-center gap-2">
            <span className="text-[11px] tracking-[0.12em] uppercase font-semibold text-[#57534E]">Горизонтальная лента — тяни мышью</span>
            <span className="hidden sm:inline text-[11px] font-mono bg-[#F9F8F6] border border-[#E7E5E4] px-2 py-0.5 rounded-full">{filteredTimeline.length} событий</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-mono text-[#78716C] hidden sm:inline">Масштаб:</span>
            <button onClick={() => setZoom("century")} className={`px-3 py-1.5 rounded-full text-[12px] font-medium border ${zoom === "century" ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-white border-[#E7E5E4]"}`}>Век</button>
            <button onClick={() => setZoom("decade")} className={`px-3 py-1.5 rounded-full text-[12px] font-medium border ${zoom === "decade" ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-white border-[#E7E5E4]"}`}>Десятилетие</button>
          </div>
        </div>
        <div
          className={`flex gap-3 overflow-x-auto snap-x snap-mandatory px-4 py-4 cursor-grab active:cursor-grabbing scroll-smooth ${zoom === "century" ? "gap-3" : "gap-4"}`}
          style={{ scrollbarWidth: "thin" }}
        >
          {filteredTimeline.map((ev, idx) => {
            const era = ERAS.find((e) => e.id === ev.era) ?? ERAS[0]
            return (
              <div key={`h-${ev.year}-${idx}`} style={{ width: zoom === "century" ? 280 : 320, minWidth: zoom === "century" ? 280 : 320 }}>
                <EventCard event={ev} era={era as any} idx={idx} compact />
              </div>
            )
          })}
        </div>
        <div className="px-4 pb-3 flex items-center gap-2 text-[11px] font-mono text-[#78716C]">
          <span className="w-2 h-2 rounded-full bg-[#C9A86A]" /> 1517 — ветвление Реформации выделено золотым бордером
          <span className="ml-auto hidden sm:inline">← скролл колесом / свайп →</span>
        </div>
      </div>

      <div className="mt-6 md:mt-8 grid lg:grid-cols-[1fr_340px] gap-6">
        <div className="relative">
          <div className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-px bg-[#E7E5E4] -translate-x-1/2 hidden md:block" />
          <div className="absolute left-[14px] top-0 bottom-0 w-px bg-[#E7E5E4] md:hidden" />
          <div className="space-y-5">
            {filteredTimeline.map((ev, idx) => {
              const era = ERAS.find((e) => e.id === ev.era) ?? ERAS[0]
              return <EventCard key={`${ev.year}-${idx}`} event={ev} era={era as any} idx={idx} />
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-[20px] bg-[#0E0E0E] text-white p-5">
            <div className="text-[11px] tracking-[0.14em] uppercase opacity-60">В фокусе</div>
            <h3 className="font-display text-[20px] font-bold leading-tight mt-1">1215 — Магна Карта</h3>
            <p className="text-[13px] leading-relaxed opacity-70 mt-2">Новый контент из <code>timeline.ts</code>: Иоанн Безземельный подписывает хартию. Клик по событию ведёт к документу.</p>
            <img src="https://picsum.photos/seed/magna/500/280" alt="" className="w-full h-[160px] object-cover rounded-xl mt-4" />
            <button className="mt-4 w-full h-10 rounded-full bg-white text-[#0E0E0E] font-semibold text-sm">Смотреть документ →</button>
          </div>
          <div className="rounded-[20px] bg-white border border-[#E7E5E4] p-5">
            <div className="font-semibold">Модульные данные</div>
            <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-[#57534E]">
              <li>• <code>src/data/timeline.ts</code> — 47 событий (было 18)</li>
              <li>• <code>src/data/figures.ts</code> — 31 личность (было 12)</li>
              <li>• Импорт типов <code>EraId</code> — без строк-магии</li>
            </ul>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                { k: String(filteredTimeline.length), l: "в фильтре" },
                { k: String(ERAS.length), l: "эпох" },
                { k: String(TIMELINE.length), l: "всего" },
              ].map((s) => (
                <div key={s.k + s.l} className="rounded-xl bg-[#F9F8F6] border border-[#E7E5E4] p-2">
                  <div className="font-display text-lg font-bold leading-none">{s.k}</div>
                  <div className="text-[10px] leading-tight text-[#78716C]">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
