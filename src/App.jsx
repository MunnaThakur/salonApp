import "../src/App.css";
import React from "react";
import {Route, Routes} from "react-router-dom";
import TopNavbar from "./components/TopNavbar";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Blog from "./components/Blog";
import BookAppointment from "./components/BookAppointment";
import Services from "./components/Services";
import Footer from "./components/Footer";
import Login from "./components/Login";

function App() {
  return (
    <>
      <TopNavbar />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/services" element={<Services />} />
        <Route path="my-account" element={<Login />} />
        <Route path="*" element={<h1>Page Not Found</h1>} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;