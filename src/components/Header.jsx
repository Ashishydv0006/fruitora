import React from "react";
import "./Header.css";
import logo from "../assets/logo.png";
import 'bootstrap/dist/css/bootstrap.min.css';


export default function Header() {
  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="top-info">
            <span>📞 +91 (022) 2234 3333</span>
            <span>📱 +91 54481 24393</span>
            <span>✉ info@fruitora.com</span>
          </div>
          <div className="top-social">
            <span>Follow us on</span> <i className="bi bi-facebook"></i>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <nav className="navbar navbar-expand-lg main-navbar">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="/">
            <h2 className="head-logo">Fruitora</h2>
          </a>

          <ul className="navbar-nav ms-auto align-items-center">

            <li className="nav-item">
              <a className="nav-link active" href="#">Home</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">About Us</a>
            </li>

            {/* Products Dropdown */}
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#">
                Products
              </a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#">Dehydrated Fruits</a></li>
                <li><a className="dropdown-item" href="#">Fruit Powders</a></li>
              </ul>
            </li>

            {/* Knowledge Hub */}
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#">
                Knowledge Hub
              </a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#">Blogs</a></li>
                <li><a className="dropdown-item" href="#">FAQs</a></li>
              </ul>
            </li>

            {/* Get In Touch */}
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#">
                Get In Touch
              </a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#">Contact Us</a></li>
                <li><a className="dropdown-item" href="#">Support</a></li>
              </ul>
            </li>

            <li className="nav-item">
              <a className="nav-link quote-btn" href="#">
                Request Quote Cart
              </a>
            </li>

          </ul>
        </div>
      </nav>
    </>
  );
}
