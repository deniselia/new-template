import React, { useContext } from 'react';
import { ProductContext, ProductTypes } from 'vtex.product-context';
import "./global.css";

interface ProductFlags {
  blockClass?: string;
}

export const ProductFlags: StorefrontFunctionComponent<any> = ({
  blockClass = ""
}) => {
  const { product } = useContext(ProductContext) as ProductTypes.ProductContextState;
  const blackFridayExists = product?.productClusters.find(cluster => cluster.name === "Black Friday");

  return (
    <div className={`product-flags ${blockClass ? "" : blockClass} ${blackFridayExists ? "blackFriday" : ""}`}>
      {blackFridayExists?.id && (
        <span className="tag-blackfriday">{blackFridayExists.name}</span>
      )}
    </div>
  );
}
