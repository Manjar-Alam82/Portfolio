import React from 'react'
import Skills from '../../components/Skills/skills'
import Navbar from '../../components/navbar/navbar'
import Education from '../../components/Education/education'
import Project from '../../components/Project/project'
import Contact from '../../components/Contact/contact'
import Footer from '../../components/Footer/Footer'

const SkillPage = () => {
  return (
    <>
    <Navbar/>
   <Skills/>
   <Education/>
   <Project/>
   <Contact/>
   <Footer/>
   </>
  )
}

export default SkillPage