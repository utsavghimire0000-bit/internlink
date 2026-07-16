import React from 'react'
import { Link } from 'react-router-dom'
import { LayoutDashboard, User, Search, Bookmark, ClipboardList, Settings, CheckCircle2 } from 'lucide-react'
import DashboardLayout from '../components/DashboardLayout'
import MatchScoreBadge from '../components/MatchScoreBadge'
import { useAuth } from '../context/AuthContext'
import { storage } from '../utils/storage'

const links = [
  { to: '/student/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/student/profile', label: 'My Profile', icon: User },
  { to: '/internships', label: 'Browse Internships', icon: Search },
  { to: '/student/saved', label: 'Saved Internships', icon: Bookmark },
  { to: '/student/applications', label: 'My Applications', icon: ClipboardList, end: true },
  { to: '/student/profile', label: 'Settings', icon: Settings }
]

const timelineSteps = ['Applied', 'Under Review', 'Shortlisted', 'Interview', 'Accepted']

function statusColor(status) {
  if (status === 'Rejected') return 'bg-rose-100 text-rose-700'
  if (status === 'Accepted') return 'bg-emerald-100 text-emerald-700'
  return 'bg-blue-100 text-blue-700'
}

export default function MyApplications() {
  const { user } = useAuth()
  const applications = storage.getApplications().filter((a) => a.studentId === user.id)
  const internships = storage.getInternships()

  return (
    <DashboardLayout title="My Applications" subtitle="Track the progress of every internship you've applied to" links={links}>
      {applications.length === 0 ? (
        <div className="card text-center py-16">
          <p className="text-ink/60 mb-4">You haven't applied to any internships yet.</p>
          <Link to="/internships" className="btn-primary">Browse Internships</Link>
        </div>
      ) : (
        <div className="space-y-5">
          {applications.map((app) => {
            const internship = internships.find((i) => i.id === app.internshipId)
            const currentIdx = timelineSteps.indexOf(app.status)
            return (
              <div key={app.id} className="card">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <p className="font-display font-semibold text-ink">{internship?.title || 'Internship'}</p>
                    <p className="text-sm text-ink/50">{internship?.company} · Applied {app.dateApplied} · ID {app.id}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <MatchScoreBadge score={app.matchScore} />
                    <span className={`badge ${statusColor(app.status)}`}>{app.status}</span>
                  </div>
                </div>

                {app.status !== 'Rejected' ? (
                  <div className="flex items-center">
                    {timelineSteps.map((step, idx) => (
                      <React.Fragment key={step}>
                        <div className="flex flex-col items-center flex-1">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${idx <= currentIdx ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'}`}>
                            {idx <= currentIdx ? <CheckCircle2 size={14} /> : idx + 1}
                          </div>
                          <p className={`text-[10px] mt-1.5 text-center ${idx <= currentIdx ? 'text-ink font-medium' : 'text-ink/40'}`}>{step}</p>
                        </div>
                        {idx < timelineSteps.length - 1 && (
                          <div className={`h-0.5 flex-1 mb-4 ${idx < currentIdx ? 'bg-primary' : 'bg-slate-100'}`} />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-rose-500">This application was not successful this time.</p>
                )}

                <div className="mt-4 flex justify-end">
                  <Link to={`/internships/${app.internshipId}`} className="text-sm text-primary font-medium">View internship</Link>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </DashboardLayout>
  )
}
