import React from 'react'
import Slider from "react-slick";

import { useMedia } from "../../hooks/useMedia";

import { OurServicesProps } from "./types";
import { schema } from "./schema";

import './global.css'

const settings = {
  accessibility: true,
  infinite: false,
  dots: true,
  arrows: false,
  speed: 300,
  slidesToShow: 1,
  slidesToScroll: 1,
  centerMode: true,
  centerPadding: "0"
};

export const OurServicesFemalePartner:StorefrontFunctionComponent<OurServicesProps> = ({
  title,
  cards,
}) => {

  const isMobile = useMedia("(max-width: 1024px)");
  const isDesktop = useMedia("(min-width: 1025px)");

  const cardInfo = cards.map((card, index) => (
    <div className="our__services--card" key={index}>
      <img src={card.icon} alt={card.title} />
      <span>{card.title}</span>
      <p>{card.description}</p>
    </div>
  ))

  return (
    <section className="our__services">
      <div className="our__services--container">
        <h1>{title}</h1>
        <div className="our__services--content">
          {isDesktop && cardInfo}

          {isMobile && <Slider {...settings}>{cardInfo}</Slider>}
        </div>
      </div>
    </section>
  )
}

OurServicesFemalePartner.schema = schema
