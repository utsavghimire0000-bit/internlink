import React from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, Linkedin, Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-ink text-slate-300 mt-24 overflow-hidden">
      <div className="absolute w-96 h-96 bg-primary/20 rounded-full blur-3xl -top-48 left-1/4 pointer-events-none" />
      <div className="absolute w-72 h-72 bg-accent/10 rounded-full blur-3xl -bottom-32 right-10 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg text-white mb-3">
            <span className="w-9 h-9 rounded-xl bg-brand-gradient flex items-center justify-center text-white">
              <Briefcase size={18} />
            </span>
            InternLink
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            Connecting students with opportunities. A smart internship platform built for students and companies.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/internships" className="hover:text-accent">Browse Internships</Link></li>
            <li><Link to="/pricing" className="hover:text-accent">Pricing</Link></li>
            <li><Link to="/about" className="hover:text-accent">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact Us</Link></li>
            <li><Link to="/register" className="hover:text-accent">Register</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><Mail size={14} /> support@internlink.com.au</li>
            <li className="flex items-center gap-2"><Phone size={14} /> +61 2 9000 1234</li>
            <li className="flex items-center gap-2"><MapPin size={14} /> Sydney, NSW, Australia</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm">Follow Us</h4>
          <div className="flex gap-3">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent hover:text-ink hover:scale-110 transition-all">
              <Linkedin size={16} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent hover:text-ink hover:scale-110 transition-all">
              <Instagram size={16} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent hover:text-ink hover:scale-110 transition-all">
              <Facebook size={16} />
            </a>
          </div>
          <p className="text-xs text-slate-500 mt-4">ABN: 00 000 000 000<br />(Temporary Demonstration ABN)</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© 2026 InternLink. NIT3274 Small IT Business — Class Assignment.</p>
          <p className="text-center font-medium text-amber-400/90">
            This website is for a class assignment and not for commercial purposes.
          </p>
        </div>
      </div>
    </footer>
  )
}
