import React from 'react'
import mohan from '../assets/cnt/mohan.jpeg'
import resume from '../assets/cnt/Resume.pdf'
import '../styling/home.css'
import '../styling/index.css'




function Home() {
  return (
 
 <>
   
    <div className='hp_content'>
           <h1 className='h1'>
              Hey There,
              </h1>
              
              
              <h1>
               I'm Mohan Prasath ,
            </h1>
           
            

            
            
             <h3 className='h1'>Backend Developer</h3>
           
            

             
           <p style={{backgroundColor:"white"}}>
            Building scalable backend applications with Java, Spring Boot, SQL, and REST APIs,
           </p>
           <p>
            with a focus on real-time communication, cloud, DevOps, and reliable system design.
           </p>
             

            
              
              <a href={resume} download >
             <button className='btn' >Download Resume</button>
             </a>
              <a href={resume} target="_blank" rel="noopener noreferrer" >
             <button className='btn' >View Resume </button>
             </a>
            
      </div> 


 <img className='hp_image' src={mohan} /></>
      
  )
}

export default Home