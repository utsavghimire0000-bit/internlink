import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Search, Send, Users, Building2, Briefcase, Target,
  UserPlus, FileSearch, ClipboardCheck, ListChecks, UserCheck, Award,
  ShieldCheck, Sparkles, Star, ArrowRight, CheckCircle2, Quote
} from 'lucide-react'
import { storage } from '../utils/storage'
import { TESTIMONIALS } from '../data/demoData'
import InternshipCard from '../components/InternshipCard'

const stats = [
  { label: 'Students', value: '500+', icon: Users, tint: 'bg-primary/10 text-primary' },
  { label: 'Companies', value: '120+', icon: Building2, tint: 'bg-accent/10 text-accent' },
  { label: 'Internships', value: '300+', icon: Briefcase, tint: 'bg-violet/10 text-violet' },
  { label: 'Match Success', value: '85%', icon: Target, tint: 'bg-amber-100 text-amber-600' }
]

const studentSteps = [
  { icon: UserPlus, title: 'Create Profile', text: 'Tell us about your degree, skills and career interests.' },
  { icon: FileSearch, title: 'Discover Internships', text: 'Browse listings tailored to your InternMatch Score.' },
  { icon: ClipboardCheck, title: 'Apply and Track', text: 'Submit applications and track progress in real time.' }
]

const companySteps = [
  { icon: ListChecks, title: 'Post Internship', text: 'Publish a listing in minutes with clear requirements.' },
  { icon: UserCheck, title: 'Review Applicants', text: 'Compare candidates using match scores and profiles.' },
  { icon: Award, title: 'Hire Talent', text: 'Shortlist, interview and bring on emerging talent.' }
]

const whyChoose = [
  { icon: Target, title: 'Smart InternMatch Score', text: 'A transparent, rule-based score shows exactly why a listing fits a student.', tint: 'from-primary to-violet' },
  { icon: ShieldCheck, title: 'Verified Listings', text: 'Every internship is reviewed for clarity before it goes live.', tint: 'from-accent to-primary' },
  { icon: Sparkles, title: 'Effortless Applications', text: 'Apply in a few clicks and track every stage of the process.', tint: 'from-violet to-accent' }
]

export default function Home() {
  const featured = useMemo(() => {
    const list = storage.getInternships()
    return list.filter((i) => i.listingType !== 'Basic').slice(0, 3).length
      ? list.filter((i) => i.listingType !== 'Basic').slice(0, 3)
      : list.slice(0, 3)
  }, [])

  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-gradient-soft">
        {/* decorative blobs */}
        <div className="blob w-96 h-96 bg-primary/25 -top-32 -left-24 animate-glow" />
        <div className="blob w-[28rem] h-[28rem] bg-accent/20 -bottom-40 -right-24 animate-glow delay-2" />
        <div className="blob w-64 h-64 bg-violet/20 top-1/3 right-1/4 animate-glow delay-3" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <span className="section-eyebrow mb-5 inline-block">Class Assignment · NIT3274 Small IT Business</span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight text-ink mb-5">
              Find the Right Internship.<br />
              <span className="text-gradient">Find the Right Intern.</span>
            </h1>
            <p className="text-lg text-ink/60 mb-8 max-w-xl">
              InternLink connects students with internship opportunities and helps companies discover emerging talent.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="/internships" className="btn-primary">
                <Search size={18} /> Find Internships
              </Link>
              <Link to="/register" className="btn-secondary">
                <Send size={18} /> Post an Internship
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {['A', 'P', 'T', 'J'].map((letter, i) => (
                  <div key={letter} className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold ${['bg-primary', 'bg-accent', 'bg-violet', 'bg-amber-500'][i]}`}>
                    {letter}
                  </div>
                ))}
              </div>
              <p className="text-sm text-ink/60"><span className="font-semibold text-ink">500+ students</span> already matched</p>
            </div>
          </div>

          {/* Floating match-score mockup card */}
          <div className="relative animate-fade-up delay-2">
            <div className="absolute -inset-4 bg-white/40 rounded-[2rem] blur-xl" />
            <div className="relative card !p-0 overflow-hidden animate-float">
              <div className="bg-brand-gradient px-5 py-4 flex items-center justify-between">
                <p className="text-white font-display font-semibold text-sm">Cybersecurity Intern</p>
                <span className="bg-white/20 text-white text-xs font-semibold px-2.5 py-1 rounded-full">Hybrid</span>
              </div>
              <div className="p-5">
                <p className="text-xs text-ink/50 mb-3">SecureTech Australia · Sydney</p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-16 h-16 shrink-0">
                    <svg viewBox="0 0 36 36" className="w-16 h-16 -rotate-90">
                      <circle cx="18" cy="18" r="15.5" fill="none" stroke="#EEEEFB" strokeWidth="3.5" />
                      <circle cx="18" cy="18" r="15.5" fill="none" stroke="#00B39F" strokeWidth="3.5" strokeDasharray="97.4" strokeDashoffset="8.3" strokeLinecap="round" />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center font-display font-bold text-sm text-ink">92%</span>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-ink text-sm">Strong Match</p>
                    <p className="text-xs text-ink/50">Skills, degree & location all align</p>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  {['Cybersecurity skill matches this role', 'Degree matches Information Technology', 'Location preference matches Sydney'].map((r) => (
                    <div key={r} className="flex items-center gap-2 text-xs text-ink/60">
                      <CheckCircle2 size={13} className="text-accent shrink-0" /> {r}
                    </div>
                  ))}
                </div>
                <div className="btn-primary w-full !py-2.5 text-sm">Apply Now</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <div key={s.label} className={`card-glow !p-5 text-center animate-fade-up delay-${i + 1}`}>
                <div className={`icon-tile mx-auto mb-2.5 ${s.tint}`}>
                  <s.icon size={22} />
                </div>
                <p className="font-display font-extrabold text-2xl text-ink">{s.value}</p>
                <p className="text-sm text-ink/50">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <span className="section-eyebrow mb-3 inline-block">How It Works</span>
          <h2 className="font-display font-bold text-3xl text-ink">A simple path for everyone</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="font-display font-semibold text-lg text-primary mb-5">For Students</h3>
            <div className="space-y-4">
              {studentSteps.map((s, idx) => (
                <div key={s.title} className="card-glow !p-5 flex gap-4 items-start">
                  <div className="icon-tile bg-primary/10 text-primary">
                    <s.icon size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-ink">{idx + 1}. {s.title}</p>
                    <p className="text-sm text-ink/60">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-display font-semibold text-lg text-accent mb-5">For Companies</h3>
            <div className="space-y-4">
              {companySteps.map((s, idx) => (
                <div key={s.title} className="card-glow !p-5 flex gap-4 items-start">
                  <div className="icon-tile bg-accent/10 text-accent">
                    <s.icon size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-ink">{idx + 1}. {s.title}</p>
                    <p className="text-sm text-ink/60">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured internships */}
      <section className="relative bg-white py-20 border-y border-slate-100 overflow-hidden">
        <div className="blob w-72 h-72 bg-primary/5 top-10 -right-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
            <div>
              <span className="section-eyebrow mb-3 inline-block">Featured Internships</span>
              <h2 className="font-display font-bold text-3xl text-ink">Opportunities happening now</h2>
            </div>
            <Link to="/internships" className="btn-ghost flex items-center gap-1">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((i) => (
              <InternshipCard key={i.id} internship={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <span className="section-eyebrow mb-3 inline-block">Why Choose InternLink</span>
          <h2 className="font-display font-bold text-3xl text-ink">Built for a better match</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {whyChoose.map((f) => (
            <div key={f.title} className="card-glow text-center">
              <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${f.tint} flex items-center justify-center text-white shadow-lg`}>
                <f.icon size={24} />
              </div>
              <h3 className="font-display font-semibold text-lg text-ink mb-2">{f.title}</h3>
              <p className="text-sm text-ink/60">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative bg-brand-gradient-soft py-20 overflow-hidden">
        <div className="blob w-80 h-80 bg-violet/15 -bottom-20 left-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-eyebrow mb-3 inline-block">Testimonials</span>
            <h2 className="font-display font-bold text-3xl text-ink">What our community says</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="card-glow relative">
                <Quote size={28} className="text-primary/15 absolute top-5 right-5" />
                <div className="flex gap-1 text-amber-400 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-sm text-ink/70 mb-5">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-brand-gradient flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-ink text-sm">{t.name}</p>
                    <p className="text-xs text-ink/50">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-brand-gradient rounded-3xl px-8 py-14 text-center text-white relative overflow-hidden">
          <div className="absolute w-72 h-72 bg-white/10 rounded-full blur-3xl -top-20 -left-10" />
          <div className="absolute w-72 h-72 bg-white/10 rounded-full blur-3xl -bottom-24 -right-10" />
          <div className="relative">
            <h2 className="font-display font-bold text-3xl mb-3">Ready to get started?</h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Join InternLink today as a student searching for your next opportunity, or a company looking for fresh talent.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/register" className="bg-white text-primary font-semibold px-6 py-3 rounded-xl hover:-translate-y-0.5 hover:shadow-xl transition-all shadow-lg">
                Join as Student
              </Link>
              <Link to="/register" className="bg-white/10 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl hover:-translate-y-0.5 hover:bg-white/20 transition-all">
                Join as Company
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
