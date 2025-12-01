import React from "react";
import Slider from "react-slick";

import "./global.css";

import { CustomSliderProps } from "./types";
import { schema } from "./schema";

export const CustomSlider: StorefrontFunctionComponent<CustomSliderProps> = ({
  slides = [],
  className,
  arrowLeft,
  arrowRight
}) => {

  if (slides.length < 1) return null;

  const isMobile = window.innerWidth <= 600;

  const prevButton =(
    <button
     className="slick-arrow slick-prev"
    >
      <img src={arrowLeft}/>
    </button>
  )
  const nextButton = (
    <button
      className="slick-arrow slick-next"
    >
      <img src={arrowRight} />
    </button>
  );


  const settings = {
    accessibility: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "25%",
    nextArrow: nextButton,
    prevArrow: prevButton,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: false,
          dots: true,
          centerMode: true,
          centerPadding: "0",
        }
      }
    ]
  };

  return (
    <div className="custom-slider">
      <Slider {...settings}>
        {
          slides.map((slide) => (
            <div key={slide.imageDesktop} className={`slider-container ${className}`}>
              <img src={isMobile ? slide.imageMobile : slide.imageDesktop} alt="imagem" />


              {slide.textSection && (
                <div>
                  <h3>{slide.textSection.title}</h3>

                  {!!slide.textSection.title && (
                    <span>{slide.textSection.subtitle}</span>
                  )}

                  <p>{slide.textSection.description}</p>

                  <a href={slide.link}>
                    <button>{slide.textSection.button_text}</button>
                  </a>
                </div>
              )}
            </div>
          ))
        }

      </Slider>
    </div>
  );
}

CustomSlider.schema = schema;
