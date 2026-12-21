import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

// Links shown in both the header and the footer.
const PAGES = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/#about' },
  { name: 'Menu', path: '/#menu' },
  { name: 'Reservations', path: '/booking' },
  { name: 'Order online', path: '/order' },
  { name: 'Login', path: '/login' },
];

function Links({ id, className, onClick }) {
  return (
    <ul id={id} className={className}>
      {PAGES.map(({ name, path }) => (
        <li key={name}>
          <Link to={path} onClick={onClick}>
            {name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname, hash, key } = useLocation();
  const closeMenu = () => setIsOpen(false);

  // After each navigation, close the menu and scroll to the right place.
  useEffect(() => {
    setIsOpen(false);

    if (hash) {
      document.querySelector(hash)?.scrollIntoView?.();
    } else {
      window.scrollTo?.(0, 0);
    }
  }, [pathname, hash, key]);

  // Lets keyboard users close the menu with Escape.
  const handleKeyDown = (event) => {
    if (event.key === 'Escape') closeMenu();
  };

  return (
    <nav aria-label="Main" onKeyDown={handleKeyDown}>
      <Link to="/" className="logo">
        🍋 Little Lemon
      </Link>

      {/* Only visible on small screens (see styles.css). */}
      <button
        className="burger"
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls="menu-links"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? '✕' : '☰'}
      </button>

      <Links
        id="menu-links"
        className={isOpen ? 'links open' : 'links'}
        onClick={closeMenu}
      />
    </nav>
  );
}

export function Footer() {
  return (
    <footer>
      <strong>🍋 Little Lemon</strong>
      <nav aria-label="Footer">
        <Links />
      </nav>
      <address>
        Chicago, IL
        <br />
        Contact details to be supplied
      </address>
      <p>Social links to be supplied</p>
    </footer>
  );
}