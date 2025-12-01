import React, { useEffect } from 'react';
import Cookies from 'js-cookie';

import './global.css';
import { NewsletterSuccessAndFailureBlockProps } from './types';
import { schema } from './schema';

export const NewsletterSuccessAndFailureBlock: StorefrontFunctionComponent<NewsletterSuccessAndFailureBlockProps> = ({
  image,
  title,
  description,
  isSuccess
}) => {

  useEffect(() => {
    if (isSuccess) {
      Cookies.set('news', 'true' , { expires: 365 });
    }
  }, []);

  return (
    <div className={`successAndFailureBlock`}>
        <img src={image} alt="Submitted" />

        <h4>{title}</h4>
        <span>{description}</span>
    </div>
  )
}

NewsletterSuccessAndFailureBlock.schema = schema;
