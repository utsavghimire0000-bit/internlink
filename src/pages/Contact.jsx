import React, { useState } from 'react'
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook, CheckCircle2 } from 'lucide-react'
import { storage } from '../utils/storage'

const userTypes = ['Student', 'Company', 'General Inquiry']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', userType: 'Student', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.name || !form.email || !form.subject || !form.message) {
      setError('Please fill in all fields.')
      return
    }
    storage.addMessage({ ...form, id: `msg-${Date.now()}`, date: new Date().toISOString() })
    setSubmitted(true)
    setForm({ name: '', email: '', userType: 'Student', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <span className="section-eyebrow mb-3 inline-block">Contact Us</span>
        <h1 className="font-display font-bold text-3xl text-ink">We'd love to hear from you</h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="card">
          {submitted && (
            <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 text-sm rounded-xl px-4 py-3 mb-5">
              <CheckCircle2 size={16} /> Your message has been sent successfully.
            </div>
          )}
          {error && <div className="bg-rose-50 text-rose-600 text-sm rounded-xl px-4 py-3 mb-5">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label-text">Name</label>
                <input className="input-field" value={form.name} onChange={(e) => update('name', e.target.value)} />
              </div>
              <div>
                <label className="label-text">Email</label>
                <input type="email" className="input-field" value={form.email} onChange={(e) => update('email', e.target.value)} />
              </div>
            </div>
            <div>
              <label className="label-text">I am a...</label>
              <select className="input-field" value={form.userType} onChange={(e) => update('userType', e.target.value)}>
                {userTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label-text">Subject</label>
              <input className="input-field" value={form.subject} onChange={(e) => update('subject', e.target.value)} />
            </div>
            <div>
              <label className="label-text">Message</label>
              <textarea className="input-field" rows={5} value={form.message} onChange={(e) => update('message', e.target.value)} />
            </div>
            <button type="submit" className="btn-primary w-full !py-3">Send Message</button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="card space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <Mail size={18} className="text-primary" /> support@internlink.com.au
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone size={18} className="text-primary" /> +61 2 9000 1234
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin size={18} className="text-primary" /> Sydney, NSW, Australia
            </div>
            <div className="flex gap-3 pt-2">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Linkedin size={16} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram size={16} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Facebook size={16} />
              </a>
            </div>
          </div>

          <div className="card !p-0 overflow-hidden">
            <iframe
              title="InternLink Sydney CBD Location"
              width="100%"
              height="280"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src="https://www.google.com/maps?q=Sydney%20CBD%2C%20NSW%2C%20Australia&output=embed"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
