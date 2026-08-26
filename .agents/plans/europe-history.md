# План: Интерактивный справочник "Historia Europae"

## Design Read
Reading this as: editorial encyclopedia / interactive reference for students & enthusiasts, with a heritage premium language, leaning toward Tailwind v4 + motion + editorial serif (EB Garamond) + ink/terracotta palette.

Dials: VARIANCE 7 / MOTION 6 / DENSITY 4

## Структура страниц (SPA tabs)
- Обзор (hero + эпохи + статистика)
- Хронология (интерактивный таймлайн 3000 лет, фильтры по эпохам)
- Карта (интерактивная карта Европы с ползунком времени)
- Личности (32 фигуры, поиск, фильтры, модалки)
- Культура (изобретения, искусство, архитектура bento)
- Атлас войн (карточки конфликтов + детали)

## Визуальная система
- Palette: Paper #F9F8F6, Ink #0E0E0E, Accent Vermilion #DC2626, Prussian #1E3A5F, Stone #E7E5E4, Gold #C9A86A
- Fonts: EB Garamond (display serif justified for heritage) + Inter Tight / Geist Sans for UI + JetBrains Mono for dates
- Layout: asymmetric hero, bento grids, sticky nav, timeline spine

## Компоненты
- Header nav (single line, 64px)
- Hero with search + stats
- Era cards (6 эпох)
- Timeline vertical + horizontal
- Map with year slider + empire overlays
- Figures grid + modal
- Culture bento
- Wars atlas
- Quiz embedded
- Footer

## Техника
- React 19 + Tailwind 4 + motion (from 'motion')
- useState for page routing
- useMotionValue not needed, simple state
- Data arrays inline (eras, events, figures, wars, culture)
