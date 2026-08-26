type Item = { id: string; title: string; type: string }

export default function BookmarkTray({ items, onRemove, onClear, onExport }: { items: Item[]; onRemove: (id:string)=>void; onClear: ()=>void; onExport: ()=>void }) {
  if (items.length === 0) return null
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 flex justify-center p-3 md:p-4 pointer-events-none">
      <div className="pointer-events-auto w-full max-w-[720px] bg-[#0E0E0E] text-white rounded-t-[20px] md:rounded-[20px] shadow-2xl border border-white/10 px-4 py-3 md:px-5 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-white text-[#0E0E0E] grid place-items-center text-[12px] font-bold">☆</span>
            <span className="text-[13px] font-semibold">Мой конспект — сохранено {items.length}</span>
            <span className="hidden sm:inline text-[11px] opacity-60">клик по ✕ убирает</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onClear} className="h-8 px-3 rounded-full bg-white/10 border border-white/15 text-[12px] font-medium hover:bg-white/15">Очистить</button>
            <button onClick={() => { onExport(); alert(`Экспорт ${items.length} элементов в PDF — демо`)} } className="h-8 px-4 rounded-full bg-white text-[#0E0E0E] text-[12px] font-bold">Экспорт PDF</button>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {items.map(it=>(
            <span key={it.id} className="inline-flex items-center gap-2 pl-3 pr-1 py-1 rounded-full bg-white/10 border border-white/10 text-[12px]">
              <span className="opacity-60 text-[10px] tracking-[0.08em] uppercase">{it.type}</span>
              <span className="font-medium max-w-[18ch] truncate">{it.title}</span>
              <button onClick={()=>onRemove(it.id)} className="w-6 h-6 rounded-full bg-white text-[#0E0E0E] grid place-items-center text-[10px]">✕</button>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
