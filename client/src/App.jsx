import Aos from 'aos';
import React, { useEffect, useState } from 'react'
import 'aos/dist/aos.css'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Project from './components/Project';
import Contact from './components/Contact';
import Footer from './components/Footer';
import  { Toaster } from 'react-hot-toast';


const App = () => {

  const [darkMode , setDarkMode] = useState(true);

  useEffect(() =>{
    Aos.init({
      duration:1000,
      once:false,
      offset:100

    })
    document.documentElement.classList.add('dark')
  },[])
  useEffect(() => {
    Aos.refresh()

  },[darkMode])

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle('dark')
  }
  
  return (
    <div 
    className= {
      darkMode 
      ?
      'bg-linear-to-br from-gray-9000 via-[#0d182e] to-gray-900 min-h-screen'
      :
      'bg-linear-to-br from-gray-50 to-blue-50 min-h-screen'
    }>
      <Navbar darkMode ={darkMode} toggleDarkMode={toggleDarkMode}/>
      <Hero darkMode ={darkMode}/>
      <About darkMode ={darkMode}/>
      <Skills darkMode ={darkMode}/>
      <Project darkMode ={darkMode}/>
      <Contact darkMode ={darkMode}/>
      <Footer darkMode ={darkMode}/>
      <Toaster/>
    </div>
  )
}

export default App