type Figure = { name: string; years: string; role: string; era: string; bio: string; img: string; color: string }

const ERA_LABELS: Record<string, string> = {
  antiquity: "Античность",
  middle: "Средневековье",
  renaissance: "Ренессанс",
  enlight: "Просвещение",
  revolutions: "Век революций",
  modern: "Новейшее время",
}

const ERA_ORDER = ["antiquity","middle","renaissance","enlight","revolutions","modern"]

export default function FigureGraph({ figures, selectedId, onSelect, duel }: { figures: Figure[]; selectedId?: string; onSelect?: (name: string)=>void; duel?: [string|null, string|null] }) {
  const grouped = ERA_ORDER.map(era => ({ era, label: ERA_LABELS[era] ?? era, items: figures.filter(f=>f.era===era) })).filter(g=>g.items.length>0)
  const total = figures.length
  return (
    <div className="rounded-[20px] bg-[#F9F8F6] border border-[#E7E5E4] p-4 md:p-6">
      <div className="flex items-center justify-between">
        <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Граф связей • {total} узлов • группировка по эпохе</div>
        <span className="text-[11px] font-mono bg-white border border-[#E7E5E4] px-2 py-1 rounded-full">{grouped.length} кластеров</span>
      </div>
      {total===0 && <div className="mt-6 text-sm text-[#78716C]">Нет узлов для отображения — измени фильтр.</div>}
      <div className="mt-4 space-y-5">
        {grouped.map(g => {
          const eraColor = g.items[0]?.color ?? "#0E0E0E"
          return (
            <div key={g.era} className="rounded-2xl bg-white border border-[#E7E5E4] p-3 md:p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: eraColor }} />
                <span className="text-[12px] font-bold tracking-[0.08em] uppercase">{g.label}</span>
                <span className="text-[11px] font-mono text-[#78716C]">{g.items.length}</span>
                <div className="flex-1 h-px bg-[#E7E5E4] ml-2 hidden md:block" />
              </div>
              <div className="relative">
                {/* faint connection lines behind nodes */}
                <div className="absolute inset-0 pointer-events-none hidden md:block">
                  <div className="w-full h-[1px] bg-[#E7E5E4]/60 absolute top-6 left-0" />
                  <div className="w-full h-[1px] bg-[#E7E5E4]/40 absolute top-[72px] left-0" />
                </div>
                <div className="relative flex flex-wrap gap-3">
                  {g.items.map(f => {
                    const isSelected = selectedId === f.name || duel?.includes(f.name)
                    return (
                      <button
                        key={f.name}
                        onClick={()=>onSelect?.(f.name)}
                        className={`group relative flex flex-col items-center gap-1.5 p-2 rounded-2xl border-2 transition bg-[#F9F8F6] hover:bg-white ${isSelected ? "border-[#0E0E0E] shadow-md scale-[1.02]" : "border-transparent hover:border-[#E7E5E4] hover:shadow-sm"}`}
                        style={{ borderColor: isSelected ? "#0E0E0E" : undefined }}
                        title={`${f.name} — ${f.role}`}
                      >
                        <div className="relative">
                          <img src={f.img} alt={f.name} className="w-12 h-12 rounded-full object-cover border-2 bg-white" style={{ borderColor: f.color }} />
                          <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white border border-[#E7E5E4] grid place-items-center text-[10px] shadow-sm" style={{ color: f.color }}>●</span>
                        </div>
                        <span className="text-[11px] font-semibold leading-tight text-center max-w-[84px] line-clamp-2">{f.name}</span>
                        <span className="text-[10px] text-[#78716C] leading-none max-w-[84px] truncate">{f.role}</span>
                        {duel?.includes(f.name) && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#0E0E0E] text-white">дуэль</span>}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-4 text-[11px] text-[#78716C] leading-relaxed">Связи внутри кластера — условные (общая эпоха). Клик по узлу открывает карточку. Для дуэли выбери двух.</div>
    </div>
  )
}
