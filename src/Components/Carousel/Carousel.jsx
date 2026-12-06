import React from 'react';
import { Carousel as Slider } from 'react-responsive-carousel';
import { img } from './img/data';
import Classes from './Carousel.module.css';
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
        interval={4500}
        transitionTime={650}
        emulateTouch={true}
      >
        {img.map((imageItemLink, index) => (
          <div key={imageItemLink} className={Classes.slide}>
            <img
              src={imageItemLink}
              alt={`NEXORA featured collection ${index + 1}`}
              loading={index === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </Slider>
      <div className={Classes.hero_img__fadeBottom} />
    </div>
  );
}

export default Carousels;
