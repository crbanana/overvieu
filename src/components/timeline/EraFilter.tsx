type Era = { id: string; label: string; accent: string }

export default function EraFilter({ eraFilter, setEraFilter, eras }: { eraFilter: string; setEraFilter: (s: string) => void; eras: Era[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => setEraFilter("all")}
        className={`px-4 py-2 rounded-full text-[13px] font-medium border ${eraFilter === "all" ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-white border-[#E7E5E4]"}`}
      >
        Все эпохи
      </button>
      {eras.map((e) => (
        <button
          key={e.id}
          onClick={() => setEraFilter(e.id)}
          className={`px-3 py-2 rounded-full text-[13px] font-medium border flex items-center gap-2 ${eraFilter === e.id ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-white border-[#E7E5E4]"}`}
        >
          <span className="w-2 h-2 rounded-full" style={{ background: e.accent }} />
          {e.label}
        </button>
      ))}
    </div>
  )
}
