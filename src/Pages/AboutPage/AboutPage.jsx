import React from 'react'
import Navbar from '../../components/navbar/navbar'
import About from '../../components/about/about'
import Project from '../../components/Project/project'
import Skills from '../../components/Skills/skills'
import Education from '../../components/Education/education'
import Contact from '../../components/Contact/contact'
import Footer from '../../components/Footer/Footer'

const AboutPage = () => {
  return (
    <>
    <Navbar/>
    <About/>
    <Skills/>
    <Education/>
    <Project/>
    <Contact/>
    <Footer/>
    </>
  )
}

export default AboutPage