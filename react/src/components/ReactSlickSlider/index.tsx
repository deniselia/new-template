import React from "react";
import Slider from "react-slick";

import "./global.css";

import { ReactSlickSliderProps } from "./types";

export const ReactSlickSlider: StorefrontFunctionComponent<
  ReactSlickSliderProps
> = ({ children, className, config, visible }) => {
  const prevButton = (
    <div className="slick-arrow">
      <i className="icon icon-arrow"></i>
    </div>
  );

  const nextButton = (
    <div className="slick-arrow">
      <i className="icon icon-arrow"></i>
    </div>
  );

  config ? (config.nextArrow = nextButton) : null;
  config ? (config.prevArrow = prevButton) : null;

  const settings = config || {
    accessibility: true,
    infinite: false,
    slidesToShow: 1,
    dots: false,
    adaptiveHeight: true,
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
          centerPadding: "0"
        }
      }
    ]
  };

  return (
    <>
      {visible ? (
        <div className={`react-slick-slider ${className}`}>
          <Slider {...settings}>{children}</Slider>
        </div>
      ) : (
        children
      )}
    </>
  );
};
