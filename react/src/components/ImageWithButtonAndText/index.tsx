import React from 'react';

// import "./global.css"; importado em styles/vtex.store-components.scss
import { ImageWithButtonAndTextProps, ImageType } from './types';
import { schema } from './schema';
import { useMedia } from '../../hooks/useMedia';

export const ImageWithButtonAndText: StorefrontFunctionComponent<ImageWithButtonAndTextProps> = ({
  image = {} as ImageType,
  blockClass
}) => {

  const isMobile = useMedia("(max-width: 500px)");
  const imageUrl = isMobile ? image.mobileUrl : image.url;


  const { desktopTextPosition, mobileTextPosition } = image;

  const containerClassName = isMobile ?
    `${mobileTextPosition?.horizontal ? mobileTextPosition?.horizontal : 'center'}-x
    ${mobileTextPosition?.vertical ? mobileTextPosition?.vertical: 'center'}-y` :
    `${desktopTextPosition?.horizontal ? desktopTextPosition?.horizontal : 'center'}-x
    ${desktopTextPosition?.vertical ? desktopTextPosition?.vertical: 'center'}-y`

  const defaultBlock = (
    <div className="text">
      <h3>
        {image.title}
      </h3>

      {image.description && <p>{image.description}</p>}

      {image.button_text && (
        <a href={image.link}>
          <button>
            {image.button_text}
          </button>
        </a>
      )}
    </div>
  );


  return (
    <div
      className={`react-imageWithButtonAndText ${blockClass ? blockClass : ''}`}
    >

      <img src={imageUrl ? imageUrl : image.url} alt={image.title} />

      {image.button_text ? ( // se o botão existem, o link ficará nele
        <div
          className={
            `text-container ${containerClassName}`
          }
        >
          {defaultBlock}
        </div>
      ) : ( // senão, o link ficará no bloco todo
        <a href={image.link}
          className={
            `text-container ${containerClassName}`
          }
        >
          {defaultBlock}
        </a>
      )}


    </div>
  );
}

ImageWithButtonAndText.schema = schema;
