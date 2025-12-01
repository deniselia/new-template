import React from 'react';

import "./global.css";
import { IconProps } from './types';
import { schema } from './schema';

export const Icon: StorefrontFunctionComponent<IconProps> = ({
  image
}) => {

  let newText = image.title.split ('\n').map ((item, i) => {
    return (
      <React.Fragment key={i}>
        <span>{item}</span>
        <br />
      </React.Fragment>
    )
  });

  return (
    <a href={image.link} className="react-icon">
      <img src={image.url} alt={image.title} />

      <p>
        {newText}
      </p>
    </a>
  );
}

Icon.schema = schema;
