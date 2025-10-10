import React from 'react'
import Navbar from '../../components/navbar/navbar'
import Home from '../../components/home/home'
import About from '../../components/about/about'
import Skills from '../../components/Skills/skills'
import Education from '../../components/Education/education'
import Contact from '../../components/Contact/contact'
import Project from '../../components/Project/project'
import Footer from '../../components/Footer/Footer'

const HomePage = () => {
  return (
    <>
    <Navbar/>
    <Home/>
    <About/>
    <Skills/>
    <Education/>
     <Project/>
    <Contact/>
    <Footer/>
    </>
  )
}

export default HomePage