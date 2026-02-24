import React from "react";
import "./WhatWeOffer.css";

// import fruitImg from "../assets/fruits.png";
import fruitImg from "../assets/category_fruits4.png";
// import herbsImg from "../assets/herbs.png";
import herbsImg from "../assets/herbs_overlay.png";
// import vegImg from "../assets/vegetables.png";
import vegImg from "../assets/veg_overlay.png";

export default function WhatWeOffer() {
  return (
    <section className="offer-section">
      <div className="container text-center">

        {/* Heading */}
        <h2 className="section-title">What We Offer</h2>
        <div className="title-underline"></div>

        <div className="row mt-5 align-items-end">

          {/* Fruits */}
          <div className="col-md-4 mb-4">
            <div className="offer-card card1offer">
              <h3 className="offer-title fruit">Fruits</h3>
              <p>
                Best tasty and healthy organic dehydrated fruit chips are
                available in Fruttons' product range
              </p>
              <button className="btn btn-fruit">
                View Products →
              </button>
              {/* <img src={fruitImg} alt="Fruits" className="offer-img" /> */}
            </div>
          </div>

          {/* Herbs & Spices */}
          <div className="col-md-4 mb-4">
            <div className="offer-card card2offer active">
              <h3 className="offer-title herbs">Herbs & Spices</h3>
              <p>
                Choose Fruttons' powerful dehydrated Herbs. The most essential
                things that induce flavors into cooking
              </p>
              <button className="btn btn-herbs">
                View Products →
              </button>
              {/* <img src={herbsImg} alt="Herbs" className="offer-img center-img" /> */}
            </div>
          </div>

          {/* Vegetables */}
          <div className="col-md-4 mb-4">
            <div className="offer-card card3offer">
              <h3 className="offer-title veg">Vegetables</h3>
              <p>
                Dehydrated at room temperature and yet healthy. See Fruttons'
                range of dehydrated Vegetables
              </p>
              <button className="btn btn-veg">
                View Products →
              </button>
              {/* <img src={vegImg} alt="Vegetables" className="offer-img" /> */}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
