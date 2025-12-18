
import React from 'react'
import './Location.css'

export default function Location() {
  return <>
  
    <div className="location text-white">

        <div className="container " >

            <div className="row text-center g-4 gy-5 justify-content-center">

                <div className="col-md-4 ">
                    <h3 className="text-uppercase">Location</h3>
                    <p>2215 John Daniel Drive</p>
                    <p>Clark, MO 65243</p>
                </div>

                 <div className="col-md-4 ">
                    <h3 className="text-uppercase">AROUND THE WEB</h3>
                   
                   <div className="social-icons d-flex justify-content-center g-5 p-1">

                 <i class="fa-brands fa-facebook mx-1"></i>
                 <i class="fa-brands fa-twitter mx-1"></i>
                 <i class="fa-brands fa-linkedin-in mx-1"></i>
                 <i class="fa-brands fa-chrome mx-1"></i>
                   </div>
                </div>

                <div className="col-md-4 ">
                    <h3 className="text-uppercase">ABOUT FREELANCER</h3>
                    <p className="p-2">Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                </div>


            </div>
        </div>
    </div>

  
  </>
}
