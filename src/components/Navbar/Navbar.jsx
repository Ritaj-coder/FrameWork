import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg fixed-top">
      <div className="container">

        <NavLink
          to="/"
          className="navbar-brand text-uppercase text-white fs-2 fw-bold" >Start Framework</NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-link text-white text-uppercase fs-6 fw-bold ${isActive ? 'active-link' : ''
                  }`}> About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/portfolio"
                className={({ isActive }) =>
                  `nav-link text-white text-uppercase fs-6 fw-bold ${isActive ? 'active-link' : ''
                  }` }>  Portfolio
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `nav-link text-white text-uppercase fs-6 fw-bold ${isActive ? 'active-link' : ''
                  }`} >Contact
              </NavLink>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}
