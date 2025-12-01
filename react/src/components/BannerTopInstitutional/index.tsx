import React from "react";
import { useMedia } from "../../hooks/useMedia";

import { schema } from "./schema";
import { BannerTopProps } from "./types";

import "./global.css";

export const BannerTopInstitutional: StorefrontFunctionComponent<BannerTopProps> =
  ({ bannerTop }) => {
    const isMobile = useMedia("(max-width: 767px)");

    return (
      <section className="banner__top--area">
        <div className="box-banner">
          <img
            src={isMobile ? bannerTop.mobileUrl : bannerTop.url}
            alt={bannerTop.alt}
          />
        </div>
      </section>
    );
  };

BannerTopInstitutional.schema = schema;
