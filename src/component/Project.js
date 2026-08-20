import React from 'react'
import '../styling/Project.css'
import login from '../assets/pro/login.png'
import todo from '../assets/pro/todo.png'
import xo from '../assets/pro/xo.png'
import flash from '../assets/pro/flash.png'
import '../styling/media.css'

function Project() {
  return (
    <>
      <u>
        <h1
          style={{
            color: "black",
            marginLeft: "45%",
            paddingBottom: "2%"
          }}
        >
          Projects
        </h1>
      </u>

     
          <div className='projects'>
                   <div className='card1'>
          <img src={login} className='imgp' alt='Login System' />

          <h2>Login System</h2>
          <br></br>

          <a
            href='https://github.com/Mohan123490/Login-System'
            target='_blank'
            rel='noopener noreferrer'
          >
            <button className='btn1'>GitHub</button>
          </a>

          <a
            href='https://login-system-moa10.vercel.app'
            target='_blank'
            rel='noopener noreferrer'
          >
            <button className='btn1'>Live Demo</button>
          </a>
        </div>


        <div className='card1'>
          <img src={todo} className='imgp' alt='To Do List' />

          <h2>To Do List</h2>
          <br></br>


          <a
            href='https://github.com/Mohan123490/To-Do-list-'
            target='_blank'
            rel='noopener noreferrer'
          >
            <button className='btn1'>GitHub</button>
          </a>

          <a
            href='https://to-do-list-moa10.vercel.app'
            target='_blank'
            rel='noopener noreferrer'
          >
            <button className='btn1'>Live Demo</button>
          </a>
        </div>


        <div className='card1'>
          <img src={xo} className='imgp' alt='Web XoX' />

          <h2>Web XoX</h2>

          <br></br>


          <a
            href='https://github.com/Mohan123490/Web-Xo-Game'
            target='_blank'
            rel='noopener noreferrer'
          >
            <button className='btn1'>GitHub</button>
          </a>

          <a
            href='https://web-xo-game.vercel.app'
            target='_blank'
            rel='noopener noreferrer'
          >
            <button className='btn1'>Live Demo</button>
          </a>
        </div>


        <div className='card1'>
          <img src={flash} className='imgp' alt='Flash Sale' />

          <h2>Flash Sale</h2>
          <br></br>


          <a
            href='https://github.com/Mohan123490/Flash-Sale-Full-Stack'
            target='_blank'
            rel='noopener noreferrer'
          >
            <button className='btn1'>GitHub</button>
          </a>

          <button className='btn1' disabled>
            Not available
          </button>
        </div>


        </div>
 

      
    </>
  )
}

export default Project