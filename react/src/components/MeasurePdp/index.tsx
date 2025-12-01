import React, { useContext } from 'react';
import { ProductContext, ProductTypes } from 'vtex.product-context';

import { MeasurePdpProps } from './types';
import { schema } from './schema'

import "./global.css";

export const MeasurePdp: StorefrontFunctionComponent<MeasurePdpProps> = ({
}) => {
  const { product } = useContext(ProductContext) as ProductTypes.ProductContextState;

  const desktopImage = product?.properties?.find(prop => prop.name === "Tabela de Medidas");

  return (
    <img src={desktopImage?.values[0]} alt="" className="img-context-product-measure" />
  )
}

MeasurePdp.schema = schema;
