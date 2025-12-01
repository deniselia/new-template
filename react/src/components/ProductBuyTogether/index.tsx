import React, { useEffect, useState, useContext, useMemo } from "react";
import { ProductContext, ProductTypes } from "vtex.product-context";
import { ShelfBuyTogether } from './ShelfBuyTogether';
import { TotalBuyTogether } from './TotalBuyTogether';

import "./global.css";

type SelectedProducts = {
	idxs: number[];
	products: object[];
}

export const ProductBuyTogether: StorefrontFunctionComponent<any> = () => {
    const { product, selectedItem } = useContext(ProductContext) as ProductTypes.ProductContextState;
    const [defaultIndex, setDefaultIndex] = useState([] as number[]);
    const [buyTogetherProducts, setBuyTogetherProducts] = useState([]);
    const [selectedProductsToBuy, setSelectedProductsToBuy] = useState({
        idxs: [],
        products: []
    } as SelectedProducts);



		const HOW_MANY_TO_SHOW = useMemo(() => 2, []);

    useEffect(() => {
      if (product) {
        // /api/catalog_system/pub/products/crossselling/showtogether/${product?.productId}
        fetch(`/api/catalog_system/pub/products/crossselling/accessories/${product?.productId}`)
          .then(response => response.json())
          .then(data =>  {
              setBuyTogetherProducts(data);
          })
      }

    }, [product]);

    useEffect(() => {
        if (buyTogetherProducts.length) {
						const idxsLength = Math.min(buyTogetherProducts.length, HOW_MANY_TO_SHOW);
						const products = buyTogetherProducts.slice(0, idxsLength);
            setDefaultIndex(buyTogetherProducts.map((_, i) => i));
            setSelectedProductsToBuy({
                idxs: products.map((_, i) => i),
                products
            });
        }
    }, [buyTogetherProducts]);

    // function handleAddItems() {

    // }

    function getNextProduct(currentIndex: number = 0) {

      const idxs = selectedProductsToBuy.idxs;
      let nextIndex = -1;
      for (let index = idxs[currentIndex]; index <= defaultIndex.length; index++) {//refactor this
        if(!idxs?.some?.(di => di == index + 1) && defaultIndex?.some?.(di => di == index + 1)) {
          nextIndex = index + 1;
          break;
        }
      }
      const nextAvailableIndex = nextIndex > -1 //!~nextIndex
        ? nextIndex
        : defaultIndex?.find?.(di => !idxs.some(ix => ix == di)) || 0;

      const nextProduct = buyTogetherProducts[nextAvailableIndex];
      idxs[currentIndex] = nextAvailableIndex;
			const products = selectedProductsToBuy.products.map((p, i) => {
        if (i === currentIndex) {
          return nextProduct;
				}
				return p
			});

			const newSelectedProductsToBuy = {
        idxs,
				products
			};

			setSelectedProductsToBuy(newSelectedProductsToBuy);
  }

  function isLastIndex(index: number = 0){
    return index + 1 == selectedProductsToBuy.idxs.length
  }

	return (
			<>
				{buyTogetherProducts.length > 0 && (
          <>
            <h2 className="buytogether__title">Compre Junto</h2>
            <div className="buytogether">
              <ShelfBuyTogether product={product} currentSku={selectedItem || product?.items?.[0]} />
              <div className="buytogether__separator">+</div>
              {selectedProductsToBuy.products.map((selected_product,idx) => {
                  return (
                    <>
                      <ShelfBuyTogether
                          product={selected_product}
                          changeProduct={() => getNextProduct(idx)}
                      />
                      <div className={`buytogether__separator buytogether__separator${isLastIndex(idx)
                        ? '--last'
                        : ''}`}>{
                          isLastIndex(idx)
                            ? '='
                            : '+'
                      }</div>
                    </>
                  )
              })}
              <TotalBuyTogether product={product}  currentSku={selectedItem || product?.items?.[0]} selectedProducts={selectedProductsToBuy.products} />
            </div>
          </>
				)}
			</>
	);
};
