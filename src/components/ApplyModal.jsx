import React, { useState } from 'react'
import { X, CheckCircle2, Upload, Sparkles, Loader2, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { storage } from '../utils/storage'
import { nextApplicationId } from '../utils/invoice'
import { calculateMatchScore } from '../utils/matchScore'
import { getCoverLetterFeedback, isAIConfigured } from '../utils/aiService'

export default function ApplyModal({ internship, onClose }) {
  const { user } = useAuth()
  const [coverLetter, setCoverLetter] = useState('')
  const [availabilityDate, setAvailabilityDate] = useState('')
  const [resumeName, setResumeName] = useState(user?.resumeName || '')
  const [submitted, setSubmitted] = useState(null)
  const [error, setError] = useState('')
  const [aiFeedback, setAiFeedback] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState('')

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (file) setResumeName(file.name)
  }

  const handleAIFeedback = async () => {
    if (!coverLetter.trim()) {
      setAiError('Write a draft cover letter first, then ask AI for feedback.')
      return
    }
    setAiLoading(true)
    setAiError('')
    setAiFeedback('')
    try {
      const feedback = await getCoverLetterFeedback(coverLetter, internship)
      setAiFeedback(feedback)
    } catch (err) {
      setAiError(err.message)
    } finally {
      setAiLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!coverLetter || !availabilityDate) {
      setError('Please complete the cover letter and availability date.')
      return
    }
    const existing = storage.getApplications()
    const { score } = calculateMatchScore(user, internship)
    const application = {
      id: nextApplicationId(existing),
      internshipId: internship.id,
      studentId: user.id,
      studentName: user.fullName,
      studentEmail: user.email,
      coverLetter,
      availabilityDate,
      resumeName: resumeName || 'resume.pdf',
      dateApplied: new Date().toISOString().slice(0, 10),
      matchScore: score,
      status: 'Applied'
    }
    storage.addApplication(application)
    setSubmitted(application)
  }

  return (
    <div className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h3 className="font-display font-semibold text-lg">
            {submitted ? 'Application Submitted' : `Apply — ${internship.title}`}
          </h3>
          <button onClick={onClose} className="text-ink/40 hover:text-ink"><X size={20} /></button>
        </div>

        {submitted ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 size={28} />
            </div>
            <p className="font-medium text-ink">Application submitted successfully.</p>
            <p className="text-sm text-ink/60">Your application ID is <span className="font-semibold text-primary">{submitted.id}</span></p>
            <button onClick={onClose} className="btn-primary w-full !py-3">Done</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && <div className="bg-rose-50 text-rose-600 text-sm rounded-xl px-3 py-2.5">{error}</div>}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label-text">Name</label>
                <input className="input-field" value={user.fullName} disabled />
              </div>
              <div>
                <label className="label-text">Email</label>
                <input className="input-field" value={user.email} disabled />
              </div>
            </div>
            <div>
              <label className="label-text">Resume (demo upload)</label>
              <label className="input-field flex items-center gap-2 cursor-pointer text-ink/60">
                <Upload size={16} /> {resumeName || 'Choose file...'}
                <input type="file" className="hidden" onChange={handleFile} />
              </label>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="label-text !mb-0">Cover Letter</label>
                {isAIConfigured() && (
                  <button
                    type="button"
                    onClick={handleAIFeedback}
                    disabled={aiLoading}
                    className="flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-dark disabled:opacity-50"
                  >
                    {aiLoading ? <Loader2 size={13} className="animate-spin" /> : <Sparkles size={13} />}
                    {aiLoading ? 'Reviewing...' : 'Improve with AI'}
                  </button>
                )}
              </div>
              <textarea className="input-field" rows={4} value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} placeholder="Tell the company why you're a great fit..." />
              {aiError && (
                <div className="flex items-start gap-2 bg-rose-50 text-rose-600 text-xs rounded-xl px-3 py-2 mt-2">
                  <AlertCircle size={13} className="shrink-0 mt-0.5" /> {aiError}
                </div>
              )}
              {aiFeedback && (
                <div className="bg-brand-gradient-soft border border-primary/10 rounded-xl p-3 mt-2">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-primary mb-1.5">
                    <Sparkles size={12} /> AI Feedback
                  </p>
                  <p className="text-xs text-ink/70 leading-relaxed whitespace-pre-line">{aiFeedback}</p>
                </div>
              )}
            </div>
            <div>
              <label className="label-text">Availability Date</label>
              <input type="date" className="input-field" value={availabilityDate} onChange={(e) => setAvailabilityDate(e.target.value)} />
            </div>
            <button type="submit" className="btn-primary w-full !py-3">Submit Application</button>
          </form>
        )}
      </div>
    </div>
  )
}
