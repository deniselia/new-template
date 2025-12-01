import React, { useContext } from "react";
import { ProductContext, ProductTypes } from "vtex.product-context";
import { RWebShare } from "react-web-share";

import './global.css'

const CustomShare = () => {
  const { product } = useContext(
    ProductContext
  ) as ProductTypes.ProductContextState;
  var textName = product?.productName;
  let productUrl = window.location.href
  const isMobile = window.innerWidth <= 768;
  return (
    <div className="mobile-share-button">
      {isMobile ?
          <RWebShare
            data={{
              text: textName,
              url: productUrl,
              title: "",
            }}
          >
            <button className="button-share-mobile"><img src="/arquivos/icon-share.png" alt="" /> Compartilhar</button>
          </RWebShare>
        :
          <></>
      }
    </div>
  );
};

export default CustomShare
