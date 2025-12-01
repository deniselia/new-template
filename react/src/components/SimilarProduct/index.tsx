import React, { useContext, useEffect, useState } from "react";
import { ProductContext, ProductTypes } from "vtex.product-context";
import "./global.css";

interface SimilarProductProps {
  isShelf: boolean;
}

export const SimilarProduct: StorefrontFunctionComponent<
  SimilarProductProps
> = ({ isShelf = true }) => {
  const { product, selectedItem } = useContext(
    ProductContext
  ) as ProductTypes.ProductContextState;
  const [skus, setSkus] = useState<ProductTypes.Product[]>([]);
  const size = isShelf ? 42 : 70;

  useEffect(() => {
    try {
      if (product) {
        fetch(
          `/api/catalog_system/pub/products/crossselling/similars/${product.productId}`
        )
          .then((response) => response.json())
          .then((data) => {
            setSkus(data);
          });
      }
    } catch (err) {
      console.log(err.message);
    }
  }, [product]);

  function handleNavigate(
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    url: string
  ) {
    e.preventDefault();
    window.location.href = url;
  }

  return skus.length > 0 ? (
    <div className="react-image-sku-wrapper">
      <h2>Conheça também: </h2>
      <div className="react-image-sku">
        {product && selectedItem && window?.location && (
          <a
            className="selectedItem"
            href={`${window.location.protocol}//${window.location.host}/${product.linkText}/p`}
          >
            {selectedItem?.images[0]?.imageUrl && (
              <img
                src={selectedItem?.images[0]?.imageUrl.replace(
                  /(ids\/)([0-9]*)/,
                  `$1$2-${size}-${size}`
                )}
                alt={selectedItem?.images[0].imageText}
              />
            )}
          </a>
        )}
        {skus.map((sku) => (
          <a
            key={sku?.items[0]?.images[0].imageText}
            onClick={(e) => handleNavigate(e, `${sku.link}`)}
            href={`${sku.link}`}
          >
            {sku?.items[0]?.images[0]?.imageUrl && (
              <img
                src={sku?.items[0]?.images[0]?.imageUrl.replace(
                  /(ids\/)([0-9]*)/,
                  `$1$2-${size}-${size}`
                )}
                alt={sku?.items[0]?.images[0].imageText}
              />
            )}
          </a>
        ))}
      </div>
    </div>
  ) : (
    <></>
  );
};
