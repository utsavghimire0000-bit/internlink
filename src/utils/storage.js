// storage.js
// Small helper library that wraps localStorage with JSON parsing,
// error handling and sensible defaults so components never talk to
// window.localStorage directly.

const KEYS = {
  USERS: 'il_users',
  CURRENT_USER: 'il_current_user',
  INTERNSHIPS: 'il_internships',
  APPLICATIONS: 'il_applications',
  SAVED: 'il_saved_internships',
  INVOICES: 'il_invoices',
  MESSAGES: 'il_contact_messages',
  SEEDED: 'il_seeded_v1'
}

function safeGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch (err) {
    console.error(`storage: failed to read ${key}`, err)
    return fallback
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (err) {
    console.error(`storage: failed to write ${key}`, err)
    return false
  }
}

/* ---------- Generic getters/setters ---------- */
export const storage = {
  KEYS,
  get: safeGet,
  set: safeSet,

  // Users
  getUsers: () => safeGet(KEYS.USERS, []),
  setUsers: (users) => safeSet(KEYS.USERS, users),
  addUser: (user) => {
    const users = safeGet(KEYS.USERS, [])
    users.push(user)
    safeSet(KEYS.USERS, users)
    return user
  },
  findUser: (email, role) => {
    const users = safeGet(KEYS.USERS, [])
    return users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.role === role
    )
  },
  updateUser: (id, patch) => {
    const users = safeGet(KEYS.USERS, [])
    const idx = users.findIndex((u) => u.id === id)
    if (idx === -1) return null
    users[idx] = { ...users[idx], ...patch }
    safeSet(KEYS.USERS, users)
    const current = safeGet(KEYS.CURRENT_USER, null)
    if (current && current.id === id) {
      safeSet(KEYS.CURRENT_USER, users[idx])
    }
    return users[idx]
  },

  // Session
  getCurrentUser: () => safeGet(KEYS.CURRENT_USER, null),
  setCurrentUser: (user) => safeSet(KEYS.CURRENT_USER, user),
  logout: () => localStorage.removeItem(KEYS.CURRENT_USER),

  // Internships
  getInternships: () => safeGet(KEYS.INTERNSHIPS, []),
  setInternships: (list) => safeSet(KEYS.INTERNSHIPS, list),
  addInternship: (internship) => {
    const list = safeGet(KEYS.INTERNSHIPS, [])
    list.unshift(internship)
    safeSet(KEYS.INTERNSHIPS, list)
    return internship
  },
  updateInternship: (id, patch) => {
    const list = safeGet(KEYS.INTERNSHIPS, [])
    const idx = list.findIndex((i) => i.id === id)
    if (idx === -1) return null
    list[idx] = { ...list[idx], ...patch }
    safeSet(KEYS.INTERNSHIPS, list)
    return list[idx]
  },
  deleteInternship: (id) => {
    const list = safeGet(KEYS.INTERNSHIPS, [])
    safeSet(KEYS.INTERNSHIPS, list.filter((i) => i.id !== id))
  },

  // Applications
  getApplications: () => safeGet(KEYS.APPLICATIONS, []),
  setApplications: (list) => safeSet(KEYS.APPLICATIONS, list),
  addApplication: (application) => {
    const list = safeGet(KEYS.APPLICATIONS, [])
    list.unshift(application)
    safeSet(KEYS.APPLICATIONS, list)
    return application
  },
  updateApplication: (id, patch) => {
    const list = safeGet(KEYS.APPLICATIONS, [])
    const idx = list.findIndex((a) => a.id === id)
    if (idx === -1) return null
    list[idx] = { ...list[idx], ...patch }
    safeSet(KEYS.APPLICATIONS, list)
    return list[idx]
  },

  // Saved internships (map of studentId -> [internshipIds])
  getSaved: () => safeGet(KEYS.SAVED, {}),
  toggleSaved: (studentId, internshipId) => {
    const saved = safeGet(KEYS.SAVED, {})
    const list = saved[studentId] || []
    const exists = list.includes(internshipId)
    saved[studentId] = exists
      ? list.filter((id) => id !== internshipId)
      : [...list, internshipId]
    safeSet(KEYS.SAVED, saved)
    return !exists
  },

  // Invoices
  getInvoices: () => safeGet(KEYS.INVOICES, []),
  addInvoice: (invoice) => {
    const list = safeGet(KEYS.INVOICES, [])
    list.unshift(invoice)
    safeSet(KEYS.INVOICES, list)
    return invoice
  },

  // Contact messages
  getMessages: () => safeGet(KEYS.MESSAGES, []),
  addMessage: (msg) => {
    const list = safeGet(KEYS.MESSAGES, [])
    list.unshift(msg)
    safeSet(KEYS.MESSAGES, list)
    return msg
  },

  // Seeding flag
  isSeeded: () => safeGet(KEYS.SEEDED, false),
  markSeeded: () => safeSet(KEYS.SEEDED, true)
}

export function generateId(prefix = 'ID') {
  const rand = Math.floor(1000 + Math.random() * 9000)
  return `${prefix}-${Date.now().toString().slice(-6)}${rand}`
}
