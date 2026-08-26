import { useState } from "react"

const ERAS = [
  { id: "antiquity", label: "Античность", dates: "800 до н.э. — 476", color: "#1E3A5F", accent: "#3B82F6", desc: "Греческие полисы, Римская империя, зарождение демократии и права.", count: "124 события", img: "https://picsum.photos/seed/antiquity/600/400" },
  { id: "middle", label: "Средневековье", dates: "476 — 1492", color: "#7C2D12", accent: "#DC2626", desc: "Каролинги, крестовые походы, чума и готика. Европа собирается из осколков Рима.", count: "203 события", img: "https://picsum.photos/seed/medieval/600/400" },
  { id: "renaissance", label: "Ренессанс", dates: "1492 — 1648", color: "#854D0E", accent: "#C9A86A", desc: "Гуманизм, книгопечатание, Реформация и открытие мира.", count: "156 событий", img: "https://picsum.photos/seed/renaissance/600/400" },
  { id: "enlight", label: "Эпоха Просвещения", dates: "1648 — 1789", color: "#14532D", accent: "#16A34A", desc: "Абсолютизм, наука, энциклопедисты и революции идей.", count: "98 событий", img: "https://picsum.photos/seed/enlight/600/400" },
  { id: "revolutions", label: "Век революций", dates: "1789 — 1914", color: "#1F2937", accent: "#DC2626", desc: "Наполеон, индустриализация, национализм и империи.", count: "187 событий", img: "https://picsum.photos/seed/revolution/600/400" },
  { id: "modern", label: "Новейшее время", dates: "1914 — сегодня", color: "#0F172A", accent: "#E11D48", desc: "Мировые войны, холодная война, интеграция и ЕС.", count: "245 событий", img: "https://picsum.photos/seed/modern/600/400" },
]

const QUIZ = [
  { q: "В каком году пал Западный Рим?", a: ["410", "476", "800", "1453"], correct: 1 },
  { q: "Кто написал 95 тезисов?", a: ["Кальвин", "Лютер", "Гус", "Эразм"], correct: 1 },
  { q: "Вестфальский мир заложил принцип…", a: ["Прав человека", "Суверенитета", "Разделения властей", "Свободной торговли"], correct: 1 },
]

export default function OverviewPage({ setPage, setEraFilter, setMapYear }: { setPage: (p: any) => void; setEraFilter?: (e: string) => void; setMapYear?: (y: number) => void }) {
  const [quizIdx, setQuizIdx] = useState(0)
  const [quizScore, setQuizScore] = useState(0)
  const [quizAnswered, setQuizAnswered] = useState<number | null>(null)
  const [showQuizResult, setShowQuizResult] = useState(false)

  return (
    <main>
      <section className="max-w-[1400px] mx-auto px-4 md:px-6 pt-8 md:pt-10 pb-6">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6 md:gap-8 items-start">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase font-medium">
              <span className="w-2 h-2 rounded-full bg-[#DC2626] animate-pulse" />
              <span className="text-[#57534E]">Интерактивный справочник</span>
              <span className="hidden sm:inline-flex items-center gap-2 ml-2 pl-2 border-l border-[#E7E5E4]">
                <span className="bg-[#0E0E0E] text-white px-1.5 py-0.5 rounded text-[10px]">6 эпох</span>
                <span className="bg-white border border-[#E7E5E4] px-1.5 py-0.5 rounded text-[10px]">324 события</span>
                <span className="bg-white border border-[#E7E5E4] px-1.5 py-0.5 rounded text-[10px]">42 карты</span>
              </span>
            </div>
            <h1 className="font-display text-[42px] md:text-[64px] lg:text-[72px] font-[700] leading-[0.9] tracking-[-0.03em] mt-4">
              История<br />
              <span className="italic font-normal text-[#DC2626]">Европы</span> —<br />
              от агоры<br />
              до Евросоюза
            </h1>
            <p className="mt-4 text-[16px] md:text-[17px] leading-relaxed text-[#57534E] max-w-[52ch]">
              Большой справочник без воды: хронология, карты с границами по векам, личности и войны — на одном экране. Для студентов, учителей и всех, кто хочет понять, как
              Европа стала собой.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => setPage("timeline")} className="h-11 px-6 rounded-full bg-[#0E0E0E] text-white font-semibold text-[14px] hover:bg-black transition active:scale-[0.98]">
                Начать с хронологии →
              </button>
              <button onClick={() => setPage("map")} className="h-11 px-6 rounded-full bg-white border border-[#E7E5E4] font-medium text-[14px] hover:border-[#0E0E0E] transition">
                Открыть карту Европы
              </button>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4 max-w-[520px] border-t border-[#E7E5E4] pt-4">
              <div><div className="font-display text-[28px] font-bold leading-none">2 800</div><div className="text-[11px] tracking-[0.12em] uppercase text-[#78716C]">лет охвата</div></div>
              <div><div className="font-display text-[28px] font-bold leading-none">47</div><div className="text-[11px] tracking-[0.12em] uppercase text-[#78716C]">карт с границами</div></div>
              <div><div className="font-display text-[28px] font-bold leading-none">12k</div><div className="text-[11px] tracking-[0.12em] uppercase text-[#78716C]">учеников в месяц</div></div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[24px] overflow-hidden bg-white border border-[#E7E5E4] shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
              <div className="aspect-[4/3] md:aspect-[1.15] relative overflow-hidden bg-[#0E0E0E]">
                <img src="https://picsum.photos/seed/europehero/900/700" alt="Европа" className="w-full h-full object-cover opacity-[0.88]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.08em] uppercase">Интерактивная карта • 1815</span>
                  <span className="bg-[#DC2626] text-white px-3 py-1.5 rounded-full text-[11px] font-bold">ВЕНСКИЙ КОНГРЕСС</span>
                </div>
                <div className="absolute left-[18%] top-[32%] w-[14%] h-[10%] rounded-[8px] bg-[#DC2626]/80 border border-white/30 grid place-items-center text-[9px] font-bold text-white">ФРА</div>
                <div className="absolute left-[42%] top-[28%] w-[18%] h-[14%] rounded-[10px] bg-[#1E3A5F]/70 border border-white/20 grid place-items-center text-[9px] font-bold text-white">ГЕРМАНИЯ</div>
                <div className="absolute left-[58%] top-[18%] w-[30%] h-[22%] rounded-[14px] bg-[#14532D]/60 border border-white/20 grid place-items-center text-[9px] font-bold text-white">РОССИЯ</div>
                <div className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl p-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F9F8F6] border border-[#E7E5E4] grid place-items-center text-[11px] font-mono">1815</div>
                  <div className="flex-1">
                    <div className="text-[11px] tracking-[0.12em] uppercase font-semibold text-[#57534E]">Концерт держав</div>
                    <div className="text-[13px] font-medium leading-tight">Европа после Наполеона — баланс сил на 100 лет</div>
                  </div>
                  <button onClick={() => setPage("map")} className="w-8 h-8 rounded-full bg-[#0E0E0E] text-white grid place-items-center">→</button>
                </div>
              </div>
              <div className="p-3 flex items-center gap-2 text-[12px] overflow-x-auto">
                {[
                  { y: 800, l: "Карл" },
                  { y: 1492, l: "Колумб" },
                  { y: 1815, l: "Вена" },
                  { y: 1914, l: "Сараево" },
                  { y: 1989, l: "Стена" },
                ].map((b) => (
                  <button
                    key={b.y}
                    onClick={() => {
                      setMapYear?.(b.y)
                      setPage("map")
                    }}
                    className="shrink-0 px-3 py-1.5 rounded-full border border-[#E7E5E4] hover:border-[#0E0E0E] bg-[#F9F8F6] font-mono text-[12px]"
                  >
                    {b.y} <span className="opacity-60">· {b.l}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="hidden md:flex absolute -right-2 -bottom-6 bg-white border border-[#E7E5E4] rounded-2xl shadow-xl p-3 gap-3 items-center">
              <img src="https://picsum.photos/seed/minimap/100/100" alt="" className="w-12 h-12 rounded-xl object-cover" />
              <div className="pr-2">
                <div className="text-[11px] tracking-[0.12em] uppercase font-semibold">Цитата дня</div>
                <div className="text-[12px] leading-tight max-w-[18ch] italic">«История — это философия в примерах.» — Дионисий</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scrollytelling: Прокрути историю */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
        <div className="rounded-[24px] bg-white border border-[#E7E5E4] overflow-hidden">
          <div className="px-6 md:px-8 pt-6 pb-2">
            <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Прокрути историю</div>
            <h2 className="font-display text-[26px] md:text-[30px] font-bold tracking-tight mt-1">Четыре шага — от агоры до ЕС</h2>
            <p className="text-[13px] text-[#57534E] mt-1 max-w-[60ch]">Слева — условная карта, справа — путь. Визуально подсвечиваются эпохи (статичная демонстрация scrollytelling).</p>
          </div>
          <div className="grid md:grid-cols-[360px_1fr] gap-6 p-6 md:p-8 pt-4">
            {/* sticky map card */}
            <div className="md:sticky md:top-[88px] self-start">
              <div className="w-full h-[200px] rounded-2xl overflow-hidden bg-[#0E0E0E] border border-[#E7E5E4] relative">
                <div className="absolute inset-0 bg-[#DDE7F3]" />
                <div className="absolute inset-[10%] rounded-2xl bg-[#F9F8F6] border border-[#D6D3D1] overflow-hidden">
                  <div className="absolute left-[18%] top-[32%] w-[14%] h-[10%] rounded-[8px] bg-[#DC2626]/80 border border-white/30 grid place-items-center text-[8px] font-bold text-white">ФРА</div>
                  <div className="absolute left-[42%] top-[28%] w-[18%] h-[14%] rounded-[10px] bg-[#1E3A5F]/70 border border-white/20 grid place-items-center text-[8px] font-bold text-white">ГЕР</div>
                  <div className="absolute left-[58%] top-[18%] w-[30%] h-[22%] rounded-[14px] bg-[#14532D]/60 border border-white/20 grid place-items-center text-[8px] font-bold text-white">РОС</div>
                </div>
                <div className="absolute bottom-2 left-2 right-2 bg-white rounded-xl px-3 py-2 flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold">1815</span>
                  <span className="text-[11px] font-semibold">Концерт держав</span>
                </div>
              </div>
              <div className="mt-3 text-[12px] leading-relaxed text-[#57534E]">Карта — учебная схема. Листай шаги справа.</div>
            </div>
            {/* steps with connect line */}
            <div className="relative pl-6">
              <div className="absolute left-[11px] top-2 bottom-2 w-px bg-[#E7E5E4]" />
              {[
                { n: "I", title: "Античность", dates: "800 до н.э. — 476", desc: "Полис, республика, право. Афины и Рим задают язык Европы.", color: "#1E3A5F", active: true },
                { n: "II", title: "Средневековье", dates: "476 — 1492", desc: "Франки, крестовые походы, готика. Европа собирается из осколков.", color: "#7C2D12", active: false },
                { n: "III", title: "Новое время", dates: "1492 — 1914", desc: "Печать, Реформация, Просвещение, империи и революции.", color: "#14532D", active: false },
                { n: "IV", title: "Сегодня", dates: "1914 — 2024", desc: "Мировые войны, холодная война, ЕС — 27 стран и 450 млн людей.", color: "#0F172A", active: false },
              ].map((s) => (
                <div key={s.n} className={`relative pl-6 pb-6 last:pb-0 ${s.active ? "" : "opacity-90"}`}>
                  <div className={`absolute left-0 top-1 w-6 h-6 rounded-full grid place-items-center text-[11px] font-bold border-2 ${s.active ? "bg-[#DC2626] text-white border-[#DC2626]" : "bg-white text-[#57534E] border-[#E7E5E4]"}`}>{s.n}</div>
                  <div className={`rounded-2xl border p-4 ${s.active ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-[#F9F8F6] border-[#E7E5E4]"}`}>
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${s.active ? "bg-[#DC2626]" : ""}`} style={!s.active ? { background: s.color } : undefined} />
                      <span className={`text-[11px] font-mono ${s.active ? "text-white/70" : "text-[#78716C]"}`}>{s.dates}</span>
                    </div>
                    <div className="font-display font-bold text-[16px] mt-1">{s.title}</div>
                    <div className={`text-[13px] leading-relaxed mt-1 ${s.active ? "text-white/70" : "text-[#57534E]"}`}>{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="font-display text-[28px] md:text-[36px] font-bold tracking-tight leading-none">Шесть эпох</h2>
          <button onClick={() => setPage("timeline")} className="hidden md:inline-flex text-[13px] font-semibold underline decoration-[#DC2626] underline-offset-4">
            Смотреть всю хронологию →
          </button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {ERAS.map((e) => (
            <button
              key={e.id}
              onClick={() => {
                setEraFilter?.(e.id)
                setPage("timeline")
              }}
              className="group text-left rounded-[20px] overflow-hidden bg-white border border-[#E7E5E4] hover:border-[#0E0E0E] transition shadow-sm hover:shadow-lg"
            >
              <div className="h-[160px] relative overflow-hidden">
                <img src={e.img} alt={e.label} className="w-full h-full object-cover group-hover:scale-[1.04] transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full text-[11px] font-mono font-medium">{e.dates}</div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="text-white font-display text-[22px] font-bold leading-none drop-shadow">{e.label}</span>
                  <span className="bg-white text-[#0E0E0E] w-8 h-8 grid place-items-center rounded-full">→</span>
                </div>
              </div>
              <div className="p-4">
                <p className="text-[13.5px] leading-relaxed text-[#57534E] line-clamp-2">{e.desc}</p>
                <div className="mt-3 flex items-center gap-2 text-[11px] font-mono">
                  <span className="px-2 py-1 rounded-full bg-[#F9F8F6] border border-[#E7E5E4]">{e.count}</span>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: e.accent }} />
                  <span className="text-[#78716C]">{e.dates.split("—")[0]} →</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 grid lg:grid-cols-[1.4fr_0.9fr] gap-6">
        <div className="rounded-[24px] bg-[#0E0E0E] text-[#F9F8F6] p-6 md:p-8 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-[320px] h-[320px] rounded-full bg-[#DC2626]/20 blur-3xl" />
          <div className="relative">
            <div className="text-[11px] tracking-[0.14em] uppercase opacity-60">Как это устроено</div>
            <h3 className="font-display text-[30px] md:text-[36px] font-bold leading-[0.95] mt-2">
              Учись как <span className="italic font-normal text-[#C9A86A]">историки</span>:<br />карты, источники, связи
            </h3>
            <div className="mt-6 grid sm:grid-cols-3 gap-4">
              {[
                { n: "01", t: "Сравнивай карты", d: "Ползунок времени меняет границы на глазах." },
                { n: "02", t: "Читай документы", d: "Хартии, договоры, речи — в оригиналах." },
                { n: "03", t: "Спорь и проверяй", d: "Тесты после каждой эпохи закрепляют." },
              ].map((b) => (
                <div key={b.n} className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <div className="text-[11px] font-mono opacity-60">{b.n}</div>
                  <div className="font-semibold mt-1">{b.t}</div>
                  <div className="text-[13px] leading-relaxed opacity-70 mt-1">{b.d}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setPage("culture")} className="h-10 px-5 rounded-full bg-white text-[#0E0E0E] font-semibold text-sm">
                Исследовать культуру
              </button>
              <button onClick={() => setPage("wars")} className="h-10 px-5 rounded-full border border-white/20 font-medium text-sm hover:bg-white/10">
                Атлас войн
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-[24px] bg-white border border-[#E7E5E4] p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Быстрый тест • {quizIdx + 1} / {QUIZ.length}</div>
            <span className="text-[11px] font-mono bg-[#F9F8F6] border border-[#E7E5E4] px-2 py-1 rounded-full">{quizScore} баллов</span>
          </div>
          {!showQuizResult ? (
            <>
              <h4 className="font-display text-[22px] font-bold leading-tight mt-3">{QUIZ[quizIdx].q}</h4>
              <div className="mt-4 grid gap-2">
                {QUIZ[quizIdx].a.map((opt, i) => {
                  const isCorrect = i === QUIZ[quizIdx].correct
                  const isSelected = quizAnswered === i
                  let cls = "w-full text-left px-4 py-3 rounded-2xl border text-[14px] font-medium transition "
                  if (quizAnswered === null) cls += "bg-[#F9F8F6] border-[#E7E5E4] hover:border-[#0E0E0E] hover:bg-white"
                  else if (isSelected && isCorrect) cls += "bg-[#16A34A] text-white border-[#16A34A]"
                  else if (isSelected && !isCorrect) cls += "bg-[#DC2626] text-white border-[#DC2626]"
                  else if (!isSelected && isCorrect) cls += "bg-[#16A34A]/10 border-[#16A34A] text-[#14532D]"
                  else cls += "bg-white border-[#E7E5E4] opacity-60"
                  return (
                    <button key={opt} disabled={quizAnswered !== null} onClick={() => { setQuizAnswered(i); if (isCorrect) setQuizScore((s) => s + 1) }} className={cls}>
                      {String.fromCharCode(65 + i)}. {opt}
                    </button>
                  )
                })}
              </div>
              <div className="mt-4 flex gap-2">
                {quizAnswered !== null && quizIdx < QUIZ.length - 1 && (
                  <button onClick={() => { setQuizIdx((v) => v + 1); setQuizAnswered(null) }} className="flex-1 h-10 rounded-full bg-[#0E0E0E] text-white font-semibold">
                    Далее →
                  </button>
                )}
                {quizAnswered !== null && quizIdx === QUIZ.length - 1 && (
                  <button onClick={() => setShowQuizResult(true)} className="flex-1 h-10 rounded-full bg-[#0E0E0E] text-white font-semibold">
                    Результат
                  </button>
                )}
                {quizAnswered === null && <span className="text-[12px] text-[#78716C]">Выбери ответ, чтобы продолжить</span>}
              </div>
            </>
          ) : (
            <div className="text-center py-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#0E0E0E] text-white grid place-items-center text-xl font-bold">{quizScore}/{QUIZ.length}</div>
              <div className="font-display text-xl font-bold mt-3">{quizScore === QUIZ.length ? "Блестяще!" : quizScore >= 1 ? "Неплохо!" : "Попробуй ещё"}</div>
              <p className="text-[13px] text-[#57534E] mt-1">Ты ответил на {quizScore} из {QUIZ.length} верно.</p>
              <button onClick={() => { setQuizIdx(0); setQuizScore(0); setQuizAnswered(null); setShowQuizResult(false) }} className="mt-4 h-10 px-6 rounded-full border border-[#E7E5E4] font-medium">
                Пройти заново
              </button>
            </div>
          )}
          <div className="mt-4 pt-4 border-t border-[#E7E5E4] flex items-center gap-2 text-[11px] font-mono text-[#78716C]">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]" /> 12 482 прошли сегодня
          </div>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-4 md:px-6 pb-8">
        <div className="rounded-[24px] border border-[#E7E5E4] bg-white p-4 md:p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F9F8F6] border border-[#E7E5E4] grid place-items-center">◐</div>
            <div>
              <div className="font-semibold text-[14px]">Учишься в группе?</div>
              <div className="text-[13px] text-[#57534E]">Скачай постеры эпох и карточки личностей для печати — PDF, A3.</div>
            </div>
          </div>
          <button className="h-10 px-5 rounded-full bg-[#0E0E0E] text-white font-semibold text-sm">Скачать материалы</button>
        </div>
      </section>
    </main>
  )
}
