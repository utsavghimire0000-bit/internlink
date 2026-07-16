import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { LayoutDashboard, User, Search, Bookmark, ClipboardList, Settings } from 'lucide-react'
import DashboardLayout from '../components/DashboardLayout'
import InternshipCard from '../components/InternshipCard'
import ApplyModal from '../components/ApplyModal'
import { useAuth } from '../context/AuthContext'
import { storage } from '../utils/storage'
import { calculateMatchScore } from '../utils/matchScore'

const links = [
  { to: '/student/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/student/profile', label: 'My Profile', icon: User },
  { to: '/internships', label: 'Browse Internships', icon: Search },
  { to: '/student/saved', label: 'Saved Internships', icon: Bookmark, end: true },
  { to: '/student/applications', label: 'My Applications', icon: ClipboardList },
  { to: '/student/profile', label: 'Settings', icon: Settings }
]

export default function SavedInternships() {
  const { user } = useAuth()
  const [applyTarget, setApplyTarget] = useState(null)
  const [version, setVersion] = useState(0)

  const savedMap = storage.getSaved()
  const savedIds = savedMap[user.id] || []
  const internships = storage.getInternships().filter((i) => savedIds.includes(i.id))

  const handleUnsave = (id) => {
    storage.toggleSaved(user.id, id)
    setVersion((v) => v + 1)
  }

  return (
    <DashboardLayout title="Saved Internships" subtitle="Internships you've bookmarked for later" links={links}>
      {internships.length === 0 ? (
        <div className="card text-center py-16">
          <p className="text-ink/60 mb-4">You haven't saved any internships yet.</p>
          <Link to="/internships" className="btn-primary">Browse Internships</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {internships.map((i) => {
            const match = calculateMatchScore(user, i)
            return (
              <InternshipCard
                key={i.id}
                internship={i}
                matchScore={match.score}
                matchLabel={match.label}
                saved
                onSave={handleUnsave}
                onApply={(item) => setApplyTarget(item)}
              />
            )
          })}
        </div>
      )}
      {applyTarget && <ApplyModal internship={applyTarget} onClose={() => setApplyTarget(null)} />}
    </DashboardLayout>
  )
}
