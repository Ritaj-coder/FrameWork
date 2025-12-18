
import React from 'react'
import './Contact.css'
export default function Contact() {
  return <>

    <div className="contact">

      <h1 className="text-uppercase fw-bold text-center mt-5">contact section</h1>

      <div className="star-divider">
        <span className="line"></span>
        <i className="fa-solid fa-star"></i>
        <span className="line"></span>
      </div>

      <div className="contact-form mx-auto mt-5">

        <div className="form-floating ">
          <input type="text" className="form-control custom-input" id="floatingInput" placeholder="Ritaj"/>
          <label htmlFor="floatingInput">UserName</label>
        </div>

        <div className="form-floating mb-3">
          <input type="number" className="form-control custom-input" id="floatingAge" placeholder="Age"/>
          <label htmlFor="floatingAge">UserAge</label>
        </div>

         <div className="form-floating mb-3">
          <input type="Email" className="form-control custom-input" id="floatingEmail" placeholder="ritaj@gmail.com"/>
          <label htmlFor="floatingEmail">UserEmail</label>
        </div>

         <div className="form-floating mb-3">
          <input type="password" className="form-control custom-input" id="floatingPassword" placeholder="Password"/>
          <label htmlFor="floatingPassword">UserPassword</label>
        </div>

 <div class="col-12">
    <button type="submit" class="btn my-4">Send Message</button>
  </div>

      </div>
    </div>


  </>
}
