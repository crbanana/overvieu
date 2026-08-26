import { useState } from "react"

type Question = { q: string; a: string[]; correct: number; explain?: string }

type Props = {
  questions: Question[]
  title?: string
  onComplete?: (score: number) => void
}

export default function QuizBlock({ questions, title = "Проверь себя", onComplete }: Props) {
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState<number | null>(null)
  const [finished, setFinished] = useState(false)

  if (!questions.length) return null
  const cur = questions[idx]

  const handleAnswer = (i: number) => {
    if (answered !== null) return
    setAnswered(i)
    if (i === cur.correct) setScore((s) => s + 1)
  }

  const handleNext = () => {
    if (idx + 1 >= questions.length) {
      setFinished(true)
      onComplete?.(score + (answered === cur.correct ? 1 : 0) - (answered !== null && answered === cur.correct ? 0 : 0))
      // correction: compute final score properly
      const final = score + (answered === cur.correct ? 1 : 0)
      onComplete?.(final)
    } else {
      setIdx((v) => v + 1)
      setAnswered(null)
    }
  }

  const reset = () => {
    setIdx(0)
    setScore(0)
    setAnswered(null)
    setFinished(false)
  }

  if (finished) {
    const finalScore = score
    return (
      <div className="rounded-[24px] bg-white border border-[#E7E5E4] p-6 shadow-sm">
        <div className="text-center py-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#0E0E0E] text-white grid place-items-center text-xl font-bold">
            {finalScore}/{questions.length}
          </div>
          <div className="font-display text-xl font-bold mt-3">
            {finalScore === questions.length ? "Блестяще!" : finalScore >= Math.ceil(questions.length / 2) ? "Неплохо!" : "Попробуй ещё"}
          </div>
          <p className="text-[13px] text-[#57534E] mt-1">
            Ты ответил на {finalScore} из {questions.length} верно.
          </p>
          <button onClick={reset} className="mt-4 h-10 px-6 rounded-full border border-[#E7E5E4] font-medium hover:border-[#0E0E0E] transition">
            Пройти заново
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-[24px] bg-white border border-[#E7E5E4] p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#78716C]">
          {title} • {idx + 1} / {questions.length}
        </div>
        <span className="text-[11px] font-mono bg-[#F9F8F6] border border-[#E7E5E4] px-2 py-1 rounded-full">{score} баллов</span>
      </div>
      <h4 className="font-display text-[20px] font-bold leading-tight mt-3">{cur.q}</h4>
      {cur.explain && answered !== null && <p className="text-[12px] text-[#78716C] mt-2">{cur.explain}</p>}
      <div className="mt-4 grid gap-2">
        {cur.a.map((opt, i) => {
          const isCorrect = i === cur.correct
          const isSelected = answered === i
          let cls = "w-full text-left px-4 py-3 rounded-2xl border text-[14px] font-medium transition "
          if (answered === null) cls += "bg-[#F9F8F6] border-[#E7E5E4] hover:border-[#0E0E0E] hover:bg-white"
          else if (isSelected && isCorrect) cls += "bg-[#16A34A] text-white border-[#16A34A]"
          else if (isSelected && !isCorrect) cls += "bg-[#DC2626] text-white border-[#DC2626]"
          else if (!isSelected && isCorrect) cls += "bg-[#16A34A]/10 border-[#16A34A] text-[#14532D]"
          else cls += "bg-white border-[#E7E5E4] opacity-60"
          return (
            <button key={opt} disabled={answered !== null} onClick={() => handleAnswer(i)} className={cls}>
              {String.fromCharCode(65 + i)}. {opt}
            </button>
          )
        })}
      </div>
      <div className="mt-4 flex gap-2">
        {answered !== null && <button onClick={handleNext} className="flex-1 h-10 rounded-full bg-[#0E0E0E] text-white font-semibold hover:bg-black transition">{idx + 1 === questions.length ? "Результат" : "Далее →"}</button>}
        {answered === null && <span className="text-[12px] text-[#78716C]">Выбери ответ, чтобы продолжить</span>}
      </div>
      <div className="mt-4 flex gap-1">
        {questions.map((_, i) => (
          <div key={i} className={`h-1 flex-1 rounded-full ${i < idx ? "bg-[#16A34A]" : i === idx ? "bg-[#0E0E0E]" : "bg-[#E7E5E4]"}`} />
        ))}
      </div>
    </div>
  )
}
