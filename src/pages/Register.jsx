import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GraduationCap, Building2, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { storage } from '../utils/storage'

const emptyStudent = {
  fullName: '', email: '', password: '', confirmPassword: '',
  university: '', degree: '', skills: '', location: ''
}
const emptyCompany = {
  companyName: '', contactPerson: '', email: '', password: '', confirmPassword: '',
  industry: '', location: ''
}

export default function Register() {
  const [role, setRole] = useState('student')
  const [studentForm, setStudentForm] = useState(emptyStudent)
  const [companyForm, setCompanyForm] = useState(emptyCompany)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const updateStudent = (field, value) => setStudentForm((f) => ({ ...f, [field]: value }))
  const updateCompany = (field, value) => setCompanyForm((f) => ({ ...f, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const form = role === 'student' ? studentForm : companyForm

    if (Object.values(form).some((v) => !v.trim())) {
      setError('Please fill in all fields.')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (storage.findUser(form.email, role)) {
      setError('An account with this email already exists for this role.')
      return
    }

    let newUser
    if (role === 'student') {
      newUser = {
        id: `user-${Date.now()}`,
        role: 'student',
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        university: form.university,
        degree: form.degree,
        major: '',
        yearOfStudy: '',
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
        preferredLocation: form.location,
        preferredWorkType: '',
        careerInterests: '',
        availability: '',
        resumeName: '',
        profileComplete: 40
      }
    } else {
      newUser = {
        id: `user-${Date.now()}`,
        role: 'company',
        companyName: form.companyName,
        contactPerson: form.contactPerson,
        email: form.email,
        password: form.password,
        industry: form.industry,
        location: form.location,
        companySize: '',
        website: '',
        description: ''
      }
    }

    storage.addUser(newUser)
    login(newUser)
    navigate(role === 'student' ? '/student/dashboard' : '/company/dashboard')
  }

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center bg-brand-gradient-soft px-4 py-16 overflow-hidden">
      <div className="blob w-96 h-96 bg-violet/20 -top-20 -right-20 animate-glow" />
      <div className="blob w-96 h-96 bg-primary/20 -bottom-24 -left-20 animate-glow delay-2" />
      <div className="card relative w-full max-w-xl !p-8 animate-fade-up">
        <div className="text-center mb-6">
          <h1 className="font-display font-bold text-2xl text-ink">Create Your Account</h1>
          <p className="text-ink/60 text-sm mt-1">Join InternLink as a student or a company</p>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-6 bg-slate-50 rounded-xl p-1">
          <button type="button" onClick={() => setRole('student')} className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${role === 'student' ? 'bg-white shadow-soft text-primary' : 'text-ink/50'}`}>
            <GraduationCap size={16} /> Student
          </button>
          <button type="button" onClick={() => setRole('company')} className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${role === 'company' ? 'bg-white shadow-soft text-primary' : 'text-ink/50'}`}>
            <Building2 size={16} /> Company
          </button>
        </div>

        {error && (
          <div className="flex items-start gap-2 bg-rose-50 text-rose-600 text-sm rounded-xl px-3 py-2.5 mb-4">
            <AlertCircle size={16} className="shrink-0 mt-0.5" /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {role === 'student' ? (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-text">Full Name</label>
                  <input className="input-field" value={studentForm.fullName} onChange={(e) => updateStudent('fullName', e.target.value)} />
                </div>
                <div>
                  <label className="label-text">Email</label>
                  <input type="email" className="input-field" value={studentForm.email} onChange={(e) => updateStudent('email', e.target.value)} />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-text">Password</label>
                  <input type="password" className="input-field" value={studentForm.password} onChange={(e) => updateStudent('password', e.target.value)} />
                </div>
                <div>
                  <label className="label-text">Confirm Password</label>
                  <input type="password" className="input-field" value={studentForm.confirmPassword} onChange={(e) => updateStudent('confirmPassword', e.target.value)} />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-text">University</label>
                  <input className="input-field" value={studentForm.university} onChange={(e) => updateStudent('university', e.target.value)} />
                </div>
                <div>
                  <label className="label-text">Degree</label>
                  <input className="input-field" value={studentForm.degree} onChange={(e) => updateStudent('degree', e.target.value)} />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-text">Skills (comma separated)</label>
                  <input className="input-field" placeholder="React, Python, SQL" value={studentForm.skills} onChange={(e) => updateStudent('skills', e.target.value)} />
                </div>
                <div>
                  <label className="label-text">Location</label>
                  <input className="input-field" value={studentForm.location} onChange={(e) => updateStudent('location', e.target.value)} />
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-text">Company Name</label>
                  <input className="input-field" value={companyForm.companyName} onChange={(e) => updateCompany('companyName', e.target.value)} />
                </div>
                <div>
                  <label className="label-text">Contact Person</label>
                  <input className="input-field" value={companyForm.contactPerson} onChange={(e) => updateCompany('contactPerson', e.target.value)} />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-text">Email</label>
                  <input type="email" className="input-field" value={companyForm.email} onChange={(e) => updateCompany('email', e.target.value)} />
                </div>
                <div>
                  <label className="label-text">Industry</label>
                  <input className="input-field" value={companyForm.industry} onChange={(e) => updateCompany('industry', e.target.value)} />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-text">Password</label>
                  <input type="password" className="input-field" value={companyForm.password} onChange={(e) => updateCompany('password', e.target.value)} />
                </div>
                <div>
                  <label className="label-text">Confirm Password</label>
                  <input type="password" className="input-field" value={companyForm.confirmPassword} onChange={(e) => updateCompany('confirmPassword', e.target.value)} />
                </div>
              </div>
              <div>
                <label className="label-text">Location</label>
                <input className="input-field" value={companyForm.location} onChange={(e) => updateCompany('location', e.target.value)} />
              </div>
            </>
          )}

          <button type="submit" className="btn-primary w-full !py-3">Create Account</button>
        </form>

        <p className="text-center text-sm text-ink/60 mt-6">
          Already have an account? <Link to="/login" className="text-primary font-semibold">Login</Link>
        </p>
      </div>
    </div>
  )
}
