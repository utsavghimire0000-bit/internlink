import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CreditCard, Wallet, ShieldCheck, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { storage } from '../utils/storage'
import { calculateTotals, nextInvoiceNumber, formatCurrency } from '../utils/invoice'

export default function Checkout() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const plan = state?.plan || { name: 'Featured Listing', price: 49 }

  const [method, setMethod] = useState('card')
  const [cardName, setCardName] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [error, setError] = useState('')

  const { subtotal, gst, total } = calculateTotals(plan.price)

  const validate = () => {
    if (method !== 'card') return true
    if (!cardName.trim()) return 'Please enter the cardholder name.'
    if (!/^[0-9\s]{12,19}$/.test(cardNumber)) return 'Please enter a valid 16-digit card number.'
    if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(expiry)) return 'Please enter expiry as MM/YY.'
    if (!/^[0-9]{3,4}$/.test(cvv)) return 'Please enter a valid CVV.'
    return true
  }

  const handlePay = (e) => {
    e.preventDefault()
    const result = validate()
    if (result !== true) {
      setError(result)
      return
    }
    setError('')

    const invoices = storage.getInvoices()
    const invoice = {
      id: `inv-${Date.now()}`,
      invoiceNumber: nextInvoiceNumber(invoices),
      companyId: user.id,
      companyName: user.companyName,
      plan: plan.name,
      subtotal,
      gst,
      total,
      date: new Date().toISOString().slice(0, 10),
      status: 'PAID',
      paymentMethod: method === 'card' ? 'Demo Credit Card' : 'Demo PayPal'
    }
    storage.addInvoice(invoice)

    // Optionally upgrade the company's most recent basic listing to reflect the purchased plan
    const companyInternships = storage.getInternships().filter((i) => i.company === user.companyName)
    const basicListing = companyInternships.find((i) => i.listingType === 'Basic')
    if (basicListing) {
      storage.updateInternship(basicListing.id, { listingType: plan.name.replace(' Listing', '') })
    }

    navigate(`/company/invoice/${invoice.id}`)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <h1 className="font-display font-bold text-2xl text-ink mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card">
          <h2 className="font-display font-semibold text-lg mb-4">Payment Method</h2>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              onClick={() => setMethod('card')}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-medium ${method === 'card' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 text-ink/60'}`}
            >
              <CreditCard size={16} /> Demo Credit Card
            </button>
            <button
              onClick={() => setMethod('paypal')}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-medium ${method === 'paypal' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 text-ink/60'}`}
            >
              <Wallet size={16} /> Demo PayPal
            </button>
          </div>

          {error && (
            <div className="flex items-start gap-2 bg-rose-50 text-rose-600 text-sm rounded-xl px-3 py-2.5 mb-4">
              <AlertCircle size={16} className="shrink-0 mt-0.5" /> {error}
            </div>
          )}

          {method === 'card' ? (
            <form onSubmit={handlePay} className="space-y-4">
              <div>
                <label className="label-text">Cardholder Name</label>
                <input className="input-field" value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="Name on card" />
              </div>
              <div>
                <label className="label-text">Card Number</label>
                <input className="input-field" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="1234 5678 9012 3456" maxLength={19} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-text">Expiry (MM/YY)</label>
                  <input className="input-field" value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="08/27" maxLength={5} />
                </div>
                <div>
                  <label className="label-text">CVV</label>
                  <input className="input-field" value={cvv} onChange={(e) => setCvv(e.target.value)} placeholder="123" maxLength={4} />
                </div>
              </div>
              <button type="submit" className="btn-primary w-full !py-3">Pay Now</button>
            </form>
          ) : (
            <form onSubmit={handlePay} className="space-y-4">
              <p className="text-sm text-ink/60 bg-slate-50 rounded-xl p-4">
                This is a sandbox-style PayPal checkout for demonstration purposes only. Click "Pay Now" to simulate a successful PayPal payment.
              </p>
              <button type="submit" className="btn-primary w-full !py-3">Pay Now</button>
            </form>
          )}

          <p className="flex items-center gap-1.5 text-xs text-ink/40 mt-4">
            <ShieldCheck size={14} /> This is a demo checkout. No real payment will be processed.
          </p>
        </div>

        <div className="card h-fit">
          <h2 className="font-display font-semibold text-lg mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-ink/60">{plan.name}</span><span>{formatCurrency(subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-ink/60">GST (10%)</span><span>{formatCurrency(gst)}</span></div>
            <div className="border-t border-slate-100 my-2" />
            <div className="flex justify-between font-display font-bold text-lg"><span>Total</span><span>{formatCurrency(total)}</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
