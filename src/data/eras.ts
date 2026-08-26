export type EraId = "antiquity" | "middle" | "renaissance" | "enlight" | "revolutions" | "modern"
export type Era = {
  id: EraId
  label: string
  dates: string
  color: string
  accent: string
  desc: string
  count: string
  img: string
}
export const ERAS: Era[] = [
  { id: "antiquity", label: "Античность", dates: "800 до н.э. — 476", color: "#1E3A5F", accent: "#3B82F6", desc: "Греческие полисы, Римская империя, зарождение демократии и права.", count: "124 события", img: "https://picsum.photos/seed/antiquity/600/400" },
  { id: "middle", label: "Средневековье", dates: "476 — 1492", color: "#7C2D12", accent: "#DC2626", desc: "Каролинги, крестовые походы, чума и готика. Европа собирается из осколков Рима.", count: "203 события", img: "https://picsum.photos/seed/medieval/600/400" },
  { id: "renaissance", label: "Ренессанс", dates: "1492 — 1648", color: "#854D0E", accent: "#C9A86A", desc: "Гуманизм, книгопечатание, Реформация и открытие мира.", count: "156 событий", img: "https://picsum.photos/seed/renaissance/600/400" },
  { id: "enlight", label: "Эпоха Просвещения", dates: "1648 — 1789", color: "#14532D", accent: "#16A34A", desc: "Абсолютизм, наука, энциклопедисты и революции идей.", count: "98 событий", img: "https://picsum.photos/seed/enlight/600/400" },
  { id: "revolutions", label: "Век революций", dates: "1789 — 1914", color: "#1F2937", accent: "#DC2626", desc: "Наполеон, индустриализация, национализм и империи.", count: "187 событий", img: "https://picsum.photos/seed/revolution/600/400" },
  { id: "modern", label: "Новейшее время", dates: "1914 — сегодня", color: "#0F172A", accent: "#E11D48", desc: "Мировые войны, холодная война, интеграция и ЕС.", count: "245 событий", img: "https://picsum.photos/seed/modern/600/400" },
]
