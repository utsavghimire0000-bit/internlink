import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GraduationCap, Building2, Mail, Lock, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { storage } from '../utils/storage'
import { DEMO_STUDENT, DEMO_COMPANY } from '../data/demoData'

export default function Login() {
  const [role, setRole] = useState('student')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const goToDashboard = (r) => navigate(r === 'company' ? '/company/dashboard' : '/student/dashboard')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }
    const found = storage.findUser(email, role)
    if (!found || found.password !== password) {
      setError('Invalid email, password or role. Try the demo login buttons below.')
      return
    }
    login(found)
    goToDashboard(role)
  }

  const handleDemoLogin = (demoUser) => {
    // Ensure demo users exist (in case localStorage was cleared)
    if (!storage.findUser(demoUser.email, demoUser.role)) {
      storage.addUser(demoUser)
    }
    login(demoUser)
    goToDashboard(demoUser.role)
  }

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center bg-brand-gradient-soft px-4 py-16 overflow-hidden">
      <div className="blob w-96 h-96 bg-primary/20 -top-20 -left-20 animate-glow" />
      <div className="blob w-96 h-96 bg-accent/20 -bottom-24 -right-20 animate-glow delay-2" />
      <div className="card relative w-full max-w-md !p-8 animate-fade-up">
        <div className="text-center mb-6">
          <h1 className="font-display font-bold text-2xl text-ink">Welcome Back</h1>
          <p className="text-ink/60 text-sm mt-1">Log in to continue to InternLink</p>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-6 bg-slate-50 rounded-xl p-1">
          <button
            type="button"
            onClick={() => setRole('student')}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${role === 'student' ? 'bg-white shadow-soft text-primary' : 'text-ink/50'}`}
          >
            <GraduationCap size={16} /> Student
          </button>
          <button
            type="button"
            onClick={() => setRole('company')}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${role === 'company' ? 'bg-white shadow-soft text-primary' : 'text-ink/50'}`}
          >
            <Building2 size={16} /> Company
          </button>
        </div>

        {error && (
          <div className="flex items-start gap-2 bg-rose-50 text-rose-600 text-sm rounded-xl px-3 py-2.5 mb-4">
            <AlertCircle size={16} className="shrink-0 mt-0.5" /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label-text">Email</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/30" />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field !pl-10" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label className="label-text">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/30" />
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field !pl-10" placeholder="••••••••" />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-ink/60">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="rounded border-slate-300 text-primary focus:ring-primary" />
              Remember me
            </label>
            <Link to="/forgot-password" className="text-primary font-medium">Forgot password?</Link>
          </div>

          <button type="submit" className="btn-primary w-full !py-3">Login</button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px bg-slate-100 flex-1" />
          <span className="text-xs text-ink/40">or try a demo account</span>
          <div className="h-px bg-slate-100 flex-1" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button onClick={() => handleDemoLogin(DEMO_STUDENT)} className="btn-secondary text-sm !py-2.5">
            Login as Demo Student
          </button>
          <button onClick={() => handleDemoLogin(DEMO_COMPANY)} className="btn-secondary text-sm !py-2.5">
            Login as Demo Company
          </button>
        </div>

        <p className="text-center text-sm text-ink/60 mt-6">
          Don't have an account? <Link to="/register" className="text-primary font-semibold">Register</Link>
        </p>
      </div>
    </div>
  )
}
