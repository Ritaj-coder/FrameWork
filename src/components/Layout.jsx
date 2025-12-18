
import React from 'react'
import {Outlet} from 'react-router-dom'
import Navbar from './Navbar/Navbar'
import Location from './Location/Location'
import Footer from './Footer/Footer'

export default function Layout() {
  return <>
  
  <Navbar/>
  <Outlet/>
  <Location/>
   <Footer/>
  
  </>
}
