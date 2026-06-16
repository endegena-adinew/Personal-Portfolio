import { useEffect, useState } from 'react';
import './../styles/navbar.css';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' }
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setOpen(false);
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#home" className="navbar-brand" onClick={(e) => handleLink(e, '#home')} aria-label="Endegena — home">
        <img src="/logo-white.png" alt="Endegena logo" className="brand-logo" />
        <span className="brand-text">Endegena</span>
      </a>

      <button
        className={`nav-toggle ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={`navbar-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {links.map((links) => (
          <a key={links.href} href={links.href} onClick={(e) => handleLink(e, links.href)}>
            
            <span className="link-label">{links.label}</span>
          </a>
        ))}
        <a
          href="adinewendegena@gmail.com"
          className="nav-cta"
          onClick={() => setOpen(false)}
        >
          Hire Me
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
