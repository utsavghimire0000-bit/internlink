import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Clock, Briefcase, Bookmark, BookmarkCheck, DollarSign } from 'lucide-react'
import MatchScoreBadge from './MatchScoreBadge'

export default function InternshipCard({ internship, matchScore, matchLabel, saved, onSave, onApply }) {
  const listingBadge = {
    Premium: 'bg-violet-100 text-violet-700',
    Featured: 'bg-cyan-100 text-cyan-700',
    Basic: 'bg-slate-100 text-slate-600'
  }[internship.listingType] || 'bg-slate-100 text-slate-600'

  return (
    <div className="card-glow flex flex-col h-full">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-brand-gradient-soft ring-1 ring-primary/10 flex items-center justify-center text-primary font-bold font-display">
            {internship.company.charAt(0)}
          </div>
          <div>
            <h3 className="font-display font-semibold text-ink leading-tight">{internship.title}</h3>
            <p className="text-sm text-ink/60">{internship.company}</p>
          </div>
        </div>
        {onSave && (
          <button
            onClick={() => onSave(internship.id)}
            aria-label="Save internship"
            className="text-primary/70 hover:text-primary transition-colors"
          >
            {saved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <span className={`badge ${listingBadge}`}>{internship.listingType}</span>
        {typeof matchScore === 'number' && <MatchScoreBadge score={matchScore} label={matchLabel} />}
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink/60 mb-4">
        <span className="flex items-center gap-1"><MapPin size={13} /> {internship.location}</span>
        <span className="flex items-center gap-1"><Briefcase size={13} /> {internship.workType}</span>
        <span className="flex items-center gap-1"><Clock size={13} /> {internship.duration}</span>
        <span className="flex items-center gap-1">
          <DollarSign size={13} /> {internship.paid ? `$${internship.stipend}/wk` : 'Unpaid'}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {internship.requiredSkills.slice(0, 4).map((skill) => (
          <span key={skill} className="text-xs bg-slate-50 border border-slate-200 text-ink/70 rounded-full px-2.5 py-1">
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-auto flex gap-2">
        <Link to={`/internships/${internship.id}`} className="btn-secondary flex-1 !py-2 text-sm">
          View Details
        </Link>
        {onApply && (
          <button onClick={() => onApply(internship)} className="btn-primary flex-1 !py-2 text-sm">
            Apply
          </button>
        )}
      </div>
    </div>
  )
}
