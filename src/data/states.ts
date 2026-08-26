export type State = {
  id: string
  name: string
  flag: string
  capital: string
  founded: string
  summary: string
  keyDates: { year: number; event: string }[]
}

export const STATES: State[] = [
  { id: "france", name: "Франция", flag: "🇫🇷", capital: "Париж", founded: "843", summary: "От Вердена до Пятой республики — сердце континента.", keyDates: [{ year: 843, event: "Верденский раздел" }, { year: 987, event: "Капетинги" }, { year: 1789, event: "Революция" }, { year: 1958, event: "Пятая республика" }] },
  { id: "germany", name: "Германия", flag: "🇩🇪", capital: "Берлин", founded: "962", summary: "От Священной империи до объединения.", keyDates: [{ year: 962, event: "Оттон I — империя" }, { year: 1871, event: "Объединение" }, { year: 1949, event: "ФРГ/ГДР" }, { year: 1990, event: "Воссоединение" }] },
  { id: "italy", name: "Италия", flag: "🇮🇹", capital: "Рим", founded: "1861", summary: "Рисорджименто из осколков городов-государств.", keyDates: [{ year: 753, event: "Основание Рима (миф)" }, { year: 1861, event: "Провозглашение королевства" }, { year: 1946, event: "Республика" }] },
  { id: "spain", name: "Испания", flag: "🇪🇸", capital: "Мадрид", founded: "1492", summary: "Реконкиста и империя, над которой не заходит солнце.", keyDates: [{ year: 1492, event: "Гранада + Колумб" }, { year: 1936, event: "Гражданская война" }, { year: 1978, event: "Конституция" }] },
  { id: "uk", name: "Великобритания", flag: "🇬🇧", capital: "Лондон", founded: "1707", summary: "От норманнов к парламентской монархии.", keyDates: [{ year: 1066, event: "Гастингс" }, { year: 1215, event: "Магна Карта" }, { year: 1707, event: "Акт об унии" }, { year: 1945, event: "Лейбористы" }] },
  { id: "russia", name: "Россия", flag: "🇷🇺", capital: "Москва", founded: "862", summary: "От Руси до федерации — крупнейшая страна Европы.", keyDates: [{ year: 988, event: "Крещение" }, { year: 1480, event: "Стояние на Угре" }, { year: 1917, event: "Революция" }, { year: 1991, event: "СССР распался" }] },
  { id: "poland", name: "Польша", flag: "🇵🇱", capital: "Варшава", founded: "966", summary: "Между империями, с Солидарностью к свободе.", keyDates: [{ year: 966, event: "Крещение Польши" }, { year: 1795, event: "Третий раздел" }, { year: 1989, event: "Круглый стол" }] },
  { id: "ukraine", name: "Украина", flag: "🇺🇦", capital: "Киев", founded: "1991", summary: "Киевская Русь — к независимости.", keyDates: [{ year: 988, event: "Крещение в Киеве" }, { year: 1648, event: "Хмельницкий" }, { year: 1991, event: "Независимость" }] },
  { id: "belarus", name: "Беларусь", flag: "🇧🇾", capital: "Минск", founded: "1991", summary: "Полоцк и ВКЛ к современности.", keyDates: [{ year: 1067, event: "Первое упоминание Минска" }, { year: 1991, event: "Независимость" }] },
  { id: "czech", name: "Чехия", flag: "🇨🇿", capital: "Прага", founded: "1198", summary: "Пржемысловичи, гуситы, бархатная революция.", keyDates: [{ year: 1415, event: "Гус сожжён" }, { year: 1918, event: "Чехословакия" }, { year: 1993, event: "Разделение" }] },
  { id: "hungary", name: "Венгрия", flag: "🇭🇺", capital: "Будапешт", founded: "1000", summary: "Стефан Святой — Австро-Венгрия — 1956.", keyDates: [{ year: 1000, event: "Коронация Иштвана" }, { year: 1867, event: "Аусгляйх" }, { year: 1956, event: "Восстание" }] },
  { id: "sweden", name: "Швеция", flag: "🇸🇪", capital: "Стокгольм", founded: "1523", summary: "Ваза и нейтралитет, викинги к福利.", keyDates: [{ year: 1523, event: "Густав Ваза" }, { year: 1809, event: "Конституция" }] },
  { id: "norway", name: "Норвегия", flag: "🇳🇴", capital: "Осло", founded: "1905", summary: "Уния с Данией и Швецией к независимости.", keyDates: [{ year: 872, event: "Харальд Прекрасноволосый" }, { year: 1905, event: "Независимость" }] },
  { id: "denmark", name: "Дания", flag: "🇩🇰", capital: "Копенгаген", founded: "965", summary: "Старейшая монархия Европы.", keyDates: [{ year: 965, event: "Харальд Синезубый крестится" }, { year: 1849, event: "Конституция" }] },
  { id: "netherlands", name: "Нидерланды", flag: "🇳🇱", capital: "Амстердам", founded: "1581", summary: "Республика купцов и художников.", keyDates: [{ year: 1581, event: "Утрехтская уния" }, { year: 1945, event: "Освобождение" }] },
  { id: "belgium", name: "Бельгия", flag: "🇧🇪", capital: "Брюссель", founded: "1830", summary: "Буфер между Францией и Германией, сердце ЕС.", keyDates: [{ year: 1830, event: "Независимость" }, { year: 1957, event: "Римский договор" }] },
  { id: "portugal", name: "Португалия", flag: "🇵🇹", capital: "Лиссабон", founded: "1143", summary: "Мореплаватели Генриха и революция гвоздик.", keyDates: [{ year: 1143, event: "Королевство" }, { year: 1974, event: "Революция гвоздик" }] },
  { id: "greece", name: "Греция", flag: "🇬🇷", capital: "Афины", founded: "1830", summary: "Колыбель демократии к независимости от османов.", keyDates: [{ year: -508, event: "Реформы Клисфена" }, { year: 1830, event: "Независимость" }] },
  { id: "turkey", name: "Турция", flag: "🇹🇷", capital: "Анкара", founded: "1923", summary: "Османская империя — республика Ататюрка.", keyDates: [{ year: 1453, event: "Константинополь" }, { year: 1923, event: "Республика" }] },
  { id: "austria", name: "Австрия", flag: "🇦🇹", capital: "Вена", founded: "1156", summary: "Габсбурги и вальсы, аншлюс и нейтралитет.", keyDates: [{ year: 1278, event: "Габсбурги в Вене" }, { year: 1955, event: "Госдоговор" }] },
  { id: "switzerland", name: "Швейцария", flag: "🇨🇭", capital: "Берн", founded: "1291", summary: "Клятва на Рютли — вечный нейтралитет.", keyDates: [{ year: 1291, event: "Союз трёх кантонов" }, { year: 1848, event: "Федерация" }] },
  { id: "ireland", name: "Ирландия", flag: "🇮🇪", capital: "Дублин", founded: "1922", summary: "Кельты, голод и кельтский тигр.", keyDates: [{ year: 1014, event: "Клонтарф" }, { year: 1922, event: "Свободное государство" }] },
  { id: "finland", name: "Финляндия", flag: "🇫🇮", capital: "Хельсинки", founded: "1917", summary: "Под Швецией и Россией — к сису.", keyDates: [{ year: 1809, event: "Великое княжество" }, { year: 1917, event: "Независимость" }] },
]
