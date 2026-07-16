import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard, Building2, PlusCircle, ListChecks, Users, CreditCard, Settings, Star, TrendingUp
} from 'lucide-react'
import DashboardLayout from '../components/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { storage } from '../utils/storage'

const links = [
  { to: '/company/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/company/profile', label: 'Company Profile', icon: Building2 },
  { to: '/company/post-internship', label: 'Post Internship', icon: PlusCircle },
  { to: '/company/manage-internships', label: 'Manage Internships', icon: ListChecks },
  { to: '/company/applicants', label: 'Applicants', icon: Users },
  { to: '/company/billing', label: 'Billing', icon: CreditCard },
  { to: '/company/profile', label: 'Settings', icon: Settings }
]

export default function CompanyDashboard() {
  const { user } = useAuth()
  const internships = storage.getInternships().filter((i) => i.company === user.companyName)
  const applications = storage.getApplications().filter((a) =>
    internships.some((i) => i.id === a.internshipId)
  )
  const shortlisted = applications.filter((a) => ['Shortlisted', 'Interview', 'Accepted'].includes(a.status))
  const featured = internships.filter((i) => i.listingType !== 'Basic')

  const recentApplications = useMemo(() => applications.slice(0, 5), [applications])

  return (
    <DashboardLayout title="Overview" subtitle="Manage your internship listings and applicants" links={links}>
      <div className="card bg-brand-gradient text-white mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-xl mb-1">Welcome, {user.companyName}! 👋</h2>
          <p className="text-white/80 text-sm">You have {internships.length} active listing{internships.length !== 1 ? 's' : ''} and {applications.length} total applicant{applications.length !== 1 ? 's' : ''}.</p>
        </div>
        <Link to="/company/post-internship" className="bg-white text-primary font-semibold px-5 py-2.5 rounded-xl text-sm whitespace-nowrap flex items-center gap-1.5">
          <PlusCircle size={16} /> Post New Internship
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card !p-5 text-center">
          <p className="font-display font-bold text-2xl text-ink">{internships.length}</p>
          <p className="text-xs text-ink/50 mt-1">Active Internships</p>
        </div>
        <div className="card !p-5 text-center">
          <p className="font-display font-bold text-2xl text-ink">{applications.length}</p>
          <p className="text-xs text-ink/50 mt-1">Total Applicants</p>
        </div>
        <div className="card !p-5 text-center">
          <p className="font-display font-bold text-2xl text-ink">{shortlisted.length}</p>
          <p className="text-xs text-ink/50 mt-1">Shortlisted Candidates</p>
        </div>
        <div className="card !p-5 text-center">
          <p className="font-display font-bold text-2xl text-ink">{featured.length}</p>
          <p className="text-xs text-ink/50 mt-1">Featured Listings</p>
        </div>
      </div>

      <div className="card">
        <h3 className="font-display font-semibold text-lg text-ink mb-4">Recent Applications</h3>
        {recentApplications.length === 0 ? (
          <p className="text-sm text-ink/50">No applications yet. Post an internship to start receiving applicants.</p>
        ) : (
          <div className="space-y-3">
            {recentApplications.map((a) => {
              const internship = internships.find((i) => i.id === a.internshipId)
              return (
                <div key={a.id} className="flex items-center justify-between text-sm border-b border-slate-50 pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-ink">{a.studentName}</p>
                    <p className="text-ink/50 text-xs">Applied for {internship?.title}</p>
                  </div>
                  <span className="badge bg-blue-100 text-blue-700">{a.status}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
