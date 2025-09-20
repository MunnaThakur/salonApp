import React, { useState } from 'react';
import { RiSearch2Line } from "react-icons/ri";
import { PiUserCircleLight } from "react-icons/pi";
import { GiShoppingCart } from "react-icons/gi";
import { VscHeart } from "react-icons/vsc";
import {Link,Outlet } from 'react-router-dom';
import logo from '../assets/logo.png';
const TopNavbar = () => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const toggleNavbar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-white shadow-sm py-2 sticky-top">
        <div className="container-fluid d-flex gap-3">

          {/* Brand Logo */}
          <div style={{width: '290px', height: '60px'}}> 
            <a className="navbar-brand ms-5" href="#">
              <img src={logo} alt="Sundaram Looks" width={100} height="100%" className="d-inline-block align-text-top" />
            </a>
          </div>
          <button
            className="navbar-toggler"
            type="button"
            onClick={toggleNavbar}
            aria-controls="navbarSupportedContent"
            aria-expanded={!isCollapsed}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Collapsible content */}
          <div className={`collapse navbar-collapse ${!isCollapsed ? 'show' : ''}`} id="navbarSupportedContent">

            {/* Search Bar */}
            <form className="d-flex mx-lg-3 my-3 my-lg-0 flex-grow-1" style={{ maxWidth: '700px',  }}>
              <div className="input-group">
                <input
                  className="form-control no-border ms-5"
                  style={{ backgroundColor: 'rgb(223 225 227)', height: '43px', outline:'none', border: 'none', boxShadow: 'none' }}
                  type="search"
                  placeholder="I'm shooping for..."
                  aria-label="Search"
                />
                <span className="input-group-text border-0 fs-4" style={{ backgroundColor: 'rgb(233 236 239)', cursor: 'pointer', borderTopRightRadius: 18, borderBottomRightRadius: 18 }}>
                  <RiSearch2Line />
                </span>
              </div>
            </form>

            {/* Right Icons & Links */}
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 d-flex align-items-lg-center me-5">
              <li className="nav-item me-3" style={{ cursor: 'pointer' }}>
                <Link to={"my-account"}>
                  <PiUserCircleLight className="me-1 fs-2 cursor-pointer" />
                </Link>
              </li>
              <li className="nav-item position-relative me-3" style={{ cursor: 'pointer' }}>
                <GiShoppingCart
                  className="me-1 fs-2"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#demo"
                />
              </li>
              <li className="nav-item me-3" style={{ cursor: 'pointer' }}>
                <VscHeart className="me-1 fs-2" 
                  data-bs-toggle="offcanvas"
                  data-bs-target="#demo"
                />
              </li>
            </ul>

          </div>
        </div>
      </nav>

      {/* Offcanvas Right Sidebar */}
      <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="demo"
        aria-labelledby="offcanvasDemoLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="offcanvasDemoLabel">Right Sidebar</h5>
          <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas"></button>
        </div>
        <div className="offcanvas-body">
          <p>Some text lorem ipsum.</p>
          <p>Another line of text.</p>
          <button className="btn btn-secondary">A Button</button>
        </div>
      </div>


      {/* Offcanvas Right Sidebar */}
      <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="demo"
        aria-labelledby="offcanvasDemoLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="offcanvasDemoLabel">Right Sidebar</h5>
          <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas"></button>
        </div>
        <div className="offcanvas-body">
          <p>Some text lorem ipsum.</p>
          <p>Another line of text.</p>
          <button className="btn btn-secondary">A Button</button>
        </div>
      </div>
    </>
  );
};

export default TopNavbar;