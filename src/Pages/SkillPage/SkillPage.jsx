import React from 'react'
import Skills from '../../components/Skills/skills'
import Navbar from '../../components/navbar/navbar'
import Education from '../../components/Education/education'
import Project from '../../components/Project/project'
import Contact from '../../components/Contact/contact'

const SkillPage = () => {
  return (
    <>
    <Navbar/>
   <Skills/>
   <Education/>
   <Project/>
   <Contact/>
   </>
  )
}

export default SkillPage