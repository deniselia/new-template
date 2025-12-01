import React from 'react';
import { Accordion } from '../Accordion';

import { AccordionListProps } from './types';
import { schema } from './schema'

import "./global.css";

export const AccordionList: StorefrontFunctionComponent<AccordionListProps> = ({
  accordions,
  blockClass
}) => {

  return (
    <div className={`react-accordion-list ${blockClass ? blockClass : ''}`}>
      {accordions.map(accordionData => (
        <>
          {accordionData.sectionTitle && (
            <h3>{accordionData.sectionTitle}</h3>
          )}
          <Accordion 
            key={accordionData.title}
            title={accordionData.title}
            text={accordionData.text}
            blockClass={accordionData.blockClass}
          />
        </>
      ))}
    </div>
  )
}

AccordionList.schema = schema;