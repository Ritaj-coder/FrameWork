import React, { useState } from 'react'
import './Portfolio.css'
import post1 from '../../assets/poert1.png'
import post2 from '../../assets/port2.png'
import post3 from '../../assets/port3.png'

export default function Portfolio() {
  
  const [isOpen, setIsOpen] = useState(false)
  const [selectedImg, setSelectedImg] = useState(null)

  return (
    <>
      <div className="portfolio">
        <h1 className="text-uppercase fw-bold text-center mt-5">
          portfolio component
        </h1>

        <div className="star-divider">
          <span className="line"></span>
          <i className="fa-solid fa-star"></i>
          <span className="line"></span>
        </div>

        <div className="container">
          <div className="row g-5 my-3">
            {[post1, post2, post3, post1, post2, post3].map((img, i) => (
              <div className="col-md-4" key={i}>
                <div
                  className="portfolio-content"
                  onClick={() => {
                    setSelectedImg(img)
                    setIsOpen(true)
                  }}
                >
                  <img src={img} alt="" className="w-100 rounded-4" />
                  <div className="overlay">
                    <i className="fa-solid fa-plus"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="custom-modal" onClick={() => setIsOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImg} alt="" />
          </div>
        </div>
      )}
    </>
  )
}
