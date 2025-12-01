import { ImageType } from "./Menu/types";

type Menu = Array<{
  title: string;
  link: string;
  showSubmenu: boolean;
  desktopImage: ImageType;
  submenus: Array<{
    title: string;
    link: string;
    submenus: Array<{
      title: string;
      link: string;
    }>;
  }>;
}>;
export interface NavbarProps {
  menu: Menu;
  links: Array<{
    img: string;
    text: string;
    link: string;
  }>;
  LoginContainer: StorefrontFunctionComponent<any>;
  institucionalLinks: {
    link: string;
    name: string;
  }[];
}
