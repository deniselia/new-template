import React from "react";
import Slider from "react-slick";

import { useMedia } from "../../hooks/useMedia";

import { InstitutionalCardProps } from "./types";
import { schema } from "./schema";

import "./global.css";

const settings = {
  accessibility: true,
  infinite: false,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1
};

export const InstitutionalCard: StorefrontFunctionComponent<InstitutionalCardProps> =
  ({ cards }) => {
    const isMobile = useMedia("(max-width: 1024px)");
    const isDesktop = useMedia("(min-width: 1025px)");

    const cardInfo = cards.map((card, index) => (
      <div className="institutional__card--info" key={index}>
        <div className="institutional__card--banner">
          <img src={card.banner} alt={card.title} />
        </div>

        <div className="institutional__card--description">
          <h1>{card.title}</h1>
          <p>{card.description}</p>
        </div>
      </div>
    ));

    return (
      <div className="institutional__card">
        {isDesktop && cardInfo}

        {isMobile && <Slider {...settings}>{cardInfo}</Slider>}
      </div>
    );
  };

InstitutionalCard.schema = schema;
