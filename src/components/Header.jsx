import React, { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const onKeyDown = (event) => {
    if (event.key === 'Escape') close();
  };

  return (
    <header className="header" onKeyDown={onKeyDown}>
      <div className="container header__inner">
        <a className="brand" href="#top">
          <img src="/logo.svg" alt="" width="40" height="40" />
          <span>Shalini Singh Studio</span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span aria-hidden="true">{open ? '✕' : '☰'}</span>
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
        <nav id="primary-nav" className={`nav${open ? ' nav--open' : ''}`} aria-label="Primary">
          <a href="#about" onClick={close}>About</a>
          <a href="#registration" onClick={close}>Register</a>
        </nav>
      </div>
    </header>
  );
}
