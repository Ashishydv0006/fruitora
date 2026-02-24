import React from "react";
import "./Footer.css";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Footer() {
  return (
    <footer className="footer-wrapper">
      <div className="container">
        <div className="row footer-row">
          
          {/* Column 1 – Logo & Address */}
          <div className="col-xl-3">
            <h2 className="footer-logo">Fruitora</h2>
            <p className="footer-text">
              802, Paras Business Centre,<br />
              Kasturba Cross Road No 1, Borivali East – 400066<br />
              Mumbai, Maharashtra, India
            </p>

            <p className="footer-contact">+91 (022) 444 33393</p>
            <p className="footer-contact">+91 54481 22393</p>
            <p className="footer-contact">info@fruitora.com.</p>
          </div>

          {/* Column 2 – Products */}
          <div className="col-xl-3">
            <ul className="footer-list">
              <li>Home</li>
              <li>Products</li>
              <li>Fruits</li>
              <li>Herbs & Spices</li>
              <li>Vegetables</li>
              <li>FAQs</li>
            </ul>
          </div>

          {/* Column 3 – Company */}
          <div className="col-xl-3">
            <ul className="footer-list">
              <li>Request Quote Cart</li>
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Stores</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          {/* Column 4 – Social */}
          <div className="col-xl-3">
            <h4 className="footer-heading">Connect with Fruttons</h4>
            <p className="footer-text">Follow us to get the updates!</p>
            <div className="social-icon">f</div>
          </div>

        </div>
      </div>
    </footer>
  );
}
