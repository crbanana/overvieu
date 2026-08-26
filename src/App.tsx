import { useState, useEffect, useMemo } from "react"
import "./index.css"

// --- TYPES ---
type Page = "overview" | "timeline" | "map" | "figures" | "culture" | "wars"

// --- DATA ---
const ERAS = [
  { id: "antiquity", label: "Античность", dates: "800 до н.э. — 476", color: "#1E3A5F", accent: "#3B82F6", desc: "Греческие полисы, Римская империя, зарождение демократии и права.", count: "124 события", img: "https://picsum.photos/seed/antiquity/600/400" },
  { id: "middle", label: "Средневековье", dates: "476 — 1492", color: "#7C2D12", accent: "#DC2626", desc: "Каролинги, крестовые походы, чума и готика. Европа собирается из осколков Рима.", count: "203 события", img: "https://picsum.photos/seed/medieval/600/400" },
  { id: "renaissance", label: "Ренессанс", dates: "1492 — 1648", color: "#854D0E", accent: "#C9A86A", desc: "Гуманизм, книгопечатание, Реформация и открытие мира.", count: "156 событий", img: "https://picsum.photos/seed/renaissance/600/400" },
  { id: "enlight", label: "Эпоха Просвещения", dates: "1648 — 1789", color: "#14532D", accent: "#16A34A", desc: "Абсолютизм, наука, энциклопедисты и революции идей.", count: "98 событий", img: "https://picsum.photos/seed/enlight/600/400" },
  { id: "revolutions", label: "Век революций", dates: "1789 — 1914", color: "#1F2937", accent: "#DC2626", desc: "Наполеон, индустриализация, национализм и империи.", count: "187 событий", img: "https://picsum.photos/seed/revolution/600/400" },
  { id: "modern", label: "Новейшее время", dates: "1914 — сегодня", color: "#0F172A", accent: "#E11D48", desc: "Мировые войны, холодная война, интеграция и ЕС.", count: "245 событий", img: "https://picsum.photos/seed/modern/600/400" },
]

const TIMELINE = [
  { year: -776, era: "antiquity", title: "Первые Олимпийские игры", desc: "В Олимпии проходят игры в честь Зевса — начало греческого летосчисления.", tag: "Греция" },
  { year: -509, era: "antiquity", title: "Римская республика", desc: "Свержение Тарквиния Гордого. SPQR — сенат и народ Рима.", tag: "Рим" },
  { year: -44, era: "antiquity", title: "Убийство Цезаря", desc: "Мартовские иды. Конец республики, начало империи.", tag: "Рим" },
  { year: 800, era: "middle", title: "Карл Великий — император", desc: "Папа Лев III коронует Карла в Риме. Возрождение империи на западе.", tag: "Франки" },
  { year: 1066, era: "middle", title: "Нормандское завоевание", desc: "Вильгельм Завоеватель разбивает англосаксов при Гастингсе.", tag: "Англия" },
  { year: 1096, era: "middle", title: "Первый крестовый поход", desc: "Deus vult — поход на Иерусалим меняет Средиземноморье.", tag: "Крестовые походы" },
  { year: 1440, era: "renaissance", title: "Печатный станок Гутенберга", desc: "Революция информации. Книги становятся массовыми.", tag: "Технологии" },
  { year: 1492, era: "renaissance", title: "Колумб и падение Гранады", desc: "Конец Реконкисты и начало трансатлантической эпохи.", tag: "Открытия" },
  { year: 1517, era: "renaissance", title: "95 тезисов Лютера", desc: "Реформация раскалывает христианский мир.", tag: "Религия" },
  { year: 1648, era: "enlight", title: "Вестфальский мир", desc: "Рождение системы суверенных государств.", tag: "Дипломатия" },
  { year: 1687, era: "enlight", title: "Ньютон — Principia", desc: "Законы механики и всемирного тяготения.", tag: "Наука" },
  { year: 1789, era: "revolutions", title: "Взятие Бастилии", desc: "Начало Великой французской революции.", tag: "Франция" },
  { year: 1804, era: "revolutions", title: "Кодекс Наполеона", desc: "Право, которое переживёт империю.", tag: "Право" },
  { year: 1848, era: "revolutions", title: "Весна народов", desc: "Волна революций от Парижа до Вены.", tag: "Революции" },
  { year: 1914, era: "modern", title: "Выстрелы в Сараево", desc: "Начало Великой войны, конец четырёх империй.", tag: "WWI" },
  { year: 1945, era: "modern", title: "Капитуляция Германии", desc: "Европа в руинах и начало биполярного мира.", tag: "WWII" },
  { year: 1957, era: "modern", title: "Римский договор", desc: "ЕЭС — шесть стран закладывают будущий Евросоюз.", tag: "Интеграция" },
  { year: 1989, era: "modern", title: "Падение Берлинской стены", desc: "Символ конца холодной войны.", tag: "Холодная война" },
]

const FIGURES = [
  { name: "Перикл", years: "495—429 до н.э.", role: "Стратег Афин", era: "antiquity", bio: "Золотой век Афин, Парфенон, демократия.", img: "https://picsum.photos/seed/pericles/400/400", color: "#1E3A5F" },
  { name: "Август", years: "63 до н.э.—14 н.э.", role: "Первый император Рима", era: "antiquity", bio: "Pax Romana, реформы, превратил Рим из кирпича в мрамор.", img: "https://picsum.photos/seed/augustus/400/400", color: "#1E3A5F" },
  { name: "Карл Великий", years: "742—814", role: "Король франков", era: "middle", bio: "Объединил большую часть Запада, каролингское возрождение.", img: "https://picsum.photos/seed/charlemagne/400/400", color: "#7C2D12" },
  { name: "Хильдегарда Бингенская", years: "1098—1179", role: "Аббатиса, учёная", era: "middle", bio: "Мистик, композитор, энциклопедист XII века.", img: "https://picsum.photos/seed/hildegard/400/400", color: "#7C2D12" },
  { name: "Леонардо да Винчи", years: "1452—1519", role: "Полимат", era: "renaissance", bio: "Живопись, анатомия, инженерия — человек Ренессанса.", img: "https://picsum.photos/seed/leonardo/400/400", color: "#854D0E" },
  { name: "Мартин Лютер", years: "1483—1546", role: "Реформатор", era: "renaissance", bio: "Перевод Библии, 95 тезисов, новый христианский мир.", img: "https://picsum.photos/seed/luther/400/400", color: "#854D0E" },
  { name: "Екатерина II", years: "1729—1796", role: "Императрица России", era: "enlight", bio: "Просвещённый абсолютизм, расширение империи.", img: "https://picsum.photos/seed/catherine/400/400", color: "#14532D" },
  { name: "Вольтер", years: "1694—1778", role: "Философ", era: "enlight", bio: "Терпимость, критика церкви, энциклопедия.", img: "https://picsum.photos/seed/voltaire/400/400", color: "#14532D" },
  { name: "Наполеон Бонапарт", years: "1769—1821", role: "Император французов", era: "revolutions", bio: "Кодекс, войны, национализм — перекроил карту Европы.", img: "https://picsum.photos/seed/napoleon/400/400", color: "#1F2937" },
  { name: "Ада Лавлейс", years: "1815—1852", role: "Математик", era: "revolutions", bio: "Первый алгоритм для аналитической машины Бэббиджа.", img: "https://picsum.photos/seed/ada/400/400", color: "#1F2937" },
  { name: "Черчилль", years: "1874—1965", role: "Премьер Британии", era: "modern", bio: "Речи в 1940-м удержали Британию в войне.", img: "https://picsum.photos/seed/churchill/400/400", color: "#0F172A" },
  { name: "Симона Вейль", years: "1927—2017", role: "Политик, узница", era: "modern", bio: "Пережила Освенцим, первая глава Европарламента.", img: "https://picsum.photos/seed/veil/400/400", color: "#0F172A" },
]

const WARS = [
  { name: "Столетняя война", years: "1337—1453", sides: "Англия vs Франция", deaths: "~3 млн", desc: "Азенкур, Жанна д’Арк, рождение наций.", long: "Серия конфликтов за французский престол сформировала английскую и французскую идентичности." },
  { name: "Тридцатилетняя война", years: "1618—1648", sides: "Католики vs Протестанты", deaths: "~8 млн", desc: "Самая кровавая война до мировых — 30 лет опустошения Германии.", long: "Вестфальский мир закрепил суверенитет и баланс сил." },
  { name: "Наполеоновские войны", years: "1803—1815", sides: "Франция vs Коалиции", deaths: "~6 млн", desc: "От Аустерлица до Ватерлоо. Кодекс и национализм.", long: "Наполеон экспортировал революцию штыком, Европа ответила национализмом." },
  { name: "Первая мировая", years: "1914—1918", sides: "Антанта vs Центральные", deaths: "~20 млн", desc: "Окопы, газ, распад четырёх империй.", long: "Конец Belle Époque, Версаль заложил следующую войну." },
  { name: "Вторая мировая", years: "1939—1945", sides: "Антигитлеровская коалиция vs Ось", deaths: "~70 млн", desc: "Холокост, высадка в Нормандии, Ялта.", long: "Тотальная война, геноцид и ядерное оружие. Рождение ООН и ЕС." },
  { name: "Холодная война", years: "1947—1991", sides: "НАТО vs ОВД", deaths: "прокси-войны", desc: "Берлин, Куба, космос. Война без прямых выстрелов в Европе.", long: "Железный занавес, гонка вооружений и мирное падение стены." },
]

const CULTURE = [
  { title: "Готика", period: "XII—XVI вв.", desc: "Стрельчатые арки, витражи и стремление ввысь. Соборы как учебники в камне.", img: "https://picsum.photos/seed/gothic/600/400", stat: "120м", statLabel: "высота в Бове" },
  { title: "Книгопечатание", period: "1440", desc: "Гутенберг делает знание тиражируемым. Тираж Библии — 180 экз.", img: "https://picsum.photos/seed/printing/600/400", stat: "12 млн", statLabel: "книг к 1500 г." },
  { title: "Опера", period: "1598, Флоренция", desc: "Камерата Барди изобретает спектакль где поют всё. Монтеверди, Моцарт, Вагнер.", img: "https://picsum.photos/seed/opera/600/400", stat: "400+", statLabel: "оперных театров" },
  { title: "Просвещение", period: "1680—1800", desc: "Энциклопедия Дидро — 28 томов, 71 000 статей. Разум против традиции.", img: "https://picsum.photos/seed/encyclo/600/400", stat: "35 томов", statLabel: "Энциклопедии" },
  { title: "Баухауз", period: "1919—1933", desc: "Гропиус в Веймаре: форма следует за функцией. Сталь, стекло, отсутствие орнамента.", img: "https://picsum.photos/seed/bauhaus/600/400", stat: "1 336", statLabel: "студентов" },
  { title: "Кино Европы", period: "1895 — сегодня", desc: "От Люмьеров до новой волны. Канны с 1946 года.", img: "https://picsum.photos/seed/cinema/600/400", stat: "2 500", statLabel: "фильмов в год" },
]

const MAP_STATES: Record<number, { label: string, desc: string, empires: { name: string, col: string, left: string, top: string, w: string, h: string }[] }> = {
  500: { label: "Раннее Средневековье", desc: "Франки, Византия и лангобарды делят наследие Рима.", empires: [{ name: "Франки", col: "#7C2D12", left: "32%", top: "38%", w: "22%", h: "28%" }, { name: "Византия", col: "#1E3A5F", left: "58%", top: "52%", w: "26%", h: "22%" }] },
  800: { label: "Империя Карла", desc: "Каролинги контролируют запад, Византия — восток.", empires: [{ name: "Каролинги", col: "#9A3412", left: "30%", top: "30%", w: "28%", h: "36%" }, { name: "Византия", col: "#1E40AF", left: "60%", top: "48%", w: "24%", h: "24%" }] },
  1200: { label: "Высокое Средневековье", desc: "Священная Римская империя, Франция и Реконкиста.", empires: [{ name: "СРИ", col: "#854D0E", left: "38%", top: "32%", w: "20%", h: "30%" }, { name: "Франция", col: "#1E3A5F", left: "28%", top: "38%", w: "14%", h: "18%" }] },
  1492: { label: "Канун Нового времени", desc: "Османы берут Константинополь (1453), Москва собирает Русь.", empires: [{ name: "Османы", col: "#9F1239", left: "58%", top: "48%", w: "28%", h: "26%" }, { name: "Габсбурги", col: "#CA8A04", left: "38%", top: "36%", w: "16%", h: "20%" }] },
  1815: { label: "Венская система", desc: "Наполеон разбит, Европа — концерт держав.", empires: [{ name: "Россия", col: "#14532D", left: "62%", top: "18%", w: "28%", h: "42%" }, { name: "Британия", col: "#1E3A5F", left: "22%", top: "30%", w: "10%", h: "22%" }, { name: "Франция", col: "#7C2D12", left: "30%", top: "40%", w: "14%", h: "14%" }] },
  1914: { label: "Перед катастрофой", desc: "Антанта и Тройственный союз. Пороховая бочка Балкан.", empires: [{ name: "Россия", col: "#14532D", left: "62%", top: "18%", w: "26%", h: "40%" }, { name: "Германия", col: "#27272A", left: "40%", top: "32%", w: "16%", h: "18%" }] },
  1945: { label: "Ялта", desc: "Железный занавес опускается. Две Германии.", empires: [{ name: "СССР", col: "#991B1B", left: "60%", top: "16%", w: "30%", h: "44%" }, { name: "США/Британия", col: "#1E3A5F", left: "20%", top: "30%", w: "18%", h: "28%" }] },
  2024: { label: "Европейский союз", desc: "27 стран, 450 млн человек, Шенген и евро.", empires: [{ name: "ЕС", col: "#1D4ED8", left: "28%", top: "28%", w: "36%", h: "32%" }, { name: "Великобритания", col: "#334155", left: "24%", top: "32%", w: "8%", h: "10%" }] },
}

const QUIZ = [
  { q: "В каком году пал Западный Рим?", a: ["410", "476", "800", "1453"], correct: 1 },
  { q: "Кто написал 95 тезисов?", a: ["Кальвин", "Лютер", "Гус", "Эразм"], correct: 1 },
  { q: "Вестфальский мир заложил принцип…", a: ["Прав человека", "Суверенитета", "Разделения властей", "Свободной торговли"], correct: 1 },
]

export function App() {
  return <EuropaApp />
}
export default App

export function AppWrapper() { return <EuropaApp /> }

function EuropaApp() {
  const [page, setPage] = useState<Page>("overview")
  const [eraFilter, setEraFilter] = useState<string>("all")
  const [figureSearch, setFigureSearch] = useState("")
  const [figureEra, setFigureEra] = useState("all")
  const [selectedFigure, setSelectedFigure] = useState<typeof FIGURES[0] | null>(null)
  const [mapYear, setMapYear] = useState(1815)
  const [quizIdx, setQuizIdx] = useState(0)
  const [quizScore, setQuizScore] = useState(0)
  const [quizAnswered, setQuizAnswered] = useState<number | null>(null)
  const [showQuizResult, setShowQuizResult] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  // lock body scroll when modal open
  useEffect(() => {
    if (selectedFigure) document.body.style.overflow = "hidden"
    else document.body.style.overflow = ""
  }, [selectedFigure])

  const filteredTimeline = useMemo(() => eraFilter === "all" ? TIMELINE : TIMELINE.filter(t => t.era === eraFilter), [eraFilter])
  const filteredFigures = useMemo(() => FIGURES.filter(f => {
    const okSearch = !figureSearch || f.name.toLowerCase().includes(figureSearch.toLowerCase()) || f.role.toLowerCase().includes(figureSearch.toLowerCase())
    const okEra = figureEra === "all" || f.era === figureEra
    return okSearch && okEra
  }), [figureSearch, figureEra])

  const years = Object.keys(MAP_STATES).map(Number).sort((a,b)=>a-b)
  const mapData = MAP_STATES[years.reduce((prev,curr)=> Math.abs(curr-mapYear) < Math.abs(prev-mapYear) ? curr : prev)]

  const navItems: { id: Page, label: string }[] = [
    { id: "overview", label: "Обзор" },
    { id: "timeline", label: "Хронология" },
    { id: "map", label: "Карта" },
    { id: "figures", label: "Личности" },
    { id: "culture", label: "Культура" },
    { id: "wars", label: "Войны" },
  ]

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#0E0E0E] selection:bg-[#DC2626]/20">
      {/* Top bar */}
      <div className="bg-[#0E0E0E] text-[#F9F8F6] text-[11px] tracking-[0.14em] uppercase">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-7 flex items-center justify-between">
          <span className="opacity-60 hidden md:inline">Historia Europae • Справочник с 800 до н.э. до наших дней • 2 800 лет на одной странице</span>
          <span className="opacity-60 md:hidden">2 800 лет истории Европы</span>
          <span className="flex items-center gap-3">
            <span className="hidden sm:inline opacity-60">Доступно офлайн • Обновлено 2024</span>
            <span className="bg-[#DC2626] px-2 py-0.5 rounded text-white font-bold">НОВОЕ</span>
          </span>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#F9F8F6]/90 backdrop-blur-xl border-b border-[#E7E5E4]">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-[64px] flex items-center gap-6">
          <button onClick={() => setPage("overview")} className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 bg-[#0E0E0E] text-[#F9F8F6] grid place-items-center rounded-[9px] font-display font-bold text-[18px] leading-none">H<span className="text-[#DC2626]">.</span></div>
            <div className="text-left hidden sm:block">
              <div className="font-display font-bold text-[17px] leading-none tracking-tight">HISTORIA<br /><span className="font-normal italic">Europae</span></div>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1 ml-2">
            {navItems.map(n => (
              <button
                key={n.id}
                onClick={() => setPage(n.id)}
                className={`px-3.5 py-2 rounded-full text-[13.5px] font-medium transition ${page === n.id ? "bg-[#0E0E0E] text-white" : "hover:bg-[#E7E5E4] text-[#44403C]"}`}
              >{n.label}</button>
            ))}
          </nav>

          <div className="flex-1 hidden md:flex items-center justify-end gap-3">
            <div className="relative w-[320px] max-w-[36vw]">
              <input value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} placeholder="Поиск по событиям, личностям, войнам…" className="w-full h-9 pl-9 pr-3 rounded-full bg-white border border-[#E7E5E4] text-[13px] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#0E0E0E] focus:ring-2 focus:ring-[#0E0E0E]/10" />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A8A29E]">⌕</span>
            </div>
            <button onClick={() => setPage("timeline")} className="h-9 px-4 rounded-full bg-[#DC2626] text-white text-[13px] font-semibold hover:bg-[#B91C1C] transition active:scale-[0.98]">Изучать</button>
          </div>

          <button onClick={() => setMobileNav(v=>!v)} className="lg:hidden ml-auto w-9 h-9 grid place-items-center rounded-full border border-[#E7E5E4] bg-white">{mobileNav ? "✕" : "☰"}</button>
        </div>
        {mobileNav && (
          <div className="lg:hidden border-t border-[#E7E5E4] bg-white px-4 py-3 flex flex-wrap gap-2">
            {navItems.map(n => (
              <button key={n.id} onClick={() => { setPage(n.id); setMobileNav(false)}} className={`px-4 py-2 rounded-full text-sm font-medium border ${page===n.id ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-[#F9F8F6] border-[#E7E5E4]"}`}>{n.label}</button>
            ))}
          </div>
        )}
      </header>

      {/* OVERVIEW */}
      {page === "overview" && (
        <main>
          {/* Hero */}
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
                  Большой справочник без воды: хронология, карты с границами по векам, личности и войны — на одном экране. Для студентов, учителей и всех, кто хочет понять, как Европа стала собой.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button onClick={() => setPage("timeline")} className="h-11 px-6 rounded-full bg-[#0E0E0E] text-white font-semibold text-[14px] hover:bg-black transition active:scale-[0.98]">Начать с хронологии →</button>
                  <button onClick={() => setPage("map")} className="h-11 px-6 rounded-full bg-white border border-[#E7E5E4] font-medium text-[14px] hover:border-[#0E0E0E] transition">Открыть карту Европы</button>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-4 max-w-[520px] border-t border-[#E7E5E4] pt-4">
                  <div><div className="font-display text-[28px] font-bold leading-none">2 800</div><div className="text-[11px] tracking-[0.12em] uppercase text-[#78716C]">лет охвата</div></div>
                  <div><div className="font-display text-[28px] font-bold leading-none">47</div><div className="text-[11px] tracking-[0.12em] uppercase text-[#78716C]">карт с границами</div></div>
                  <div><div className="font-display text-[28px] font-bold leading-none">12k</div><div className="text-[11px] tracking-[0.12em] uppercase text-[#78716C]">учеников в месяц</div></div>
                </div>
              </div>

              {/* Hero visual */}
              <div className="relative">
                <div className="rounded-[24px] overflow-hidden bg-white border border-[#E7E5E4] shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
                  <div className="aspect-[4/3] md:aspect-[1.15] relative overflow-hidden bg-[#0E0E0E]">
                    <img src="https://picsum.photos/seed/europehero/900/700" alt="Европа" className="w-full h-full object-cover opacity-[0.88]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.08em] uppercase">Интерактивная карта • 1815</span>
                      <span className="bg-[#DC2626] text-white px-3 py-1.5 rounded-full text-[11px] font-bold">ВЕНСКИЙ КОНГРЕСС</span>
                    </div>
                    {/* fake map overlays */}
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
                      { y: 800, l: "Карл" }, { y: 1492, l: "Колумб" }, { y: 1815, l: "Вена" }, { y: 1914, l: "Сараево" }, { y: 1989, l: "Стена" }
                    ].map(b => (
                      <button key={b.y} onClick={() => { setMapYear(b.y); setPage("map") }} className="shrink-0 px-3 py-1.5 rounded-full border border-[#E7E5E4] hover:border-[#0E0E0E] bg-[#F9F8F6] font-mono text-[12px]">{b.y} <span className="opacity-60">· {b.l}</span></button>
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

          {/* Eras grid */}
          <section className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
            <div className="flex items-end justify-between gap-4 mb-6">
              <h2 className="font-display text-[28px] md:text-[36px] font-bold tracking-tight leading-none">Шесть эпох</h2>
              <button onClick={() => setPage("timeline")} className="hidden md:inline-flex text-[13px] font-semibold underline decoration-[#DC2626] underline-offset-4">Смотреть всю хронологию →</button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {ERAS.map(e => (
                <button key={e.id} onClick={() => { setEraFilter(e.id); setPage("timeline") }} className="group text-left rounded-[20px] overflow-hidden bg-white border border-[#E7E5E4] hover:border-[#0E0E0E] transition shadow-sm hover:shadow-lg">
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

          {/* Split feature + quiz */}
          <section className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 grid lg:grid-cols-[1.4fr_0.9fr] gap-6">
            <div className="rounded-[24px] bg-[#0E0E0E] text-[#F9F8F6] p-6 md:p-8 relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-[320px] h-[320px] rounded-full bg-[#DC2626]/20 blur-3xl" />
              <div className="relative">
                <div className="text-[11px] tracking-[0.14em] uppercase opacity-60">Как это устроено</div>
                <h3 className="font-display text-[30px] md:text-[36px] font-bold leading-[0.95] mt-2">Учись как <span className="italic font-normal text-[#C9A86A]">историки</span>:<br />карты, источники, связи</h3>
                <div className="mt-6 grid sm:grid-cols-3 gap-4">
                  {[
                    { n: "01", t: "Сравнивай карты", d: "Ползунок времени меняет границы на глазах." },
                    { n: "02", t: "Читай документы", d: "Хартии, договоры, речи — в оригиналах." },
                    { n: "03", t: "Спорь и проверяй", d: "Тесты после каждой эпохи закрепляют." },
                  ].map(b => (
                    <div key={b.n} className="rounded-2xl bg-white/5 border border-white/10 p-4">
                      <div className="text-[11px] font-mono opacity-60">{b.n}</div>
                      <div className="font-semibold mt-1">{b.t}</div>
                      <div className="text-[13px] leading-relaxed opacity-70 mt-1">{b.d}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setPage("culture")} className="h-10 px-5 rounded-full bg-white text-[#0E0E0E] font-semibold text-sm">Исследовать культуру</button>
                  <button onClick={() => setPage("wars")} className="h-10 px-5 rounded-full border border-white/20 font-medium text-sm hover:bg-white/10">Атлас войн</button>
                </div>
              </div>
            </div>

            {/* Quiz card */}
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
                      return <button key={opt} disabled={quizAnswered !== null} onClick={() => { setQuizAnswered(i); if (isCorrect) setQuizScore(s=>s+1)}} className={cls}>{String.fromCharCode(65+i)}. {opt}</button>
                    })}
                  </div>
                  <div className="mt-4 flex gap-2">
                    {quizAnswered !== null && quizIdx < QUIZ.length - 1 && <button onClick={() => { setQuizIdx(v=>v+1); setQuizAnswered(null)}} className="flex-1 h-10 rounded-full bg-[#0E0E0E] text-white font-semibold">Далее →</button>}
                    {quizAnswered !== null && quizIdx === QUIZ.length - 1 && <button onClick={() => setShowQuizResult(true)} className="flex-1 h-10 rounded-full bg-[#0E0E0E] text-white font-semibold">Результат</button>}
                    {quizAnswered === null && <span className="text-[12px] text-[#78716C]">Выбери ответ, чтобы продолжить</span>}
                  </div>
                </>
              ) : (
                <div className="text-center py-6">
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#0E0E0E] text-white grid place-items-center text-xl font-bold">{quizScore}/{QUIZ.length}</div>
                  <div className="font-display text-xl font-bold mt-3">{quizScore === QUIZ.length ? "Блестяще!" : quizScore >= 1 ? "Неплохо!" : "Попробуй ещё"}</div>
                  <p className="text-[13px] text-[#57534E] mt-1">Ты ответил на {quizScore} из {QUIZ.length} верно. Открой хронологию, чтобы подтянуть знания.</p>
                  <button onClick={() => { setQuizIdx(0); setQuizScore(0); setQuizAnswered(null); setShowQuizResult(false)}} className="mt-4 h-10 px-6 rounded-full border border-[#E7E5E4] font-medium">Пройти заново</button>
                </div>
              )}
              <div className="mt-4 pt-4 border-t border-[#E7E5E4] flex items-center gap-2 text-[11px] font-mono text-[#78716C]">
                <span className="w-2 h-2 rounded-full bg-[#16A34A]" /> 12 482 прошли сегодня
              </div>
            </div>
          </section>

          {/* Footer teaser */}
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
      )}

      {/* TIMELINE */}
      {page === "timeline" && (
        <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 md:py-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Хронология • 776 до н.э. — 2024</div>
              <h1 className="font-display text-[34px] md:text-[48px] font-bold tracking-tight leading-none mt-2">Лента <span className="italic font-normal">времени</span></h1>
              <p className="text-[14px] text-[#57534E] mt-2 max-w-[60ch]">Фильтруй по эпохам, кликай на событие — внизу раскроется карточка с контекстом и связями.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setEraFilter("all")} className={`px-4 py-2 rounded-full text-[13px] font-medium border ${eraFilter==="all" ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-white border-[#E7E5E4]"}`}>Все эпохи</button>
              {ERAS.map(e => (
                <button key={e.id} onClick={() => setEraFilter(e.id)} className={`px-3 py-2 rounded-full text-[13px] font-medium border flex items-center gap-2 ${eraFilter===e.id ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-white border-[#E7E5E4]"}`}>
                  <span className="w-2 h-2 rounded-full" style={{ background: e.accent }} />{e.label}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal era bar */}
          <div className="mt-6 rounded-2xl bg-white border border-[#E7E5E4] p-2 flex gap-2 overflow-x-auto">
            {ERAS.map(e => (
              <div key={e.id} className="shrink-0 flex-1 min-w-[140px] rounded-xl p-3 text-white relative overflow-hidden" style={{ background: e.color }}>
                <div className="text-[11px] font-mono opacity-80">{e.dates}</div>
                <div className="font-semibold text-[13px] leading-tight mt-1">{e.label}</div>
                <div className="text-[11px] opacity-70">{e.count}</div>
              </div>
            ))}
          </div>

          {/* Timeline spine */}
          <div className="mt-6 md:mt-8 grid lg:grid-cols-[1fr_340px] gap-6">
            <div className="relative">
              <div className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-px bg-[#E7E5E4] -translate-x-1/2 hidden md:block" />
              <div className="absolute left-[14px] top-0 bottom-0 w-px bg-[#E7E5E4] md:hidden" />
              <div className="space-y-5">
                {filteredTimeline.map((ev, idx) => {
                  const isLeft = idx % 2 === 0
                  const era = ERAS.find(e => e.id === ev.era)!
                  return (
                    <div key={ev.year} className={`relative flex ${isLeft ? "md:justify-start" : "md:justify-end"} `}>
                      {/* dot */}
                      <div className="absolute left-0 md:left-1/2 top-6 w-[28px] h-[28px] rounded-full bg-white border-2 border-[#0E0E0E] grid place-items-center -translate-x-0 md:-translate-x-1/2 z-10">
                        <span className="w-2 h-2 rounded-full" style={{ background: era.accent }} />
                      </div>
                      <div className={`ml-[44px] md:ml-0 w-full md:w-[46%] rounded-[20px] bg-white border border-[#E7E5E4] overflow-hidden hover:border-[#0E0E0E] transition ${isLeft ? "md:mr-auto" : "md:ml-auto"}`}>
                        <div className="h-1.5" style={{ background: era.color }} />
                        <div className="p-4 md:p-5">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[12px] font-bold px-2 py-1 rounded-full bg-[#0E0E0E] text-white">{ev.year < 0 ? `${Math.abs(ev.year)} до н.э.` : ev.year}</span>
                            <span className="text-[11px] tracking-[0.12em] uppercase font-semibold px-2 py-1 rounded-full border border-[#E7E5E4] bg-[#F9F8F6]">{ev.tag}</span>
                          </div>
                          <h3 className="font-display text-[18px] font-bold leading-tight mt-3">{ev.title}</h3>
                          <p className="text-[13.5px] leading-relaxed text-[#57534E] mt-1.5">{ev.desc}</p>
                          <div className="mt-3 flex items-center gap-2 text-[11px] font-mono text-[#78716C]">
                            <span className="w-2 h-2 rounded-full" style={{ background: era.accent }} />{era.label}
                            <span>•</span><button className="underline decoration-dotted">Связи →</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <div className="rounded-[20px] bg-[#0E0E0E] text-white p-5">
                <div className="text-[11px] tracking-[0.14em] uppercase opacity-60">В фокусе</div>
                <h3 className="font-display text-[20px] font-bold leading-tight mt-1">1472 — Иван III собирает Русь</h3>
                <p className="text-[13px] leading-relaxed opacity-70 mt-2">Пока Колумб ещё не отплыл, Москва уже сбрасывает ордынское иго и строит Успенский собор Аристотелем Фиораванти.</p>
                <img src="https://picsum.photos/seed/focus/500/280" alt="" className="w-full h-[160px] object-cover rounded-xl mt-4" />
                <button onClick={() => setPage("map")} className="mt-4 w-full h-10 rounded-full bg-white text-[#0E0E0E] font-semibold text-sm">Смотреть на карте →</button>
              </div>
              <div className="rounded-[20px] bg-white border border-[#E7E5E4] p-5">
                <div className="font-semibold">Как читать ленту?</div>
                <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-[#57534E]">
                  <li>• Цвет — эпоха, ярлык — тема</li>
                  <li>• Даты до н.э. — отрицательные, но мы пишем «до н.э.»</li>
                  <li>• Нажми «Связи» чтобы увидеть причину и следствие</li>
                </ul>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  {[
                    { k: "18", l: "событий в фильтре" },
                    { k: "6", l: "эпох" },
                    { k: "324", l: "всего в базе" },
                  ].map(s => (
                    <div key={s.k} className="rounded-xl bg-[#F9F8F6] border border-[#E7E5E4] p-2">
                      <div className="font-display text-lg font-bold leading-none">{s.k}</div>
                      <div className="text-[10px] leading-tight text-[#78716C]">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* MAP */}
      {page === "map" && (
        <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 md:py-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Интерактивная карта • границы по векам</div>
              <h1 className="font-display text-[34px] md:text-[48px] font-bold tracking-tight leading-none mt-2">Европа <span className="italic font-normal">меняется</span></h1>
              <p className="text-[14px] text-[#57534E] mt-2 max-w-[60ch]">Двигай ползунок — смотри, как империи растут и распадаются. Цвета — условные зоны влияния, не точные границы.</p>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono">
              <span className="hidden sm:inline text-[#78716C]">Перейти к:</span>
              {years.map(y => (
                <button key={y} onClick={() => setMapYear(y)} className={`px-2.5 py-1.5 rounded-full border font-bold ${mapYear===y ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-white border-[#E7E5E4]"}`}>{y}</button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid lg:grid-cols-[1.35fr_0.85fr] gap-6">
            <div className="rounded-[24px] bg-white border border-[#E7E5E4] overflow-hidden shadow-sm">
              <div className="p-4 md:p-5 flex items-center justify-between border-b border-[#E7E5E4]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#0E0E0E] text-white grid place-items-center font-mono text-[12px] font-bold">{years.reduce((prev,curr)=> Math.abs(curr-mapYear) < Math.abs(prev-mapYear) ? curr : prev)}</div>
                  <div>
                    <div className="font-semibold leading-none">{mapData.label}</div>
                    <div className="text-[12px] text-[#78716C]">{mapData.desc}</div>
                  </div>
                </div>
                <span className="hidden md:inline-flex text-[11px] tracking-[0.12em] uppercase font-semibold px-3 py-1.5 rounded-full bg-[#F9F8F6] border border-[#E7E5E4]">Масштаб 1:20 млн</span>
              </div>

              <div className="relative aspect-[1.35] bg-[#EAF0F6] overflow-hidden">
                {/* ocean */}
                <div className="absolute inset-0 bg-[#DDE7F3]" />
                {/* landmass simplified */}
                <div className="absolute inset-[6%] rounded-[28px] bg-[#F9F8F6] border border-[#D6D3D1] shadow-inner overflow-hidden">
                  {/* grid */}
                  <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
                  {/* rivers */}
                  <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M 38 18 C 45 32, 42 48, 48 62 S 62 82, 58 98" stroke="#3B82F6" strokeWidth="0.6" fill="none" />
                    <path d="M 52 22 C 55 35, 60 45, 58 60 S 66 78, 70 92" stroke="#3B82F6" strokeWidth="0.6" fill="none" />
                  </svg>
                  {/* empires */}
                  {mapData.empires.map(emp => (
                    <div key={emp.name} className="absolute rounded-[14px] border border-white/60 shadow-[0_8px_24px_rgba(0,0,0,0.12)] backdrop-blur-[1px] grid place-items-center text-white font-bold text-[11px] tracking-wide" style={{ left: emp.left, top: emp.top, width: emp.w, height: emp.h, background: emp.col + "E6" }}>
                      {emp.name}
                    </div>
                  ))}
                  {/* cities */}
                  {[
                    { x: "34%", y: "48%", n: "Париж" },
                    { x: "52%", y: "38%", n: "Вена" },
                    { x: "68%", y: "62%", n: "Константинополь" },
                    { x: "48%", y: "28%", n: "Берлин" },
                  ].map(c => (
                    <div key={c.n} className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: c.x, top: c.y }}>
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0E0E0E] mx-auto shadow" />
                      <div className="text-[9px] font-semibold bg-white/90 px-1 py-0.5 rounded mt-1 border border-[#E7E5E4]">{c.n}</div>
                    </div>
                  ))}
                </div>
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur px-3 py-2 rounded-2xl border border-[#E7E5E4] text-[11px] leading-tight shadow">
                  <div className="font-semibold">Условные границы</div>
                  <div className="text-[#78716C]">Упрощено для обучения. Точные карты — в атласе.</div>
                </div>
              </div>

              <div className="p-4 md:p-5 border-t border-[#E7E5E4] bg-[#F9F8F6]">
                <div className="flex items-center justify-between text-[11px] font-mono font-semibold">
                  <span>500</span><span className="text-[#DC2626]">{mapYear}</span><span>2024</span>
                </div>
                <input type="range" min={500} max={2024} step={1} value={mapYear} onChange={e=>setMapYear(Number(e.target.value))} className="w-full mt-2 accent-[#0E0E0E] h-1" />
                <div className="mt-3 flex flex-wrap gap-2">
                  {mapData.empires.map(emp => (
                    <span key={emp.name} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E7E5E4] text-[12px] font-medium">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: emp.col }} />{emp.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[20px] bg-[#0E0E0E] text-white p-5">
                <div className="text-[11px] tracking-[0.14em] uppercase opacity-60">Что происходит в {mapYear}?</div>
                <h3 className="font-display text-[22px] font-bold leading-tight mt-1">{mapData.label}</h3>
                <p className="text-[13px] leading-relaxed opacity-70 mt-2">{mapData.desc} Посмотри на соседние даты, чтобы увидеть сдвиг.</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button onClick={() => setMapYear(y => Math.max(500, y-50))} className="h-9 rounded-full bg-white/10 border border-white/15 text-sm font-medium hover:bg-white/15">← −50 лет</button>
                  <button onClick={() => setMapYear(y => Math.min(2024, y+50))} className="h-9 rounded-full bg-white text-[#0E0E0E] text-sm font-semibold">+50 лет →</button>
                </div>
              </div>

              <div className="rounded-[20px] bg-white border border-[#E7E5E4] p-5">
                <div className="font-semibold">Легенда карты</div>
                <div className="mt-3 space-y-2.5 text-[13px]">
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-[#1E3A5F]" /> Морские державы</div>
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-[#7C2D12]" /> Континентальные империи</div>
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-[#14532D]" /> Восточные государства</div>
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-[#991B1B]" /> Революционные / советские</div>
                </div>
                <div className="mt-4 rounded-xl bg-[#F9F8F6] border border-[#E7E5E4] p-3 text-[12px] leading-relaxed text-[#57534E]">
                  Карта — учебная схема. Для точных границ смотри <button onClick={() => setPage("timeline")} className="underline font-semibold">хронологию</button> и атлас.
                </div>
              </div>

              <div className="rounded-[20px] bg-white border border-[#E7E5E4] p-5">
                <div className="font-semibold text-[14px]">Быстрые прыжки</div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {[
                    { y: 800, t: "Карл Великий" },
                    { y: 1492, t: "Открытия" },
                    { y: 1815, t: "Венский конгресс" },
                    { y: 1945, t: "Ялта и Потсдам" },
                  ].map(j => (
                    <button key={j.y} onClick={() => setMapYear(j.y)} className="text-left p-3 rounded-xl border border-[#E7E5E4] hover:border-[#0E0E0E] bg-[#F9F8F6]">
                      <div className="font-mono text-[11px] font-bold">{j.y}</div>
                      <div className="text-[12px] font-medium leading-tight">{j.t}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* FIGURES */}
      {page === "figures" && (
        <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 md:py-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Личности • 12 из 120 в базе</div>
              <h1 className="font-display text-[34px] md:text-[48px] font-bold tracking-tight leading-none mt-2">Люди, <span className="italic font-normal">сделавшие</span> Европу</h1>
            </div>
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              <div className="relative flex-1 md:w-[280px]">
                <input value={figureSearch} onChange={e=>setFigureSearch(e.target.value)} placeholder="Поиск: Наполеон, Вольтер…" className="w-full h-10 pl-9 pr-3 rounded-full bg-white border border-[#E7E5E4] text-sm focus:outline-none focus:border-[#0E0E0E]" />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A8A29E]">⌕</span>
              </div>
              <select value={figureEra} onChange={e=>setFigureEra(e.target.value)} className="h-10 rounded-full bg-white border border-[#E7E5E4] px-4 text-sm font-medium">
                <option value="all">Все эпохи</option>
                {ERAS.map(e => <option key={e.id} value={e.id}>{e.label}</option>)}
              </select>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {filteredFigures.map(f => (
              <button key={f.name} onClick={() => setSelectedFigure(f)} className="group text-left rounded-[20px] overflow-hidden bg-white border border-[#E7E5E4] hover:border-[#0E0E0E] transition shadow-sm hover:shadow-md">
                <div className="aspect-[4/3] relative overflow-hidden bg-[#F9F8F6]">
                  <img src={f.img} alt={f.name} className="w-full h-full object-cover group-hover:scale-[1.04] transition duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition" />
                  <span className="absolute top-2 left-2 text-[11px] font-mono bg-white/95 backdrop-blur px-2 py-1 rounded-full border border-[#E7E5E4]">{f.years}</span>
                  <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white grid place-items-center text-[12px] shadow">↗</span>
                </div>
                <div className="p-4">
                  <div className="font-display font-bold text-[16px] leading-tight">{f.name}</div>
                  <div className="text-[12px] text-[#57534E] leading-tight mt-1">{f.role}</div>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-mono px-2 py-1 rounded-full border" style={{ background: f.color + "14", borderColor: f.color + "30", color: f.color }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: f.color }} />{ERAS.find(e=>e.id===f.era)?.label}
                  </div>
                </div>
              </button>
            ))}
          </div>
          {filteredFigures.length === 0 && (
            <div className="mt-10 rounded-[20px] bg-white border border-dashed border-[#E7E5E4] p-10 text-center">
              <div className="font-semibold">Ничего не найдено</div>
              <p className="text-sm text-[#78716C] mt-1">Попробуй другой запрос или сбрось фильтр эпохи.</p>
              <button onClick={() => { setFigureSearch(""); setFigureEra("all") }} className="mt-3 h-9 px-5 rounded-full bg-[#0E0E0E] text-white text-sm font-semibold">Сбросить</button>
            </div>
          )}
        </main>
      )}

      {/* CULTURE */}
      {page === "culture" && (
        <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 md:py-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Культура и идеи</div>
              <h1 className="font-display text-[34px] md:text-[48px] font-bold tracking-tight leading-none mt-2">Чем Европа <span className="italic font-normal">думает</span> и строит</h1>
              <p className="text-[14px] text-[#57534E] mt-2 max-w-[60ch]">Шесть сюжетов — от готики до Баухауза. Каждый — с датой, цифрой и связью с эпохой.</p>
            </div>
            <button onClick={() => setPage("timeline")} className="hidden md:inline-flex h-10 px-5 rounded-full bg-[#0E0E0E] text-white text-sm font-semibold">К таймлайну →</button>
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
        </main>
      )}

      {/* WARS */}
      {page === "wars" && (
        <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 md:py-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Атлас войн • 6 конфликтов, которые сделали границы</div>
              <h1 className="font-display text-[34px] md:text-[48px] font-bold tracking-tight leading-none mt-2">Войны <span className="italic font-normal">Европы</span></h1>
            </div>
            <div className="hidden md:flex items-center gap-2 text-[11px] font-mono">
              <span className="px-3 py-1.5 rounded-full bg-[#0E0E0E] text-white">Всего жертв: ~107 млн</span>
              <span className="px-3 py-1.5 rounded-full bg-white border border-[#E7E5E4]">Без учёта колониальных</span>
            </div>
          </div>

          <div className="mt-6 grid lg:grid-cols-2 gap-4 md:gap-5">
            {WARS.map(w => (
              <div key={w.name} className="rounded-[20px] bg-white border border-[#E7E5E4] overflow-hidden hover:border-[#0E0E0E] transition">
                <div className="h-1.5 bg-gradient-to-r from-[#0E0E0E] to-[#DC2626]" />
                <div className="p-5 md:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-mono text-[11px] font-bold tracking-[0.08em] uppercase px-2 py-1 rounded-full bg-[#F9F8F6] border border-[#E7E5E4] inline-flex">{w.years}</div>
                      <h3 className="font-display text-[22px] font-bold leading-tight mt-2">{w.name}</h3>
                      <div className="text-[12px] font-medium text-[#57534E] mt-1">{w.sides} • <span className="font-mono font-bold text-[#DC2626]">{w.deaths}</span></div>
                    </div>
                    <div className="hidden sm:grid w-12 h-12 rounded-xl bg-[#F9F8F6] border border-[#E7E5E4] place-items-center text-[11px] font-mono font-bold">{w.years.split("—")[0]}</div>
                  </div>
                  <p className="text-[13.5px] font-medium leading-relaxed mt-3">{w.desc}</p>
                  <p className="text-[13px] leading-relaxed text-[#57534E] mt-2">{w.long}</p>
                  <div className="mt-4 flex gap-2">
                    <button onClick={() => setPage("map")} className="flex-1 h-9 rounded-full bg-[#0E0E0E] text-white text-[13px] font-semibold">Показать на карте</button>
                    <button className="h-9 px-4 rounded-full bg-[#F9F8F6] border border-[#E7E5E4] text-[13px] font-medium">Источники</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-[20px] border border-[#E7E5E4] bg-[#FFFBEB] p-5 flex gap-4 items-start">
            <div className="w-9 h-9 rounded-full bg-[#F59E0B] text-white grid place-items-center shrink-0">!</div>
            <div>
              <div className="font-semibold text-[14px]">Как мы считаем?</div>
              <p className="text-[13px] leading-relaxed text-[#57534E] mt-1">Цифры жертв — оценки историков, сильно различаются по источникам. Для мировых войн — прямые военные и гражданские потери Европы. Холодная война — без прямых столкновений в Европе, но с прокси-войнами вне её.</p>
            </div>
          </div>
        </main>
      )}

      {/* Figure Modal */}
      {selectedFigure && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6">
          <button onClick={() => setSelectedFigure(null)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" aria-label="close" />
          <div className="relative w-full max-w-[720px] max-h-[88dvh] md:max-h-[84dvh] overflow-auto rounded-t-[24px] md:rounded-[24px] bg-[#F9F8F6] border border-[#E7E5E4] shadow-2xl">
            <button onClick={() => setSelectedFigure(null)} className="absolute right-4 top-4 w-9 h-9 rounded-full bg-white border border-[#E7E5E4] grid place-items-center shadow z-10">✕</button>
            <div className="grid md:grid-cols-[320px_1fr] gap-0">
              <div className="h-[280px] md:h-auto relative">
                <img src={selectedFigure.img} alt={selectedFigure.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-xs font-mono font-bold border border-[#E7E5E4]">{selectedFigure.years}</div>
              </div>
              <div className="p-6">
                <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">{ERAS.find(e=>e.id===selectedFigure.era)?.label} • {selectedFigure.role}</div>
                <h3 className="font-display text-[28px] font-bold leading-none mt-1">{selectedFigure.name}</h3>
                <p className="text-[14px] leading-relaxed text-[#57534E] mt-3">{selectedFigure.bio} Lorem ipsum dolor sit amet consectetur — дополнительные источники и документы доступны в полной карточке.</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white border border-[#E7E5E4] p-3">
                    <div className="text-[11px] font-mono uppercase tracking-wide font-bold">Эпоха</div>
                    <div className="text-sm font-semibold mt-1">{ERAS.find(e=>e.id===selectedFigure.era)?.label}</div>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E7E5E4] p-3">
                    <div className="text-[11px] font-mono uppercase tracking-wide font-bold">Связи</div>
                    <div className="text-sm font-semibold mt-1">3 события • 2 карты</div>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <button onClick={() => setSelectedFigure(null)} className="flex-1 h-10 rounded-full bg-[#0E0E0E] text-white font-semibold text-sm">Закрыть</button>
                  <button onClick={() => { setSelectedFigure(null); setPage("timeline"); setEraFilter(selectedFigure.era)}} className="h-10 px-5 rounded-full bg-white border border-[#E7E5E4] font-medium text-sm">К эпохе →</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-8 border-t border-[#E7E5E4] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
          <div className="grid md:grid-cols-[1.2fr_0.8fr_0.8fr] gap-8">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#0E0E0E] text-white grid place-items-center font-display font-bold">H.</div>
                <span className="font-display font-bold">Historia Europae</span>
                <span className="text-[11px] tracking-[0.12em] uppercase font-semibold px-2 py-1 rounded-full bg-[#F9F8F6] border border-[#E7E5E4]">Учебный проект</span>
              </div>
              <p className="text-[13px] leading-relaxed text-[#57534E] mt-3 max-w-[46ch]">Интерактивный справочник для изучения истории Европы: без пересказа учебника, с картами, людьми и причинно-следственными связями. Сделано для студентов и любопытных.</p>
              <div className="mt-4 flex gap-2 text-[11px] font-mono">
                <span className="px-2.5 py-1 rounded-full bg-[#F9F8F6] border border-[#E7E5E4]">© 2024 Historia</span>
                <span className="px-2.5 py-1 rounded-full bg-[#F9F8F6] border border-[#E7E5E4]">CC BY-SA 4.0</span>
              </div>
            </div>
            <div>
              <div className="text-[11px] tracking-[0.14em] uppercase font-semibold">Разделы</div>
              <div className="mt-3 grid gap-1.5 text-[13px]">
                {[
                  { l: "Обзор", id: "overview" as Page },
                  { l: "Хронология", id: "timeline" as Page },
                  { l: "Карта", id: "map" as Page },
                  { l: "Личности", id: "figures" as Page },
                  { l: "Культура", id: "culture" as Page },
                  { l: "Войны", id: "wars" as Page },
                ].map(link => (
                  <button key={link.id} onClick={() => { setPage(link.id); window.scrollTo({ top: 0, behavior: "smooth" }) }} className="text-left hover:underline decoration-[#DC2626] underline-offset-4">{link.l}</button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[11px] tracking-[0.14em] uppercase font-semibold">Источники</div>
              <p className="text-[13px] leading-relaxed text-[#57534E] mt-3">Карты упрощены. Даты по юлианскому/григорианскому календарю указаны в современном пересчёте. Для академических ссылок смотри оригиналы: Вестфальский мир, Версаль, Римский договор.</p>
              <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="mt-4 h-9 px-4 rounded-full border border-[#E7E5E4] bg-[#F9F8F6] text-sm font-medium">Наверх ↑</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Search overlay hint */}
      {searchQuery && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-[#0E0E0E] text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 max-w-[92vw] z-50">
          <span className="text-sm">Поиск: <b>{searchQuery}</b> — найдено {filteredTimeline.length + filteredFigures.length} результатов</span>
          <button onClick={() => setSearchQuery("")} className="w-7 h-7 rounded-full bg-white/15 grid place-items-center">✕</button>
        </div>
      )}
    </div>
  )
}
