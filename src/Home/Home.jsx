import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Skill from '../components/Skill'
import Services from '../components/Services'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import Resume from '../components/Resume'
import Testimonials from '../components/Testimonials'
const Home = () => {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <Skill />
        <Resume />
        <Services />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default Home
