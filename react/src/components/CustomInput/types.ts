import React from "react";

export type CustomInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: boolean;
  errorMessage?: string;
  classStyles?: string;
};

export type CustomTextAreaProps =
  React.InputHTMLAttributes<HTMLTextAreaElement> & {
    label: string;
    error?: boolean;
    errorMessage?: string;
    classStyles?: string;
  };
