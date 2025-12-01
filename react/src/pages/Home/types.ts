export type Ambassador = {
  title: string;
  ambassadors: Array<{
    img: string;
    link: string;
    name: string;
  }>;
};

// type TheyUse = {
//   title: string;
//   description: string;
//   video: string;
//   videoMobile: string;
// };

// type WhoWeAre = {
//   img: string;
//   imgMobile: string;
//   title: string;
//   description: string;
// };

// type ImagesSection = {
//   img: string;
//   imgMobile: string;
//   link: string;
//   text: string;
//   textColor: string;
// };

// type BannerWithDescripts = {
//   img: string;
//   description: string;
// };

type GenericBanner = {
  link: string;
  desktop: {
    img: string;
    alt: string;
  };
  mobile: {
    img: string;
    alt: string;
  };
};

// type ItemsForSelectByStyle = {
//   img: string;
//   primaryDescription: string;
//   secundaryDescription: string;
// };
export interface HomeProps {
  BannerSlider_v1: StorefrontFunctionComponent<any>;
  BestSellersShelf: StorefrontFunctionComponent<any>;
  initialBanners: {
    img: string;
    link: string;
  }[];
  EnchantedFragance: StorefrontFunctionComponent<any>;
  SelectByStyle: StorefrontFunctionComponent<any>;
  BeautifulHair: StorefrontFunctionComponent<any>;
  middleBanner: GenericBanner;
  IncredibleDiscountsShelf: StorefrontFunctionComponent<any>;
  SelectCategoryByGender: StorefrontFunctionComponent<any>;
  DermocosmeticosShelf: StorefrontFunctionComponent<any>;
  BePartOfIt: StorefrontFunctionComponent<any>;
  NewsletterModal: StorefrontFunctionComponent<any>;
  SocialNetworks: StorefrontFunctionComponent<any>;
}
