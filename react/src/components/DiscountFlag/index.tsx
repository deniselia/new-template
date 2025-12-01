import React, { useContext } from "react";
import { ProductContext, ProductTypes } from "vtex.product-context";
import "./global.css";

interface DiscountFlagProps {}

export const DiscountFlag: StorefrontFunctionComponent<
  DiscountFlagProps
> = ({}) => {
  const { product } = useContext(
    ProductContext
  ) as ProductTypes.ProductContextState;

  //@ts-ignore
  const { listPrice, sellingPrice } = product?.priceRange;
  const unparsedDiscount =
    (listPrice.lowPrice - sellingPrice.highPrice) / listPrice.lowPrice;
  const discount = Math.round(unparsedDiscount * 100);

  return (
    <>
      {listPrice.lowPrice !== sellingPrice.highPrice &&
        //@ts-ignore
        discount === discount && (
          <div className="flag-discount-container">-{discount}%</div>
        )}
    </>
  );
};
