import React from 'react';
import styles from './Footer.module.css';
import { FaWhatsapp, FaPhone, FaEnvelope } from "react-icons/fa";
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
const Footer = () => {
  return(
    <>
      <footer className="bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row">

          {/* Logo and Description */}
          <div className="col-md-4 mb-4">
            {/* <img src="/images/envi-logo.png" alt="Sundaram Looks Salon Logo" style={{ width: '150px' }} className="mb-3"/> */}
            <a href="#">
              <img src={logo} alt="Sundaram Looks" width={100} height={50}className="d-inline-block align-text-top" />
            </a>
            <p>
              Sundaram Looks Salon, established in 2004, are the culmination of long years of preparation,
              contemplation, experience and a thoughtful approach towards providing best salon
              experiences on the high streets and to the mall walkers.
            </p>
            <div>
              <a href="#" className="text-white me-3"><i className="fab fa-youtube fa-lg"></i></a>
              <a href="#" className="text-white"><i className="fab fa-instagram fa-lg"></i></a>
            </div>
          </div>

          {/* Policies */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">POLICIES</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none">Return & Exchange Policy</a></li>
              <li><a href="#" className="text-white text-decoration-none">Terms Of Service</a></li>
              <li><a href="#" className="text-white text-decoration-none">Shipping Policy</a></li>
              <li><a href="#" className="text-white text-decoration-none">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">USEFUL LINKS</h6>
            <ul className="list-unstyled">
              <li>
                <Link to={"/"} href="#" className="text-white text-decoration-none">Home</Link>
              </li>
              <li>
                <Link to={"/about"} href="#" className="text-white text-decoration-none">About Us</Link>
              </li>
              <li>
                <Link to={"/blog"} href="#" className="text-white text-decoration-none">Blog</Link>
              </li>
              <li>
                <Link to={"/services"} href="#" className="text-white text-decoration-none">Services</Link>
              </li>
              <li>
                <Link to={"/book-appointment"} href="#" className="text-white text-decoration-none">Book Appointment</Link>
              </li>
              <li>
                <Link to={"/"} href="#" className="text-white text-decoration-none">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold">CONTACT US</h6>
            <p className="mb-1"><FaWhatsapp style={{color:"green"}} /> +919152005222</p>
            <p className="mb-1"><FaPhone style={{color:"#8800cc"}} /> 022 6755 3456</p>
            <p className="mb-3"><FaEnvelope style={{color:"#FFCCCB"}} /> info@envisalon.in</p>

            <h6 className="fw-bold">PAYMENT ACCEPTED HERE</h6>
            <div className="d-flex flex-wrap align-items-center mt-2">
              <img src="/images/payment-paytm.png" alt="Paytm" className="me-2 mb-2" style={{ width: '40px' }} />
              <img src="/images/payment-rupay.png" alt="RuPay" className="me-2 mb-2" style={{ width: '40px' }} />
              <img src="/images/payment-mastercard.png" alt="MasterCard" className="me-2 mb-2" style={{ width: '40px' }} />
              <img src="/images/payment-visa.png" alt="Visa" className="me-2 mb-2" style={{ width: '40px' }} />
              <img src="/images/payment-amex.png" alt="Amex" className="me-2 mb-2" style={{ width: '40px' }} />
              <img src="/images/payment-gpay.png" alt="GPay" className="me-2 mb-2" style={{ width: '40px' }} />
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="text-center pt-3 border-top border-secondary mt-4">
          <small>© Copyright 2024 Sundram Looks Salon. All Rights Reserved. Designed & Developed By Munna Thakur.</small>
        </div>
      </div>
    </footer>
    </>
  )
}
export default Footer;