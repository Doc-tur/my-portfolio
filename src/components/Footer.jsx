import React from 'react';

function Footer() {
  return (
    <footer>
      <div className="container d-flex flex-wrap justify-content-between gap-2">
        <span>© {new Date().getFullYear()} Emiabata Mukhtar Olakunbi</span>
        <span>Designed &amp; built with care.</span>
      </div>
    </footer>
  );
}

export default Footer;
