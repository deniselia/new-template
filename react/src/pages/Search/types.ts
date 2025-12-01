export interface SearchProps {
  banner: {
    img: string;
    imgMobile: string;
    description: string;
  };
  SearchBanner: StorefrontFunctionComponent<any>;
  catalogText: string;
  SearchTitle: StorefrontFunctionComponent<any>;
  FilterColorWrapper: StorefrontFunctionComponent<any>;
  ShelfUnmissableOffers: StorefrontFunctionComponent<any>;
  shelfUnmissableOffersExists: boolean;
  ExtraText: StorefrontFunctionComponent<any>;
  BreadCrumb: StorefrontFunctionComponent<any>;
  ProductList: StorefrontFunctionComponent<any>;
  TotalProducts: StorefrontFunctionComponent<any>;
  OrderBy: StorefrontFunctionComponent<any>;
  Filter: StorefrontFunctionComponent<any>;
  SearchMore: StorefrontFunctionComponent<any>;
  OrderByMobile: StorefrontFunctionComponent<any>;
}
