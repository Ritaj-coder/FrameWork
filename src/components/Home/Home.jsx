import React from 'react'
import img1 from '../../assets/avataaars.svg'
import './Home.css'

export default function Home() {
  return (
    
    <section className="home">
      <div className="container">
        <div className="home-page text-white">
          <img src={img1} alt="" className="w-25 mb-4" />

          <h1 className="text-uppercase">Start framework</h1>

          <div className="star-divider">
            <span className="line"></span>
            <i className="fa-solid fa-star"></i>
            <span className="line"></span>
          </div>

          <p>Graphic Artist - Web Designer - Illustrator</p>
        </div>
      </div>
    </section>
  )
}
