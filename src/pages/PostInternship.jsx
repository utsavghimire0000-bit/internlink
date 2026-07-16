import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Building2, PlusCircle, ListChecks, Users, CreditCard, Settings, CheckCircle2
} from 'lucide-react'
import DashboardLayout from '../components/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { storage } from '../utils/storage'
import { CATEGORIES, LOCATIONS, WORK_TYPES } from '../data/demoData'

const links = [
  { to: '/company/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/company/profile', label: 'Company Profile', icon: Building2 },
  { to: '/company/post-internship', label: 'Post Internship', icon: PlusCircle, end: true },
  { to: '/company/manage-internships', label: 'Manage Internships', icon: ListChecks },
  { to: '/company/applicants', label: 'Applicants', icon: Users },
  { to: '/company/billing', label: 'Billing', icon: CreditCard },
  { to: '/company/profile', label: 'Settings', icon: Settings }
]

const emptyForm = {
  title: '', category: '', location: '', workType: '', duration: '',
  paid: 'paid', stipend: '', description: '', responsibilities: '', requirements: '',
  requiredSkills: '', deadline: '', positions: '1'
}

export default function PostInternship() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.title || !form.category || !form.location || !form.workType || !form.duration || !form.description || !form.deadline) {
      setError('Please fill in all required fields.')
      return
    }
    const internship = {
      id: `int-${Date.now()}`,
      title: form.title,
      company: user.companyName,
      location: form.location,
      workType: form.workType,
      category: form.category,
      duration: form.duration,
      paid: form.paid === 'paid',
      stipend: form.paid === 'paid' ? Number(form.stipend) || 0 : 0,
      positions: Number(form.positions) || 1,
      deadline: form.deadline,
      requiredSkills: form.requiredSkills.split(',').map((s) => s.trim()).filter(Boolean),
      description: form.description,
      responsibilities: form.responsibilities.split('\n').map((s) => s.trim()).filter(Boolean),
      requirements: form.requirements.split('\n').map((s) => s.trim()).filter(Boolean),
      listingType: 'Basic',
      postedDate: new Date().toISOString().slice(0, 10),
      status: 'Active'
    }
    storage.addInternship(internship)
    setSuccess(true)
    setTimeout(() => navigate('/company/manage-internships'), 1200)
  }

  return (
    <DashboardLayout title="Post Internship" subtitle="Create a new internship listing" links={links}>
      {success && (
        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 text-sm rounded-xl px-4 py-3 mb-5">
          <CheckCircle2 size={16} /> Internship posted successfully! Redirecting to Manage Internships...
        </div>
      )}
      {error && <div className="bg-rose-50 text-rose-600 text-sm rounded-xl px-4 py-3 mb-5">{error}</div>}

      <form onSubmit={handleSubmit} className="card space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Internship Title</label>
            <input className="input-field" value={form.title} onChange={(e) => update('title', e.target.value)} />
          </div>
          <div>
            <label className="label-text">Category</label>
            <select className="input-field" value={form.category} onChange={(e) => update('category', e.target.value)}>
              <option value="">Select category</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="label-text">Location</label>
            <select className="input-field" value={form.location} onChange={(e) => update('location', e.target.value)}>
              <option value="">Select location</option>
              {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className="label-text">Work Type</label>
            <select className="input-field" value={form.workType} onChange={(e) => update('workType', e.target.value)}>
              <option value="">Select work type</option>
              {WORK_TYPES.map((w) => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>
          <div>
            <label className="label-text">Duration</label>
            <input className="input-field" placeholder="e.g. 12 weeks" value={form.duration} onChange={(e) => update('duration', e.target.value)} />
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="label-text">Paid / Unpaid</label>
            <select className="input-field" value={form.paid} onChange={(e) => update('paid', e.target.value)}>
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
            </select>
          </div>
          <div>
            <label className="label-text">Stipend ($/week)</label>
            <input type="number" className="input-field" disabled={form.paid !== 'paid'} value={form.stipend} onChange={(e) => update('stipend', e.target.value)} />
          </div>
          <div>
            <label className="label-text">Number of Positions</label>
            <input type="number" min="1" className="input-field" value={form.positions} onChange={(e) => update('positions', e.target.value)} />
          </div>
        </div>

        <div>
          <label className="label-text">Description</label>
          <textarea className="input-field" rows={3} value={form.description} onChange={(e) => update('description', e.target.value)} />
        </div>

        <div>
          <label className="label-text">Responsibilities (one per line)</label>
          <textarea className="input-field" rows={3} value={form.responsibilities} onChange={(e) => update('responsibilities', e.target.value)} />
        </div>

        <div>
          <label className="label-text">Requirements (one per line)</label>
          <textarea className="input-field" rows={3} value={form.requirements} onChange={(e) => update('requirements', e.target.value)} />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Required Skills (comma separated)</label>
            <input className="input-field" placeholder="React, JavaScript, Git" value={form.requiredSkills} onChange={(e) => update('requiredSkills', e.target.value)} />
          </div>
          <div>
            <label className="label-text">Application Deadline</label>
            <input type="date" className="input-field" value={form.deadline} onChange={(e) => update('deadline', e.target.value)} />
          </div>
        </div>

        <button type="submit" className="btn-primary">Post Internship</button>
      </form>
    </DashboardLayout>
  )
}
