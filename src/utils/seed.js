import { storage } from './storage'
import {
  DEMO_STUDENT,
  DEMO_COMPANY,
  INTERNSHIPS,
  DEMO_APPLICATIONS,
  DEMO_INVOICE
} from '../data/demoData'

// Populates localStorage with demo accounts, internships, applications
// and one paid invoice — but only the very first time the app loads,
// so it never overwrites anything the user changes during their session.
export function seedDemoData() {
  if (storage.isSeeded()) return

  storage.setUsers([DEMO_STUDENT, DEMO_COMPANY])
  storage.setInternships(INTERNSHIPS)
  storage.setApplications(DEMO_APPLICATIONS)
  storage.addInvoice(DEMO_INVOICE)

  storage.markSeeded()
}
