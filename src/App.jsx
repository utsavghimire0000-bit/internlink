import React, { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { seedDemoData } from './utils/seed'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import StudentDashboard from './pages/StudentDashboard'
import StudentProfile from './pages/StudentProfile'
import BrowseInternships from './pages/BrowseInternships'
import InternshipDetails from './pages/InternshipDetails'
import MyApplications from './pages/MyApplications'
import CompanyDashboard from './pages/CompanyDashboard'
import CompanyProfile from './pages/CompanyProfile'
import PostInternship from './pages/PostInternship'
import ManageInternships from './pages/ManageInternships'
import Applicants from './pages/Applicants'
import Pricing from './pages/Pricing'
import Checkout from './pages/Checkout'
import Invoice from './pages/Invoice'
import Billing from './pages/Billing'
import About from './pages/About'
import Contact from './pages/Contact'
import Companies from './pages/Companies'
import SavedInternships from './pages/SavedInternships'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function ProtectedRoute({ role, children }) {
  const { user, loading } = useAuth()
  if (loading) return null
  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return children
}

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  )
}

export default function App() {
  useEffect(() => {
    seedDemoData()
  }, [])

  return (
    <AuthProvider>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/internships" element={<BrowseInternships />} />
          <Route path="/internships/:id" element={<InternshipDetails />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Student routes */}
          <Route path="/student/dashboard" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
          <Route path="/student/profile" element={<ProtectedRoute role="student"><StudentProfile /></ProtectedRoute>} />
          <Route path="/student/applications" element={<ProtectedRoute role="student"><MyApplications /></ProtectedRoute>} />
          <Route path="/student/saved" element={<ProtectedRoute role="student"><SavedInternships /></ProtectedRoute>} />

          {/* Company routes */}
          <Route path="/company/dashboard" element={<ProtectedRoute role="company"><CompanyDashboard /></ProtectedRoute>} />
          <Route path="/company/profile" element={<ProtectedRoute role="company"><CompanyProfile /></ProtectedRoute>} />
          <Route path="/company/post-internship" element={<ProtectedRoute role="company"><PostInternship /></ProtectedRoute>} />
          <Route path="/company/manage-internships" element={<ProtectedRoute role="company"><ManageInternships /></ProtectedRoute>} />
          <Route path="/company/applicants/:internshipId" element={<ProtectedRoute role="company"><Applicants /></ProtectedRoute>} />
          <Route path="/company/applicants" element={<ProtectedRoute role="company"><Applicants /></ProtectedRoute>} />
          <Route path="/company/billing" element={<ProtectedRoute role="company"><Billing /></ProtectedRoute>} />
          <Route path="/company/checkout" element={<ProtectedRoute role="company"><Checkout /></ProtectedRoute>} />
          <Route path="/company/invoice/:invoiceId" element={<ProtectedRoute role="company"><Invoice /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </AuthProvider>
  )
}
