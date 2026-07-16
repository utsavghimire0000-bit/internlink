import React, { useState } from 'react'
import {
  LayoutDashboard, User, Search, Bookmark, ClipboardList, Settings, CheckCircle2, Upload
} from 'lucide-react'
import DashboardLayout from '../components/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { LOCATIONS, WORK_TYPES } from '../data/demoData'

const links = [
  { to: '/student/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/student/profile', label: 'My Profile', icon: User, end: true },
  { to: '/internships', label: 'Browse Internships', icon: Search },
  { to: '/student/saved', label: 'Saved Internships', icon: Bookmark },
  { to: '/student/applications', label: 'My Applications', icon: ClipboardList },
  { to: '/student/profile', label: 'Settings', icon: Settings }
]

export default function StudentProfile() {
  const { user, refreshUser } = useAuth()
  const [form, setForm] = useState({
    fullName: user.fullName || '',
    university: user.university || '',
    degree: user.degree || '',
    major: user.major || '',
    yearOfStudy: user.yearOfStudy || '',
    skills: (user.skills || []).join(', '),
    preferredLocation: user.preferredLocation || '',
    preferredWorkType: user.preferredWorkType || '',
    careerInterests: user.careerInterests || '',
    availability: user.availability || '',
    resumeName: user.resumeName || ''
  })
  const [saved, setSaved] = useState(false)

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) update('resumeName', file.name)
  }

  const computeCompletion = (f) => {
    const fields = Object.values(f)
    const filled = fields.filter((v) => v && v.toString().trim().length > 0).length
    return Math.round((filled / fields.length) * 100)
  }

  const handleSave = (e) => {
    e.preventDefault()
    const patch = {
      ...form,
      skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
      profileComplete: computeCompletion(form)
    }
    refreshUser(patch)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <DashboardLayout title="My Profile" subtitle="Keep your profile updated to improve your InternMatch Scores" links={links}>
      {saved && (
        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 text-sm rounded-xl px-4 py-3 mb-5">
          <CheckCircle2 size={16} /> Profile saved successfully.
        </div>
      )}
      <form onSubmit={handleSave} className="card space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Name</label>
            <input className="input-field" value={form.fullName} onChange={(e) => update('fullName', e.target.value)} />
          </div>
          <div>
            <label className="label-text">University</label>
            <input className="input-field" value={form.university} onChange={(e) => update('university', e.target.value)} />
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="label-text">Degree</label>
            <input className="input-field" value={form.degree} onChange={(e) => update('degree', e.target.value)} />
          </div>
          <div>
            <label className="label-text">Major</label>
            <input className="input-field" value={form.major} onChange={(e) => update('major', e.target.value)} />
          </div>
          <div>
            <label className="label-text">Year of Study</label>
            <input className="input-field" value={form.yearOfStudy} onChange={(e) => update('yearOfStudy', e.target.value)} />
          </div>
        </div>

        <div>
          <label className="label-text">Skills (comma separated)</label>
          <input className="input-field" value={form.skills} onChange={(e) => update('skills', e.target.value)} placeholder="React, Python, SQL" />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Preferred Location</label>
            <select className="input-field" value={form.preferredLocation} onChange={(e) => update('preferredLocation', e.target.value)}>
              <option value="">Select location</option>
              {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className="label-text">Preferred Work Type</label>
            <select className="input-field" value={form.preferredWorkType} onChange={(e) => update('preferredWorkType', e.target.value)}>
              <option value="">Select work type</option>
              {WORK_TYPES.map((w) => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="label-text">Career Interests</label>
          <textarea className="input-field" rows={3} value={form.careerInterests} onChange={(e) => update('careerInterests', e.target.value)} />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Availability</label>
            <input className="input-field" placeholder="e.g. Immediately, From August 2026" value={form.availability} onChange={(e) => update('availability', e.target.value)} />
          </div>
          <div>
            <label className="label-text">Resume (demo upload)</label>
            <label className="input-field flex items-center gap-2 cursor-pointer text-ink/60">
              <Upload size={16} />
              {form.resumeName || 'Choose file...'}
              <input type="file" className="hidden" onChange={handleFileChange} />
            </label>
          </div>
        </div>

        <button type="submit" className="btn-primary">Save Profile</button>
      </form>
    </DashboardLayout>
  )
}
