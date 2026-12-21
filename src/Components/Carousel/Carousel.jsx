import React from "react";
import { Link } from "react-router-dom";
import { Carousel as Slider } from "react-responsive-carousel";
import { slides } from "./img/data";
import Classes from "./Carousel.module.css";
import "react-responsive-carousel/lib/styles/carousel.min.css";

function Carousels() {
  return (
    <div className={Classes.hero_img}>
      <Slider
        autoPlay={true}
        infiniteLoop={true}
        showIndicators={true}
        showThumbs={false}
        showStatus={false}
        interval={5000}
        transitionTime={700}
        emulateTouch={true}
        swipeable={true}
        dynamicHeight={false}
      >
        {slides.map((slide, index) => (
          <div key={slide.image} className={Classes.slide}>
            <img
              src={slide.image}
              alt={`${slide.title} - NEXORA featured collection`}
              loading={index === 0 ? "eager" : "lazy"}
            />
            <div className={Classes.slide_overlay}>
              <span className={Classes.slide_eyebrow}>{slide.eyebrow}</span>
              <h2 className={Classes.slide_title}>{slide.title}</h2>
              <p className={Classes.slide_subtitle}>{slide.subtitle}</p>
              <Link to={slide.path} className={Classes.slide_cta}>
                {slide.cta}
              </Link>
            </div>
          </div>
        ))}
      </Slider>
      <div className={Classes.hero_img__fadeBottom} />
    </div>
  );
}

export default Carousels;
