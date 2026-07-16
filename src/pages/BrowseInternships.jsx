import React, { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import InternshipCard from '../components/InternshipCard'
import ApplyModal from '../components/ApplyModal'
import { storage } from '../utils/storage'
import { CATEGORIES, LOCATIONS, WORK_TYPES } from '../data/demoData'
import { calculateMatchScore } from '../utils/matchScore'
import { useAuth } from '../context/AuthContext'

export default function BrowseInternships() {
  const { user } = useAuth()
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [category, setCategory] = useState('')
  const [workType, setWorkType] = useState('')
  const [paid, setPaid] = useState('')
  const [applyTarget, setApplyTarget] = useState(null)
  const [savedVersion, setSavedVersion] = useState(0)

  const internships = storage.getInternships()
  const savedMap = storage.getSaved()
  const savedIds = user ? savedMap[user.id] || [] : []

  const filtered = useMemo(() => {
    return internships.filter((i) => {
      const matchesKeyword =
        !keyword ||
        i.title.toLowerCase().includes(keyword.toLowerCase()) ||
        i.company.toLowerCase().includes(keyword.toLowerCase()) ||
        i.requiredSkills.some((s) => s.toLowerCase().includes(keyword.toLowerCase())) ||
        i.category.toLowerCase().includes(keyword.toLowerCase())
      const matchesLocation = !location || i.location === location
      const matchesCategory = !category || i.category === category
      const matchesWorkType = !workType || i.workType === workType
      const matchesPaid = !paid || (paid === 'paid' ? i.paid : !i.paid)
      return matchesKeyword && matchesLocation && matchesCategory && matchesWorkType && matchesPaid
    })
  }, [internships, keyword, location, category, workType, paid])

  const handleSave = (internshipId) => {
    if (!user) return
    storage.toggleSaved(user.id, internshipId)
    setSavedVersion((v) => v + 1)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl text-ink mb-2">Browse Internships</h1>
        <p className="text-ink/60">Search {internships.length} live internship listings across Australia.</p>
      </div>

      <div className="card mb-8 !p-5">
        <div className="grid lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-2">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/30" />
            <input
              className="input-field !pl-10"
              placeholder="Search by title, skill, company or category..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          <select className="input-field" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select className="input-field" value={location} onChange={(e) => setLocation(e.target.value)}>
            <option value="">All Locations</option>
            {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <select className="input-field" value={workType} onChange={(e) => setWorkType(e.target.value)}>
            <option value="">All Work Types</option>
            {WORK_TYPES.map((w) => <option key={w} value={w}>{w}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-3 mt-3">
          <SlidersHorizontal size={14} className="text-ink/40" />
          <select className="input-field !w-auto !py-2 text-sm" value={paid} onChange={(e) => setPaid(e.target.value)}>
            <option value="">Paid & Unpaid</option>
            <option value="paid">Paid Only</option>
            <option value="unpaid">Unpaid Only</option>
          </select>
          <span className="text-sm text-ink/50">{filtered.length} results</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((internship) => {
          const match = user && user.role === 'student' ? calculateMatchScore(user, internship) : null
          return (
            <InternshipCard
              key={internship.id}
              internship={internship}
              matchScore={match?.score}
              matchLabel={match?.label}
              saved={savedIds.includes(internship.id)}
              onSave={user && user.role === 'student' ? handleSave : undefined}
              onApply={user && user.role === 'student' ? (i) => setApplyTarget(i) : undefined}
            />
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-ink/50">No internships match your filters. Try adjusting your search.</div>
      )}

      {applyTarget && <ApplyModal internship={applyTarget} onClose={() => setApplyTarget(null)} />}
    </div>
  )
}
