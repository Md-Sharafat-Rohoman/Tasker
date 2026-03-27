
import './App.css'
import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'

export default function App() {
  return (
    <div>
      <header className='mb-40'>
        <Header></Header>
      </header>
      <main>
        <HeroSection></HeroSection>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  )
}

