import React, { Fragment } from "react";
import { HomeProps } from "./types";

// import "./global.css"; // importado em styles/vtex.store-components.scss
import { schema } from "./schema";
import { useMedia } from "../../hooks/useMedia";
import { AcceptCookies } from "../../components/AcceptCookies";

export const Home: StorefrontFunctionComponent<HomeProps> = ({
  BannerSlider_v1,
  NewsletterModal,
  initialBanners,
  BePartOfIt,
  BestSellersShelf,
  DermocosmeticosShelf,
  BeautifulHair,
  IncredibleDiscountsShelf,
  SelectCategoryByGender,
  SocialNetworks,
  EnchantedFragance,
  middleBanner,
  SelectByStyle
}) => {
  const isMobile = useMedia("(max-width: 1024px)");
  return (
    <>
      <main className="react-home">
        <div className="banner-slider-client-side">
          <BannerSlider_v1 />
        </div>
        <section className="best-sellers-shelf">
          <BestSellersShelf />
        </section>
        <section className="initial-banners">
          {initialBanners.map((item) => {
            return (
              <Fragment key={item.img}>
                <a href={item.link}>
                  <figure>
                    <img src={item.img} alt="banner" />
                  </figure>
                </a>
              </Fragment>
            );
          })}
        </section>
        <section className="enchanted-fragance-wrapper">
          <EnchantedFragance />
        </section>
        <section className="select-by-style-wrapper">
          <SelectByStyle />
        </section>
        <section className="select-hair-wrapper">
          <BeautifulHair />
        </section>
        <section className="middle-banner">
          <img
            src={isMobile ? middleBanner.mobile.img : middleBanner.desktop.img}
            alt={isMobile ? middleBanner.mobile.img : middleBanner.desktop.img}
          ></img>
        </section>
        <section className="incredible-discounts-wrapper">
          <IncredibleDiscountsShelf />
        </section>
        <section className="select-category-by-gender-wrapper">
          <SelectCategoryByGender />
        </section>
        <section className="dermocosmeticos-wrapper">
          <DermocosmeticosShelf />
        </section>
        <section className="be-part-of-it-wrapper">
          <BePartOfIt />
        </section>
        <section className="social-network-wrapper">
          <SocialNetworks />
        </section>
        <NewsletterModal />
        <AcceptCookies />
      </main>
    </>
  );
};

Home.schema = schema;
