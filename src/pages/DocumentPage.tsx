import { useState, useMemo } from "react"

const FALLBACK_DOCS = [
  { id:"magna", year:1215, era:"middle", title:"Магна Карта", tag:"Англия", excerpt:"«Ни один свободный человек не будет задержан иначе как по законному приговору равных ему…»", desc:"Хартия вольностей Иоанна Безземельного — зерно парламентаризма и due process." },
  { id:"thesis", year:1517, era:"renaissance", title:"95 тезисов Лютера", tag:"Реформация", excerpt:"«Господь хочет, чтобы покаяние было всей жизнью верующих…»", desc:"Тезисы против индульгенций, прибитые в Виттенберге, раскололи христианский мир." },
  { id:"westfal", year:1648, era:"enlight", title:"Вестфальский мир", tag:"Дипломатия", excerpt:"«Каждое государство — суверенно на своей территории…»", desc:"Конец Тридцатилетней войны, рождение системы суверенных государств." },
  { id:"declaration", year:1789, era:"revolutions", title:"Декларация прав человека и гражданина", tag:"Франция", excerpt:"«Люди рождаются свободными и равными в правах…»", desc:"Программа революции, база современного конституционализма." },
  { id:"code", year:1804, era:"revolutions", title:"Кодекс Наполеона", tag:"Право", excerpt:"«Собственность есть право пользоваться и распоряжаться вещами…»", desc:"Гражданский кодекс, переживший империю — действует во Франции до сих пор." },
  { id:"versailles", year:1919, era:"modern", title:"Версальский договор", tag:"WWI", excerpt:"«Германия признаёт ответственность за войну…»", desc:"Мир-победителей, заложивший Вторую мировую через репарации и унижение." },
]

function useDocs(){
  try {
    const m:any = require("../data/documents")
    if(m?.DOCUMENTS?.length) return m.DOCUMENTS
  } catch {}
  return FALLBACK_DOCS
}

export default function DocumentPage(){
  const docs = useDocs()
  const [era, setEra] = useState("all")
  const filtered = useMemo(()=> era==="all" ? docs : docs.filter((d:any)=> d.era===era), [docs, era])

  return (
    <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 md:py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">Документы • {docs.length} в базе • src/data/documents.ts</div>
          <h1 className="font-display text-[34px] md:text-[48px] font-bold tracking-tight leading-none mt-2">Тексты, <span className="italic font-normal">сделавшие</span> Европу</h1>
          <p className="text-[14px] text-[#57534E] mt-2 max-w-[60ch]">Цитаты из оригиналов с контекстом. Каждая — ссылка в ленту и на карту.</p>
        </div>
        <select value={era} onChange={e=>setEra(e.target.value)} className="h-10 rounded-full bg-white border border-[#E7E5E4] px-4 text-sm font-medium">
          <option value="all">Все эпохи</option>
          <option value="antiquity">Античность</option>
          <option value="middle">Средневековье</option>
          <option value="renaissance">Ренессанс</option>
          <option value="enlight">Просвещение</option>
          <option value="revolutions">Век революций</option>
          <option value="modern">Новейшее</option>
        </select>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-4 md:gap-5">
        {filtered.map((d:any)=>(
          <div key={d.id} className="rounded-[20px] bg-white border border-[#E7E5E4] p-5 hover:border-[#0E0E0E] transition flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[12px] font-bold px-2 py-1 rounded-full bg-[#0E0E0E] text-white">{d.year}</span>
              <span className="text-[11px] tracking-[0.12em] uppercase font-semibold px-2 py-1 rounded-full border border-[#E7E5E4] bg-[#F9F8F6]">{d.tag}</span>
            </div>
            <h3 className="font-display text-[18px] font-bold leading-tight mt-3">{d.title}</h3>
            <blockquote className="mt-3 border-l-2 border-[#DC2626] pl-3 py-2 bg-[#F9F8F6] rounded-r-xl text-[13.5px] italic leading-relaxed text-[#0E0E0E]">“{d.excerpt}”</blockquote>
            <p className="text-[13px] leading-relaxed text-[#57534E] mt-3 flex-1">{d.desc}</p>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 h-9 rounded-full bg-[#0E0E0E] text-white text-[13px] font-semibold">Читать фрагмент</button>
              <button className="h-9 px-4 rounded-full bg-[#F9F8F6] border border-[#E7E5E4] text-[13px] font-medium">К событию →</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
