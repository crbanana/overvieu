type Figure = {
  name: string
  years: string
  role: string
  era: string
  bio: string
  img: string
  color: string
}

const ERA_LABELS: Record<string, string> = {
  antiquity: "Античность",
  middle: "Средневековье",
  renaissance: "Ренессанс",
  enlight: "Просвещение",
  revolutions: "Век революций",
  modern: "Новейшее время",
}

export default function FigureCard({ figure, onClick }: { figure: Figure; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="group text-left rounded-[20px] overflow-hidden bg-white border border-[#E7E5E4] hover:border-[#0E0E0E] transition shadow-sm hover:shadow-md">
      <div className="aspect-[4/3] relative overflow-hidden bg-[#F9F8F6]">
        <img src={figure.img} alt={figure.name} className="w-full h-full object-cover group-hover:scale-[1.04] transition duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition" />
        <span className="absolute top-2 left-2 text-[11px] font-mono bg-white/95 backdrop-blur px-2 py-1 rounded-full border border-[#E7E5E4]">{figure.years}</span>
        <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white grid place-items-center text-[12px] shadow">↗</span>
      </div>
      <div className="p-4">
        <div className="font-display font-bold text-[16px] leading-tight">{figure.name}</div>
        <div className="text-[12px] text-[#57534E] leading-tight mt-1">{figure.role}</div>
        <div
          className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-mono px-2 py-1 rounded-full border"
          style={{ background: figure.color + "14", borderColor: figure.color + "30", color: figure.color }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: figure.color }} />
          {ERA_LABELS[figure.era] ?? figure.era}
        </div>
      </div>
    </button>
  )
}
