export interface HeaderProps {
  SearchBar: StorefrontFunctionComponent<any>;
  LoginButton: StorefrontFunctionComponent<any>;
  Minicart: StorefrontFunctionComponent<any>;
  MenuMobile: StorefrontFunctionComponent<any>;
  Logo: StorefrontFunctionComponent<any>;
  LogoMobile: StorefrontFunctionComponent<any>;
  Navbar: StorefrontFunctionComponent<any>;
  loginButtonIcon: string;
  minicartIcon: string;
  searchImgs: {
    open: string;
    closed: string;
    openBlack: string;
    closedBlack: string;
  };
  shippingText: string;
  shippingTextLink: string;
  LogoBlack: StorefrontFunctionComponent<any>;
  infos: {
    whatsappLink: string;
    moreLinks: {
      icon: string;
      iconBlack: string;
      link: string;
    }[];
  };
  LogoBlackMobile: StorefrontFunctionComponent<any>;
}

export type MoreInformationsProps = {
  img: string;
  link: string;
  alt: string;
};
