'use client'

import { upsertArticleScore } from '@/lib/actions/score.actions'
import { useState, useTransition } from 'react'
import { Star, Save, CheckCircle } from 'lucide-react'

type ScoreData = {
  quality_score: number | null
  creativity_score: number | null
  language_score: number | null
  final_score: number | null
  notes: string | null
} | null

type ScoreFormProps = {
  articleId: string
  currentScore: ScoreData
}

function ScoreInput({ name, label, value, onChange }: {
  name: string
  label: string
  value: number
  onChange: (v: number) => void
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-slate-700">{label}</label>
        <span className="text-lg font-black text-sarani-gold">{value}<span className="text-xs text-slate-400">/10</span></span>
      </div>
      <input
        type="range"
        name={name}
        min={0}
        max={10}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-sarani-leaf"
      />
      <div className="flex justify-between text-xs text-slate-400 mt-1">
        <span>0</span><span>5</span><span>10</span>
      </div>
    </div>
  )
}

export function ScoreForm({ articleId, currentScore }: ScoreFormProps) {
  const [quality, setQuality]       = useState(currentScore?.quality_score ?? 5)
  const [creativity, setCreativity] = useState(currentScore?.creativity_score ?? 5)
  const [language, setLanguage]     = useState(currentScore?.language_score ?? 5)
  const [notes, setNotes]           = useState(currentScore?.notes ?? '')
  const [saved, setSaved]           = useState(false)
  const [isPending, startTransition] = useTransition()
  const [error, setError]           = useState<string | null>(null)

  const autoFinal = Math.round((quality + creativity + language) / 3)

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      setError(null)
      const res = await upsertArticleScore(articleId, formData)
      if (res?.error) {
        setError(res.error)
      } else {
        setSaved(true)
        setTimeout(() => setSaved(false), 3000)
      }
    })
  }

  return (
    <section className="mt-8 rounded-md border border-amber-200 bg-amber-50 p-6">
      <div className="flex items-center gap-2 mb-6 text-sarani-ink font-semibold border-b border-amber-200 pb-4">
        <Star size={20} className="text-sarani-gold" />
        <h2 className="text-lg">Article Scoring</h2>
        <span className="ml-auto text-xs font-normal text-slate-500">Admin only · Score out of 10</span>
      </div>

      {error && (
        <div className="mb-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>
      )}

      <form action={handleSubmit} className="space-y-6">
        <input type="hidden" name="final_score" value="" /> {/* empty = auto-calc */}

        <ScoreInput name="quality_score"    label="Quality"    value={quality}    onChange={setQuality} />
        <ScoreInput name="creativity_score" label="Creativity" value={creativity} onChange={setCreativity} />
        <ScoreInput name="language_score"   label="Language"   value={language}   onChange={setLanguage} />

        <div className="flex items-center justify-between rounded-md bg-white border border-amber-200 px-4 py-3">
          <span className="text-sm font-semibold text-slate-700">Auto Final Score</span>
          <span className="text-3xl font-black text-sarani-gold">{autoFinal}<span className="text-base text-slate-400">/10</span></span>
        </div>

        <label className="block text-sm font-medium text-slate-700">
          Notes (optional)
          <textarea
            name="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            placeholder="Feedback for the student..."
            className="mt-2 w-full rounded-md border border-amber-200 bg-white px-3 py-2 text-sm focus:border-sarani-leaf focus:ring-1 focus:ring-sarani-leaf"
          />
        </label>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-md bg-sarani-leaf px-5 py-2.5 text-sm font-semibold text-white hover:bg-sarani-leaf/90 transition-colors disabled:opacity-60"
          >
            {saved ? (
              <><CheckCircle size={16} className="text-white" /> Saved!</>
            ) : (
              <><Save size={16} /> {isPending ? 'Saving...' : 'Save Score'}</>
            )}
          </button>
        </div>
      </form>
    </section>
  )
}
