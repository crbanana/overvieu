import { useState, useEffect, useCallback } from "react"

export type BookmarkItem = { id: string; title: string; type: string }

const STORAGE_KEY = "historia_bookmarks_v1"

function load(): BookmarkItem[] {
  try {
    if (typeof window === "undefined" || !window.localStorage) return []
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function save(items: BookmarkItem[]) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // ignore quota
  }
}

export function useBookmarks() {
  const [items, setItems] = useState<BookmarkItem[]>(() => load())

  useEffect(() => {
    save(items)
  }, [items])

  const add = useCallback((item: BookmarkItem) => {
    setItems((prev) => (prev.some((p) => p.id === item.id) ? prev : [...prev, item]))
  }, [])

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const toggle = useCallback((item: BookmarkItem) => {
    setItems((prev) => (prev.some((p) => p.id === item.id) ? prev.filter((p) => p.id !== item.id) : [...prev, item]))
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const has = useCallback((id: string) => items.some((p) => p.id === id), [items])

  return { items, add, remove, toggle, clear, has }
}
