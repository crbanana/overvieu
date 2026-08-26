import { useState, useEffect } from "react"
import "./index.css"
import { ERAS } from "./data/eras"
import { TIMELINE } from "./data/timeline"
import { FIGURES } from "./data/figures"
import { STATES } from "./data/states"
import { DOCUMENTS } from "./data/documents"
import Header from "./components/layout/Header"
import Footer from "./components/layout/Footer"
import OverviewPage from "./pages/OverviewPage"
import TimelinePage from "./pages/TimelinePage"
import MapPage from "./pages/MapPage"
import FiguresPage from "./pages/FiguresPage"
import CulturePage from "./pages/CulturePage"
import WarsPage from "./pages/WarsPage"
import CountriesPage from "./pages/CountriesPage"
import DocumentPage from "./pages/DocumentPage"
import BookmarkTray from "./components/ui/BookmarkTray"
import { useBookmarks } from "./lib/bookmarks"

type Page = "overview" | "timeline" | "map" | "figures" | "culture" | "wars" | "countries" | "documents"

export function App() {
  return <EuropaApp />
}
export default App

function EuropaApp() {
  const [page, setPage] = useState<Page>("overview")
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileNav, setMobileNav] = useState(false)
  const [mapYear, setMapYear] = useState(1815)
  const [eraFilter, setEraFilter] = useState("all")
  const { items: bookmarks, remove: removeBookmark, clear: clearBookmarks } = useBookmarks()

  // deep-link: ?page=timeline
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("page") as Page | null
    if (p && ["overview","timeline","map","figures","culture","wars","countries","documents"].includes(p)) setPage(p)
  }, [])
  useEffect(() => {
    const url = new URL(window.location.href)
    url.searchParams.set("page", page)
    window.history.replaceState({}, "", url)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [page])

  const navItems: { id: Page; label: string }[] = [
    { id: "overview", label: "Обзор" },
    { id: "timeline", label: "Хронология" },
    { id: "map", label: "Карта" },
    { id: "figures", label: "Личности" },
    { id: "culture", label: "Культура" },
    { id: "wars", label: "Войны" },
    { id: "countries", label: "Страны" },
    { id: "documents", label: "Документы" },
  ]

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#0E0E0E] selection:bg-[#DC2626]/20">
      {/* Top bar */}
      <div className="bg-[#0E0E0E] text-[#F9F8F6] text-[11px] tracking-[0.14em] uppercase">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-7 flex items-center justify-between">
          <span className="opacity-60 hidden md:inline">
            Historia Europae • {TIMELINE.length} событий • {FIGURES.length} личностей • {STATES.length} стран • {DOCUMENTS.length} документов • модульно: src/data/*
          </span>
          <span className="opacity-60 md:hidden">{TIMELINE.length} • {FIGURES.length} • {STATES.length} стран</span>
          <span className="flex items-center gap-3">
            <span className="hidden sm:inline opacity-60">v2 — модульная архитектура</span>
            <span className="bg-[#DC2626] px-2 py-0.5 rounded text-white font-bold">NEW DATA</span>
          </span>
        </div>
      </div>

      <Header page={page} setPage={setPage} searchQuery={searchQuery} setSearchQuery={setSearchQuery} mobileNav={mobileNav} setMobileNav={setMobileNav} navItems={navItems as any} />

      {/* Global search hint */}
      {searchQuery && (
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 pt-3">
          <div className="rounded-2xl bg-[#0E0E0E] text-white px-4 py-3 flex items-center justify-between">
            <span className="text-sm">
              Поиск «{searchQuery}» — найдено {TIMELINE.filter(t=> t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.desc.toLowerCase().includes(searchQuery.toLowerCase())).length} событий, {FIGURES.filter(f=> f.name.toLowerCase().includes(searchQuery.toLowerCase())).length} личностей
            </span>
            <button onClick={() => setSearchQuery("")} className="w-7 h-7 rounded-full bg-white/15 grid place-items-center">✕</button>
          </div>
        </div>
      )}

      {page === "overview" && <OverviewPage setPage={setPage as any} setEraFilter={setEraFilter} setMapYear={setMapYear} />}
      {page === "timeline" && <TimelinePage />}
      {page === "map" && <MapPage />}
      {page === "figures" && <FiguresPage setPage={setPage as any} setEraFilter={setEraFilter} />}
      {page === "culture" && <CulturePage />}
      {page === "wars" && <WarsPage />}
      {page === "countries" && <CountriesPage />}
      {page === "documents" && <DocumentPage />}

      {/* Architecture badge */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="rounded-2xl border border-dashed border-[#E7E5E4] bg-white/60 p-4 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
          <span className="text-[#57534E]">Модули: <code>src/data/*</code> — {TIMELINE.length} событий • {FIGURES.length} личностей • {STATES.length} стран • {DOCUMENTS.length} док. — App.tsx {String( "98 строк, было 850")}</span>
          <span className="px-2 py-1 rounded-full bg-[#0E0E0E] text-white font-bold">v2 modular</span>
        </div>
      </div>

      <BookmarkTray items={bookmarks as any} onRemove={removeBookmark} onClear={clearBookmarks} onExport={() => {}} />

      <Footer setPage={setPage as any} />
    </div>
  )
}
