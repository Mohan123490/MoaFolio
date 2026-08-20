import React, { useEffect, useState } from 'react'
import mp from '../assets/cnt/mp.png'
import '../styling/media.css'

function Navbar() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = document.querySelectorAll('section')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        threshold: 0.5
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <div className='nav'>

      <a
        href='#home'
        className={activeSection === 'home' ? 'active' : ''}
      >
        Home
      </a>

      <a
        href='#about'
        className={activeSection === 'about' ? 'active' : ''}
      >
        About
      </a>

      <a
        href='#projects'
        className={activeSection === 'projects' ? 'active' : ''}
      >
        Projects
      </a>

      <a
        href='#skills'
        className={activeSection === 'skills' ? 'active' : ''}
      >
        Skills
      </a>

      <a
        href='#contact'
        className={activeSection === 'contact' ? 'active' : ''}
      >
        Contact
      </a>

    </div>
  )
}

export default Navbar