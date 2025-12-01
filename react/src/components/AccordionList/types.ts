import { AccordionProps } from '../Accordion/types';


interface AccordionList extends AccordionProps {
  sectionTitle: string;
}

export interface AccordionListProps {
  accordions: AccordionList[];
  blockClass: string;  
}
