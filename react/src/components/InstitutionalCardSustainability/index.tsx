import React from "react";
import Slider from "react-slick";

import { useMedia } from "../../hooks/useMedia";

import { InstitutionalCardSustainabilityProps } from "./types";
import { schema } from "./schema";

import "./global.css";

const settings = {
  accessibility: true,
  infinite: false,
  dots: false,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: false,
        arrows: false,
        dots: true,
        centerMode: true,
        centerPadding: "0"
      }
    }
  ]
};

export const InstitutionalCardSustainability: StorefrontFunctionComponent<InstitutionalCardSustainabilityProps> =
  ({ cards, title }) => {
    const isDesktop = useMedia("(min-width: 1025px)");
    const isMobile = useMedia("(max-width: 1024px)");

    const cardInfo = cards.map((card, index) => (
      <div className="institutional__card--sustainability" key={index}>
        <div className="institutional__card--icon">
          <img src={card.icon} alt={card.alt} />
        </div>

        <div className="institutional__card--desc">
          <p>{card.description}</p>
        </div>
      </div>
    ));

    return (
      <div className="institutional__card">
        <h1>{title}</h1>
        <div className="institutional__cards">
          {isDesktop && cardInfo}

          {isMobile && <Slider {...settings}>{cardInfo}</Slider>}
        </div>
      </div>
    );
  };

InstitutionalCardSustainability.schema = schema;
