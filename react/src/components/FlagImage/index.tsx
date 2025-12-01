import React, { useContext, useEffect, useState } from 'react';
import { ProductContext, ProductTypes } from 'vtex.product-context';

import "./global.css";

interface FlagImageProps {

}

type Image = {
  id: number,
  slug: string
}

const listImages = [
  {
    id: 30,
    slug: "shelf-sale-30-edit.jpg"
  },
  {
    id: 50,
    slug: "shelf-sale-50-edit.jpg"
  }
]

const baseUrl = "/arquivos/"

export const FlagImage: StorefrontFunctionComponent<FlagImageProps> = ({}) => {
  const { product } = useContext(ProductContext) as ProductTypes.ProductContextState;
  const [imageUrl, setImageUrl] = useState("")
  const [flagName, setFlagName] = useState("")

  function handleCollectionFlag() {
    if(!product) return;

    const { listPrice, sellingPrice } = product?.priceRange;
    const unparsedDiscount = (listPrice.lowPrice - sellingPrice.highPrice) / listPrice.lowPrice;
    const discount = Math.round(unparsedDiscount * 100);

    const image = listImages.find((img: Image) => img.id === discount)

    if(!image) return;

    setImageUrl(`${baseUrl}${image.slug}`)
    setFlagName(`SALE ${discount}%`)
  }

  useEffect(() => {
    handleCollectionFlag();
  }, [])

  return (
    <>
      {imageUrl.length > 0 && (
        <div className="flag-image-wrapper">
          <img src={imageUrl} alt={flagName} />
        </div>
      )}
    </>
  )
}
