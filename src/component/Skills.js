import React from 'react'
import aws from '../assets/Skills/icons8-aws-48.png'
import c from '../assets/Skills/icons8-c-48.png'
import cpp from '../assets/Skills/icons8-c-programming-48.png'
import docker from '../assets/Skills/icons8-docker-48.png'
import expressjs from '../assets/Skills/icons8-express-js-50.png'
import git from '../assets/Skills/icons8-git-48.png'
import github from '../assets/cnt/git.png'
import html5 from '../assets/Skills/icons8-html5-48.png'
import java from '../assets/Skills/icons8-java-48.png'
import js from '../assets/Skills/icons8-javascript-48.png'
import linux from '../assets/Skills/icons8-linux-96.png'
import mongodb from '../assets/Skills/icons8-mongo-db-48.png'
import mysql from '../assets/Skills/icons8-mysql-24.png'
import node from '../assets/Skills/icons8-nodejs-48.png'
import python from '../assets/Skills/icons8-python-48.png'
import react from '../assets/Skills/icons8-react-24.png'
import selenium from '../assets/Skills/icons8-selenium-48.png'
import spring from '../assets/Skills/icons8-spring-boot-48.png'
import vmware from '../assets/Skills/icons8-vmware-vsphere-48.png'
import '../styling/media.css'

import '../styling/skill.css'

function Skills() {
  return (
    <>
     
        <div className='skll'>

            <u><h1 style={{

                 color: "white" ,marginLeft:"45%",paddingBottom:"2%"
              
                }}>
  Current Skills
</h1>
</u>

        

          

             <div className='skl'>

        <div className="skl-grid">
        <h2 id='txt'>Testing</h2>

          <div className="skill-card">
            <img src={selenium} className="sklimg" alt="Selenium" />
            <p>Selenium</p>
          </div>

        </div>

      </div>
     
      <div className='skl'>

        <div className="skl-grid">
        <h2 id='txt'>Web Technologies</h2>

          <div className="skill-card">
            <img src={html5} className="sklimg" alt="HTML5" />
            <p>HTML5</p>
          </div>

          

          <div className="skill-card">
            <img src={js} className="sklimg" alt="JavaScript" />
            <p>JavaScript</p>
          </div>

        </div>

      </div>
     
       <div className='skl'>

        <div className="skl-grid">
        <h2 id='txt'>Database</h2>

          <div className="skill-card">
            <img src={mongodb} className="sklimg" alt="MongoDB" />
            <p>MongoDB</p>
          </div>

          <div className="skill-card">
            <img src={mysql} className="sklimg" alt="MySQL" />
            <p>MySQL</p>
          </div>

        </div>

      </div>
    




    



    



      <div className='skl'>

        <div className="skl-grid">
        <h2 id='txt'>Frameworks /Run Time </h2>

          <div className="skill-card">
            <img src={expressjs} className="sklimg" alt="Express.js" />
            <p>Express.js</p>
          </div>

          <div className="skill-card">
            <img src={react} className="sklimg" alt="React" />
            <p>React</p>
          </div>

          <div className="skill-card">
            <img src={node} className="sklimg" alt="Node.js" />
            <p>Node.js</p>
          </div>

        </div>

      </div>
      
      
      <div className='skl'>

        <div className="skl-grid">
        <h2 id='txt' >Programming Languages</h2>

          <div className="skill-card">
            <img src={cpp} className="sklimg" alt="C" />
            <p>C</p>
          </div>

          <div className="skill-card">
            <img src={c} className="sklimg" alt="C++" />
            <p>C++</p>
          </div>

          <div className="skill-card">
            <img src={java} className="sklimg" alt="Java" />
            <p>Java</p>
          </div>
          <div className="skill-card">
            <img src={python} className="sklimg" alt="Python" />
            <p>Python</p>
          </div>

        </div>

      </div>



     

      <div className='skl'>

       
        <div className="skl-grid">
            <h2 id='txt'>DevOps & Cloud</h2>

          <div className="skill-card">
            <img src={git} className="sklimg" alt="Git" />
            <p>Git</p>
          </div>

          <div className="skill-card">
            <img src={github} className="sklimg" alt="GitHub" />
            <p>GitHub</p>
          </div>

          <div className="skill-card">
            <img src={aws} className="sklimg" alt="AWS" />
            <p>AWS</p>
          </div>

          <div className="skill-card">
            <img src={docker} className="sklimg" alt="Docker" />
            <p>Docker</p>
          </div>

          <div className="skill-card">
            <img src={vmware} className="sklimg" alt="VMware" />
            <p>VMware</p>
          </div>

        </div>

      </div>
    
      </div>


    </>
  )
}

export default Skills