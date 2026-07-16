import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const plans = [
  {
    name: 'Basic Listing',
    price: 0,
    priceLabel: 'Free',
    features: ['1 standard internship post', '30-day listing', 'Basic visibility'],
    highlight: false
  },
  {
    name: 'Featured Listing',
    price: 49,
    priceLabel: '$49',
    features: ['Highlighted internship card', 'Homepage promotion', 'Higher search position', '45-day listing'],
    highlight: true
  },
  {
    name: 'Premium Listing',
    price: 99,
    priceLabel: '$99',
    features: ['Featured placement', 'Priority search ranking', 'Company branding', 'Candidate insights', '60-day listing'],
    highlight: false
  }
]

export default function Pricing() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleChoose = (plan) => {
    if (plan.price === 0) {
      navigate(user ? '/company/post-internship' : '/register')
      return
    }
    if (!user || user.role !== 'company') {
      navigate('/login')
      return
    }
    navigate('/company/checkout', { state: { plan } })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-14">
        <span className="section-eyebrow mb-3 inline-block">Pricing</span>
        <h1 className="font-display font-bold text-3xl text-ink mb-3">Promote your internship listings</h1>
        <p className="text-ink/60 max-w-xl mx-auto">Choose a plan that fits your hiring goals. Upgrade anytime to increase visibility.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div key={plan.name} className={`card flex flex-col ${plan.highlight ? 'border-2 border-primary shadow-lg lg:-translate-y-2' : ''}`}>
            {plan.highlight && (
              <span className="self-start badge bg-primary/10 text-primary mb-3 flex items-center gap-1">
                <Sparkles size={12} /> Most Popular
              </span>
            )}
            <h3 className="font-display font-semibold text-lg text-ink mb-1">{plan.name}</h3>
            <p className="font-display font-extrabold text-3xl text-ink mb-5">{plan.priceLabel}{plan.price > 0 && <span className="text-sm text-ink/40 font-normal"> AUD</span>}</p>
            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-ink/70">
                  <Check size={16} className="text-emerald-500 shrink-0 mt-0.5" /> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => handleChoose(plan)}
              className={plan.highlight ? 'btn-primary w-full' : 'btn-secondary w-full'}
            >
              Choose {plan.name.split(' ')[0]}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
