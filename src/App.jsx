
import React from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./Pages/HomePage/HomePage"
import AboutPage from "./Pages/AboutPage/AboutPage"
import SkillPage from "./Pages/SkillPage/SkillPage"
import ContactPage from "./Pages/ContactPage/ContactPage"
import EducationPage from "./Pages/EducationPage/EducationPage"
import ProjectPage from "./Pages/ProjectPage/ProjectPage"
import Footer from "./components/Footer/Footer"




function App() {


  return (
    <>
<BrowserRouter>
<Routes>
   <Route path ='/' element ={ <HomePage/>}/>
   <Route path ='/about' element ={ <AboutPage/>}/>
   <Route path ='/skill' element ={ <SkillPage/>}/>
   <Route path ='/education' element ={ <EducationPage/>}/>
   <Route path ='/project' element ={ <ProjectPage/>}/>
   <Route path ='/contact' element ={ <ContactPage/>}/>
   <Route path ='/footer' element ={ <Footer/>}/>
</Routes>
</BrowserRouter>
    </>
  )
}

export default App

