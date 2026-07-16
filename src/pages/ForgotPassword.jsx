import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, CheckCircle2, ArrowRight } from 'lucide-react'
import { storage } from '../utils/storage'

export default function ForgotPassword() {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSendLink = (e) => {
    e.preventDefault()
    setError('')
    if (!email) {
      setError('Please enter your email address.')
      return
    }
    setStep(2)
  }

  const handleResetPassword = (e) => {
    e.preventDefault()
    setError('')
    if (!newPassword || !confirmPassword) {
      setError('Please fill in both password fields.')
      return
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    // Demo-only: update password for any matching account (student or company)
    const users = storage.getUsers()
    const updated = users.map((u) =>
      u.email.toLowerCase() === email.toLowerCase() ? { ...u, password: newPassword } : u
    )
    storage.setUsers(updated)
    setStep(4)
  }

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center bg-brand-gradient-soft px-4 py-16 overflow-hidden">
      <div className="blob w-96 h-96 bg-accent/20 -top-20 -left-20 animate-glow" />
      <div className="blob w-96 h-96 bg-violet/20 -bottom-24 -right-20 animate-glow delay-2" />
      <div className="card relative w-full max-w-md !p-8 animate-fade-up">
        <div className="text-center mb-6">
          <h1 className="font-display font-bold text-2xl text-ink">Reset Your Password</h1>
          <p className="text-ink/60 text-sm mt-1">Demo flow — no real email will be sent</p>
        </div>

        {error && <div className="bg-rose-50 text-rose-600 text-sm rounded-xl px-3 py-2.5 mb-4">{error}</div>}

        {step === 1 && (
          <form onSubmit={handleSendLink} className="space-y-4">
            <div>
              <label className="label-text">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/30" />
                <input type="email" className="input-field !pl-10" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </div>
            </div>
            <button type="submit" className="btn-primary w-full !py-3">Send Reset Link</button>
          </form>
        )}

        {step === 2 && (
          <div className="text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <Mail size={26} />
            </div>
            <p className="text-ink/70 text-sm">
              Password reset link has been sent to your email. For this demo, click Continue to reset your password.
            </p>
            <button onClick={() => setStep(3)} className="btn-primary w-full !py-3">
              Continue <ArrowRight size={16} />
            </button>
          </div>
        )}

        {step === 3 && (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div>
              <label className="label-text">New Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/30" />
                <input type="password" className="input-field !pl-10" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="label-text">Confirm Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/30" />
                <input type="password" className="input-field !pl-10" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
              </div>
            </div>
            <button type="submit" className="btn-primary w-full !py-3">Reset Password</button>
          </form>
        )}

        {step === 4 && (
          <div className="text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 size={28} />
            </div>
            <p className="text-ink font-medium">Your password has been reset successfully.</p>
            <button onClick={() => navigate('/login')} className="btn-primary w-full !py-3">
              Back to Login
            </button>
          </div>
        )}

        {step === 1 && (
          <p className="text-center text-sm text-ink/60 mt-6">
            Remembered your password? <Link to="/login" className="text-primary font-semibold">Login</Link>
          </p>
        )}
      </div>
    </div>
  )
}
