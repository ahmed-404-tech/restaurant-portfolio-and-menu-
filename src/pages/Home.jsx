import React from 'react'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Gallery from '../components/Gallery'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

function Home() {
  return (
    <div >
      <Hero />
      <Services />
      <div className="mb-[170vh] md:mb-[100vh]"></div>
      <Gallery />
      <div className="mb-[220vh] md:mb-0"></div>
      <Contact />
      <Footer />
    </div>
  )
}

export default Home
