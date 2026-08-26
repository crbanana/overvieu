type Event = { year: number; era: string; title: string; desc: string; tag: string }
type Era = { id?: string; label: string; color: string; accent: string }

export default function EventCard({ event, era, idx, compact }: { event: Event; era: Era; idx: number; compact?: boolean }) {
  const isReformation = event.year === 1517
  const isLeft = idx % 2 === 0
  if (compact) {
    return (
      <div
        className={`shrink-0 snap-start rounded-[16px] bg-white border overflow-hidden hover:scale-[1.02] hover:shadow-md transition ${isReformation ? "border-2 border-[#C9A86A] shadow-[0_0_0_3px_rgba(201,168,106,0.25)]" : "border-[#E7E5E4] hover:border-[#0E0E0E]"}`}
      >
        <div className="h-1" style={{ background: era.color }} />
        <div className="p-3">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded-full bg-[#0E0E0E] text-white">{event.year < 0 ? `${Math.abs(event.year)} до н.э.` : event.year}</span>
            <span className="text-[10px] tracking-[0.08em] uppercase font-semibold px-1.5 py-0.5 rounded-full border border-[#E7E5E4] bg-[#F9F8F6]">{event.tag}</span>
            {isReformation && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#C9A86A] text-white">ветвление</span>}
          </div>
          <h3 className="font-display text-[13px] font-bold leading-tight mt-2 line-clamp-2">{event.title}</h3>
          <p className="text-[12px] leading-snug text-[#57534E] mt-1 line-clamp-2">{event.desc}</p>
        </div>
      </div>
    )
  }
  return (
    <div className={`relative flex ${isLeft ? "md:justify-start" : "md:justify-end"}`}>
      <div className="absolute left-0 md:left-1/2 top-6 w-[28px] h-[28px] rounded-full bg-white border-2 border-[#0E0E0E] grid place-items-center -translate-x-0 md:-translate-x-1/2 z-10">
        <span className="w-2 h-2 rounded-full" style={{ background: era.accent }} />
      </div>
      <div className={`ml-[44px] md:ml-0 w-full md:w-[46%] rounded-[20px] bg-white border border-[#E7E5E4] overflow-hidden hover:border-[#0E0E0E] transition ${isLeft ? "md:mr-auto" : "md:ml-auto"}`}>
        <div className="h-1.5" style={{ background: era.color }} />
        <div className="p-4 md:p-5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[12px] font-bold px-2 py-1 rounded-full bg-[#0E0E0E] text-white">
              {event.year < 0 ? `${Math.abs(event.year)} до н.э.` : event.year}
            </span>
            <span className="text-[11px] tracking-[0.12em] uppercase font-semibold px-2 py-1 rounded-full border border-[#E7E5E4] bg-[#F9F8F6]">
              {event.tag}
            </span>
          </div>
          <h3 className="font-display text-[18px] font-bold leading-tight mt-3">{event.title}</h3>
          <p className="text-[13.5px] leading-relaxed text-[#57534E] mt-1.5">{event.desc}</p>
          <div className="mt-3 flex items-center gap-2 text-[11px] font-mono text-[#78716C]">
            <span className="w-2 h-2 rounded-full" style={{ background: era.accent }} />
            {era.label}
            <span>•</span>
            <button className="underline decoration-dotted">Связи →</button>
          </div>
        </div>
      </div>
    </div>
  )
}
