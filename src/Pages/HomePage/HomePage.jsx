import React from 'react'
import Navbar from '../../components/navbar/navbar'
import Home from '../../components/home/home'
import About from '../../components/about/about'
import Skills from '../../components/Skills/skills'
import Education from '../../components/Education/education'
import Contact from '../../components/Contact/contact'
import Footer from '../../components/Footer/Footer'
import Projects from '../../components/Project/project'


const HomePage = () => {
  return (
    <>
    <Navbar/>
    <Home/>
    <About/>
    <Skills/>
    <Education/>
     <Projects/>
    <Contact/>
    <Footer/>
    </>
  )
}

export default HomePage