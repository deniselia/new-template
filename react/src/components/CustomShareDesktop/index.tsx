import React from "react";

import './global.css'

const CustomShareDesktop = () => {
  return (
    <div className="share-body">
      <h1>Compartilhe</h1>
      <div className="icons-body">
        <a className='share-whatsapp' href='javascript: window.open(`https://wa.me/?text=${encodeURIComponent(window.location.href)}`)'><img src="/arquivos/share-whatsapp.png?v=2" alt="" /></a>
        <a className='share-facebook' href='javascript: window.open(`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`)'><img src="/arquivos/share-facebook.png?v=2" alt="" /></a>
        <a className='share-mail' href='javascript: window.open(`mailto:?body=${window.location.href}`)'><img src="/arquivos/share-mail.png?v=2" alt="" /></a>
        {/* <a className="share-instagram" href="javascript: window.open(`https://www.instagram.com/?url=${window.location.href}`, '_blank', 'noopener noreferrer');"><img src="/arquivos/share-instagram.png  " alt="" /></a> */}
      </div>
    </div>
  );
};

export default CustomShareDesktop