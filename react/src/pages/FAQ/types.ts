export type FAQProps = {
  Title: StorefrontFunctionComponent<any>;
  Menu: StorefrontFunctionComponent<any>;
  questions: Questions[];
};

type Questions = {
  title: string;
  answer: string;
};
