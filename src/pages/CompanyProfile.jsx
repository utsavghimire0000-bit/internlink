import React, { useState } from 'react'
import {
  LayoutDashboard, Building2, PlusCircle, ListChecks, Users, CreditCard, Settings, CheckCircle2, Upload
} from 'lucide-react'
import DashboardLayout from '../components/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { LOCATIONS } from '../data/demoData'

const links = [
  { to: '/company/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/company/profile', label: 'Company Profile', icon: Building2, end: true },
  { to: '/company/post-internship', label: 'Post Internship', icon: PlusCircle },
  { to: '/company/manage-internships', label: 'Manage Internships', icon: ListChecks },
  { to: '/company/applicants', label: 'Applicants', icon: Users },
  { to: '/company/billing', label: 'Billing', icon: CreditCard },
  { to: '/company/profile', label: 'Settings', icon: Settings }
]

export default function CompanyProfile() {
  const { user, refreshUser } = useAuth()
  const [form, setForm] = useState({
    companyName: user.companyName || '',
    industry: user.industry || '',
    companySize: user.companySize || '',
    location: user.location || '',
    website: user.website || '',
    description: user.description || '',
    contactPerson: user.contactPerson || '',
    email: user.email || '',
    logoName: user.logoName || ''
  })
  const [saved, setSaved] = useState(false)

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const handleLogo = (e) => {
    const file = e.target.files?.[0]
    if (file) update('logoName', file.name)
  }

  const handleSave = (e) => {
    e.preventDefault()
    refreshUser(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <DashboardLayout title="Company Profile" subtitle="Update your company details shown to student applicants" links={links}>
      {saved && (
        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 text-sm rounded-xl px-4 py-3 mb-5">
          <CheckCircle2 size={16} /> Company profile saved successfully.
        </div>
      )}
      <form onSubmit={handleSave} className="card space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Company Name</label>
            <input className="input-field" value={form.companyName} onChange={(e) => update('companyName', e.target.value)} />
          </div>
          <div>
            <label className="label-text">Industry</label>
            <input className="input-field" value={form.industry} onChange={(e) => update('industry', e.target.value)} />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Company Size</label>
            <input className="input-field" placeholder="e.g. 50-200 employees" value={form.companySize} onChange={(e) => update('companySize', e.target.value)} />
          </div>
          <div>
            <label className="label-text">Location</label>
            <select className="input-field" value={form.location} onChange={(e) => update('location', e.target.value)}>
              <option value="">Select location</option>
              {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="label-text">Website</label>
          <input className="input-field" value={form.website} onChange={(e) => update('website', e.target.value)} />
        </div>
        <div>
          <label className="label-text">Description</label>
          <textarea className="input-field" rows={4} value={form.description} onChange={(e) => update('description', e.target.value)} />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Contact Person</label>
            <input className="input-field" value={form.contactPerson} onChange={(e) => update('contactPerson', e.target.value)} />
          </div>
          <div>
            <label className="label-text">Email</label>
            <input className="input-field" value={form.email} onChange={(e) => update('email', e.target.value)} />
          </div>
        </div>
        <div>
          <label className="label-text">Company Logo (demo upload)</label>
          <label className="input-field flex items-center gap-2 cursor-pointer text-ink/60">
            <Upload size={16} /> {form.logoName || 'Choose file...'}
            <input type="file" className="hidden" onChange={handleLogo} />
          </label>
        </div>
        <button type="submit" className="btn-primary">Save Profile</button>
      </form>
    </DashboardLayout>
  )
}
