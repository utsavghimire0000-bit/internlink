import React from 'react'
import { Briefcase } from 'lucide-react'
import { formatCurrency, formatDate } from '../utils/invoice'

export default function InvoiceTemplate({ invoice }) {
  return (
    <div id="invoice-print" className="bg-white rounded-2xl shadow-soft border border-slate-100 p-8 sm:p-12 max-w-3xl mx-auto print:shadow-none print:border-none">
      <div className="flex items-center justify-between border-b border-slate-100 pb-6 mb-6">
        <div className="flex items-center gap-2 font-display font-bold text-xl text-ink">
          <span className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center text-white">
            <Briefcase size={20} />
          </span>
          InternLink
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-wide text-ink/50">Tax Invoice</p>
          <p className="font-semibold text-ink">{invoice.invoiceNumber}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8 text-sm">
        <div>
          <p className="text-ink/50 mb-1">Billed To</p>
          <p className="font-semibold text-ink">{invoice.companyName}</p>
        </div>
        <div className="text-right">
          <p className="text-ink/50 mb-1">Invoice Date</p>
          <p className="font-semibold text-ink">{formatDate(invoice.date)}</p>
        </div>
      </div>

      <table className="w-full text-sm mb-8">
        <thead>
          <tr className="text-left text-ink/50 border-b border-slate-100">
            <th className="py-2 font-medium">Description</th>
            <th className="py-2 font-medium text-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-slate-50">
            <td className="py-3">{invoice.plan} — Internship Listing Promotion</td>
            <td className="py-3 text-right">{formatCurrency(invoice.subtotal)}</td>
          </tr>
          <tr className="border-b border-slate-50">
            <td className="py-3 text-ink/60">GST (10%)</td>
            <td className="py-3 text-right text-ink/60">{formatCurrency(invoice.gst)}</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td className="py-4 font-display font-bold text-lg">Total</td>
            <td className="py-4 font-display font-bold text-lg text-right">{formatCurrency(invoice.total)}</td>
          </tr>
        </tfoot>
      </table>

      <div className="flex items-center justify-between bg-emerald-50 text-emerald-700 rounded-xl px-4 py-3 mb-8">
        <span className="text-sm font-medium">Payment Status</span>
        <span className="font-bold text-sm tracking-wide">{invoice.status}</span>
      </div>

      <p className="text-xs text-ink/40 text-center">
        This is a demo invoice generated for the InternLink university class assignment (NIT3274). No real payment was processed.
      </p>
    </div>
  )
}
