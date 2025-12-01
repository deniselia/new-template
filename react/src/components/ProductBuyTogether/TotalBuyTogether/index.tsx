import React from 'react';
import { AddToCartButton } from '../AddToCartButton';
// import { FormattedCurrency } from 'vtex.format-currency';

/* function getCartItemFromSku(sku: any){
  return {
    id: sku?.itemId,
    quantity: 1,
    seller: sku?.sellers?.[0]?.sellerId || '1'
  }
}

function getCartItemFromProduct(product: any){
  return getCartItemFromSku(product?.items?.[0])
} */

export const TotalBuyTogether = ({
    product,
    currentSku,
    selectedProducts
}: any) => {
    const textTitle = "leve três produtos e ganhe 10% de desconto";
    const textButton = 'Adicionar à Sacola';
    const textInfo = 'Desconto aplicado diretamente na sacola e não acumulativo com outras promoções.';

    /* function sendToCart() {
      const items = [getCartItemFromSku(currentSku)].concat(selectedProducts.map((p: any) => getCartItemFromProduct(p)))
      console.log('items to cart', items);
    } */

    return (
        <div className="buytogether__total">
            <div className="buytogether__total-title">
              {textTitle}
            </div>
            <AddToCartButton
              text={textButton}
              agreement={true}
              error_text={textButton}
              className="buytogether__total-button"
              selectedProducts={selectedProducts.concat(product)}
              selectedSkus={selectedProducts.map((p: any) => p?.items?.[0]).concat(currentSku)} />
            {/*<button className="buytogether__total-button" onClick={sendToCart}>
              <span  className="buytogether__total-button-span">
                {textButton}
              </span>
            </button>*/}
            <div className="buytogether__total-info">
              {textInfo}
            </div>
        </div>
    )
}
