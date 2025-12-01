import React, { useState } from 'react';
import { index as RichText } from "vtex.rich-text";

import {
  Accordion as MuiAccordion,
  AccordionSummary,
  AccordionDetails
} from '@material-ui/core';

import { AccordionProps } from './types';
// import './global.css'; // importado em vtex.flex-layout

const expandIcon = (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M5 5.99998V10.5H5.9V5.99998H10.4V5.09998H5.9V0.599976H5V5.09998H0.5V5.99998H5Z" fill="black"/>
  </svg>
)

const closeIcon = (
    <svg width="11" height="1" viewBox="0 0 11 1" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M2.86204e-08 0L11 7.34351e-07V1L0 1L2.86204e-08 0Z" fill="black"/>
    </svg>
)

export const Accordion: StorefrontFunctionComponent<AccordionProps> = ({
  blockClass,
  title,
  link,
  children,
  text
}) => {
  const [expanded, setExpanded] = useState(false);

  const handleChange = (_panel : any) => (_event: any, isExpanded: boolean) => {
    setExpanded(isExpanded);
  };

  return (
    <div
      className={`react-accordion-container ${blockClass ? blockClass : ''}`}
    >
      <MuiAccordion
        expanded={expanded}
        onChange={handleChange('panel1')}
      >
        <AccordionSummary
          expandIcon={expanded ? closeIcon : expandIcon}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
          {link ? (
            <a
              className="react-accordion-summary"
              href={link}
            >
              {title}
            </a>
          ): (
            <span className="react-accordion-summary">
              {title}
            </span>
          )}

        </AccordionSummary>

        <AccordionDetails>
          <p className="react-accordion-details">
            {text && <RichText text={text} />}
            {children}
          </p>
        </AccordionDetails>
      </MuiAccordion>
    </div>
  )
}
