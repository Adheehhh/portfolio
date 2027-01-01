import Intro from "./components/Intro";
import About from "./components/About";
import Skills from "./components/skills";
import Project from "./components/Project";
import Contact from "./components/Contact";
import Education from "./components/Education";

import{BrowserRouter,Routes,Route}from'react-router-dom'
import Navbar from "./components/Navbar";
function App(){
  return(
    <div>
     <BrowserRouter>
     <Navbar/>
     <Routes>
      <Route path="/" element={<Intro/>}/>
      <Route path="/about"element={<About/>}/>
      <Route path="/education"element={<Education/>}/>
      <Route path="/skills"element={<Skills/>}/>
      <Route path="/project"element={<Project/>}/>
      <Route path="/contact"element={<Contact/>}/>
     </Routes>
     </BrowserRouter>
    </div>
  )
}

export default App;


