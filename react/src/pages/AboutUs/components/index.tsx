import "./global.css";

import React from "react";
import { DetailProps } from "./types";

export const ElementsAboutUs = {
  Detail({ title, text, customizedStyles }: DetailProps) {
    return (
      <div className={`details ${customizedStyles}`}>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    );
  }
};
