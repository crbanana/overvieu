type Empire = { name: string; col: string; left: string; top: string; w: string; h: string }
type MapData = { label: string; desc: string; empires: Empire[] }

type Props = {
  mapYear: number
  mapData: MapData
  layer?: string
  onEmpireClick?: (name: string) => void
}

export default function EuropeMap({ mapData, layer, onEmpireClick }: Props) {
  // layer affects border/background tint
  const borderTint = layer === "religions" ? "border-amber-300/50" : layer === "languages" ? "border-emerald-300/50" : "border-[#D6D3D1]"
  const bgTint = layer === "religions" ? "bg-[#FFFBEB]" : layer === "languages" ? "bg-[#ECFDF5]" : "bg-[#F9F8F6]"

  return (
    <div className="relative aspect-[1.35] bg-[#EAF0F6] overflow-hidden">
      <div className="absolute inset-0 bg-[#DDE7F3]" />
      <div className={`absolute inset-[6%] rounded-[28px] ${bgTint} border ${borderTint} shadow-inner overflow-hidden transition-colors duration-300`}>
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M 38 18 C 45 32, 42 48, 48 62 S 62 82, 58 98" stroke="#3B82F6" strokeWidth="0.6" fill="none" />
          <path d="M 52 22 C 55 35, 60 45, 58 60 S 66 78, 70 92" stroke="#3B82F6" strokeWidth="0.6" fill="none" />
        </svg>
        {mapData.empires.map(emp => (
          <button
            key={emp.name}
            onClick={() => onEmpireClick?.(emp.name)}
            className="absolute rounded-[14px] border border-white/60 shadow-[0_8px_24px_rgba(0,0,0,0.12)] backdrop-blur-[1px] grid place-items-center text-white font-bold text-[11px] tracking-wide hover:scale-[1.02] hover:shadow-[0_12px_32px_rgba(0,0,0,0.18)] transition-all duration-200 cursor-pointer"
            style={{ left: emp.left, top: emp.top, width: emp.w, height: emp.h, background: emp.col + "E6" }}
          >
            {emp.name}
            {layer && <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-white border border-black/10" />}
          </button>
        ))}
        {[
          { x: "34%", y: "48%", n: "Париж" },
          { x: "52%", y: "38%", n: "Вена" },
          { x: "68%", y: "62%", n: "Константинополь" },
          { x: "48%", y: "28%", n: "Берлин" },
        ].map(c => (
          <div key={c.n} className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: c.x, top: c.y }}>
            <div className="w-1.5 h-1.5 rounded-full bg-[#0E0E0E] mx-auto shadow" />
            <div className="text-[9px] font-semibold bg-white/90 px-1 py-0.5 rounded mt-1 border border-[#E7E5E4]">{c.n}</div>
          </div>
        ))}
        {layer && layer !== "borders" && (
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur px-2 py-1 rounded-full text-[10px] font-bold border border-[#E7E5E4]">
            Слой: {layer === "religions" ? "Религии" : "Языки"}
          </div>
        )}
      </div>
      <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur px-3 py-2 rounded-2xl border border-[#E7E5E4] text-[11px] leading-tight shadow">
        <div className="font-semibold">Условные границы</div>
        <div className="text-[#78716C]">Упрощено для обучения. Точные карты — в атласе.</div>
      </div>
    </div>
  )
}
