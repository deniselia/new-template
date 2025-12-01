import React, { useContext, useEffect, useState } from "react";
import { ProductContext, ProductTypes } from "vtex.product-context";
import "./global.css";

interface SimilarProductProps {
  isShelf: boolean;
}

export const ColorSkus: StorefrontFunctionComponent<
  SimilarProductProps
> = ({}) => {
  const { product, selectedItem } = useContext(
    ProductContext
  ) as ProductTypes.ProductContextState;
  const [skus, setSkus] = useState<ProductTypes.Product[]>([]);
  const [cor, setCor] = useState({
    name: "",
    color: ""
  });

  useEffect(() => {
    try {
      if (product) {
        fetch(
          `/api/catalog_system/pub/products/crossselling/similars/${product?.productId}`
        )
          .then((response) => response.json())
          .then((data) => {
            const cores = [] as string[];
            const produtos = [];

            for (let i = 0; i < data.length; i++) {
              if (
                data[i].items[0].Cor &&
                !cores.includes(data[i].items[0].Cor[0])
              ) {
                cores.push(data[i].items[0].Cor[0]);
                produtos.push(data[i]);
              }
            }

            setSkus(produtos);
          });
      }
    } catch (err) {
      console.log(err.message);
    }
  }, [product]);

  useEffect(() => {
    const cores = selectedItem?.variations
      .find((prop) => prop.name === "Cor")
      ?.values[0].split("-");

    let novaCor = cores?.length === 3 ?
      `linear-gradient(135deg, ${cores[1]} 49.5%, ${cores[2]} 50%)` :
      cores?.length === 4 ?
        `linear-gradient(135deg, ${cores[1]} 0%, ${cores[1]} 35%, ${cores[2]} 35%, ${cores[2]} 69%,${cores[3]} 69%, ${cores[3]} 100%)` :
        `${cores?.[1]}`

    setCor({
      name: cores ? cores[0].replace("_", " ") : "",
      color: novaCor
    });
  }, [selectedItem]);

  function handleNavigate(
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    url: string
  ) {
    e.preventDefault();
    window.location.href = url;
  }

  return (
    <div className="react-image-sku-container">
      <span>
        Escolha o cor:
        <strong>{cor.name}</strong>
      </span>
      <div className="react-image-sku">
        {product && selectedItem && cor.color && window?.location && (
          <a
            className="selectedItem"
            href={`${window.location.protocol}//${window.location.host}/${product.linkText}/p`}
          >
            <div
              className="sku-color"
              style={{
                width: 24,
                height: 24,
                background: cor.color
              }}
            ></div>
          </a>
        )}

        {skus.map((sku: any) => {
          const cores = sku.items[0]?.Cor[0].split("-");

          let cor = cores?.length === 3 ?
            `linear-gradient(135deg, ${cores[1]} 49.5%, ${cores[2]} 50%)` :
            cores?.length === 4 ?
              `linear-gradient(135deg, ${cores[1]} 0%, ${cores[1]} 35%, ${cores[2]} 35%, ${cores[2]} 69%,${cores[3]} 69%, ${cores[3]} 100%)` :
              `${cores?.[1]}`

          const style = {
            background: cor,
            width: 24,
            height: 24
          };

          return (
            <a
              key={sku?.items[0]?.images[0].imageText}
              onClick={(e) => handleNavigate(e, `${sku.link}`)}
              href={`${sku.link}`}
            >
              <div className="sku-color" style={style}></div>
            </a>
          );
        })}
      </div>
    </div>
  );
};
