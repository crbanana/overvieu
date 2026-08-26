type Props = { value: number; onChange: (n: number) => void; years: number[] }

export default function YearSlider({ value, onChange, years }: Props) {
  return (
    <div className="p-4 md:p-5 border-t border-[#E7E5E4] bg-[#F9F8F6]">
      <div className="flex items-center justify-between text-[11px] font-mono font-semibold">
        <span>500</span><span className="text-[#DC2626]">{value}</span><span>2024</span>
      </div>
      <input type="range" min={500} max={2024} step={1} value={value} onChange={e=>onChange(Number(e.target.value))} className="w-full mt-2 accent-[#0E0E0E] h-1" />
      <div className="mt-3 flex items-center gap-2">
        <button onClick={()=>onChange(Math.max(500, value-50))} className="h-8 px-3 rounded-full bg-white border border-[#E7E5E4] text-xs font-medium hover:border-[#0E0E0E]">← −50</button>
        <button onClick={()=>onChange(Math.min(2024, value+50))} className="h-8 px-3 rounded-full bg-white border border-[#E7E5E4] text-xs font-medium hover:border-[#0E0E0E]">+50 →</button>
        <div className="ml-auto flex gap-1.5 overflow-x-auto">
          {years.map(y=>(
            <button key={y} onClick={()=>onChange(y)} className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold border shrink-0 ${value===y ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-white border-[#E7E5E4]"}`}>{y}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
