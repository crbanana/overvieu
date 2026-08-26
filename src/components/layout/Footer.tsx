type Props = { setPage: (p: any) => void }

export default function Footer({ setPage }: Props) {
  return (
    <footer className="mt-8 border-t border-[#E7E5E4] bg-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
        <div className="grid md:grid-cols-[1.2fr_0.8fr_0.8fr] gap-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#0E0E0E] text-white grid place-items-center font-display font-bold">H.</div>
              <span className="font-display font-bold">Historia Europae</span>
              <span className="text-[11px] tracking-[0.12em] uppercase font-semibold px-2 py-1 rounded-full bg-[#F9F8F6] border border-[#E7E5E4]">Учебный проект</span>
            </div>
            <p className="text-[13px] leading-relaxed text-[#57534E] mt-3 max-w-[46ch]">
              Интерактивный справочник для изучения истории Европы: без пересказа учебника, с картами, людьми и причинно-следственными связями. Сделано для студентов и
              любопытных.
            </p>
            <div className="mt-4 flex gap-2 text-[11px] font-mono">
              <span className="px-2.5 py-1 rounded-full bg-[#F9F8F6] border border-[#E7E5E4]">© 2024 Historia</span>
              <span className="px-2.5 py-1 rounded-full bg-[#F9F8F6] border border-[#E7E5E4]">CC BY-SA 4.0</span>
            </div>
          </div>
          <div>
            <div className="text-[11px] tracking-[0.14em] uppercase font-semibold">Разделы</div>
            <div className="mt-3 grid gap-1.5 text-[13px]">
              {[
                { l: "Обзор", id: "overview" },
                { l: "Хронология", id: "timeline" },
                { l: "Карта", id: "map" },
                { l: "Личности", id: "figures" },
                { l: "Культура", id: "culture" },
                { l: "Войны", id: "wars" },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setPage(link.id)
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                  className="text-left hover:underline decoration-[#DC2626] underline-offset-4"
                >
                  {link.l}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[11px] tracking-[0.14em] uppercase font-semibold">Источники</div>
            <p className="text-[13px] leading-relaxed text-[#57534E] mt-3">
              Карты упрощены. Даты по юлианскому/григорианскому календарю указаны в современном пересчёте. Для академических ссылок смотри оригиналы: Вестфальский мир,
              Версаль, Римский договор.
            </p>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="mt-4 h-9 px-4 rounded-full border border-[#E7E5E4] bg-[#F9F8F6] text-sm font-medium">
              Наверх ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
