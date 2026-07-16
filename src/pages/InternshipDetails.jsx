import React, { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { MapPin, Clock, Briefcase, DollarSign, Calendar, Users, ArrowLeft, Bookmark, BookmarkCheck } from 'lucide-react'
import { storage } from '../utils/storage'
import { calculateMatchScore } from '../utils/matchScore'
import { useAuth } from '../context/AuthContext'
import MatchScoreBadge from '../components/MatchScoreBadge'
import AIMatchInsight from '../components/AIMatchInsight'
import ApplyModal from '../components/ApplyModal'

export default function InternshipDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [showApply, setShowApply] = useState(false)
  const [savedVersion, setSavedVersion] = useState(0)

  const internship = storage.getInternships().find((i) => i.id === id)

  if (!internship) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <p className="text-ink/60 mb-4">This internship listing could not be found.</p>
        <Link to="/internships" className="btn-primary">Back to Search</Link>
      </div>
    )
  }

  const match = user && user.role === 'student' ? calculateMatchScore(user, internship) : null
  const savedMap = storage.getSaved()
  const isSaved = user ? (savedMap[user.id] || []).includes(internship.id) : false

  const handleSave = () => {
    if (!user) { navigate('/login'); return }
    storage.toggleSaved(user.id, internship.id)
    setSavedVersion((v) => v + 1)
  }

  const handleApply = () => {
    if (!user) { navigate('/login'); return }
    setShowApply(true)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button onClick={() => navigate('/internships')} className="btn-ghost !px-2 mb-6 flex items-center gap-1.5">
        <ArrowLeft size={16} /> Back to Search
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-brand-gradient-soft flex items-center justify-center text-primary font-bold font-display text-xl">
                {internship.company.charAt(0)}
              </div>
              <div>
                <h1 className="font-display font-bold text-2xl text-ink">{internship.title}</h1>
                <p className="text-ink/60">{internship.company}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink/60 mb-4">
              <span className="flex items-center gap-1.5"><MapPin size={14} /> {internship.location}</span>
              <span className="flex items-center gap-1.5"><Briefcase size={14} /> {internship.workType}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} /> {internship.duration}</span>
              <span className="flex items-center gap-1.5"><DollarSign size={14} /> {internship.paid ? `$${internship.stipend}/week` : 'Unpaid'}</span>
              <span className="flex items-center gap-1.5"><Calendar size={14} /> Deadline {internship.deadline}</span>
              <span className="flex items-center gap-1.5"><Users size={14} /> {internship.positions} positions</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {internship.requiredSkills.map((s) => (
                <span key={s} className="text-xs bg-slate-50 border border-slate-200 text-ink/70 rounded-full px-2.5 py-1">{s}</span>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="font-display font-semibold text-lg mb-2">Description</h2>
            <p className="text-ink/70 text-sm leading-relaxed">{internship.description}</p>
          </div>

          <div className="card">
            <h2 className="font-display font-semibold text-lg mb-3">Responsibilities</h2>
            <ul className="space-y-2">
              {internship.responsibilities.map((r) => (
                <li key={r} className="text-sm text-ink/70 flex gap-2"><span className="text-primary">•</span> {r}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2 className="font-display font-semibold text-lg mb-3">Requirements</h2>
            <ul className="space-y-2">
              {internship.requirements.map((r) => (
                <li key={r} className="text-sm text-ink/70 flex gap-2"><span className="text-primary">•</span> {r}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          {match && (
            <div className="card">
              <h2 className="font-display font-semibold text-lg mb-3">Your InternMatch Score</h2>
              <MatchScoreBadge score={match.score} label={match.label} size="lg" />
              <ul className="mt-4 space-y-2">
                {match.reasons.map((r, idx) => (
                  <li key={idx} className="text-xs text-ink/60 flex gap-2"><span className="text-accent">✓</span> {r}</li>
                ))}
              </ul>
              <AIMatchInsight student={user} internship={internship} matchResult={match} />
            </div>
          )}

          <div className="card">
            <h2 className="font-display font-semibold text-lg mb-3">About {internship.company}</h2>
            <p className="text-sm text-ink/60">{internship.category} · {internship.location}</p>
          </div>

          <div className="flex flex-col gap-3">
            <button onClick={handleApply} className="btn-primary w-full !py-3">Apply Now</button>
            <button onClick={handleSave} className="btn-secondary w-full !py-3 flex items-center justify-center gap-2">
              {isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
              {isSaved ? 'Saved' : 'Save Internship'}
            </button>
            <button onClick={() => navigate('/internships')} className="btn-ghost w-full !py-3">Back to Search</button>
          </div>
        </div>
      </div>

      {showApply && <ApplyModal internship={internship} onClose={() => setShowApply(false)} />}
    </div>
  )
}
