import React from 'react'
import { Target, Eye, Building } from 'lucide-react'

const team = [
  { name: 'Utshab Ghimire', role: 'Technical Development and System Integration' },
  { name: 'Gouri Sangam', role: 'Marketing, Research and Operations' },
  { name: 'Md Sohan Khan', role: 'Finance, Employer Engagement and Quality Assurance' }
]

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-14">
        <span className="section-eyebrow mb-3 inline-block">About InternLink</span>
        <h1 className="font-display font-bold text-3xl text-ink mb-4">Connecting students with opportunities</h1>
        <p className="text-ink/60 max-w-2xl mx-auto">
          InternLink is a smart internship platform that connects students with companies offering internship
          opportunities. Students can create profiles, search for internships, view their match score, apply
          online and track their application progress. Companies can post internships, manage applicants,
          promote listings through paid plans and generate invoices after payment.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-14">
        <div className="card">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4"><Target size={22} /></div>
          <h2 className="font-display font-semibold text-lg mb-2">Our Mission</h2>
          <p className="text-sm text-ink/60">
            To make the internship search process transparent and efficient by matching students to
            opportunities that genuinely fit their skills, study field and career goals.
          </p>
        </div>
        <div className="card">
          <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4"><Eye size={22} /></div>
          <h2 className="font-display font-semibold text-lg mb-2">Our Vision</h2>
          <p className="text-sm text-ink/60">
            To become a trusted bridge between Australian universities and businesses, helping the next
            generation of talent gain real-world experience.
          </p>
        </div>
      </div>

      <div className="mb-14">
        <div className="text-center mb-8">
          <span className="section-eyebrow mb-3 inline-block">Our Team</span>
          <h2 className="font-display font-bold text-2xl text-ink">The people behind InternLink</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {team.map((member) => (
            <div key={member.name} className="card text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-brand-gradient flex items-center justify-center text-white font-display font-bold text-xl">
                {member.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <p className="font-semibold text-ink">{member.name}</p>
              <p className="text-xs text-ink/50 mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-violet/10 text-violet flex items-center justify-center shrink-0"><Building size={22} /></div>
        <div>
          <h2 className="font-display font-semibold text-lg mb-2">Business Structure</h2>
          <p className="text-sm text-ink/60 mb-2">
            InternLink is designed as a <strong>Proposed Proprietary Limited Company</strong> for the purposes
            of this class assignment prototype.
          </p>
          <p className="text-sm text-ink/60">
            InternLink is designed as a class assignment prototype for NIT3274 Small IT Business, and is not
            operated as a real commercial business.
          </p>
        </div>
      </div>
    </div>
  )
}
