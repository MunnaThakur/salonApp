import { Link } from 'react-router-dom';
import styles from "./Navbar.module.css";
import React from 'react';
const Navbar = () => {
  return (
    <nav className={`navbar navbar-expand-lg bg-dark ${styles.stickyNavbar} lineSpacing:"0.5rem"}`}>
      <div className="container"> 
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
          style={{backgroundColor:"white"}}
        >
          <span className="navbar-toggler-icon" ></span>
        </button>

        {/* Collapsible Content */}
        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link to={"/"} className="nav-link text-white active">Home</Link>
            </li>
            <li className="nav-item">
              <Link to={"/about"} className="nav-link text-white active">About Us</Link>
            </li>
            <li className="nav-item">
              <Link to={"/blog"} className="nav-link text-white active">Blog</Link>
            </li>
            <li className="nav-item">
              <Link to={"/services"} className="nav-link text-white active">Services</Link>
            </li>
            <li className="nav-item">
              <Link to={"/book-appointment"} className="nav-link text-white active">Book Appointment</Link>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle text-white"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Dropdown
              </a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#">Action</a></li>
                <li><a className="dropdown-item" href="#">Another action</a></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
