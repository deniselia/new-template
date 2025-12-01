import { ImageType } from '../ImageWithButtonAndText/types';

export interface ImageWithButtonAndTextSliderProps {
  images: Array<{
    blockClass: string;
  } & ImageType>;
  config: {
    totalItems: number;
    infinite: boolean;
    showNavigationArrows: string;
    showPaginationDots: string;
    usePagination: boolean;
    fullWidth: boolean;
    arrowSize: number;
    centerMode: string;
    autoplay: {
      timeout: number;
      stopOnHover: boolean;
    };
    itemsPerPage: {
      desktop: number;
      tablet: number;
      phone: number;
    },
  },
  blockClass: string;

}
