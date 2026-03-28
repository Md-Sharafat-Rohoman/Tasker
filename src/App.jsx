
import './App.css'
import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import TaskBoard from './components/task/TaskBoard'

export default function App() {
  return (
    <div className='max-w-6xl mx-auto'>
      <header className=''>
        <Header></Header>
      </header>
      <main className='flex flex-col justify-center items-center'>
        <HeroSection></HeroSection>
        <TaskBoard></TaskBoard>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  )
}

