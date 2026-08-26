type NavItem = { id: string; label: string }

type Props = {
  page: string
  setPage: (p: any) => void
  searchQuery: string
  setSearchQuery: (s: string) => void
  mobileNav: boolean
  setMobileNav: (b: boolean | ((v: boolean) => boolean)) => void
  navItems: NavItem[]
}

export default function Header({ page, setPage, searchQuery, setSearchQuery, mobileNav, setMobileNav, navItems }: Props) {
  return (
    <header className="sticky top-0 z-40 bg-[#F9F8F6]/90 backdrop-blur-xl border-b border-[#E7E5E4]">
      <div className="absolute left-0 bottom-0 h-[2px] bg-[#DC2626] w-[33%]" aria-hidden />
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-[64px] flex items-center gap-6">
        <button onClick={() => setPage("overview")} className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 bg-[#0E0E0E] text-[#F9F8F6] grid place-items-center rounded-[9px] font-display font-bold text-[18px] leading-none">
            H<span className="text-[#DC2626]">.</span>
          </div>
          <div className="text-left hidden sm:block">
            <div className="font-display font-bold text-[17px] leading-none tracking-tight">
              HISTORIA<br /><span className="font-normal italic">Europae</span>
            </div>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-1 ml-2">
          {navItems.map((n) => (
            <button
              key={n.id}
              onClick={() => setPage(n.id)}
              className={`px-3.5 py-2 rounded-full text-[13.5px] font-medium transition ${page === n.id ? "bg-[#0E0E0E] text-white" : "hover:bg-[#E7E5E4] text-[#44403C]"}`}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="flex-1 hidden md:flex items-center justify-end gap-3">
          <div className="relative w-[320px] max-w-[36vw]">
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по событиям, личностям, войнам…"
              className="w-full h-9 pl-9 pr-3 rounded-full bg-white border border-[#E7E5E4] text-[13px] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#0E0E0E] focus:ring-2 focus:ring-[#0E0E0E]/10"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A8A29E]">⌕</span>
          </div>
          <button onClick={() => setPage("timeline")} className="h-9 px-4 rounded-full bg-[#DC2626] text-white text-[13px] font-semibold hover:bg-[#B91C1C] transition active:scale-[0.98]">
            Изучать
          </button>
        </div>

        <button onClick={() => setMobileNav((v: boolean) => !v)} className="lg:hidden ml-auto w-9 h-9 grid place-items-center rounded-full border border-[#E7E5E4] bg-white">
          {mobileNav ? "✕" : "☰"}
        </button>
      </div>
      {mobileNav && (
        <div className="lg:hidden border-t border-[#E7E5E4] bg-white px-4 py-3 flex flex-wrap gap-2">
          {navItems.map((n) => (
            <button
              key={n.id}
              onClick={() => {
                setPage(n.id)
                setMobileNav(false)
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium border ${page === n.id ? "bg-[#0E0E0E] text-white border-[#0E0E0E]" : "bg-[#F9F8F6] border-[#E7E5E4]"}`}
            >
              {n.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
