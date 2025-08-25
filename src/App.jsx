// File: src/App.jsx
import { useState } from 'react'
import Navbar from './components/Navbar'
import Banner from './components/Banner'
import FeatureCards from './components/FeatureCards'
import Activities from './components/Activities'
import RegisterForm from './components/RegisterForm'
import AmountEstimator from './components/AmountEstimator'
import Footer from './components/Footer'

function App() {
  const [currentSection, setCurrentSection] = useState('home')

  const scrollToSection = (sectionId) => {
    setCurrentSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-orange-50">
      <Navbar currentSection={currentSection} scrollToSection={scrollToSection} />
      
      <main>
        <section id="home">
          <Banner scrollToSection={scrollToSection} />
        </section>
        
        <section id="features">
          <FeatureCards />
        </section>
        
        <section id="activities">
          <Activities />
        </section>
        
        <section id="register">
          <RegisterForm />
        </section>
        
        <section id="estimate">
          <AmountEstimator />
        </section>
      </main>
      
      <Footer scrollToSection={scrollToSection} />
    </div>
  )
}

export default App