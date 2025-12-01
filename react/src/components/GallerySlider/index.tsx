import React from "react";

import { GalleryBannerProps } from "./types";
import { schema } from "./schema";

export const GallerySlider: StorefrontFunctionComponent<GalleryBannerProps> = ({
    banner
}) => {
    const { url, mobileUrl, alt } = banner;

    const isMobile = window.innerWidth <= 1024;

    const bannerURL = isMobile ? mobileUrl : url;

    return (
        <div className="banner">
            <img src={bannerURL} alt={alt} />
        </div>
    );
};

GallerySlider.schema = schema;
