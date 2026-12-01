
import { useState } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Events from './components/Events'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Registration from './components/registration/Registration'
import AuthModal from './components/auth/AuthModal'
import StudentDashboard from './components/dashboard/StudentDashboard'
import AdminDashboard from './components/dashboard/AdminDashboard'

import { useAuth } from './hooks/useAuth'

function App() {
  const { user } = useAuth()

  const [authMode, setAuthMode] = useState(null)
  const [showDashboard, setShowDashboard] = useState(false)

  const [registrationRequest, setRegistrationRequest] =
    useState({
      eventId: '',
      version: 0,
    })

  function handleEventRegistration(eventId) {
    setRegistrationRequest((previous) => ({
      eventId,
      version: previous.version + 1,
    }))
  }

  function handleDashboard() {
    if (!user) {
      setAuthMode('login')
      return
    }

    setShowDashboard(true)

    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })
  }

  function handleBackToFestival() {
    setShowDashboard(false)

    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })
  }

  if (showDashboard && user?.role === 'admin') {
    return (
      <div className="min-h-screen bg-void font-body text-cream">
        <AdminDashboard
          onBack={handleBackToFestival}
        />
      </div>
    )
  }

  if (showDashboard && user?.role === 'student') {
    return (
      <div className="min-h-screen bg-void font-body text-cream">
        <StudentDashboard
          onBack={handleBackToFestival}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-void text-cream font-body">
      <Navbar
        onLogin={() => setAuthMode('login')}
        onDashboard={handleDashboard}
      />

      <main>
        <Hero />
        <Marquee />

        <Events
          onRegisterEvent={handleEventRegistration}
        />

        <About />
        <Contact />

        <Registration
          key={registrationRequest.version}
          initialEventId={registrationRequest.eventId}
          onLoginRequired={() => setAuthMode('login')}
        />
      </main>

      <Footer />

      {authMode && (
        <AuthModal
          initialMode={authMode}
          onClose={() => setAuthMode(null)}
        />
      )}
    </div>
  )
}

export default App
