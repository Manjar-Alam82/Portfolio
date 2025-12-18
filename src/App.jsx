
import React from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./Pages/HomePage/HomePage"
import AboutPage from "./Pages/AboutPage/AboutPage"
import SkillPage from "./Pages/SkillPage/SkillPage"
import ContactPage from "./Pages/ContactPage/ContactPage"
import EducationPage from "./Pages/EducationPage/EducationPage"
import Footer from "./components/Footer/Footer"
import ProjectPage from "./Pages/ProjectPage/ProjectPage"
import Project from "./components/Project/project"




function App() {


  return (
    <>
<BrowserRouter>
<Routes>
   <Route path ='/Home' element ={ <HomePage/>}/>
   <Route path ='/About' element ={ <AboutPage/>}/>
   <Route path ='/Skills' element ={ <SkillPage/>}/>
   <Route path ='/Education' element ={ <EducationPage/>}/>
   <Route path ='/Projects' element ={ <ProjectPage/>}/>
   <Route path ='/Contact' element ={ <ContactPage/>}/>
   <Route path ='/Footer' element ={ <Footer/>}/>
</Routes>
</BrowserRouter>
    </>
  )
}

export default App

