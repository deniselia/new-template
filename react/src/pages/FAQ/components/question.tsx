import "./global.css";

import React, { useState } from "react";
import { QuestionProps } from "./types";

export const Question = ({ title, anwser }: QuestionProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const Arrow: StorefrontFunctionComponent<any> = () => {
    return (
      <>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </>
    );
  };

  const toggleArrow = () => {
    setIsVisible((prev) => !prev);
  };

  return (
    <details>
      <summary onClick={toggleArrow}>
        <span>{title}</span>
        <span className={`arrow-wrapper ${isVisible ? "up" : "dowm"}`}>
          <Arrow />
        </span>
      </summary>
      <p>{anwser}</p>
    </details>
  );
};
