const WARS = [
  { name: "Столетняя война", years: "1337—1453", sides: "Англия vs Франция", deaths: "~3 млн", desc: "Азенкур, Жанна д’Арк, рождение наций.", long: "Серия конфликтов за французский престол сформировала английскую и французскую идентичности." },
  { name: "Тридцатилетняя война", years: "1618—1648", sides: "Католики vs Протестанты", deaths: "~8 млн", desc: "Самая кровавая война до мировых — 30 лет опустошения Германии.", long: "Вестфальский мир закрепил суверенитет и баланс сил." },
  { name: "Наполеоновские войны", years: "1803—1815", sides: "Франция vs Коалиции", deaths: "~6 млн", desc: "От Аустерлица до Ватерлоо. Кодекс и национализм.", long: "Наполеон экспортировал революцию штыком, Европа ответила национализмом." },
  { name: "Первая мировая", years: "1914—1918", sides: "Антанта vs Центральные", deaths: "~20 млн", desc: "Окопы, газ, распад четырёх империй.", long: "Конец Belle Époque, Версаль заложил следующую войну." },
  { name: "Вторая мировая", years: "1939—1945", sides: "Антигитлеровская коалиция vs Ось", deaths: "~70 млн", desc: "Холокост, высадка в Нормандии, Ялта.", long: "Тотальная война, геноцид и ядерное оружие. Рождение ООН и ЕС." },
  { name: "Холодная война", years: "1947—1991", sides: "НАТО vs ОВД", deaths: "прокси-войны", desc: "Берлин, Куба, космос. Война без прямых выстрелов в Европе.", long: "Железный занавес, гонка вооружений и мирное падение стены." },
]

import QuizBlock from "../components/ui/QuizBlock"

export default function WarsPage({ setPage }: { setPage: (p: any) => void }) {
  return (
    <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 md:py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Атлас войн • 6 конфликтов, которые сделали границы</div>
          <h1 className="font-display text-[34px] md:text-[48px] font-bold tracking-tight leading-none mt-2">
            Войны <span className="italic font-normal">Европы</span>
          </h1>
        </div>
        <div className="hidden md:flex items-center gap-2 text-[11px] font-mono">
          <span className="px-3 py-1.5 rounded-full bg-[#0E0E0E] text-white">Всего жертв: ~107 млн</span>
          <span className="px-3 py-1.5 rounded-full bg-white border border-[#E7E5E4]">Без учёта колониальных</span>
        </div>
      </div>

      <div className="mt-6 grid lg:grid-cols-2 gap-4 md:gap-5">
        {WARS.map((w) => (
          <div key={w.name} className="rounded-[20px] bg-white border border-[#E7E5E4] overflow-hidden hover:border-[#0E0E0E] transition">
            <div className="h-1.5 bg-gradient-to-r from-[#0E0E0E] to-[#DC2626]" />
            <div className="p-5 md:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px] font-bold tracking-[0.08em] uppercase px-2 py-1 rounded-full bg-[#F9F8F6] border border-[#E7E5E4] inline-flex">{w.years}</div>
                  <h3 className="font-display text-[22px] font-bold leading-tight mt-2">{w.name}</h3>
                  <div className="text-[12px] font-medium text-[#57534E] mt-1">
                    {w.sides} • <span className="font-mono font-bold text-[#DC2626]">{w.deaths}</span>
                  </div>
                </div>
                <div className="hidden sm:grid w-12 h-12 rounded-xl bg-[#F9F8F6] border border-[#E7E5E4] place-items-center text-[11px] font-mono font-bold">{w.years.split("—")[0]}</div>
              </div>
              <p className="text-[13.5px] font-medium leading-relaxed mt-3">{w.desc}</p>
              <p className="text-[13px] leading-relaxed text-[#57534E] mt-2">{w.long}</p>
              <div className="mt-4 flex gap-2">
                <button onClick={() => setPage("map")} className="flex-1 h-9 rounded-full bg-[#0E0E0E] text-white text-[13px] font-semibold">
                  Показать на карте
                </button>
                <button className="h-9 px-4 rounded-full bg-[#F9F8F6] border border-[#E7E5E4] text-[13px] font-medium">Источники</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <QuizBlock
          title="Квиз по войнам"
          questions={[
            { q: "Сколько длилась Столетняя война?", a: ["~30 лет", "~116 лет", "~50 лет", "~200 лет"], correct: 1, explain: "1337—1453 — 116 лет с перемириями." },
            { q: "Чем завершилась Тридцатилетняя война?", a: ["Версалем", "Вестфальским миром", "Венским конгрессом", "Аугсбургским миром"], correct: 1 },
            { q: "Где был пик Наполеоновских войн — 1812?", a: ["Аустерлиц", "Ватерлоо", "Бородино", "Лейпциг"], correct: 2 },
            { q: "Когда началась Вторая мировая в Европе?", a: ["1938", "1939", "1940", "1941"], correct: 1 },
          ]}
        />
      </div>

      <div className="mt-6 rounded-[20px] border border-[#E7E5E4] bg-[#FFFBEB] p-5 flex gap-4 items-start">
        <div className="w-9 h-9 rounded-full bg-[#F59E0B] text-white grid place-items-center shrink-0">!</div>
        <div>
          <div className="font-semibold text-[14px]">Как мы считаем?</div>
          <p className="text-[13px] leading-relaxed text-[#57534E] mt-1">
            Цифры жертв — оценки историков, сильно различаются по источникам. Для мировых войн — прямые военные и гражданские потери Европы. Холодная война — без прямых
            столкновений в Европе, но с прокси-войнами вне её.
          </p>
        </div>
      </div>
    </main>
  )
}
