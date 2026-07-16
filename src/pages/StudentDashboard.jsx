import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard, User, Search, Bookmark, ClipboardList, Settings,
  TrendingUp, Clock, CheckCircle2, Star
} from 'lucide-react'
import DashboardLayout from '../components/DashboardLayout'
import InternshipCard from '../components/InternshipCard'
import { useAuth } from '../context/AuthContext'
import { storage } from '../utils/storage'
import { calculateMatchScore } from '../utils/matchScore'

const links = [
  { to: '/student/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/student/profile', label: 'My Profile', icon: User },
  { to: '/internships', label: 'Browse Internships', icon: Search },
  { to: '/student/saved', label: 'Saved Internships', icon: Bookmark },
  { to: '/student/applications', label: 'My Applications', icon: ClipboardList },
  { to: '/student/profile', label: 'Settings', icon: Settings }
]

const statusOrder = ['Applied', 'Under Review', 'Shortlisted', 'Interview', 'Accepted']

export default function StudentDashboard() {
  const { user } = useAuth()

  const applications = useMemo(
    () => storage.getApplications().filter((a) => a.studentId === user.id),
    [user.id]
  )

  const internships = storage.getInternships()

  const recommended = useMemo(() => {
    return internships
      .map((i) => ({ internship: i, ...calculateMatchScore(user, i) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
  }, [internships, user])

  const summary = statusOrder.reduce((acc, status) => {
    acc[status] = applications.filter((a) => a.status === status).length
    return acc
  }, {})

  const savedMap = storage.getSaved()
  const savedIds = savedMap[user.id] || []

  return (
    <DashboardLayout title="Overview" subtitle="Here's what's happening with your internship search" links={links}>
      <div className="card bg-brand-gradient text-white mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-xl mb-1">Welcome back, {user.fullName.split(' ')[0]}! 👋</h2>
          <p className="text-white/80 text-sm">Your profile is {user.profileComplete || 40}% complete. Keep going to improve your match scores.</p>
        </div>
        <Link to="/student/profile" className="bg-white text-primary font-semibold px-5 py-2.5 rounded-xl text-sm whitespace-nowrap">
          Complete Profile
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
        {statusOrder.map((status) => (
          <div key={status} className="card !p-4 text-center">
            <p className="font-display font-bold text-2xl text-ink">{summary[status] || 0}</p>
            <p className="text-xs text-ink/50 mt-1">{status}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="card !p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><TrendingUp size={20} /></div>
          <div>
            <p className="font-display font-bold text-xl">{user.profileComplete || 40}%</p>
            <p className="text-xs text-ink/50">Profile Completion</p>
          </div>
        </div>
        <div className="card !p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-accent/10 text-accent flex items-center justify-center"><Bookmark size={20} /></div>
          <div>
            <p className="font-display font-bold text-xl">{savedIds.length}</p>
            <p className="text-xs text-ink/50">Saved Internships</p>
          </div>
        </div>
        <div className="card !p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-violet/10 text-violet flex items-center justify-center"><ClipboardList size={20} /></div>
          <div>
            <p className="font-display font-bold text-xl">{applications.length}</p>
            <p className="text-xs text-ink/50">Total Applications</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-lg text-ink">Recommended For You</h3>
        <Link to="/internships" className="text-sm text-primary font-medium">Browse all</Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {recommended.map(({ internship, score, label }) => (
          <InternshipCard key={internship.id} internship={internship} matchScore={score} matchLabel={label} />
        ))}
      </div>

      <div className="card">
        <h3 className="font-display font-semibold text-lg text-ink mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {applications.slice(0, 4).map((a) => (
            <div key={a.id} className="flex items-center gap-3 text-sm">
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <CheckCircle2 size={15} />
              </div>
              <p className="text-ink/70">
                You applied for <span className="font-medium text-ink">{internships.find((i) => i.id === a.internshipId)?.title}</span> — status: {a.status}
              </p>
            </div>
          ))}
          {applications.length === 0 && (
            <p className="text-sm text-ink/50 flex items-center gap-2"><Clock size={16} /> No activity yet. Start applying to internships!</p>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
