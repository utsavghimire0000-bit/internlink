import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  LayoutDashboard, Building2, PlusCircle, ListChecks, Users, CreditCard, Settings, GraduationCap
} from 'lucide-react'
import DashboardLayout from '../components/DashboardLayout'
import MatchScoreBadge from '../components/MatchScoreBadge'
import { useAuth } from '../context/AuthContext'
import { storage } from '../utils/storage'

const links = [
  { to: '/company/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/company/profile', label: 'Company Profile', icon: Building2 },
  { to: '/company/post-internship', label: 'Post Internship', icon: PlusCircle },
  { to: '/company/manage-internships', label: 'Manage Internships', icon: ListChecks },
  { to: '/company/applicants', label: 'Applicants', icon: Users, end: true },
  { to: '/company/billing', label: 'Billing', icon: CreditCard },
  { to: '/company/profile', label: 'Settings', icon: Settings }
]

const statusFlow = {
  'Applied': 'Under Review',
  'Under Review': 'Shortlisted',
  'Shortlisted': 'Interview',
  'Interview': 'Accepted'
}

export default function Applicants() {
  const { internshipId } = useParams()
  const { user } = useAuth()
  const [version, setVersion] = useState(0)

  const internships = storage.getInternships().filter((i) => i.company === user.companyName)
  const activeId = internshipId || internships[0]?.id
  const users = storage.getUsers()

  const applications = storage.getApplications().filter((a) =>
    activeId ? a.internshipId === activeId : internships.some((i) => i.id === a.internshipId)
  )

  const updateStatus = (appId, status) => {
    storage.updateApplication(appId, { status })
    setVersion((v) => v + 1)
  }

  const getStudent = (studentId) => users.find((u) => u.id === studentId)

  return (
    <DashboardLayout title="Applicants" subtitle="Review and manage applicants for your internships" links={links}>
      {internships.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          {internships.map((i) => (
            <Link
              key={i.id}
              to={`/company/applicants/${i.id}`}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium border ${
                activeId === i.id ? 'bg-primary text-white border-primary' : 'bg-white text-ink/60 border-slate-200'
              }`}
            >
              {i.title}
            </Link>
          ))}
        </div>
      )}

      {applications.length === 0 ? (
        <div className="card text-center py-16">
          <p className="text-ink/60">No applicants yet for this internship.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => {
            const student = getStudent(app.studentId)
            const nextStatus = statusFlow[app.status]
            return (
              <div key={app.id} className="card">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-ink">{app.studentName}</p>
                      <p className="text-sm text-ink/50">{student?.university} · {student?.degree}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {(student?.skills || []).slice(0, 4).map((s) => (
                          <span key={s} className="text-xs bg-slate-50 border border-slate-200 text-ink/70 rounded-full px-2.5 py-1">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <MatchScoreBadge score={app.matchScore} size="lg" />
                </div>

                <p className="text-sm text-ink/60 mb-4 bg-slate-50 rounded-xl p-3">"{app.coverLetter}"</p>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="badge bg-blue-100 text-blue-700">{app.status}</span>
                  <div className="flex flex-wrap gap-2">
                    <button className="btn-ghost !px-3 !py-2 text-sm">View Profile</button>
                    {app.status !== 'Accepted' && app.status !== 'Rejected' && (
                      <button onClick={() => updateStatus(app.id, 'Shortlisted')} className="btn-ghost !px-3 !py-2 text-sm">Shortlist</button>
                    )}
                    {app.status !== 'Accepted' && app.status !== 'Rejected' && (
                      <button onClick={() => updateStatus(app.id, 'Under Review')} className="btn-ghost !px-3 !py-2 text-sm">Mark Under Review</button>
                    )}
                    {app.status !== 'Accepted' && app.status !== 'Rejected' && (
                      <button onClick={() => updateStatus(app.id, 'Interview')} className="btn-secondary !px-3 !py-2 text-sm">Invite to Interview</button>
                    )}
                    {app.status !== 'Accepted' && app.status !== 'Rejected' && (
                      <button onClick={() => updateStatus(app.id, 'Accepted')} className="btn-primary !px-3 !py-2 text-sm">Accept</button>
                    )}
                    {app.status !== 'Rejected' && app.status !== 'Accepted' && (
                      <button onClick={() => updateStatus(app.id, 'Rejected')} className="text-rose-500 hover:bg-rose-50 rounded-xl px-3 py-2 text-sm font-medium transition-colors">Reject</button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </DashboardLayout>
  )
}
