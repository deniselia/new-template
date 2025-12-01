import React from 'react';
import { SliderLayout } from 'vtex.slider-layout';
import { ImageWithButtonAndText } from '../ImageWithButtonAndText';
import { schema } from './schema';
import { ImageWithButtonAndTextSliderProps } from './types';
// import "./global.css"; importado em styles/vtex.store-components.scss

export const ImageWithButtonAndTextSlider: StorefrontFunctionComponent<ImageWithButtonAndTextSliderProps> = ({
  images,
  config,
  blockClass
}) => {

  const sliderConfig = {
    ...config,
    blockClass: blockClass
  } as any; // se quiser da pra fazer schema disso também...

  return (
    <SliderLayout {...sliderConfig}>
      {images.map(image => (
        <ImageWithButtonAndText
          key={image.url}
          image={image}
          blockClass={image.blockClass}
        />
      ))}
    </SliderLayout>
  );
}

ImageWithButtonAndTextSlider.schema = schema;
