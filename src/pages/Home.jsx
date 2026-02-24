import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";


export default function Home() {
  return (
    <>
      {/* ================= NEW TOP SECTION ================= */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">

            {/* LEFT SIDE - IMAGES */}
            <div className="col-xl-7">
              <div className="section-title text-center mb-4">
                <h2>Fruttons' Product Range</h2>
                <span className="title-line"></span>
              </div>
              <div className="image-wrapper d-flex">

                <div className="hover-img">
                  <img
                    src="src\assets\jamun-hoverimg.jpg"
                    alt="Mango"
                    className="img-fluid"
                  />
                </div>

                <div className="hover-img active">
                  <img
                    src="src\assets\chikoo-hoverimg.jpg"
                    alt="Chikoo"
                    className="img-fluid"
                  />
                </div>

                <div className="hover-img">
                  <img
                    src="src\assets\mango-hoverimg.jpg"
                    alt="Strawberry"
                    className="img-fluid"
                  />
                </div>


              </div>
              <div className="text-center mt-4">
                <p className="range-text">
                  View Fruttons’ delicious snacking options
                </p>
                <button className="btn shop-btn">
                  Shop Now 🛒
                </button>
              </div>
            </div>

            {/* RIGHT SIDE - SWIPER */}
            <div className="col-xl-5 mt-4 ">
              <div className="section-title text-center mb-4">
                <h2>Bestselling Products</h2>
                <span className="title-line"></span>
              </div>
              <div className="selling-slider">

                <Swiper
                  modules={[Autoplay, Pagination]}
                  spaceBetween={20}
                  slidesPerView={1}
                  autoplay={{ delay: 3000 }}
                  pagination={{ clickable: true }}
                  loop={true}
                >
                  <SwiperSlide>
                    <div className="card border-0 shadow-sm p-4 text-center">
                      <img
                        src="src\assets\strawberry-slider.png"
                        alt="Strawberry"
                        className="img-fluid mb-3"
                        style={{ objectFit: "contain" }}
                      />
                      <h5 className="fw-bold">Dehydrated Strawberry</h5>
                      <button className="btn btn-danger mt-3">
                        Request Quote
                      </button>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="card border-0 shadow-sm p-4 text-center">
                      <img
                        src="src\assets\mango-slider.png"
                        alt="Mango"
                        className="img-fluid mb-3"
                        style={{ objectFit: "contain" }}
                      />
                      <h5 className="fw-bold">Dehydrated Mango</h5>
                      <button className="btn btn-danger mt-3">
                        Request Quote
                      </button>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="card border-0 shadow-sm p-4 text-center">
                      <img
                        src="src\assets\apple-slider.png"
                        alt="Banana"
                        className="img-fluid mb-3"
                        style={{ objectFit: "contain" }}
                      />
                      <h5 className="fw-bold">Dehydrated Apple</h5>
                      <button className="btn btn-danger mt-3">
                        Request Quote
                      </button>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="card border-0 shadow-sm p-4 text-center">
                      <img
                        src="src\assets\arjuna-slider.jpg"
                        alt="Banana"
                        className="img-fluid mb-3"
                        style={{ objectFit: "contain" }}
                      />
                      <h5 className="fw-bold">Dehydrated Arjuna</h5>
                      <button className="btn btn-danger mt-3">
                        Request Quote
                      </button>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="card border-0 shadow-sm p-4 text-center">
                      <img
                        src="src\assets\chikoo-slider.png"
                        alt="Banana"
                        className="img-fluid mb-3"
                        style={{ objectFit: "contain" }}
                      />
                      <h5 className="fw-bold">Dehydrated Chikoo</h5>
                      <button className="btn btn-danger mt-3">
                        Request Quote
                      </button>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="card border-0 shadow-sm p-4 text-center">
                      <img
                        src="src\assets\gingerpowder-slider.jpg"
                        alt="Banana"
                        className="img-fluid mb-3"
                        style={{ objectFit: "contain" }}
                      />
                      <h5 className="fw-bold">Dehydrated Ginger Powder</h5>
                      <button className="btn btn-danger mt-3">
                        Request Quote
                      </button>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="card border-0 shadow-sm p-4 text-center">
                      <img
                        src="src\assets\jamun-slider.png"
                        alt="Banana"
                        className="img-fluid mb-3"
                        style={{ objectFit: "contain" }}
                      />
                      <h5 className="fw-bold">Dehydrated Jamun</h5>
                      <button className="btn btn-danger mt-3">
                        Request Quote
                      </button>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="card border-0 shadow-sm p-4 text-center">
                      <img
                        src="src\assets\methileaves-slider.jpg"
                        alt="Banana"
                        className="img-fluid mb-3"
                        style={{ objectFit: "contain" }}
                      />
                      <h5 className="fw-bold">Dehydrated Methi</h5>
                      <button className="btn btn-danger mt-3">
                        Request Quote
                      </button>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="card border-0 shadow-sm p-4 text-center">
                      <img
                        src="src\assets\spinachpowder-slider.jpg"
                        alt="Banana"
                        className="img-fluid mb-3"
                        style={{ objectFit: "contain" }}
                      />
                      <h5 className="fw-bold">Dehydrated Spinch Powder</h5>
                      <button className="btn btn-danger mt-3">
                        Request Quote
                      </button>
                    </div>
                  </SwiperSlide>

                </Swiper>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= YOUR ORIGINAL SECTION ================= */}
      <section id="home" className="mb-12 py-5">
        <div className="container">
          <div className="row">
            <div className="col-xl-7">
              <h2 className="text-4xl fw-bold mb-4">
                Natural. Clean. Premium.
              </h2>
              <p className="text-lg mb-3">
                Fruitora produces high-quality dehydrated fruits with 50 kg/day
                capacity. No preservatives. High nutrient retention.
              </p>
              <ul>
                <li>Banana, Mango, Pineapple, Apple, Strawberry</li>
                <li>Export-ready packaging</li>
                <li>Small-batch and bulk orders</li>
              </ul>
            </div>
            <div className="col-xl-5">
              <div className="bg-white rounded shadow p-4">
                <h4 className="fw-bold mb-3">Quick Facts</h4>
                <ul>
                  <li>Capacity: 50 kg/day (1,500 kg/month)</li>
                  <li>Starting cost: ₹1–2.5 lakh (small scale)</li>
                  <li>Target markets: India, UAE, USA, UK</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}