export type ImageType = {
  url: string;
  mobileUrl: string;
  title: string;
  description: string;
  button_text: string;
  desktopTextPosition: {
    horizontal: string;
    vertical: string;
  };
  mobileTextPosition: {
    horizontal: string;
    vertical: string;
  };
  link: string;
}

export interface ImageWithButtonAndTextProps {
  image: ImageType;
  blockClass: string;
};
