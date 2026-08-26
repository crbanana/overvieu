const CULTURE = [
  { title: "Готика", period: "XII—XVI вв.", desc: "Стрельчатые арки, витражи и стремление ввысь. Соборы как учебники в камне.", img: "https://picsum.photos/seed/gothic/600/400", stat: "120м", statLabel: "высота в Бове" },
  { title: "Книгопечатание", period: "1440", desc: "Гутенберг делает знание тиражируемым. Тираж Библии — 180 экз.", img: "https://picsum.photos/seed/printing/600/400", stat: "12 млн", statLabel: "книг к 1500 г." },
  { title: "Опера", period: "1598, Флоренция", desc: "Камерата Барди изобретает спектакль где поют всё. Монтеверди, Моцарт, Вагнер.", img: "https://picsum.photos/seed/opera/600/400", stat: "400+", statLabel: "оперных театров" },
  { title: "Просвещение", period: "1680—1800", desc: "Энциклопедия Дидро — 28 томов, 71 000 статей. Разум против традиции.", img: "https://picsum.photos/seed/encyclo/600/400", stat: "35 томов", statLabel: "Энциклопедии" },
  { title: "Баухауз", period: "1919—1933", desc: "Гропиус в Веймаре: форма следует за функцией. Сталь, стекло, отсутствие орнамента.", img: "https://picsum.photos/seed/bauhaus/600/400", stat: "1 336", statLabel: "студентов" },
  { title: "Кино Европы", period: "1895 — сегодня", desc: "От Люмьеров до новой волны. Канны с 1946 года.", img: "https://picsum.photos/seed/cinema/600/400", stat: "2 500", statLabel: "фильмов в год" },
]

import QuizBlock from "../components/ui/QuizBlock"

export default function CulturePage({ setPage }: { setPage: (p: any) => void }) {
  return (
    <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 md:py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Культура и идеи</div>
          <h1 className="font-display text-[34px] md:text-[48px] font-bold tracking-tight leading-none mt-2">
            Чем Европа <span className="italic font-normal">думает</span> и строит
          </h1>
          <p className="text-[14px] text-[#57534E] mt-2 max-w-[60ch]">Шесть сюжетов — от готики до Баухауза. Каждый — с датой, цифрой и связью с эпохой.</p>
        </div>
        <button onClick={() => setPage("timeline")} className="hidden md:inline-flex h-10 px-5 rounded-full bg-[#0E0E0E] text-white text-sm font-semibold">
          К таймлайну →
        </button>
      </div>

      <div className="mt-6 grid md:grid-cols-12 gap-4 md:gap-5 auto-rows-[minmax(220px,auto)]">
        {CULTURE.map((c, i) => {
          const span = i === 0 ? "md:col-span-7" : i === 1 ? "md:col-span-5" : i === 2 ? "md:col-span-5" : i === 3 ? "md:col-span-7" : i === 4 ? "md:col-span-4" : "md:col-span-8"
          return (
            <div key={c.title} className={`${span} rounded-[20px] overflow-hidden bg-white border border-[#E7E5E4] group hover:border-[#0E0E0E] transition flex flex-col`}>
              <div className="h-[190px] relative overflow-hidden">
                <img src={c.img} alt={c.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full text-[11px] font-mono font-medium">{c.period}</div>
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div className="text-white font-display text-[22px] font-bold leading-none drop-shadow">{c.title}</div>
                  <div className="bg-white rounded-xl px-3 py-2 text-center min-w-[84px]">
                    <div className="font-display font-bold leading-none text-[18px]">{c.stat}</div>
                    <div className="text-[10px] tracking-[0.08em] uppercase font-semibold text-[#78716C]">{c.statLabel}</div>
                  </div>
                </div>
              </div>
              <div className="p-4 flex-1">
                <p className="text-[13.5px] leading-relaxed text-[#57534E]">{c.desc}</p>
                <div className="mt-3 text-[12px] font-medium underline decoration-[#DC2626] underline-offset-4">Читать подробнее →</div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 rounded-[20px] bg-[#0E0E0E] text-white p-6 md:p-8 grid md:grid-cols-[1.2fr_0.8fr] gap-6 items-center">
        <div>
          <div className="text-[11px] tracking-[0.14em] uppercase opacity-60">Связи</div>
          <h3 className="font-display text-[24px] font-bold leading-tight mt-1">Почему готика и книгопечатание — один сюжет?</h3>
          <p className="text-[13.5px] leading-relaxed opacity-70 mt-2">Соборы учили неграмотных Библии в камне. Печатный станок научил читать — и готика уступила Ренессансу. Технология меняет стиль.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex-1 rounded-2xl bg-white text-[#0E0E0E] p-4 text-center">
            <div className="text-[11px] tracking-[0.12em] uppercase font-bold">До</div>
            <div className="font-display font-bold">Камень</div>
            <div className="text-[12px] text-[#78716C]">1 собор = 100 лет</div>
          </div>
          <div className="flex-1 rounded-2xl bg-[#DC2626] p-4 text-center">
            <div className="text-[11px] tracking-[0.12em] uppercase font-bold">После</div>
            <div className="font-display font-bold">Бумага</div>
            <div className="text-[12px] opacity-80">1 книга = 1 день</div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <QuizBlock
          title="Квиз по культуре"
          questions={[
            { q: "Когда Гутенберг запустил печатный станок?", a: ["1440", "1492", "1517", "1648"], correct: 0, explain: "Около 1440 в Майнце — революция тиражирования." },
            { q: "Когда зародилась готика?", a: ["VIII в.", "XII в.", "XV в.", "XVIII в."], correct: 1, explain: "Сен-Дени, около 1140 — XII век." },
            { q: "Где и когда возник Баухауз?", a: ["Берлин 1900", "Веймар 1919", "Париж 1925", "Вена 1905"], correct: 1 },
            { q: "Где родилась опера?", a: ["Венеция 1637", "Флоренция 1598", "Неаполь 1650", "Лондон 1700"], correct: 1 },
          ]}
        />
      </div>
    </main>
  )
}
