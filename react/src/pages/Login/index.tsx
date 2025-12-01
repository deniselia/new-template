import React from 'react';

import './global.css';
import { LoginProps } from './types';


export const Login: StorefrontFunctionComponent<LoginProps> = ({
  back_to_home_img_url
}) => {

  return (
    <a href="/" className="loginPage-Button">
      <img src={back_to_home_img_url} alt="Back To Home Link" />
    </a>
  );
}
