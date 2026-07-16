import React from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Printer, ArrowLeft } from 'lucide-react'
import InvoiceTemplate from '../components/InvoiceTemplate'
import { storage } from '../utils/storage'

export default function Invoice() {
  const { invoiceId } = useParams()
  const navigate = useNavigate()
  const invoice = storage.getInvoices().find((i) => i.id === invoiceId)

  if (!invoice) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <p className="text-ink/60 mb-4">Invoice not found.</p>
        <Link to="/company/billing" className="btn-primary">Back to Billing</Link>
      </div>
    )
  }

  const handlePrint = () => window.print()

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 print:hidden">
        <button onClick={() => navigate('/company/dashboard')} className="btn-ghost !px-2 flex items-center gap-1.5">
          <ArrowLeft size={16} /> Back to Dashboard
        </button>
        <div className="flex gap-3">
          <button onClick={handlePrint} className="btn-secondary flex items-center gap-1.5">
            <Printer size={16} /> Print Invoice
          </button>
          <button onClick={handlePrint} className="btn-primary flex items-center gap-1.5">
            Download Invoice as PDF
          </button>
        </div>
      </div>

      <InvoiceTemplate invoice={invoice} />
    </div>
  )
}
