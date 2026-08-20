import React from 'react'
import '../styling/index.css'
import About from './About'
import Contact from './Contact'
import Skills from './Skills'
import Project from './Project'
import Navbar from './Navbar'
import Home from './Home'
import mp from '../assets/cnt/mp.png'
import "../styling/home.css"
import '../styling/media.css'


function Back() {
  return (

    <>
  
    <div className='navbg'>
        <img src={mp} alt="Mohan" style={{paddingLeft:'30px'}}/>
        <Navbar/>
    </div>
    

   
    
    
  


       



        <main>
         <section id="home">
   <Home/>
  </section>

  <section id="about">
    <About/>
  </section>

  <section id="projects">
   <Project/>
  </section>

  <section id="skills">
   <Skills/>
  </section>

  <section id="contact">
    <Contact/>
  </section>  
          
        </main>



        
      
        


        
  
    </>
  )
}

export default Back