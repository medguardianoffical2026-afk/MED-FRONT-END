import { useEffect } from 'react'
import LiveCount from './widgets/LiveCount.jsx'
import SkipLink from './components/SkipLink.jsx'
import Fxbar from './components/Fxbar.jsx'
import Header from './components/Header.jsx'
import Hero from './sections/Hero.jsx'
import FilmSection from './sections/FilmSection.jsx'
import About from './sections/About.jsx'
import HealthStory from './sections/HealthStory.jsx'
import Cards from './sections/Cards.jsx'
import Benefits from './sections/Benefits.jsx'
import Ecosystem from './sections/Ecosystem.jsx'
import HowItWorks from './sections/HowItWorks.jsx'
import Emergency from './sections/Emergency.jsx'
import GettingStarted from './sections/GettingStarted.jsx'
import Security from './sections/Security.jsx'
import WhoBenefits from './sections/WhoBenefits.jsx'
import Builder from './sections/Builder.jsx'
import Faq from './sections/Faq.jsx'
import Contact from './sections/Contact.jsx'
import MainExtras from './components/MainExtras.jsx'
import Footer from './components/Footer.jsx'
import Auth from './components/Auth.jsx'
import DelModal from './components/DelModal.jsx'
import Toast from './components/Toast.jsx'
import initSite from './logic/site.js'
import initEffects from './logic/effects.js'
import {
  clearAuthSession,
  fetchAuthSession,
  getStoredToken,
  saveAuthSession,
} from './api/authApi.js'

let started = false

export default function App() {
  useEffect(() => {
    // runs once, after every section is on screen
    if (!started) {
      started = true
      initSite()
      initEffects()
    }

    const token = getStoredToken()
    if (token) {
      fetchAuthSession(token)
        .then((data) => {
          const updated = saveAuthSession({
            token,
            expiresAt: data.expiresAt,
            fullName: data.fullName,
            email: data.email,
            id: data.id,
          })
          window.dispatchEvent(
            new CustomEvent('mg-auth-change', {
              detail: { session: updated },
            })
          )
        })
        .catch((err) => {
          if (err && err.status === 401) {
            clearAuthSession()
            window.dispatchEvent(
              new CustomEvent('mg-auth-change', {
                detail: { session: null },
              })
            )
          }
        })
    }
  }, [])

  return (
    <>
      <LiveCount />
      <SkipLink />
      <Fxbar />
      <Header />
      <main id="home">
      <Hero />
      <FilmSection />
      <About />
      <HealthStory />
      <Cards />
      <Benefits />
      <Ecosystem />
      <HowItWorks />
      <Emergency />
      <GettingStarted />
      <Security />
      <WhoBenefits />
      <Builder />
      <Faq />
      <Contact />
      <MainExtras />
      </main>
      <Footer />
      <Auth />
      <DelModal />
      <Toast />
    </>
  )
}
