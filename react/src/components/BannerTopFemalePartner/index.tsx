import React from "react";
import { useMedia } from "../../hooks/useMedia";

import { BannerTopProps } from "./types";
import { schema } from "./schema";

import './global.css'

export const BannerTopFemalePartner: StorefrontFunctionComponent<BannerTopProps> =
  ({ bannerTop }) => {

    const isMobile = useMedia("(max-width: 767px)");

    return (
      <section className="banner">
        <div className="box__banner">
          <div className="box__banner--title">
            <h1>{bannerTop.title}</h1>
          </div>
          <img
            src={isMobile ? bannerTop.mobileUrl : bannerTop.url}
            alt={bannerTop.alt}
          />
        </div>
      </section>
    );
  };


BannerTopFemalePartner.schema = schema
