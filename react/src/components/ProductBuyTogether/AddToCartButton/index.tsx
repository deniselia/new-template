import React, { useContext, useState } from "react";
import { ProductContext, ProductTypes } from "vtex.product-context";
import { CircularProgress } from "@material-ui/core";

import { useOrderItems } from "vtex.order-items/OrderItems";
import { usePixel } from "vtex.pixel-manager/PixelContext";
import useMarketingSessionParams from "../helpers/useMarketingSessionParams";
import useMapItemToCart from "../helpers/useAddToCartHelpers";

interface AddToCartButtonProps {
  text: string;
  error_text: string;
  agreement: boolean;
  className: string;
  selectedProducts: any[];
  selectedSkus: any[];
}

export const AddToCartButton: StorefrontFunctionComponent<AddToCartButtonProps> = ({
  text,
  error_text,
  agreement,
  className,
  selectedProducts,
  selectedSkus
}) => {

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  const { product } = useContext(
    ProductContext
  ) as ProductTypes.ProductContextState;
  const { push } = usePixel();
  const { addItem } = useOrderItems();
  const { utmParams, utmiParams } = useMarketingSessionParams();
  const { mapItemToCart, adjustSkuItemForPixelEvent } = useMapItemToCart();

  const handleAddItems = async (itemsToCart: any) => {

    await addItem(itemsToCart, { ...utmParams, ...utmiParams });
    push({
      event: "addToCart",
      items: adjustSkuItemForPixelEvent
    });
    return;
  };

  async function handleBuy() {
    if (!agreement) {
      return;
    }
    setError(false);
    setIsLoading(true);

    try {
      const items = (selectedProducts || [product])?.reduce?.((result, prod) => {
        const sku = prod?.items?.find?.((i: any) => {
          return selectedSkus.some((s: any) => {
            return s.itemId == i.itemId && !result.some((r: any) => s.itemId == r.id)
          })
        }) || prod?.items?.[0];
        const seller = sku?.sellers?.[0];
        if(sku && seller){
          result.push(mapItemToCart(prod, sku, 1, seller));
        }
        return result;
      }, []);

      console.log('items to send', items)
      await handleAddItems(items);
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      setError(true);
    }
  }

  return (
    <button
      onClick={handleBuy}
      className={`add-to-cart ${className}`}
      disabled={isLoading || error}
    >
      {!isLoading && !error && text}
      {isLoading && !error && <CircularProgress color="inherit" />}
      {error && (error_text || text)}
    </button>
  );
};
