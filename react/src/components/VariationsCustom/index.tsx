import React  from 'react';
import { ItemContext } from 'vtex.product-list';

import "./global.css";

export const VariationsCustom: StorefrontFunctionComponent = ({
}) => {
  const { useItemContext } = ItemContext
  const { item } = useItemContext()

  const specificationSize = item?.skuSpecifications?.find((spec: any) => spec.fieldName == "Tamanho")
  const specificationColor = item?.skuSpecifications?.find((spec: any) => spec.fieldName == "Cor")

  const sizeValue = specificationSize?.fieldValues?.[0]
  const colorValue = specificationColor?.fieldValues?.[0]

  function formatColorName() {
    const splittedValue = colorValue?.split("-")
    const name = splittedValue?.[0]

    if(!name) return;

    const formattedName = name?.replace("_", " ");

    if(!formattedName) return;

    return formattedName;
  }

  const color = formatColorName()

  return (
    <div className="variations-custom-container">
      <div id='variation-size'>Tamanho: {sizeValue && sizeValue}</div>
      <div id='variation-color'>Cor: {color && color}</div>
    </div>
  )
}
