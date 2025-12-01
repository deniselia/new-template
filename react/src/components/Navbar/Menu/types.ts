export type ImageType = {
  url: string;
  link: string;
};

type SubmenuType = {
  title: string;
  link: string;
  submenus: Array<{
    title: string;
    link: string;
  }>;
};

type MenuMobileType = {
  title: string;
  link: string;
  showSubmenu: boolean;
  submenus: Array<SubmenuType>;
};

export interface MenuDesktopProps {
  title?: string;
  menu: Array<SubmenuType>;
}

export interface MenuMobileProps {
  menu: Array<MenuMobileType>;
  links: Array<{
    text: string;
    link: string;
  }>;
  LoginContainer: StorefrontFunctionComponent<any>;
  renderizedLogin?: boolean;
  institucionalLinks: {
    link: string;
    name: string;
  }[];
}
