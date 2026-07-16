import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Briefcase, ArrowRight } from 'lucide-react'
import { COMPANIES } from '../data/demoData'
import { storage } from '../utils/storage'

export default function Companies() {
  const internships = storage.getInternships()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <span className="section-eyebrow mb-3 inline-block">Our Companies</span>
        <h1 className="font-display font-bold text-3xl text-ink">Companies hiring on InternLink</h1>
        <p className="text-ink/60 mt-2">Meet the businesses offering internships to students right now.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {COMPANIES.map((c) => {
          const count = internships.filter((i) => i.company === c.name).length
          return (
            <div key={c.name} className="card hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-xl bg-brand-gradient-soft flex items-center justify-center text-primary font-bold font-display mb-4">
                {c.name.charAt(0)}
              </div>
              <h3 className="font-display font-semibold text-lg text-ink mb-1">{c.name}</h3>
              <p className="text-sm text-ink/50 mb-3 flex items-center gap-1.5"><MapPin size={13} /> {c.location} · {c.industry}</p>
              <p className="text-sm text-ink/60 mb-4 flex items-center gap-1.5"><Briefcase size={13} /> {count} open internship{count !== 1 ? 's' : ''}</p>
              <Link to="/internships" className="text-primary text-sm font-medium flex items-center gap-1">
                View internships <ArrowRight size={14} />
              </Link>
            </div>
          )
        })}
      </div>
    </div>
  )
}
