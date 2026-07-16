import React, { useState } from 'react'
import { Sparkles, Loader2, AlertCircle } from 'lucide-react'
import { getAIMatchInsight, isAIConfigured } from '../utils/aiService'

export default function AIMatchInsight({ student, internship, matchResult }) {
  const [insight, setInsight] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleClick = async () => {
    setLoading(true)
    setError('')
    try {
      const text = await getAIMatchInsight(student, internship, matchResult)
      setInsight(text)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (!isAIConfigured()) {
    return (
      <div className="mt-4 bg-slate-50 border border-dashed border-slate-200 rounded-xl p-3 text-xs text-ink/50 flex items-start gap-2">
        <Sparkles size={14} className="shrink-0 mt-0.5" />
        AI explanations aren't set up yet. Add an API key to .env to enable this (see README).
      </div>
    )
  }

  return (
    <div className="mt-4">
      {!insight && !loading && (
        <button
          onClick={handleClick}
          className="w-full flex items-center justify-center gap-2 text-sm font-medium text-primary bg-primary/5 hover:bg-primary/10 rounded-xl px-4 py-2.5 transition-colors"
        >
          <Sparkles size={15} /> Get AI-Powered Explanation
        </button>
      )}

      {loading && (
        <div className="flex items-center justify-center gap-2 text-sm text-ink/50 py-2.5">
          <Loader2 size={15} className="animate-spin" /> Thinking...
        </div>
      )}

      {error && (
        <div className="flex items-start gap-2 bg-rose-50 text-rose-600 text-xs rounded-xl px-3 py-2.5">
          <AlertCircle size={14} className="shrink-0 mt-0.5" /> {error}
        </div>
      )}

      {insight && (
        <div className="bg-brand-gradient-soft border border-primary/10 rounded-xl p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-primary mb-2">
            <Sparkles size={13} /> AI-Powered Insight
          </p>
          <p className="text-sm text-ink/80 leading-relaxed">{insight}</p>
        </div>
      )}
    </div>
  )
}
