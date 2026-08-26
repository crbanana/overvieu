type Event = { year: number; era: string; title: string; desc: string; tag: string }
type Era = { id?: string; label: string; color: string; accent: string }

export default function EventCard({ event, era, idx }: { event: Event; era: Era; idx: number }) {
  const isLeft = idx % 2 === 0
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
