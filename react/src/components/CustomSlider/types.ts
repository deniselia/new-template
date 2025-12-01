export interface CustomSliderProps {
  slides: Array<{
    imageDesktop: string;
    imageMobile: string;
    link?: string;
    textSection: {
      title: string;
      subtitle?: string;
      description: string;
      button_text: string;
    }
  }>;
  arrowLeft: string;
  arrowRight: string;
  className: string;
}
