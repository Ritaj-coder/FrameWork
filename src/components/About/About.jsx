
import React from 'react'
import './About.css'

export default function About() {
  return <>
  
  <div className="d-flex flex-column about justify-content-center align-items-center">
    <h1 className="text-uppercase text-white">about component</h1>

    <div className="star-divider">
            <span className="line"></span>
            <i className="fa-solid fa-star"></i>
            <span className="line"></span>
          </div>

          <div className="text-white d-flex flex-column flex-lg-row p-3 ">
            <p className="px-5">Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>

            <p className="px-5">Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </div>
  </div>
  
  </>
}
