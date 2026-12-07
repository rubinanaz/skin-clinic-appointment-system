import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/admin/ProtectedRoute'
import { AppointmentsProvider } from './context/AppointmentsContext'
import { AvailabilityProvider } from './context/AvailabilityContext'
import { AuthProvider } from './context/AuthContext'
import { TreatmentsProvider } from './context/TreatmentsContext'
import { ToastProvider } from './context/ToastContext'
import PublicLayout from './layouts/PublicLayout'
import AdminLayout from './layouts/AdminLayout'
import AboutPage from './pages/About'
import BookPage from './pages/Book'
import ContactPage from './pages/Contact'
import Home from './pages/Home'
import NotFoundPage from './pages/NotFoundPage'
import TreatmentsPage from './pages/Treatments'
import AppointmentsPage from './pages/admin/Appointments'
import DashboardPage from './pages/admin/Dashboard'
import LoginPage from './pages/admin/Login'
import AdminTreatmentsPage from './pages/admin/Treatments'
import AvailabilityPage from './pages/admin/Availability'
import NewAppointmentPage from './pages/admin/NewAppointment'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <TreatmentsProvider>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="treatments" element={<TreatmentsPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="book" element={<BookPage />} />
            </Route>
            <Route path="admin/login" element={<LoginPage />} />
            <Route element={<ProtectedRoute />}>
              <Route
                path="admin"
                element={
                  <AppointmentsProvider>
                    <AvailabilityProvider>
                      <ToastProvider>
                        <AdminLayout />
                      </ToastProvider>
                    </AvailabilityProvider>
                  </AppointmentsProvider>
                }
              >
                <Route index element={<DashboardPage />} />
                <Route path="appointments" element={<AppointmentsPage />} />
                <Route path="appointments/new" element={<NewAppointmentPage />} />
                <Route path="availability" element={<AvailabilityPage />} />
                <Route path="treatments" element={<AdminTreatmentsPage />} />
              </Route>
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </TreatmentsProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
