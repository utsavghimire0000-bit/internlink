// invoice.js
// Helpers for generating demo tax invoices with 10% GST (Australian style).

export const GST_RATE = 0.1

export function calculateTotals(price) {
  const subtotal = Number(price)
  const gst = Math.round(subtotal * GST_RATE * 100) / 100
  const total = Math.round((subtotal + gst) * 100) / 100
  return { subtotal, gst, total }
}

export function nextInvoiceNumber(existingInvoices = []) {
  const year = new Date().getFullYear()
  const count = existingInvoices.length + 1
  return `IL-${year}-${String(count).padStart(3, '0')}`
}

export function nextApplicationId(existingApplications = []) {
  const year = new Date().getFullYear()
  const count = existingApplications.length + 1
  return `APP-${year}-${String(count).padStart(3, '0')}`
}

export function formatCurrency(amount) {
  return `$${Number(amount).toFixed(2)}`
}

export function formatDate(dateStr) {
  const d = dateStr ? new Date(dateStr) : new Date()
  return d.toLocaleDateString('en-AU', { day: '2-digit', month: 'short', year: 'numeric' })
}
