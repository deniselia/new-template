import React from "react";
import { useProduct } from "vtex.product-context";

const ProductDescriptionShelf = () => {
  const productContextValue = useProduct();

  const productTag = productContextValue?.product?.properties.find(
    (item) => item.name === "Tag Produto"
  )?.values[0];
  return (
    <>
      {productTag && <span className="product-tag-shelf">{productTag}</span>}
      <span className="product-description-shelf">
        {
          productContextValue?.product?.properties.find(
            (item) => item.name === "Descrição Curta"
          )?.values[0]
        }
      </span>
    </>
  );
};

export default ProductDescriptionShelf;
