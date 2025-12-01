import React from 'react';
import { FormattedCurrency } from 'vtex.format-currency';

/**
   * Manipula URL da imagem, redimensionando para o tamanho desejado.
   *
   * @param {String} url URL da imagem a ser manipulada.
   * @param {Integer} width Largura para redimensionamento da imagem.
   * @param {Integer} height altura para redimensionamento da imagem.
   * @returns {String} url com dimensões alteradas
   */
const parseImageUrl = (url = '', width = 100, height = 100) => {
    return url.replace(/https?:\/\/(.+)(\/ids\/\d{1,})(-\d{1,}-\d{1,})?/gi, `//$1$2-${width}-${height}`);
  }

export const ShelfBuyTogether = ({
    product,
    currentSku,
    changeProduct,
}: any) => {

    const buttonText = 'Exibir outro';
    const sku = currentSku || product?.items?.[0];//TODO: get selected sku from page
    const commertialOffer = sku?.sellers?.[0]?.commertialOffer;
    const image = (sku?.images?.find((img: any) => img?.imageLabel?.toLowerCase?.() == 'still') || sku?.images?.[0])
    const skuInfo = {
      id: sku.itemId,
      nameComplete: sku.nameComplete,
      priceList: commertialOffer?.ListPrice,
      priceBest: commertialOffer?.Price,
      available: !!commertialOffer?.AvailableQuantity,
      hasPriceBest: commertialOffer?.ListPrice > commertialOffer?.Price,
      image
    };
    return (
        <div className={`buytogether__product${skuInfo.available ? '' : ' buytogether__product--unavailable'}`} title={skuInfo.nameComplete}>
            {changeProduct
              ? (
                <button className="buytogether__product-button" onClick={changeProduct} title={buttonText} >
                  <svg className='buytogether__product-button-icon' width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.5667 7.76172C13.5667 4.41119 10.8505 1.69505 7.5 1.69505V0.761719C11.366 0.761719 14.5 3.89573 14.5 7.76172C14.5 9.79013 13.6368 11.6172 12.2591 12.8951H14.5V13.8284H10.7667V10.0951H11.7V12.1395C12.8511 11.0349 13.5667 9.48199 13.5667 7.76172ZM2.74089 2.62839H0.5V1.69505H4.23333V5.42839H3.3V3.38396C2.14893 4.48852 1.43333 6.04144 1.43333 7.76172C1.43333 11.1122 4.14947 13.8284 7.5 13.8284V14.7617C3.63401 14.7617 0.5 11.6277 0.5 7.76172C0.5 5.73331 1.36319 3.90629 2.74089 2.62839Z" fill="black"/></svg>
                  {/* <svg className='buytogether__product-button-icon' width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.0667 7.34998C13.0667 3.99945 10.3505 1.28331 7 1.28331V0.349976C10.866 0.349976 14 3.48398 14 7.34998C14 9.37838 13.1368 11.2054 11.7591 12.4833H14V13.4166H10.2667V9.68331H11.2V11.7277C12.3511 10.6232 13.0667 9.07025 13.0667 7.34998ZM2.24089 2.21664H0V1.28331H3.73333V5.01664H2.8V2.97222C1.64893 4.07678 0.933333 5.6297 0.933333 7.34998C0.933333 10.7005 3.64947 13.4166 7 13.4166V14.35C3.13401 14.35 0 11.216 0 7.34998C0 5.32157 0.863194 3.49454 2.24089 2.21664Z" fill="#F15A22"/></svg> */}
                  <span  className="buytogether__product-button-text">
                    {buttonText}
                  </span>
                </button>
              )
              : (<div className="buytogether__product-button-spacer"/>)
            }
            <div className="buytogether__product-media">
              <img className="buytogether__product-image" src={parseImageUrl(skuInfo.image?.imageUrl, 300, 300)} alt={skuInfo.image?.imageText} />
            </div>
            <div className="buytogether__product-info">
              <div className="buytogether__product-name">
                {skuInfo.nameComplete}
              </div>
              <div className="buytogether__product-price">
                <div className={`buytogether__product-price buytogether__product-price--list${skuInfo.hasPriceBest
                  ? ''
                  : ' buytogether__product-price--unavailable'}`}>
                  <FormattedCurrency value={skuInfo.priceList} />
                </div>
                <div className="buytogether__product-price buytogether__product-price--best">
                  {<FormattedCurrency value={skuInfo.priceBest} />}
                </div>
              </div>
            </div>
        </div>
    )
}
