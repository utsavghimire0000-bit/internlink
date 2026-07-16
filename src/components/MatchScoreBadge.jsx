import React from 'react'
import { Sparkles } from 'lucide-react'

// Colour-codes the InternMatch score so students can scan listings quickly.
export default function MatchScoreBadge({ score, label, size = 'md' }) {
  let colorClasses = 'bg-slate-100 text-slate-600'
  if (score >= 85) colorClasses = 'bg-emerald-100 text-emerald-700'
  else if (score >= 65) colorClasses = 'bg-blue-100 text-blue-700'
  else if (score >= 40) colorClasses = 'bg-amber-100 text-amber-700'
  else colorClasses = 'bg-rose-100 text-rose-700'

  const sizeClasses = size === 'lg' ? 'text-base px-4 py-2' : 'text-xs px-2.5 py-1'

  return (
    <span className={`badge ${colorClasses} ${sizeClasses}`}>
      <Sparkles size={size === 'lg' ? 16 : 12} />
      {score}% {label ? `– ${label}` : 'Match'}
    </span>
  )
}
