import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function DashboardLayout({ title, subtitle, links, children }) {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6 lg:hidden">
        <h1 className="font-display font-bold text-xl">{title}</h1>
        <button onClick={() => setOpen(!open)} className="p-2 rounded-lg bg-white shadow-soft">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
        <aside className={`${open ? 'block' : 'hidden'} lg:block`}>
          <div className="card !p-4 sticky top-20">
            <div className="hidden lg:block mb-4 px-2">
              <p className="text-xs text-ink/50">Welcome back,</p>
              <p className="font-semibold text-ink truncate">{user?.fullName || user?.companyName}</p>
            </div>
            <nav className="space-y-1">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive ? 'bg-primary text-white shadow-card' : 'text-ink/70 hover:bg-primary/5 hover:text-primary'
                    }`
                  }
                >
                  <link.icon size={17} />
                  {link.label}
                </NavLink>
              ))}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-50 transition-colors mt-2"
              >
                <LogOut size={17} />
                Logout
              </button>
            </nav>
          </div>
        </aside>

        <main>
          <div className="mb-6 hidden lg:block">
            <h1 className="font-display font-bold text-2xl text-ink">{title}</h1>
            {subtitle && <p className="text-ink/60 mt-1">{subtitle}</p>}
          </div>
          {children}
        </main>
      </div>
    </div>
  )
}
