// Estes dois contêineres são irmãos no DOM

// import React, { useEffect, useState } from "react";
// import ReactDOM from "react-dom";
// export class Portal extends React.Component {

//   // componentDidMount() {
//   //   document.body.appendChild(this.el);
//   // }

//   // componentWillUnmount() {
//   //   document.body.removeChild(this.el);
//   // }

//   // render() {
//   //   return ReactDOM.createPortal(this.props.children, this.el);
//   // }

//   return ReactDOM.createPortal(children, el!);
// };

import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";
export const Portal: React.FC = ({ children }) => {
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    if (document) {
      const el = document.createElement("div");
      document.body.appendChild(el);
      setEl(el);
    }
  }, []);

  if (el) return ReactDOM.createPortal(children, el);
  return <></>;
};
