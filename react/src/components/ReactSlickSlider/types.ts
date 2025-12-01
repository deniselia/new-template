export type ReactSlickSliderProps = {
  className?: string;
  config?: CustomSliderProps;
  visible: boolean;
};

type CustomSliderProps = {
  accessibility: boolean;
  infinite: boolean;
  slidesToShow: number;
  dots: boolean;
  adaptiveHeight?: boolean;
  nextArrow?: JSX.Element;
  prevArrow?: JSX.Element;
  responsive?: ResponsiveBreakpointsProps[];
  centerMode: boolean;
  centerPadding: string;
};

type ResponsiveBreakpointsProps = {
  breakpoint: number;
  settings: CustomSliderProps;
};
