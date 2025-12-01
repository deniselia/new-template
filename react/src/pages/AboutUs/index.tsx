import React from "react";

import { AboutUsProps } from "./types";
import { schema } from "./schema";

import "./global.css";
import { ElementsAboutUs } from "./components";
import { useMedia } from "../../hooks/useMedia";
import { ReactSlickSlider } from "../../components/ReactSlickSlider";

export const AboutUs: StorefrontFunctionComponent<AboutUsProps> = ({
  BannerTop,
  intro,
  Contact,
  Work,
  BePartOfIt,
  banners
}) => {
  const isMobile = useMedia("(max-width: 1023px)");

  return (
    <main className="aboutus__main">
      <BannerTop />

      <section className="content">
        <div className="nosso-proposito-wrapper">
          <ElementsAboutUs.Detail
            title={intro.title}
            text={intro.description}
            key={"proposito"}
            customizedStyles="nosso-proposito"
          />
        </div>

        <div className="banners-content">
          <ReactSlickSlider
            className="banners-slider"
            config={{
              accessibility: true,
              infinite: false,
              slidesToShow: 1,
              dots: false,
              centerMode: false,
              centerPadding: "0px",
              adaptiveHeight: true
            }}
            visible={isMobile}
          >
            {banners.map((item, index) => {
              return (
                <div
                  className={`banner-area ${index % 2 === 0 ? "left" : ""}`}
                  key={index}
                >
                  <div className="banner-wrapper">
                    <img src={item.banner} alt={item.alt} />
                  </div>
                  <ElementsAboutUs.Detail
                    title={item.title}
                    text={item.text}
                    key={item.title}
                    customizedStyles="banner-detail"
                  />
                </div>
              );
            })}
          </ReactSlickSlider>
        </div>
      </section>
      <section className="contact-wrapper">
        <div className="contact-wrapper--item">
          <Contact />
        </div>
        <div className="contact-wrapper--item">
          <Work />
        </div>
      </section>
      <section className="be-part-of-it-wrapper">
        <BePartOfIt />
      </section>
    </main>
  );
};

AboutUs.schema = schema;
