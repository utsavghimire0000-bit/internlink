import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Building2, PlusCircle, ListChecks, Users, CreditCard, Settings, Trash2, Eye, Pencil
} from 'lucide-react'
import DashboardLayout from '../components/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { storage } from '../utils/storage'

const links = [
  { to: '/company/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/company/profile', label: 'Company Profile', icon: Building2 },
  { to: '/company/post-internship', label: 'Post Internship', icon: PlusCircle },
  { to: '/company/manage-internships', label: 'Manage Internships', icon: ListChecks, end: true },
  { to: '/company/applicants', label: 'Applicants', icon: Users },
  { to: '/company/billing', label: 'Billing', icon: CreditCard },
  { to: '/company/profile', label: 'Settings', icon: Settings }
]

const listingBadge = {
  Premium: 'bg-violet-100 text-violet-700',
  Featured: 'bg-cyan-100 text-cyan-700',
  Basic: 'bg-slate-100 text-slate-600'
}

export default function ManageInternships() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [version, setVersion] = useState(0)

  const internships = storage.getInternships().filter((i) => i.company === user.companyName)
  const applications = storage.getApplications()

  const handleDelete = (id) => {
    if (window.confirm('Delete this internship listing? This cannot be undone.')) {
      storage.deleteInternship(id)
      setVersion((v) => v + 1)
    }
  }

  return (
    <DashboardLayout title="Manage Internships" subtitle="View, edit and manage your posted internships" links={links}>
      {internships.length === 0 ? (
        <div className="card text-center py-16">
          <p className="text-ink/60 mb-4">You haven't posted any internships yet.</p>
          <Link to="/company/post-internship" className="btn-primary">Post Your First Internship</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {internships.map((i) => {
            const applicantCount = applications.filter((a) => a.internshipId === i.id).length
            return (
              <div key={i.id} className="card flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-display font-semibold text-ink">{i.title}</p>
                    <span className={`badge ${listingBadge[i.listingType] || listingBadge.Basic}`}>{i.listingType}</span>
                    <span className="badge bg-emerald-100 text-emerald-700">{i.status}</span>
                  </div>
                  <p className="text-sm text-ink/50">{applicantCount} applicant{applicantCount !== 1 ? 's' : ''} · Posted {i.postedDate}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => navigate(`/company/applicants/${i.id}`)} className="btn-secondary !px-3 !py-2 text-sm flex items-center gap-1.5">
                    <Eye size={15} /> Applicants
                  </button>
                  <button onClick={() => navigate('/company/post-internship')} className="btn-ghost !px-3 !py-2 text-sm flex items-center gap-1.5">
                    <Pencil size={15} /> Edit
                  </button>
                  <button onClick={() => handleDelete(i.id)} className="text-rose-500 hover:bg-rose-50 rounded-xl p-2.5 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </DashboardLayout>
  )
}
