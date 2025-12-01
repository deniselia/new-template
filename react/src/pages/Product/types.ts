export interface ProductProps {
  ProductImages: StorefrontFunctionComponent<any>;
  ProductImagesMobile: StorefrontFunctionComponent<any>;
  ProductName: StorefrontFunctionComponent<any>;
  DiscoutFlag: StorefrontFunctionComponent<any>;
  ProductBrand: StorefrontFunctionComponent<any>;
  ProductPrice: StorefrontFunctionComponent<any>;
  BreadCrumb: StorefrontFunctionComponent<any>;
  MultiInstallments: StorefrontFunctionComponent<any>;
  SkuSelector: StorefrontFunctionComponent<any>;
  ColorSkus: StorefrontFunctionComponent<any>;
  MeasureDiv: StorefrontFunctionComponent<any>;
  AddToCartButton: StorefrontFunctionComponent<any>;
  Shipping: StorefrontFunctionComponent<any>;
  ShareButton: StorefrontFunctionComponent<any>;
  ShareMobile: StorefrontFunctionComponent<any>;
  ShelfCombinaCom: StorefrontFunctionComponent<any>;
  Shelf: StorefrontFunctionComponent<any>;

  AviseMe: StorefrontFunctionComponent<any>;
  WishlistButton: StorefrontFunctionComponent<any>;
  AccordionList: StorefrontFunctionComponent<any>;
  shippingText: string;
  produto_esgotado: {
    title: string;
    description: string;
  };
  titleDescription: string;
  titleComposition: string;
  titleMeasureTable: string;
  Installments: StorefrontFunctionComponent<any>;
}
