import React from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard, Building2, PlusCircle, ListChecks, Users, CreditCard, Settings, FileText
} from 'lucide-react'
import DashboardLayout from '../components/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { storage } from '../utils/storage'
import { formatCurrency, formatDate } from '../utils/invoice'

const links = [
  { to: '/company/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/company/profile', label: 'Company Profile', icon: Building2 },
  { to: '/company/post-internship', label: 'Post Internship', icon: PlusCircle },
  { to: '/company/manage-internships', label: 'Manage Internships', icon: ListChecks },
  { to: '/company/applicants', label: 'Applicants', icon: Users },
  { to: '/company/billing', label: 'Billing', icon: CreditCard, end: true },
  { to: '/company/profile', label: 'Settings', icon: Settings }
]

export default function Billing() {
  const { user } = useAuth()
  const invoices = storage.getInvoices().filter((i) => i.companyId === user.id || i.companyName === user.companyName)

  return (
    <DashboardLayout title="Billing" subtitle="View your past invoices and payment history" links={links}>
      {invoices.length === 0 ? (
        <div className="card text-center py-16">
          <p className="text-ink/60 mb-4">You have no invoices yet.</p>
          <Link to="/pricing" className="btn-primary">View Pricing Plans</Link>
        </div>
      ) : (
        <div className="card !p-0 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink/50 border-b border-slate-100">
                <th className="py-3 px-5 font-medium">Invoice</th>
                <th className="py-3 px-5 font-medium">Plan</th>
                <th className="py-3 px-5 font-medium">Date</th>
                <th className="py-3 px-5 font-medium">Amount</th>
                <th className="py-3 px-5 font-medium">Status</th>
                <th className="py-3 px-5 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b border-slate-50 last:border-0">
                  <td className="py-3 px-5 font-medium text-ink">{inv.invoiceNumber}</td>
                  <td className="py-3 px-5 text-ink/70">{inv.plan}</td>
                  <td className="py-3 px-5 text-ink/70">{formatDate(inv.date)}</td>
                  <td className="py-3 px-5 text-ink/70">{formatCurrency(inv.total)}</td>
                  <td className="py-3 px-5"><span className="badge bg-emerald-100 text-emerald-700">{inv.status}</span></td>
                  <td className="py-3 px-5">
                    <Link to={`/company/invoice/${inv.id}`} className="text-primary font-medium flex items-center gap-1">
                      <FileText size={14} /> View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  )
}
