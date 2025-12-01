import React from "react";
import "./global.css";
import { CustomInputProps, CustomTextAreaProps } from "./types";

const Custom = {
  Input(props: CustomInputProps) {
    const { name, classStyles, label, error, errorMessage, ...rest } = props;
    return (
      <div className={`custom-input-wrapper ${name} ${classStyles}`}>
        <label htmlFor={name}>{label}</label>
        <input {...rest} />

        <p className={`custom-input-error ${error ? "open" : ""}`}>
          {errorMessage}
        </p>
      </div>
    );
  },
  Textarea(props: CustomTextAreaProps) {
    const { name, classStyles, label, error, errorMessage, ...rest } = props;
    return (
      <div className={`custom-input-wrapper ${name} ${classStyles}`}>
        <label htmlFor={name}>{label}</label>
        <textarea {...rest} />

        <p className={`custom-input-error ${error ? "open" : ""}`}>
          {errorMessage}
        </p>
      </div>
    );
  }
};

export default Custom;
