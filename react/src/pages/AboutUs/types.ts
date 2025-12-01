export interface AboutUsProps {
  BannerTop: StorefrontFunctionComponent<any>;
  intro: {
    title: string;
    description: string;
  };
  banners: Banners[];
  Contact: StorefrontFunctionComponent<any>;
  Work: StorefrontFunctionComponent<any>;
  BePartOfIt: StorefrontFunctionComponent<any>;
}

type Banners = {
  title: string;
  text: string;
  banner: string;
  alt: string;
};
